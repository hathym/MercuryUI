import fs from 'node:fs';
import path from 'node:path';

/**
 * Generates an original, warm, royalty-free stereo soundtrack (44.1 kHz, 16-bit PCM WAV)
 * at 120 BPM in C major — tuned to harmonize with MercuryUI's C5/E5 tactile chime
 * and arranged around the 6 scenes of the 25.83s launch video.
 */

const SAMPLE_RATE = 44100;
const DURATION_SEC = 26.0;
const TOTAL_SAMPLES = Math.ceil(DURATION_SEC * SAMPLE_RATE);
const BPM = 120;
const BEAT = 60 / BPM; // 0.5s per beat, 2.0s per bar

const rootDir = path.resolve(import.meta.dirname, '..');
const outPath = path.join(rootDir, 'public', 'sfx', 'music.wav');
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const left = new Float32Array(TOTAL_SAMPLES);
const right = new Float32Array(TOTAL_SAMPLES);

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Add mono voice with constant-power stereo pan (-1 left .. +1 right)
function addStereo(startSample, samples, pan = 0, gain = 1) {
  const angle = (pan + 1) * (Math.PI / 4);
  const gL = Math.cos(angle) * gain;
  const gR = Math.sin(angle) * gain;
  const len = samples.length;
  for (let i = 0; i < len; i++) {
    const idx = startSample + i;
    if (idx < 0 || idx >= TOTAL_SAMPLES) continue;
    const s = samples[i];
    left[idx] += s * gL;
    right[idx] += s * gR;
  }
}

// Warm Rhodes / Electric Piano voice (fundamental + soft bell tine + gentle tremolo)
function renderRhodesNote(midi, durationSec, velocity = 0.22) {
  const freq = midiToFreq(midi);
  const count = Math.ceil((durationSec + 0.6) * SAMPLE_RATE);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.012);
    const release = t > durationSec ? Math.exp(-(t - durationSec) * 6.5) : 1;
    const decay = Math.exp(-t * 1.15);
    const tineDecay = Math.exp(-t * 14);
    const trem = 0.94 + 0.06 * Math.sin(2 * Math.PI * 3.5 * t);

    const w1 = Math.sin(2 * Math.PI * freq * t);
    const w2 = 0.22 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 2.5);
    const w3 = 0.07 * Math.sin(2 * Math.PI * freq * 3 * t) * Math.exp(-t * 4.5);
    const tine = 0.14 * Math.sin(2 * Math.PI * freq * 6 * t) * tineDecay;

    out[i] = (w1 + w2 + w3 + tine) * attack * decay * release * trem * velocity;
  }
  return out;
}

// Warm wooden marimba / kalimba pluck
function renderPluck(midi, velocity = 0.18) {
  const freq = midiToFreq(midi);
  const dur = 0.42;
  const count = Math.ceil(dur * SAMPLE_RATE);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.003);
    const env = Math.exp(-t * 9.5);
    const overtoneEnv = Math.exp(-t * 28);
    // Marimba 4th harmonic resonance + clean fundamental
    const body = Math.sin(2 * Math.PI * freq * t);
    const wood = 0.24 * Math.sin(2 * Math.PI * freq * 4 * t) * overtoneEnv;
    const click = 0.08 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 18);
    out[i] = (body + wood + click) * attack * env * velocity;
  }
  return out;
}

// Round warm sub-bass (clean sine + subtle 2nd harmonic warmth)
function renderBass(midi, durationSec, velocity = 0.28) {
  const freq = midiToFreq(midi);
  const count = Math.ceil((durationSec + 0.15) * SAMPLE_RATE);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.015);
    const release = t > durationSec ? Math.exp(-(t - durationSec) * 18) : 1;
    const sustain = 0.72 + 0.28 * Math.exp(-t * 3.5);
    const w1 = Math.sin(2 * Math.PI * freq * t);
    const w2 = 0.16 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 2.2);
    out[i] = (w1 + w2) * attack * sustain * release * velocity;
  }
  return out;
}

// Soft deep muted kick (Linear/Apple-style soft thump)
function renderKick(velocity = 0.34) {
  const dur = 0.19;
  const count = Math.ceil(dur * SAMPLE_RATE);
  const out = new Float32Array(count);
  let phase = 0;
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 46 + 98 * Math.exp(-t * 34);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.min(1, t / 0.003) * Math.exp(-t * 17);
    out[i] = Math.sin(phase) * env * velocity;
  }
  return out;
}

// Soft brushed shaker / micro hi-hat
let rng = 424242;
function nextNoise() {
  rng = (rng * 16807) % 2147483647;
  return (rng / 2147483647) * 2 - 1;
}

function renderShaker(velocity = 0.055, lengthSec = 0.045) {
  const count = Math.ceil(lengthSec * SAMPLE_RATE);
  const out = new Float32Array(count);
  let prev = 0;
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const n = nextNoise();
    // High-pass filtered soft noise
    const hp = n - prev * 0.86;
    prev = n;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 68);
    out[i] = hp * env * velocity;
  }
  return out;
}

// Crisp wooden rim / finger snap on beats 2 & 4
function renderRim(velocity = 0.14) {
  const dur = 0.055;
  const count = Math.ceil(dur * SAMPLE_RATE);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.min(1, t / 0.0015) * Math.exp(-t * 65);
    const tone =
      0.65 * Math.sin(2 * Math.PI * 1120 * t) +
      0.35 * Math.sin(2 * Math.PI * 1840 * t) +
      0.22 * nextNoise() * Math.exp(-t * 110);
    out[i] = tone * env * velocity;
  }
  return out;
}

// Warm sustained pad chord (very gentle shimmer underneath)
function addPadChord(startSec, durationSec, midis, velocity = 0.055) {
  const start = Math.round(startSec * SAMPLE_RATE);
  const count = Math.ceil((durationSec + 0.8) * SAMPLE_RATE);
  midis.forEach((m, idx) => {
    const freq = midiToFreq(m);
    const buf = new Float32Array(count);
    const detune = (idx % 2 === 0 ? 1 : -1) * 0.0018;
    for (let i = 0; i < count; i++) {
      const t = i / SAMPLE_RATE;
      const att = Math.min(1, t / 0.45);
      const rel = t > durationSec ? Math.exp(-(t - durationSec) * 3.0) : 1;
      const s =
        Math.sin(2 * Math.PI * freq * (1 + detune) * t) * 0.75 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.12;
      buf[i] = s * att * rel * velocity;
    }
    const pan = ((idx / Math.max(1, midis.length - 1)) - 0.5) * 0.85;
    addStereo(start, buf, pan, 1);
  });
}

// Chord progression (1 bar = 2.0s; 13 bars = 26.0s)
// Carefully aligned to scene timing:
// Bars 0–1   (0.0–4.0s):  Scene 1 Opener -> airy Cmaj9 -> Fmaj9
// Bars 2–4   (4.0–10.0s): Scene 2 Tactile Controls -> groovy Cmaj9 -> Am9 -> Fmaj7/G6
// Bars 5–6   (10.0–14.0s):Scene 3 Materials + Light->Dark wipe (~10.7s) -> Dm9 -> Am9 (moodier dark reveal!)
// Bars 7–9   (14.0–20.0s):Scene 4 Meridian World Clock -> expansive Fmaj9 -> G6 -> Cmaj9
// Bars 10–11 (20.0–24.0s):Scene 5 Code -> UI -> stripped-back Am9 -> Fmaj9/G6
// Bar 12     (24.0–26.0s):Scene 6 Outro -> warm ringing Cmaj9 resolution!
const BARS = [
  { bass: 48, chord: [60, 64, 67, 71, 74], arp: [72, 76, 79, 83, 79, 76], mode: 'intro' },   // Bar 0: Cmaj9
  { bass: 41, chord: [60, 64, 65, 69, 72], arp: [72, 76, 77, 81, 77, 76], mode: 'intro2' },  // Bar 1: Fmaj7
  { bass: 48, chord: [60, 64, 67, 71, 74], arp: [72, 74, 76, 79, 83, 79, 76, 74], mode: 'groove' }, // Bar 2: Cmaj9
  { bass: 45, chord: [60, 64, 67, 71, 74], arp: [76, 79, 83, 84, 83, 79, 76, 72], mode: 'groove' }, // Bar 3: Am11
  { bass: 41, chord: [60, 64, 65, 69, 74], arp: [74, 76, 79, 81, 84, 81, 79, 76], mode: 'groove' }, // Bar 4: Fmaj9
  { bass: 43, chord: [59, 62, 64, 67, 74], arp: [74, 76, 79, 83, 86, 83, 79, 76], mode: 'lift' },   // Bar 5: G6/9 (dark flip!)
  { bass: 45, chord: [60, 64, 67, 71, 74], arp: [72, 76, 79, 81, 83, 79, 76, 72], mode: 'dark' },   // Bar 6: Am9 (dark mode)
  { bass: 41, chord: [60, 64, 65, 69, 72], arp: [72, 76, 77, 81, 84, 81, 77, 76], mode: 'clock' },  // Bar 7: Fmaj7
  { bass: 43, chord: [59, 62, 64, 67, 71], arp: [74, 76, 79, 83, 86, 83, 79, 74], mode: 'clock' },  // Bar 8: G6
  { bass: 48, chord: [60, 64, 67, 71, 74], arp: [76, 79, 83, 84, 86, 84, 83, 79], mode: 'clock' },  // Bar 9: Cmaj9
  { bass: 45, chord: [60, 64, 67, 71],     arp: [72, 76, 79, 83], mode: 'code' },                   // Bar 10: Am7 (clean)
  { bass: 41, chord: [60, 64, 67, 74],     arp: [74, 76, 79, 84], mode: 'code' },                   // Bar 11: F6/9 -> G
  { bass: 48, chord: [60, 64, 67, 71, 74], arp: [72, 76, 79, 84], mode: 'outro' },                  // Bar 12: Cmaj9 resolve
];

BARS.forEach((bar, barIdx) => {
  const barStart = barIdx * 4 * BEAT;

  // 1. Warm ambient pad underneath
  addPadChord(barStart, 4 * BEAT, bar.chord.slice(0, 4), bar.mode === 'outro' ? 0.065 : 0.045);

  // 2. Electric piano Rhodes hits
  const hitBeats = bar.mode === 'outro' ? [0] : bar.mode === 'code' ? [0, 2.5] : [0, 1.5, 3];
  hitBeats.forEach((b, hIdx) => {
    const t = barStart + b * BEAT;
    const dur = bar.mode === 'outro' ? 2.2 : hIdx === 0 ? 1.1 : 0.65;
    const vel = bar.mode === 'outro' ? 0.14 : hIdx === 0 ? 0.115 : 0.075;
    bar.chord.forEach((note, nIdx) => {
      // Subtle human strum (10ms per voice)
      const strumOffset = Math.round((t + nIdx * 0.01) * SAMPLE_RATE);
      const pan = ((nIdx / Math.max(1, bar.chord.length - 1)) - 0.5) * 0.7;
      addStereo(strumOffset, renderRhodesNote(note, dur, vel), pan, 1);
    });
  });

  // 3. Round warm sub-bass
  const bassSteps =
    bar.mode === 'intro'
      ? [{ b: 0, dur: 1.8, v: 0.18 }]
      : bar.mode === 'outro'
        ? [{ b: 0, dur: 2.0, v: 0.22 }]
        : bar.mode === 'code'
          ? [{ b: 0, dur: 1.2, v: 0.22 }, { b: 2.5, dur: 0.7, v: 0.18 }]
          : [
              { b: 0, dur: 0.65, v: 0.28 },
              { b: 1.5, dur: 0.45, v: 0.22 },
              { b: 2.5, dur: 0.55, v: 0.24 },
              { b: 3.5, dur: 0.25, v: 0.17 },
            ];
  for (const bs of bassSteps) {
    addStereo(Math.round((barStart + bs.b * BEAT) * SAMPLE_RATE), renderBass(bar.bass, bs.dur, bs.v), 0, 1);
  }

  // 4. Tactile marimba / kalimba arpeggio (gentle stereo bounce)
  if (bar.mode !== 'outro') {
    const stepLen = bar.mode === 'code' || bar.mode === 'intro' ? 1.0 : 0.5;
    const numSteps = Math.floor(4 / stepLen);
    for (let s = 0; s < numSteps; s++) {
      // Skip occasional step for breathing room
      if (bar.mode === 'intro' && s === 0) continue;
      const note = bar.arp[s % bar.arp.length];
      const t = barStart + s * stepLen * BEAT;
      const pan = Math.sin(s * 1.1 + barIdx) * 0.55;
      const vel = (s % 2 === 0 ? 0.13 : 0.09) * (bar.mode === 'clock' ? 1.12 : 1);
      addStereo(Math.round(t * SAMPLE_RATE), renderPluck(note, vel), pan, 1);
    }
  } else {
    // Gentle ascending outro sparkle on Cmaj9
    [72, 76, 79, 84].forEach((note, idx) => {
      const t = barStart + idx * 0.18;
      addStereo(Math.round(t * SAMPLE_RATE), renderPluck(note, 0.11), (idx - 1.5) * 0.25, 1);
    });
  }

  // 5. Percussion (groove enters on bar 2, eases up on code & outro)
  const hasDrums = ['groove', 'lift', 'dark', 'clock'].includes(bar.mode);
  if (hasDrums) {
    // Soft kick on 1, 2.5, 3 (subtle modern bounce)
    [0, 2.0, 3.5].forEach((b, kIdx) => {
      addStereo(
        Math.round((barStart + b * BEAT) * SAMPLE_RATE),
        renderKick(kIdx === 2 ? 0.2 : 0.3),
        0,
        1,
      );
    });
    // Crisp wooden rim on beats 2 & 4
    [1, 3].forEach((b) => {
      addStereo(Math.round((barStart + b * BEAT) * SAMPLE_RATE), renderRim(0.11), 0.12, 1);
    });
    // Light 16th/8th brushed shaker
    for (let h = 0; h < 8; h++) {
      const accent = h % 2 === 1 ? 0.065 : 0.032;
      addStereo(
        Math.round((barStart + h * 0.5 * BEAT) * SAMPLE_RATE),
        renderShaker(accent),
        h % 2 === 0 ? -0.25 : 0.25,
        1,
      );
    }
  } else if (bar.mode === 'intro2' || bar.mode === 'code') {
    // Minimal pulse on beats 2 & 4
    [1, 3].forEach((b) => {
      addStereo(Math.round((barStart + b * BEAT) * SAMPLE_RATE), renderRim(0.075), 0.1, 1);
    });
  }
});

// Simple stereo multi-tap reverb + warm gentle low-pass + soft limiter
const revL = new Float32Array(TOTAL_SAMPLES);
const revR = new Float32Array(TOTAL_SAMPLES);
const tapsL = [
  { delay: Math.round(0.037 * SAMPLE_RATE), gain: 0.22 },
  { delay: Math.round(0.089 * SAMPLE_RATE), gain: 0.15 },
  { delay: Math.round(0.163 * SAMPLE_RATE), gain: 0.09 },
  { delay: Math.round(0.271 * SAMPLE_RATE), gain: 0.05 },
];
const tapsR = [
  { delay: Math.round(0.043 * SAMPLE_RATE), gain: 0.22 },
  { delay: Math.round(0.097 * SAMPLE_RATE), gain: 0.15 },
  { delay: Math.round(0.179 * SAMPLE_RATE), gain: 0.09 },
  { delay: Math.round(0.293 * SAMPLE_RATE), gain: 0.05 },
];

for (let i = 0; i < TOTAL_SAMPLES; i++) {
  let wetL = 0;
  let wetR = 0;
  for (const t of tapsL) if (i >= t.delay) wetL += left[i - t.delay] * t.gain;
  for (const t of tapsR) if (i >= t.delay) wetR += right[i - t.delay] * t.gain;
  revL[i] = left[i] + wetL * 0.65 + wetR * 0.25;
  revR[i] = right[i] + wetR * 0.65 + wetL * 0.25;
}

// Smooth master fade-in (0.25s) and fade-out (23.8s -> 25.8s) + soft saturation limiter
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const t = i / SAMPLE_RATE;
  const fadeIn = Math.min(1, t / 0.25);
  const fadeOut = t > 23.6 ? Math.max(0, 1 - (t - 23.6) / 2.2) : 1;
  const env = fadeIn * fadeOut * fadeOut;
  // Soft tanh warmth
  revL[i] = Math.tanh(revL[i] * 1.15) * env * 0.86;
  revR[i] = Math.tanh(revR[i] * 1.15) * env * 0.86;
}

// Write 16-bit stereo PCM WAV
const byteRate = SAMPLE_RATE * 2 * 2;
const dataSize = TOTAL_SAMPLES * 4;
const buf = Buffer.alloc(44 + dataSize);
buf.write('RIFF', 0);
buf.writeUInt32LE(36 + dataSize, 4);
buf.write('WAVE', 8);
buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // Stereo
buf.writeUInt32LE(SAMPLE_RATE, 24);
buf.writeUInt32LE(byteRate, 28);
buf.writeUInt16LE(4, 32); // blockAlign
buf.writeUInt16LE(16, 34); // bitsPerSample
buf.write('data', 36);
buf.writeUInt32LE(dataSize, 40);

for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const l = Math.max(-1, Math.min(1, revL[i]));
  const r = Math.max(-1, Math.min(1, revR[i]));
  buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
}

fs.writeFileSync(outPath, buf);
console.log(`Generated soundtrack: ${outPath} (${(buf.length / 1024 / 1024).toFixed(2)} MB)`);
