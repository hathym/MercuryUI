/**
 * MercuryUI Launch Film — Tactile Matte Foley Synthesizer (48 kHz, 16-bit WAV)
 *
 * Teenage-Engineering / Apple-Haptics aesthetic: warm, matte, physical micro-sounds with
 * soft ceramic/wood resonances, zero harsh fizz, deterministic seeded noise, and measured
 * `hitMs` onset markers so `mix-master.mjs` aligns every attack to its exact video frame.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SR = 48000;
const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'public', 'audio', 'sfx');
mkdirSync(outDir, { recursive: true });

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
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

function finishStereo(L, R, targetDb = -3.0) {
  const n = L.length;
  // Remove DC offset
  let meanL = 0, meanR = 0;
  for (let i = 0; i < n; i++) { meanL += L[i]; meanR += R[i]; }
  meanL /= n; meanR /= n;
  let peak = 0;
  for (let i = 0; i < n; i++) {
    L[i] -= meanL;
    R[i] -= meanR;
    // Edge fades (2 ms in, 6 ms out)
    const fin = Math.min(1, i / (0.0015 * SR));
    const fout = Math.min(1, (n - 1 - i) / (0.006 * SR));
    L[i] *= fin * fout;
    R[i] *= fin * fout;
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  }
  const g = peak > 0 ? Math.pow(10, targetDb / 20) / peak : 1;
  for (let i = 0; i < n; i++) { L[i] *= g; R[i] *= g; }
}

const specs = {
  // 1. Soft ceramic tap (modal resonances 1.2–3.4 kHz + matte body)
  tap: () => {
    const rng = makeRng(101);
    const n = Math.floor(0.13 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const body = Math.sin(2 * Math.PI * 360 * t) * Math.exp(-t * 58) * 0.45;
      const m1 = Math.sin(2 * Math.PI * 1340 * t) * Math.exp(-t * 48) * 0.52;
      const m2 = Math.sin(2 * Math.PI * 2410 * t) * Math.exp(-t * 68) * 0.34;
      const m3 = Math.sin(2 * Math.PI * 3420 * t) * Math.exp(-t * 95) * 0.16;
      const raw = (rng() * 2 - 1) * Math.exp(-t * 280);
      lp += 0.35 * (raw - lp);
      const v = body + m1 + m2 + m3 + lp * 0.45;
      L[i] = v; R[i] = v;
    }
    return { L, R, hitMs: 2.0 };
  },

  // 2. Elastic rubber squish (pitch glide + soft wobble + muted air)
  squish: () => {
    const rng = makeRng(202);
    const n = Math.floor(0.22 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const f = 145 + 240 * Math.exp(-t * 24) + 28 * Math.sin(2 * Math.PI * 26 * t) * Math.exp(-t * 14);
      ph += (2 * Math.PI * f) / SR;
      const env = Math.min(1, t / 0.008) * Math.exp(-t * 15);
      const raw = (rng() * 2 - 1) * Math.exp(-t * 36);
      lp += 0.14 * (raw - lp);
      const v = (Math.sin(ph) * 0.78 + Math.sin(ph * 2) * 0.18 + lp * 0.55) * env;
      L[i] = v; R[i] = v;
    }
    return { L, R, hitMs: 8.0 };
  },

  // 3. Magnetic snap (crisp transient + short 115 Hz body + high clack)
  snap: () => {
    const rng = makeRng(303);
    const n = Math.floor(0.15 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const f = 110 + 180 * Math.exp(-t * 75);
      ph += (2 * Math.PI * f) / SR;
      const body = Math.sin(ph) * Math.exp(-t * 34) * 0.72;
      const clack = (Math.sin(2 * Math.PI * 2180 * t) * 0.45 + Math.sin(2 * Math.PI * 3850 * t) * 0.25) * Math.exp(-t * 115);
      const n0 = (rng() * 2 - 1) * Math.exp(-t * 220);
      lp += 0.42 * (n0 - lp);
      const v = body + clack + lp * 0.55;
      L[i] = v; R[i] = v;
    }
    return { L, R, hitMs: 1.5 };
  },

  // 4. Weighted drum tick (tight low-mid matte wood/detent tick)
  tick: () => {
    const rng = makeRng(404);
    const n = Math.floor(0.08 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const v1 = Math.sin(2 * Math.PI * 520 * t) * Math.exp(-t * 68) * 0.65;
      const v2 = Math.sin(2 * Math.PI * 1180 * t) * Math.exp(-t * 110) * 0.4;
      const raw = (rng() * 2 - 1) * Math.exp(-t * 320);
      lp += 0.3 * (raw - lp);
      const v = v1 + v2 + lp * 0.35;
      L[i] = v; R[i] = v;
    }
    return { L, R, hitMs: 1.5 };
  },

  // 5. Velvety whoosh (band-limited noise swell; hitMs = swell peak!)
  whoosh: () => {
    const rng = makeRng(505);
    const n = Math.floor(0.75 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    const peakFrac = 0.48;
    let lpL = 0, lpR = 0, hpL = 0, hpR = 0, pL = 0, pR = 0;
    for (let i = 0; i < n; i++) {
      const p = i / n;
      const env = p < peakFrac
        ? Math.pow(Math.sin((p / peakFrac) * Math.PI * 0.5), 1.8)
        : Math.pow(Math.cos(((p - peakFrac) / (1 - peakFrac)) * Math.PI * 0.5), 1.4);
      const cut = 260 + 2200 * env;
      const alpha = Math.min(0.65, (2 * Math.PI * cut) / SR);
      const nL = rng() * 2 - 1;
      const nR = rng() * 2 - 1;
      hpL = 0.94 * (hpL + nL - pL); pL = nL;
      hpR = 0.94 * (hpR + nR - pR); pR = nR;
      lpL += alpha * (hpL - lpL);
      lpR += alpha * (hpR - lpR);
      L[i] = lpL * env;
      R[i] = lpR * env;
    }
    return { L, R, hitMs: Math.round(peakFrac * 750) };
  },

  // 6. Harmonic resolution chime (warm additive bell, stereo shimmer)
  chime: () => {
    const n = Math.floor(2.1 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    // Fmaj9 shimmer frequencies
    const freqs = [523.25, 659.25, 783.99, 987.77, 1174.66];
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const att = Math.min(1, t / 0.008);
      let sL = 0, sR = 0;
      for (let k = 0; k < freqs.length; k++) {
        const f = freqs[k];
        const dec = Math.exp(-t * (1.45 + k * 0.32));
        const a = Math.sin(2 * Math.PI * f * t + k * 0.4) * dec * (0.32 / (1 + k * 0.25));
        const b = Math.sin(2 * Math.PI * f * 1.0018 * t + k * 0.7) * dec * (0.32 / (1 + k * 0.25));
        sL += k % 2 === 0 ? a : b;
        sR += k % 2 === 0 ? b : a;
      }
      L[i] = sL * att;
      R[i] = sR * att;
    }
    return { L, R, hitMs: 6.0 };
  },

  // 7. Pitch-rising elastic tension (~1.6 s for deliberate 60s tether pull, hitMs = 0)
  tension: () => {
    const rng = makeRng(707);
    const n = Math.floor(1.6 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const p = i / n;
      const f = 190 * Math.pow(2.9, p * p);
      ph += (2 * Math.PI * f) / SR;
      const env = Math.min(1, p / 0.08) * (0.25 + 0.75 * p) * Math.min(1, (1 - p) / 0.03);
      const raw = rng() * 2 - 1;
      lp += (0.04 + 0.22 * p) * (raw - lp);
      const tone = Math.sin(ph) * 0.6 + Math.sin(ph * 2) * 0.2;
      L[i] = (tone + lp * 0.38) * env;
      R[i] = (tone * 0.96 + lp * 0.42) * env;
    }
    return { L, R, hitMs: 0 };
  },

  // 8. Mechanical key tick (45 ms tactile switch click-clack)
  key: () => {
    const rng = makeRng(808);
    const n = Math.floor(0.045 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const click = Math.sin(2 * Math.PI * 2650 * t) * Math.exp(-t * 210) * 0.55;
      const clack = t > 0.006 ? Math.sin(2 * Math.PI * 920 * (t - 0.006)) * Math.exp(-(t - 0.006) * 140) * 0.55 : 0;
      const raw = (rng() * 2 - 1) * Math.exp(-t * 260);
      lp += 0.38 * (raw - lp);
      const v = click + clack + lp * 0.42;
      L[i] = v; R[i] = v;
    }
    return { L, R, hitMs: 1.5 };
  },

  // 9. Low weighted thud (60-90 Hz matte sub impact)
  thud: () => {
    const rng = makeRng(909);
    const n = Math.floor(0.32 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const f = 54 + 62 * Math.exp(-t * 26);
      ph += (2 * Math.PI * f) / SR;
      const body = Math.tanh(Math.sin(ph) * 1.35) * Math.min(1, t / 0.003) * Math.exp(-t * 10.5);
      const raw = (rng() * 2 - 1) * Math.exp(-t * 95);
      lp += 0.14 * (raw - lp);
      const v = body * 0.88 + lp * 0.35;
      L[i] = v; R[i] = v;
    }
    return { L, R, hitMs: 3.0 };
  },

  // 10. Origin-aware popover bloom (soft pop opening into an airy upward puff)
  bloom: () => {
    const rng = makeRng(1010);
    const n = Math.floor(0.34 * SR);
    const L = new Float64Array(n), R = new Float64Array(n);
    let ph = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const f = 260 + 360 * (1 - Math.exp(-t * 18));
      ph += (2 * Math.PI * f) / SR;
      const pop = Math.sin(ph) * Math.min(1, t / 0.006) * Math.exp(-t * 14) * 0.65;
      const puffEnv = Math.min(1, t / 0.03) * Math.exp(-t * 10);
      const raw = rng() * 2 - 1;
      lp += (0.12 + 0.16 * Math.min(1, t * 5)) * (raw - lp);
      const v = pop + lp * puffEnv * 0.55;
      L[i] = v; R[i] = v;
    }
    return { L, R, hitMs: 5.0 };
  },
};

const manifest = {};
for (const [kind, fn] of Object.entries(specs)) {
  const { L, R, hitMs } = fn();
  finishStereo(L, R, -3.0);
  const file = `${kind}.wav`;
  writeWav16(join(outDir, file), L, R);
  manifest[kind] = { file, hitMs, durationMs: Math.round((L.length / SR) * 1000) };
}
writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`[sfx] synthesized ${Object.keys(manifest).length} tactile micro-sounds -> ${outDir}`);
