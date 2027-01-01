import fs from 'node:fs';
import path from 'node:path';

const SAMPLE_RATE = 44100;
const rootDir = path.resolve(import.meta.dirname, '..');
const sfxDir = path.join(rootDir, 'public', 'sfx');
fs.mkdirSync(sfxDir, { recursive: true });

// Copy Mercury logo into public/
const logoSrc = path.resolve(rootDir, '..', 'assets', 'Mercury.png');
const logoDst = path.join(rootDir, 'public', 'mercury-logo.png');
if (fs.existsSync(logoSrc)) {
  fs.copyFileSync(logoSrc, logoDst);
}

function writeWav(filePath, samples) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20);  // PCM format
  buffer.writeUInt16LE(1, 22);  // Mono
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buffer);
}

function triangle(phase) {
  const p = ((phase / (2 * Math.PI)) % 1 + 1) % 1;
  return p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4;
}

function synthSweep({ duration, fStart, fEnd, gainStart, type = 'sine', decay = duration }) {
  const count = Math.ceil(duration * SAMPLE_RATE);
  const out = new Float32Array(count);
  let phase = 0;
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const u = Math.min(1, t / decay);
    const freq = fStart * Math.pow(fEnd / fStart, u);
    const env = gainStart * Math.pow(0.001, u);
    const attack = Math.min(1, t / 0.0025);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const wave = type === 'triangle' ? triangle(phase) : Math.sin(phase);
    out[i] = wave * env * attack;
  }
  return out;
}

function synthChime() {
  const duration = 0.32;
  const count = Math.ceil(duration * SAMPLE_RATE);
  const out = new Float32Array(count);
  let phase1 = 0;
  let phase2 = 0;
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const env1 = 0.22 * Math.pow(0.001, Math.min(1, t / 0.22));
    const attack1 = Math.min(1, t / 0.004);
    phase1 += (2 * Math.PI * 523.25) / SAMPLE_RATE; // C5
    let sample = Math.sin(phase1) * env1 * attack1;

    if (t >= 0.065) {
      const t2 = t - 0.065;
      const env2 = 0.24 * Math.pow(0.001, Math.min(1, t2 / 0.24));
      const attack2 = Math.min(1, t2 / 0.004);
      phase2 += (2 * Math.PI * 659.25) / SAMPLE_RATE; // E5
      sample += Math.sin(phase2) * env2 * attack2;
    }
    out[i] = sample;
  }
  return out;
}

function synthWhoosh() {
  const duration = 0.26;
  const count = Math.ceil(duration * SAMPLE_RATE);
  const out = new Float32Array(count);
  let lp = 0;
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };
  for (let i = 0; i < count; i++) {
    const t = i / SAMPLE_RATE;
    const u = t / duration;
    const env = Math.sin(Math.PI * u) * 0.14;
    const cutoff = 0.04 + 0.16 * Math.sin(Math.PI * u);
    lp = lp + cutoff * (rand() - lp);
    out[i] = lp * env;
  }
  return out;
}

// Match MercuryUI sound.ts frequencies & character, mastered cleanly for video
const sounds = {
  tap: synthSweep({ duration: 0.06, decay: 0.045, fStart: 460, fEnd: 180, gainStart: 0.28, type: 'triangle' }),
  pop: synthSweep({ duration: 0.08, decay: 0.065, fStart: 320, fEnd: 660, gainStart: 0.30, type: 'sine' }),
  snap: synthSweep({ duration: 0.065, decay: 0.05, fStart: 590, fEnd: 290, gainStart: 0.32, type: 'triangle' }),
  tick: synthSweep({ duration: 0.03, decay: 0.022, fStart: 860, fEnd: 420, gainStart: 0.20, type: 'sine' }),
  thud: synthSweep({ duration: 0.09, decay: 0.072, fStart: 165, fEnd: 68, gainStart: 0.36, type: 'sine' }),
  chime: synthChime(),
  whoosh: synthWhoosh(),
};

for (const [name, samples] of Object.entries(sounds)) {
  writeWav(path.join(sfxDir, `${name}.wav`), samples);
}

console.log('Generated Mercury tactile SFX:', Object.keys(sounds).join(', '));
