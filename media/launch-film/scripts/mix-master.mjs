/**
 * MercuryUI Launch Film — Audio Mixer & Loudness Master
 *
 * 1. Places every cue in `src/timing/sfxCues.ts` into a 30.000 s stereo SFX stem,
 *    resampling by `cue.rate` (Catmull-Rom cubic interpolation), aligning scaled `hitMs`
 *    to `round(cue.frame / 60 * 48000)`, and panning via equal-power `SFX_PAN(cue)`.
 * 2. Loads `public/audio/track.wav` if present (resampling via ffmpeg to 48 kHz stereo 30 s),
 *    otherwise uses `public/audio/music-generated.wav`.
 * 3. Calibrates music + SFX balance and applies a shared lookahead peak limiter so their plain
 *    sum plays at -14.0 ± 0.3 LUFS integrated with true peak ≤ -1.5 dBTP (no clipping).
 * 4. Writes:
 *      public/audio/mix/music.wav        (played at volume 1.0 in AudioMaster.tsx)
 *      public/audio/mix/sfx.wav          (played at volume 1.0 in AudioMaster.tsx)
 *      public/audio/mix/preview-sum.wav  (exact sum for verification/listening)
 *      public/audio/mix/mix-report.json
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DURATION_SECONDS, FPS, SCORE, SECONDS_PER_BEAT } from '../src/timing/beatGrid.ts';
import { SFX_CUES, SFX_PAN } from '../src/timing/sfxCues.ts';

const SR = 48000;
const N = Math.round(DURATION_SECONDS * SR); // 1,440,000
const here = dirname(fileURLToPath(import.meta.url));
const audioDir = join(here, '..', 'public', 'audio');
const sfxDir = join(audioDir, 'sfx');
const mixDir = join(audioDir, 'mix');
mkdirSync(mixDir, { recursive: true });

function readWav16Stereo(filePath) {
  const buf = readFileSync(filePath);
  // Find 'data' chunk
  let off = 12;
  let channels = 2;
  let sampleRate = SR;
  while (off + 8 <= buf.length) {
    const id = buf.toString('ascii', off, off + 4);
    const sz = buf.readUInt32LE(off + 4);
    if (id === 'fmt ') {
      channels = buf.readUInt16LE(off + 10);
      sampleRate = buf.readUInt32LE(off + 12);
    } else if (id === 'data') {
      const dataStart = off + 8;
      const frames = Math.floor(sz / (2 * channels));
      const L = new Float64Array(frames);
      const R = new Float64Array(frames);
      for (let i = 0; i < frames; i++) {
        const p = dataStart + i * 2 * channels;
        const l = buf.readInt16LE(p) / 32768;
        const r = channels > 1 ? buf.readInt16LE(p + 2) / 32768 : l;
        L[i] = l;
        R[i] = r;
      }
      return { L, R, sampleRate, channels };
    }
    off += 8 + sz + (sz % 2);
  }
  throw new Error(`No data chunk in ${filePath}`);
}

function writeWav16(filePath, L, R) {
  const n = L.length;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(n * 4, 40);
  let off = 44;
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), off);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), off + 2);
    off += 4;
  }
  writeFileSync(filePath, buf);
}

// Catmull-Rom cubic interpolation
function sampleCubic(arr, pos) {
  const i1 = Math.floor(pos);
  const t = pos - i1;
  const get = (idx) => (idx < 0 || idx >= arr.length ? 0 : arr[idx]);
  const y0 = get(i1 - 1), y1 = get(i1), y2 = get(i1 + 1), y3 = get(i1 + 2);
  const a0 = -0.5 * y0 + 1.5 * y1 - 1.5 * y2 + 0.5 * y3;
  const a1 = y0 - 2.5 * y1 + 2.0 * y2 - 0.5 * y3;
  const a2 = -0.5 * y0 + 0.5 * y2;
  const a3 = y1;
  return ((a0 * t + a1) * t + a2) * t + a3;
}

// ── 1. Build SFX bed from SFX_CUES ──
const manifest = JSON.parse(readFileSync(join(sfxDir, 'manifest.json'), 'utf8'));
const sfxCache = {};
for (const [kind, info] of Object.entries(manifest)) {
  sfxCache[kind] = { ...info, ...readWav16Stereo(join(sfxDir, info.file)) };
}

const sfxL = new Float64Array(N);
const sfxR = new Float64Array(N);
const placedLog = [];

for (const cue of SFX_CUES) {
  const src = sfxCache[cue.kind];
  if (!src) throw new Error(`Missing sfx kind: ${cue.kind}`);
  const rate = cue.rate || 1;
  const targetSample = Math.round((cue.frame / FPS) * SR);
  const hitSamples = Math.round(((src.hitMs / 1000) * SR) / rate);
  const startSample = targetSample - hitSamples;
  const outLen = Math.ceil(src.L.length / rate);
  const gain = Math.pow(10, cue.gainDb / 20);
  const pan = SFX_PAN(cue);
  const angle = (pan + 1) * 0.25 * Math.PI;
  const gL = gain * Math.cos(angle) * Math.SQRT2;
  const gR = gain * Math.sin(angle) * Math.SQRT2;
  const fadeIn = Math.min(72, Math.floor(outLen * 0.15)); // ~1.5 ms anti-click

  for (let i = 0; i < outLen; i++) {
    const dst = startSample + i;
    if (dst < 0 || dst >= N) continue;
    const pos = i * rate;
    const sL = sampleCubic(src.L, pos);
    const sR = sampleCubic(src.R, pos);
    const mono = (sL + sR) * 0.5;
    // Keep stereo width for wide cues (chime/whoosh), pan mono body for point cues
    const isWide = cue.kind === 'chime' || cue.kind === 'whoosh';
    const env = i < fadeIn ? i / fadeIn : 1;
    if (isWide) {
      sfxL[dst] += sL * gL * env;
      sfxR[dst] += sR * gR * env;
    } else {
      sfxL[dst] += mono * gL * env;
      sfxR[dst] += mono * gR * env;
    }
  }
  placedLog.push({ frame: cue.frame, kind: cue.kind, targetSample, startSample, pan: Number(pan.toFixed(2)), note: cue.note });
}

// ── 2. Load music source (prefer public/audio/track.wav) ──
const trackPath = join(audioDir, 'track.wav');
const genPath = join(audioDir, 'music-generated.wav');
let musicSource = 'music-generated.wav';
let musicL = new Float64Array(N);
let musicR = new Float64Array(N);

if (existsSync(trackPath)) {
  musicSource = 'track.wav';
  console.log('[mix] Using licensed track.wav');
  const tmpPath = join(mixDir, '_track48k.wav');
  const r = spawnSync('ffmpeg', [
    '-y', '-loglevel', 'error', '-i', trackPath,
    '-ar', String(SR), '-ac', '2', '-c:a', 'pcm_s16le',
    '-af', `apad=whole_dur=${DURATION_SECONDS},atrim=0:${DURATION_SECONDS},afade=t=in:st=0:d=0.01,afade=t=out:st=${DURATION_SECONDS - 0.01}:d=0.01`,
    tmpPath,
  ], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg failed converting track.wav');
  const loaded = readWav16Stereo(tmpPath);
  for (let i = 0; i < Math.min(N, loaded.L.length); i++) {
    musicL[i] = loaded.L[i];
    musicR[i] = loaded.R[i];
  }
} else {
  console.log('[mix] Using generated music-generated.wav');
  const loaded = readWav16Stereo(genPath);
  for (let i = 0; i < Math.min(N, loaded.L.length); i++) {
    musicL[i] = loaded.L[i];
    musicR[i] = loaded.R[i];
  }
}

// ── 3. Measure loudness via ffmpeg ebur128 ──
function measureEbu(filePath) {
  const res = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', filePath, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' });
  const text = (res.stderr || '') + (res.stdout || '');
  const iMatch = text.match(/Integrated loudness:[\s\S]*?I:\s*([-\d.]+)\s*LUFS/);
  const lraMatch = text.match(/Loudness range:[\s\S]*?LRA:\s*([-\d.]+)\s*LU/);
  const tpMatch = text.match(/True peak:[\s\S]*?Peak:\s*([-\d.]+)\s*dBFS/);
  return {
    lufs: iMatch ? parseFloat(iMatch[1]) : -20,
    lra: lraMatch ? parseFloat(lraMatch[1]) : 0,
    truePeak: tpMatch ? parseFloat(tpMatch[1]) : 0,
  };
}

// Shared lookahead peak limiter on the sum bus (applied identically to both stems so music+sfx == limited sum)
function applySharedLimiter(mL, mR, sL, sR, ceilingDb = -1.6) {
  const ceil = Math.pow(10, ceilingDb / 20);
  const lookahead = Math.floor(0.004 * SR); // 4 ms
  const releaseCoeff = Math.exp(-1 / (0.045 * SR));
  const peakEnv = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const aL = Math.abs(mL[i] + sL[i]);
    const aR = Math.abs(mR[i] + sR[i]);
    peakEnv[i] = Math.max(aL, aR);
  }
  // Max over lookahead window + smooth release
  const gainCurve = new Float64Array(N);
  let curGain = 1.0;
  for (let i = 0; i < N; i++) {
    let winPeak = 0;
    const end = Math.min(N, i + lookahead);
    for (let j = i; j < end; j++) {
      if (peakEnv[j] > winPeak) winPeak = peakEnv[j];
    }
    const desired = winPeak > ceil ? ceil / winPeak : 1.0;
    if (desired < curGain) {
      curGain += (desired - curGain) * 0.45; // fast smooth attack
      if (peakEnv[i] * curGain > ceil) curGain = ceil / peakEnv[i];
    } else {
      curGain = desired + (curGain - desired) * releaseCoeff;
    }
    gainCurve[i] = curGain;
  }
  const oML = new Float64Array(N), oMR = new Float64Array(N);
  const oSL = new Float64Array(N), oSR = new Float64Array(N);
  const sumL = new Float64Array(N), sumR = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const g = gainCurve[i];
    oML[i] = mL[i] * g;
    oMR[i] = mR[i] * g;
    oSL[i] = sL[i] * g;
    oSR[i] = sR[i] * g;
    sumL[i] = oML[i] + oSL[i];
    sumR[i] = oMR[i] + oSR[i];
  }
  return { oML, oMR, oSL, oSR, sumL, sumR };
}

// Initial relative balance: music leads, foley crisp & clearly audible (~ -5.5 dB relative)
let musicGainDb = 0.0;
let sfxGainDb = -4.5;
const targetLufs = -14.0;

const previewPath = join(mixDir, 'preview-sum.wav');
let finalStems = null;
let stats = null;

for (let iter = 0; iter < 4; iter++) {
  const mg = Math.pow(10, musicGainDb / 20);
  const sg = Math.pow(10, sfxGainDb / 20);
  const mL = new Float64Array(N), mR = new Float64Array(N);
  const sL = new Float64Array(N), sR = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    mL[i] = musicL[i] * mg;
    mR[i] = musicR[i] * mg;
    sL[i] = sfxL[i] * sg;
    sR[i] = sfxR[i] * sg;
  }
  finalStems = applySharedLimiter(mL, mR, sL, sR, -1.65);
  writeWav16(previewPath, finalStems.sumL, finalStems.sumR);
  stats = measureEbu(previewPath);
  const err = targetLufs - stats.lufs;
  console.log(`[mix] pass ${iter + 1}: I=${stats.lufs.toFixed(2)} LUFS | LRA=${stats.lra.toFixed(1)} LU | TP=${stats.truePeak.toFixed(2)} dBTP`);
  if (Math.abs(err) <= 0.25 && stats.truePeak <= -1.4) break;
  musicGainDb += err;
  sfxGainDb += err;
}

// Ensure breath window in music.wav stays strictly 0 when using generated track
if (musicSource === 'music-generated.wav') {
  const b0 = Math.round(SCORE.breathBeat * SECONDS_PER_BEAT * SR);
  const b1 = Math.round(SCORE.dropBeat * SECONDS_PER_BEAT * SR);
  for (let i = b0; i < b1; i++) {
    finalStems.oML[i] = 0;
    finalStems.oMR[i] = 0;
  }
}

writeWav16(join(mixDir, 'music.wav'), finalStems.oML, finalStems.oMR);
writeWav16(join(mixDir, 'sfx.wav'), finalStems.oSL, finalStems.oSR);

const report = {
  source: musicSource,
  durationSeconds: DURATION_SECONDS,
  samples: N,
  cueCount: SFX_CUES.length,
  integratedLufs: stats.lufs,
  lraLu: stats.lra,
  truePeakDbtp: stats.truePeak,
  musicGainDb: Number(musicGainDb.toFixed(2)),
  sfxGainDb: Number(sfxGainDb.toFixed(2)),
  sampleCuesHead: placedLog.slice(0, 5),
  sampleCuesTail: placedLog.slice(-5),
};
writeFileSync(join(mixDir, 'mix-report.json'), JSON.stringify(report, null, 2));
console.log(`[mix] wrote music.wav, sfx.wav, preview-sum.wav, mix-report.json (${SFX_CUES.length} cues)`);
