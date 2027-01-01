/**
 * MercuryUI Launch Film — 60-Second Beat-Locked Soundtrack Generator (124 BPM, 48 kHz stereo WAV)
 *
 * Driven directly by `src/timing/beatGrid.ts` (124 beats = 31 bars = 60.000 s = 2,880,000 samples).
 *
 * Arrangement:
 *   0–16     hook     : intimate Rhodes pulse + muted kick + deliberate tension swell (8→11.4) + tagline land (13.5)
 *   16–40    groove   : full warm electronic-tactile groove + rising 8-note arpeggio on 33..38.25 (LiquidRange)
 *   40–54    build    : material cascade chords (40–48) + accelerating snare roll & filter sweep (48–54)
 *   54–56    breath   : EXACT 2-beat TOTAL SILENCE (0.0 samples) for the solo dark-mode toggle click
 *   56–72    drop     : HARD DROP on beat 56 + expression-morph accents (60, 64) + sweep (68→72)
 *   72–86    flagship : stripped OrbitMenu groove (72–76) + Meridian match-cut drop (76) + celestial glide
 *   86–106   montage  : tight 4-beat-per-control groove across 5 Tactile Studio controls (86, 90, 94, 98, 102)
 *   106–119.5 payoff  : thins out under npm typing (kick drops at 112) + warm rising shimmer
 *   119.5–124 tail    : resonant Fmaj9 final chord on 119.5 + clean harmonic decay to 0 at 60.000 s
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BPM,
  DURATION_SECONDS,
  FPS,
  SCORE,
  SECONDS_PER_BEAT,
  beat,
} from '../src/timing/beatGrid.ts';
import { ARP_SEMITONES } from '../src/timing/layout.ts';

const SR = 48000;
const TOTAL_SAMPLES = Math.round(DURATION_SECONDS * SR); // 2,880,000
const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'public', 'audio');
mkdirSync(outDir, { recursive: true });

if (existsSync(join(outDir, 'track.wav'))) {
  console.log('[music] Note: public/audio/track.wav exists and will be preferred by mix-master.mjs.');
}

function makeRng(seed = 0x51a7c3d9) {
  let s = seed >>> 0;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}
const rand = makeRng(0x20261231);
const noise = () => rand() * 2 - 1;

const beatSec = (b) => b * SECONDS_PER_BEAT;
const beatSample = (b) => Math.round(beatSec(b) * SR);
const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

const dryL = new Float64Array(TOTAL_SAMPLES);
const dryR = new Float64Array(TOTAL_SAMPLES);
const busL = new Float64Array(TOTAL_SAMPLES);
const busR = new Float64Array(TOTAL_SAMPLES);
const verbInL = new Float64Array(TOTAL_SAMPLES);
const verbInR = new Float64Array(TOTAL_SAMPLES);

function addMono(L, R, idx, v, pan = 0) {
  if (idx < 0 || idx >= TOTAL_SAMPLES) return;
  const angle = (pan + 1) * 0.25 * Math.PI;
  L[idx] += v * Math.cos(angle);
  R[idx] += v * Math.sin(angle);
}

const kickBeats = [];
const markers = {
  bpm: BPM,
  fps: FPS,
  durationSeconds: DURATION_SECONDS,
  kicks: [],
  breath: { startBeat: SCORE.breathBeat, endBeat: SCORE.dropBeat, startFrame: beat(SCORE.breathBeat), endFrame: beat(SCORE.dropBeat) },
  drop: { beat: SCORE.dropBeat, frame: beat(SCORE.dropBeat) },
  arp: [],
  finalChord: { beat: SCORE.finalChordBeat, frame: beat(SCORE.finalChordBeat) },
};

function renderKick(b, gain = 0.85, punch = 1.0, bright = 1.0) {
  kickBeats.push(b);
  markers.kicks.push({ beat: b, frame: beat(b), sec: Number(beatSec(b).toFixed(4)) });
  const start = beatSample(b);
  const len = Math.floor(0.26 * SR);
  let phase = 0;
  for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    const f = 47 + 125 * punch * Math.exp(-t * 38);
    phase += (2 * Math.PI * f) / SR;
    const env = Math.min(1, t / 0.0025) * Math.exp(-t * 12.5);
    const body = Math.tanh(Math.sin(phase) * 1.45) * env;
    const click = Math.sin(2 * Math.PI * 1950 * t) * Math.exp(-t * 240) * 0.24 * bright;
    const sample = (body + click) * gain;
    dryL[start + i] += sample;
    dryR[start + i] += sample;
  }
}

function renderSnare(b, gain = 0.52, tight = 1.0, pan = 0) {
  const start = beatSample(b);
  const len = Math.floor(0.22 * SR);
  let lp = 0, hp = 0, prev = 0;
  for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    const envBody = Math.exp(-t * (22 * tight));
    const envNoise = Math.min(1, t / 0.002) * Math.exp(-t * (17 * tight));
    const f = 175 + 85 * Math.exp(-t * 50);
    const tone = Math.sin(2 * Math.PI * f * t) * envBody * 0.48;
    const n = noise();
    hp = 0.82 * (hp + n - prev); prev = n;
    lp += 0.34 * (hp - lp);
    const v = (tone + lp * envNoise * 0.85) * gain;
    addMono(busL, busR, start + i, v, pan);
    addMono(verbInL, verbInR, start + i, v * 0.22, pan);
  }
}

function renderRim(b, gain = 0.34, pan = 0.14) {
  const start = beatSample(b);
  const len = Math.floor(0.08 * SR);
  for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.001) * Math.exp(-t * 72);
    const v = (Math.sin(2 * Math.PI * 820 * t) * 0.55 + Math.sin(2 * Math.PI * 1680 * t) * 0.35 + noise() * 0.22 * Math.exp(-t * 140)) * env * gain;
    addMono(busL, busR, start + i, v, pan);
    addMono(verbInL, verbInR, start + i, v * 0.15, -pan);
  }
}

function renderHat(b, gain = 0.18, open = false, pan = -0.18) {
  const start = beatSample(b);
  const len = Math.floor((open ? 0.19 : 0.065) * SR);
  let hp1 = 0, hp2 = 0, prev1 = 0, prev2 = 0, lp = 0;
  for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.0012) * Math.exp(-t * (open ? 16 : 62));
    const m = Math.sin(2 * Math.PI * 6320 * t) * 0.22 + Math.sin(2 * Math.PI * 8740 * t) * 0.18 + noise() * 0.7;
    hp1 = 0.88 * (hp1 + m - prev1); prev1 = m;
    hp2 = 0.85 * (hp2 + hp1 - prev2); prev2 = hp1;
    lp += 0.52 * (hp2 - lp);
    addMono(busL, busR, start + i, lp * env * gain, pan);
  }
}

function renderCrash(b, gain = 0.28) {
  const start = beatSample(b);
  const len = Math.floor(1.4 * SR);
  let hp = 0, prev = 0, lp = 0;
  for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    const env = Math.min(1, t / 0.006) * Math.exp(-t * 2.5);
    const n = noise() * 0.85 + Math.sin(2 * Math.PI * 4120 * t) * 0.15;
    hp = 0.86 * (hp + n - prev); prev = n;
    lp += 0.45 * (hp - lp);
    const v = lp * env * gain;
    busL[start + i] += v * 0.72;
    busR[start + i] += v * 0.68;
    verbInL[start + i] += v * 0.4;
    verbInR[start + i] += v * 0.4;
  }
}

function renderRhodesChord(b, midiNotes, durBeats, gain = 0.28, bright = 1.0, verbSend = 0.35) {
  const start = beatSample(b);
  const dur = durBeats * SECONDS_PER_BEAT;
  const len = Math.floor((dur + 0.55) * SR);
  for (let nIdx = 0; nIdx < midiNotes.length; nIdx++) {
    const f = midiToHz(midiNotes[nIdx]);
    const pan = (nIdx / Math.max(1, midiNotes.length - 1) - 0.5) * 0.55;
    const detune = 1 + (nIdx - 1.5) * 0.0007;
    for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
      const t = i / SR;
      const att = Math.min(1, t / 0.008);
      const rel = t < dur ? Math.exp(-t * 1.25) : Math.exp(-dur * 1.25) * Math.exp(-(t - dur) * 7.2);
      const modIdx = 0.9 * bright * Math.exp(-t * 9.5);
      const tine = Math.sin(2 * Math.PI * f * detune * t + modIdx * Math.sin(2 * Math.PI * f * 2 * t));
      const bell = Math.sin(2 * Math.PI * f * 4 * t) * 0.14 * bright * Math.exp(-t * 18);
      const warm = Math.sin(2 * Math.PI * f * 0.5 * t) * 0.12;
      const trem = 1 + 0.04 * Math.sin(2 * Math.PI * 4.13 * t + nIdx);
      const v = (tine + bell + warm) * att * rel * trem * (gain / Math.sqrt(midiNotes.length));
      addMono(busL, busR, start + i, v, pan);
      addMono(verbInL, verbInR, start + i, v * verbSend, -pan);
    }
  }
}

function renderBassNote(b, midi, durBeats, gain = 0.38, drive = 1.15) {
  const start = beatSample(b);
  const dur = durBeats * SECONDS_PER_BEAT;
  const len = Math.floor((dur + 0.08) * SR);
  const f = midiToHz(midi);
  let lp = 0;
  for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    const att = Math.min(1, t / 0.006);
    const rel = t < dur ? 1 : Math.exp(-(t - dur) * 30);
    const raw = Math.sin(2 * Math.PI * f * t) * 0.78 + Math.sin(2 * Math.PI * f * 2 * t) * 0.28 + Math.sin(2 * Math.PI * f * 3 * t) * 0.1;
    const cut = 0.08 + 0.12 * Math.exp(-t * 8);
    lp += cut * (raw - lp);
    const v = Math.tanh(lp * drive) * att * rel * gain;
    busL[start + i] += v;
    busR[start + i] += v;
  }
}

function renderArpNote(b, midi, gain = 0.26, pan = 0) {
  markers.arp.push({ beat: b, frame: beat(b), midi });
  const start = beatSample(b);
  const len = Math.floor(0.42 * SR);
  const f = midiToHz(midi);
  for (let i = 0; i < len && start + i < TOTAL_SAMPLES; i++) {
    const t = i / SR;
    const att = Math.min(1, t / 0.003);
    const env = att * Math.exp(-t * 7.2);
    const fm = Math.sin(2 * Math.PI * f * t + 1.2 * Math.exp(-t * 16) * Math.sin(2 * Math.PI * f * 2 * t));
    const shimmer = Math.sin(2 * Math.PI * f * 3 * t) * 0.16 * Math.exp(-t * 14);
    const v = (fm + shimmer) * env * gain;
    addMono(busL, busR, start + i, v, pan);
    addMono(verbInL, verbInR, start + i, v * 0.42, -pan);
  }
}

function renderRiser(fromBeat, toBeat, gain = 0.22, fStart = 280, fEnd = 4200, pitchStart = 220, pitchEnd = 660) {
  const s0 = beatSample(fromBeat);
  const s1 = beatSample(toBeat);
  const len = s1 - s0;
  let lp = 0, hp = 0, prev = 0, ph = 0;
  for (let i = 0; i < len && s0 + i < TOTAL_SAMPLES; i++) {
    const p = i / len;
    const env = Math.pow(p, 1.8) * Math.min(1, (len - i) / (0.004 * SR));
    const cutoff = fStart * Math.pow(fEnd / fStart, p);
    const alpha = Math.min(0.85, (2 * Math.PI * cutoff) / SR);
    const n = noise();
    hp = 0.92 * (hp + n - prev); prev = n;
    lp += alpha * (hp - lp);
    const freq = pitchStart * Math.pow(pitchEnd / pitchStart, p);
    ph += (2 * Math.PI * freq) / SR;
    const tone = Math.sin(ph) * 0.35 + Math.sin(ph * 2) * 0.12;
    const v = (lp * 0.8 + tone * 0.35) * env * gain;
    busL[s0 + i] += v * (0.65 + 0.15 * Math.sin(p * 12));
    busR[s0 + i] += v * (0.65 - 0.15 * Math.sin(p * 12));
    verbInL[s0 + i] += v * 0.25;
    verbInR[s0 + i] += v * 0.25;
  }
}

function renderPad(fromBeat, toBeat, midiNotes, gain = 0.14, attackSec = 0.2, releaseSec = 0.35) {
  const s0 = beatSample(fromBeat);
  const s1 = beatSample(toBeat);
  const relSamples = Math.floor(releaseSec * SR);
  const total = s1 - s0 + relSamples;
  for (let idx = 0; idx < midiNotes.length; idx++) {
    const f = midiToHz(midiNotes[idx]);
    const pan = (idx / Math.max(1, midiNotes.length - 1) - 0.5) * 0.7;
    for (let i = 0; i < total && s0 + i < TOTAL_SAMPLES; i++) {
      const t = i / SR;
      const att = Math.min(1, t / attackSec);
      const rel = s0 + i < s1 ? 1 : Math.max(0, 1 - (s0 + i - s1) / relSamples);
      const env = att * rel * rel;
      const v = (Math.sin(2 * Math.PI * f * t) * 0.65 + Math.sin(2 * Math.PI * f * 1.003 * t + 1.1) * 0.35 + Math.sin(2 * Math.PI * f * 2 * t) * 0.08) * env * (gain / Math.sqrt(midiNotes.length));
      addMono(busL, busR, s0 + i, v, pan);
      addMono(verbInL, verbInR, s0 + i, v * 0.45, -pan);
    }
  }
}

/* ─────────────────────────── Composition (124 Beats = 60.000 s) ─────────────────────────── */
const CHORDS = [
  { notes: [57, 60, 64, 67, 71], bass: 45 }, // Am9
  { notes: [53, 57, 60, 64, 67], bass: 41 }, // Fmaj9
  { notes: [55, 60, 64, 67, 74], bass: 48 }, // Cmaj9
  { notes: [55, 59, 62, 64, 69], bass: 43 }, // G6/9
];
const chordForBar = (barIdx) => CHORDS[barIdx % 4];

// ── 1. HOOK (beats 0..16) ──
renderRhodesChord(0, CHORDS[0].notes, 3.6, 0.28, 0.65, 0.38);
renderRhodesChord(4, CHORDS[1].notes, 3.6, 0.26, 0.72, 0.38);
renderRhodesChord(8, CHORDS[2].notes, 3.4, 0.28, 0.80, 0.38);
renderRhodesChord(12, CHORDS[3].notes, 1.5, 0.26, 0.9, 0.38);
renderRhodesChord(13.5, CHORDS[0].notes, 2.4, 0.36, 1.05, 0.44);
for (let b = 0; b < 8; b += 2) {
  renderKick(b, 0.56, 0.68, 0.48);
  renderHat(b + 1, 0.12, false, b % 4 ? 0.18 : -0.18);
  renderRim(b + 1, 0.20, b % 4 ? -0.14 : 0.14);
}
renderBassNote(0, 45, 3.8, 0.24, 1.0);
renderBassNote(4, 41, 3.8, 0.26, 1.0);
renderBassNote(8, 48, 3.4, 0.28, 1.0);
// Deliberate elastic tension swell during orb pull (8 -> 11.4)
renderRiser(8, 11.4, 0.20, 300, 2700, 220, 440);
renderKick(12, 0.78, 0.92, 0.82);
renderRim(12, 0.26, 0);
// Beat 13.5 ("Hold the interface." lands)
renderKick(13.5, 0.86, 1.0, 0.95);
renderSnare(13.5, 0.38, 0.9, 0);
renderBassNote(13.5, 45, 2.2, 0.34, 1.1);

// ── 2. GROOVE (beats 16..40) ──
for (let b = 16; b < 40; b++) {
  const barIdx = Math.floor(b / 4);
  const inBar = b % 4;
  const ch = chordForBar(barIdx);
  renderKick(b, 0.85, 1.0, 0.94);
  if (inBar === 1 || inBar === 3) renderSnare(b, 0.45, 1.05, 0);
  renderHat(b + 0.5, 0.16, inBar === 3, inBar % 2 ? 0.22 : -0.22);
  renderHat(b + 0.25, 0.06, false, -0.14);
  renderHat(b + 0.75, 0.075, false, 0.16);
  if (inBar === 0) {
    renderRhodesChord(b, ch.notes, 1.6, 0.31, 0.92, 0.32);
    renderRhodesChord(b + 1.5, ch.notes, 1.0, 0.23, 0.84, 0.28);
    renderRhodesChord(b + 2.5, ch.notes, 1.2, 0.25, 0.88, 0.30);
    renderBassNote(b, ch.bass, 1.4, 0.37, 1.14);
    renderBassNote(b + 1.5, ch.bass, 0.9, 0.33, 1.14);
    renderBassNote(b + 2.5, ch.bass + 7, 0.75, 0.29, 1.1);
    renderBassNote(b + 3.5, ch.bass + 5, 0.45, 0.27, 1.1);
  }
  if (inBar === 2) renderRim(b + 0.75, 0.22, 0.2);
}
// Rising 8-note synth arpeggio synced 1:1 to LiquidRange scrub (33.0, 33.75, ..., 38.25)
ARP_SEMITONES.forEach((semi, i) => {
  const b = SCORE.arpStart + i * SCORE.arpStep;
  const pan = -0.35 + (i / (ARP_SEMITONES.length - 1)) * 0.7;
  renderArpNote(b, 69 + semi, 0.29 + i * 0.012, pan);
});

// ── 3. BUILD (beats 40..54) ──
renderPad(40, 53.95, [57, 64, 67, 71], 0.16, 0.3, 0.04);
for (let b = 40; b < 54; b++) {
  const barIdx = Math.floor(b / 4);
  const inBar = b % 4;
  const ch = chordForBar(barIdx);
  if (b < 52) {
    renderKick(b, 0.82 - (b >= 48 ? (b - 47) * 0.06 : 0), 0.95, 0.9);
    renderHat(b + 0.5, 0.15, false, b % 2 ? 0.2 : -0.2);
  }
  if (inBar === 0 && b < 52) {
    renderRhodesChord(b, ch.notes, 2.2, 0.30, 1.0, 0.35);
    renderBassNote(b, ch.bass, 2.2, 0.34, 1.15);
  }
  if (inBar === 2 && b < 52) {
    renderRhodesChord(b, ch.notes, 1.6, 0.26, 1.08, 0.35);
    renderBassNote(b, ch.bass, 1.6, 0.30, 1.15);
  }
}
// Accelerating snare roll into the 2-beat breath (50..54)
for (let b = 50; b < 52; b += 0.5) renderSnare(b, 0.30 + (b - 50) * 0.06, 1.2);
for (let b = 52; b < 53; b += 0.25) renderSnare(b, 0.40 + (b - 52) * 0.08, 1.45);
for (let b = 53; b < 53.92; b += 0.125) renderSnare(b, 0.46 + (b - 53) * 0.12, 1.75);
renderRiser(48, 53.96, 0.30, 260, 6400, 220, 880);

// ── 4. BREATH (beats 54..56) — strictly ZERO enforced after reverb! ──

// ── 5. DROP (beats 56..72) ──
renderCrash(56, 0.34);
renderPad(56, 72, [57, 60, 64, 71, 76], 0.16, 0.08, 0.35);
for (let b = 56; b < 72; b++) {
  const barIdx = Math.floor(b / 4);
  const inBar = b % 4;
  const ch = chordForBar(barIdx);
  renderKick(b, 0.96, 1.12, 1.1);
  if (inBar === 1 || inBar === 3) renderSnare(b, 0.55, 1.0, 0);
  renderHat(b + 0.5, 0.20, inBar === 3, inBar % 2 ? 0.24 : -0.24);
  renderHat(b + 0.25, 0.085, false, -0.18);
  renderHat(b + 0.75, 0.095, false, 0.18);
  if (inBar === 0) {
    renderRhodesChord(b, ch.notes, 1.5, 0.37, 1.24, 0.38);
    renderRhodesChord(b + 1.5, ch.notes, 0.95, 0.29, 1.15, 0.32);
    renderRhodesChord(b + 2.5, ch.notes, 1.3, 0.31, 1.2, 0.35);
    renderBassNote(b, ch.bass - 12, 1.4, 0.43, 1.24);
    renderBassNote(b + 1.5, ch.bass, 0.9, 0.39, 1.2);
    renderBassNote(b + 2.5, ch.bass - 12, 0.95, 0.41, 1.24);
    renderBassNote(b + 3.5, ch.bass + 7, 0.45, 0.33, 1.18);
  }
}
// Expression-level accents on beats 60 (expressive) and 64 (experimental)
renderArpNote(60, 81, 0.28, -0.25);
renderArpNote(64, 84, 0.30, 0.25);
renderRiser(68, 72, 0.23, 320, 4800, 330, 660);

// ── 6. FLAGSHIP (beats 72..86) ──
// 72..76: stripped orbit groove (no kick)
renderRhodesChord(72, CHORDS[0].notes, 3.6, 0.30, 0.92, 0.42);
renderPad(72, 86, [53, 60, 64, 69], 0.15, 0.18, 0.3);
for (let b = 72; b < 76; b++) {
  renderHat(b + 0.5, 0.14, false, b % 2 ? 0.2 : -0.2);
  renderRim(b + 0.75, 0.20, -0.18);
}
// 76..86: kick returns hard on Meridian match cut + celestial glide arp
renderCrash(76, 0.24);
for (let b = 76; b < 86; b++) {
  const ch = chordForBar(Math.floor((b - 76) / 2) + 1);
  renderKick(b, 0.89, 1.05, 1.0);
  if (b % 2 === 1) renderSnare(b, 0.47, 1.05, 0);
  renderHat(b + 0.5, 0.18, b % 4 === 3, b % 2 ? 0.2 : -0.2);
  if ((b - 76) % 4 === 0) {
    renderRhodesChord(b, ch.notes, 3.2, 0.33, 1.1, 0.38);
    renderBassNote(b, ch.bass, 1.8, 0.37, 1.15);
    renderBassNote(b + 2, ch.bass + 7, 1.6, 0.33, 1.12);
  }
}
[69, 72, 76, 79, 81, 84, 81, 79, 76, 72, 69, 72].forEach((m, i) => {
  renderArpNote(77.5 + i * 0.625, m, 0.19, -0.3 + (i / 11) * 0.6);
});

// ── 7. MONTAGE (beats 86..106 — 5 controls × 4 beats each) ──
for (let b = 86; b < 106; b++) {
  const slot = Math.floor((b - 86) / 4);
  const inSlot = (b - 86) % 4;
  const ch = chordForBar(slot);
  renderKick(b, 0.93, 1.08, 1.04);
  if (inSlot === 1 || inSlot === 3) renderSnare(b, 0.55, 1.04, 0);
  renderHat(b + 0.25, 0.085, false, -0.18);
  renderHat(b + 0.5, 0.19, inSlot === 3, 0.22);
  renderHat(b + 0.75, 0.10, false, -0.15);
  if (inSlot === 0) {
    renderRhodesChord(b, ch.notes, 1.6, 0.34, 1.2, 0.32);
    renderRhodesChord(b + 2, ch.notes, 1.6, 0.28, 1.14, 0.30);
    renderBassNote(b, ch.bass - (slot >= 2 ? 12 : 0), 1.4, 0.39, 1.2);
    renderBassNote(b + 1.5, ch.bass, 0.9, 0.35, 1.18);
    renderBassNote(b + 2.5, ch.bass + 7, 1.1, 0.35, 1.16);
  }
}
renderSnare(105.5, 0.44, 1.35, -0.12);
renderSnare(105.75, 0.50, 1.5, 0.12);

// ── 8. PAYOFF (beats 106..119.5) ──
renderPad(106, 119.5, [53, 57, 60, 64, 69], 0.15, 0.25, 0.3);
for (let b = 106; b < 119; b++) {
  const ch = chordForBar(Math.floor((b - 106) / 4));
  if (b < 112) renderKick(b, 0.72, 0.85, 0.72);
  renderHat(b + 0.5, 0.12, false, b % 2 ? 0.16 : -0.16);
  if ((b - 106) % 4 === 0) {
    renderRhodesChord(b, ch.notes, 3.2, 0.28, 0.86, 0.40);
    renderBassNote(b, ch.bass, 3.0, 0.29, 1.05);
  }
}
// Gentle rising shimmer under JSX snippet & 237-component collapse
[69, 72, 76, 79, 81, 84, 88].forEach((m, i) =>
  renderArpNote(114.0 + i * 0.75, m, 0.17 + i * 0.015, -0.28 + i * 0.09),
);

// ── 9. FINAL CHORD & HARMONIC TAIL (beats 119.5..124) ──
renderKick(119.5, 0.78, 0.82, 0.68);
renderBassNote(119.5, 41, 3.2, 0.34, 1.0); // Warm F2
renderRhodesChord(119.5, [53, 57, 60, 64, 67, 72, 76], 3.4, 0.42, 0.96, 0.58); // Big warm Fmaj9
renderPad(119.5, 122.2, [53, 60, 64, 69, 76], 0.20, 0.06, 1.3);
renderArpNote(119.5, 84, 0.22, -0.3);
renderArpNote(119.5, 88, 0.20, 0.3);

/* ─────────────────────────── Sidechain Pump & Stereo Reverb ─────────────────────────── */
const sidechain = new Float64Array(TOTAL_SAMPLES);
sidechain.fill(1.0);
for (const kb of kickBeats) {
  const s0 = beatSample(kb);
  const attLen = Math.floor(0.004 * SR);
  const relLen = Math.floor(0.14 * SR);
  for (let i = 0; i < attLen + relLen && s0 + i < TOTAL_SAMPLES; i++) {
    const duck = i < attLen
      ? 1 - 0.44 * (i / attLen)
      : 0.56 + 0.44 * (1 - Math.exp(-((i - attLen) / relLen) * 4.2));
    if (duck < sidechain[s0 + i]) sidechain[s0 + i] = duck;
  }
}

function applyReverb(inL, inR) {
  const outL = new Float64Array(TOTAL_SAMPLES);
  const outR = new Float64Array(TOTAL_SAMPLES);
  const combDelaysL = [1557, 1617, 1491, 1422];
  const combDelaysR = [1580, 1640, 1514, 1445];
  const apDelaysL = [225, 556];
  const apDelaysR = [248, 579];
  const runChannel = (inp, out, cDel, aDel) => {
    const cBufs = cDel.map((d) => new Float64Array(d));
    const cIdx = cDel.map(() => 0);
    const cLp = cDel.map(() => 0);
    const aBufs = aDel.map((d) => new Float64Array(d));
    const aIdx = aDel.map(() => 0);
    for (let i = 0; i < TOTAL_SAMPLES; i++) {
      const x = inp[i];
      let sum = 0;
      for (let c = 0; c < cDel.length; c++) {
        const idx = cIdx[c];
        const y = cBufs[c][idx];
        cLp[c] = y * 0.64 + cLp[c] * 0.36;
        cBufs[c][idx] = x + cLp[c] * 0.78;
        cIdx[c] = (idx + 1) % cDel[c];
        sum += y;
      }
      let sig = sum * 0.25;
      for (let a = 0; a < aDel.length; a++) {
        const idx = aIdx[a];
        const bufOut = aBufs[a][idx];
        aBufs[a][idx] = sig + bufOut * 0.5;
        sig = bufOut - sig * 0.5;
        aIdx[a] = (idx + 1) % aDel[a];
      }
      out[i] = sig;
    }
  };
  runChannel(inL, outL, combDelaysL, apDelaysL);
  runChannel(inR, outR, combDelaysR, apDelaysR);
  return { outL, outR };
}

const { outL: revL, outR: revR } = applyReverb(verbInL, verbInR);

const mixL = new Float64Array(TOTAL_SAMPLES);
const mixR = new Float64Array(TOTAL_SAMPLES);
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const sc = sidechain[i];
  mixL[i] = dryL[i] + (busL[i] + revL[i] * 0.42) * sc;
  mixR[i] = dryR[i] + (busR[i] + revR[i] * 0.42) * sc;
}

// Enforce EXACT 2-beat breath silence [beat(54), beat(56))
const breathStart = beatSample(SCORE.breathBeat);
const breathEnd = beatSample(SCORE.dropBeat);
const preFade = Math.floor(0.004 * SR);
for (let i = 0; i < preFade; i++) {
  const g = 1 - i / preFade;
  const idx = breathStart - preFade + i;
  if (idx >= 0) {
    mixL[idx] *= g;
    mixR[idx] *= g;
  }
}
for (let i = breathStart; i < breathEnd; i++) {
  mixL[i] = 0;
  mixR[i] = 0;
}

// Clean 150 ms fade to true zero at sample 2,879,999
const endFade = Math.floor(0.15 * SR);
for (let i = 0; i < endFade; i++) {
  const g = Math.cos((i / endFade) * Math.PI * 0.5);
  const idx = TOTAL_SAMPLES - endFade + i;
  mixL[idx] *= g * g;
  mixR[idx] *= g * g;
}
mixL[TOTAL_SAMPLES - 1] = 0;
mixR[TOTAL_SAMPLES - 1] = 0;

let peak = 0;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  mixL[i] = Math.tanh(mixL[i] * 0.92) / 0.92;
  mixR[i] = Math.tanh(mixR[i] * 0.92) / 0.92;
  const a = Math.max(Math.abs(mixL[i]), Math.abs(mixR[i]));
  if (a > peak) peak = a;
}
const targetPeak = Math.pow(10, -3.0 / 20);
const normGain = peak > 0 ? targetPeak / peak : 1;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  mixL[i] *= normGain;
  mixR[i] *= normGain;
}

function writeWav16(filePath, L, R) {
  const n = L.length;
  const dataBytes = n * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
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
  buf.writeUInt32LE(dataBytes, 40);
  let off = 44;
  for (let i = 0; i < n; i++) {
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), off);
    buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), off + 2);
    off += 4;
  }
  writeFileSync(filePath, buf);
}

const outWav = join(outDir, 'music-generated.wav');
writeWav16(outWav, mixL, mixR);
writeFileSync(join(outDir, 'music-markers.json'), JSON.stringify(markers, null, 2));

let breathMax = 0;
for (let i = breathStart; i < breathEnd; i++) {
  breathMax = Math.max(breathMax, Math.abs(mixL[i]), Math.abs(mixR[i]));
}
console.log(`[music] wrote ${outWav} (${TOTAL_SAMPLES} samples, ${(TOTAL_SAMPLES / SR).toFixed(3)}s) | breathMax=${breathMax} | kicks=${kickBeats.length}`);
