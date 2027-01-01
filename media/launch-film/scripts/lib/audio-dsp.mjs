/**
 * Tiny dependency-free DSP toolbox shared by generate-music / generate-sfx / mix-master.
 * Everything here is deterministic (seeded PRNG, no Math.random, no Date).
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export const SR = 48000;
export const TWO_PI = Math.PI * 2;
export const dbToLin = (db) => Math.pow(10, db / 20);
export const linToDb = (x) => 20 * Math.log10(Math.max(x, 1e-12));
export const midiToHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

/* ───────────────────────── PRNG ───────────────────────── */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** White noise generator in [-1, 1). */
export function noiseGen(seed) {
  const r = mulberry32(seed);
  return () => r() * 2 - 1;
}
export function noiseBuf(n, seed) {
  const g = noiseGen(seed);
  const o = new Float64Array(n);
  for (let i = 0; i < n; i++) o[i] = g();
  return o;
}

/* ───────────────────────── WAV I/O ───────────────────────── */
export function readWav(path) {
  const b = readFileSync(path);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WAVE') throw new Error('not a WAV: ' + path);
  let p = 12;
  let fmt = null;
  let data = null;
  while (p + 8 <= b.length) {
    const id = b.toString('ascii', p, p + 4);
    let size = b.readUInt32LE(p + 4);
    const body = p + 8;
    if (id === 'fmt ') {
      fmt = {
        tag: b.readUInt16LE(body),
        ch: b.readUInt16LE(body + 2),
        sr: b.readUInt32LE(body + 4),
        bits: b.readUInt16LE(body + 14),
      };
      if (fmt.tag === 0xfffe) fmt.tag = b.readUInt16LE(body + 24);
    } else if (id === 'data') {
      if (body + size > b.length) size = b.length - body;
      data = b.subarray(body, body + size);
    }
    p = body + size + (size & 1);
  }
  if (!fmt || !data) throw new Error('bad WAV: ' + path);
  const bytes = fmt.bits / 8;
  const frames = Math.floor(data.length / (bytes * fmt.ch));
  const chans = [];
  for (let c = 0; c < fmt.ch; c++) chans.push(new Float64Array(frames));
  for (let i = 0; i < frames; i++) {
    for (let c = 0; c < fmt.ch; c++) {
      const o = (i * fmt.ch + c) * bytes;
      let v;
      if (fmt.tag === 3) v = fmt.bits === 32 ? data.readFloatLE(o) : data.readDoubleLE(o);
      else if (fmt.bits === 16) v = data.readInt16LE(o) / 32768;
      else if (fmt.bits === 24) v = data.readIntLE(o, 3) / 8388608;
      else if (fmt.bits === 32) v = data.readInt32LE(o) / 2147483648;
      else if (fmt.bits === 8) v = (data[o] - 128) / 128;
      else throw new Error('unsupported bit depth ' + fmt.bits);
      chans[c][i] = v;
    }
  }
  return { sr: fmt.sr, channels: chans };
}

/** Write 16-bit PCM WAV. `chans` = [L] (mono) or [L, R]. Symmetric rounding, hard clamp. */
export function writeWav16(path, chans, sr = SR) {
  const ch = chans.length;
  const n = chans[0].length;
  const buf = Buffer.alloc(44 + n * ch * 2);
  buf.write('RIFF', 0, 'ascii');
  buf.writeUInt32LE(36 + n * ch * 2, 4);
  buf.write('WAVE', 8, 'ascii');
  buf.write('fmt ', 12, 'ascii');
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(ch, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * ch * 2, 28);
  buf.writeUInt16LE(ch * 2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36, 'ascii');
  buf.writeUInt32LE(n * ch * 2, 40);
  let o = 44;
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < ch; c++) {
      let v = Math.round(chans[c][i] * 32767);
      if (v > 32767) v = 32767;
      else if (v < -32768) v = -32768;
      buf.writeInt16LE(v, o);
      o += 2;
    }
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, buf);
}

/** What the 16-bit round trip does to a float buffer (for exact sum computations). */
export function quant16(x) {
  const o = new Float64Array(x.length);
  for (let i = 0; i < x.length; i++) {
    let v = Math.round(x[i] * 32767);
    o[i] = (v > 32767 ? 32767 : v < -32768 ? -32768 : v) / 32767;
  }
  return o;
}

/* ───────────────────────── Filters ───────────────────────── */
/**
 * Zavalishin TPT state-variable filter. `fc` may be a number or a per-sample array (Hz).
 * mode: 'lp' | 'hp' | 'bp' (unity peak) | 'notch'.
 */
export function svf(x, fc, Q = 0.7071, mode = 'lp', out = new Float64Array(x.length)) {
  const n = x.length;
  const k = 1 / Q;
  const isArr = typeof fc !== 'number';
  let ic1 = 0;
  let ic2 = 0;
  let lastF = -1;
  let a1 = 0;
  let a2 = 0;
  let a3 = 0;
  for (let i = 0; i < n; i++) {
    const f = isArr ? fc[i] : fc;
    if (f !== lastF) {
      lastF = f;
      const g = Math.tan((Math.PI * Math.min(Math.max(f, 5), SR * 0.45)) / SR);
      a1 = 1 / (1 + g * (g + k));
      a2 = g * a1;
      a3 = g * a2;
    }
    const v0 = x[i];
    const v3 = v0 - ic2;
    const v1 = a1 * ic1 + a2 * v3;
    const v2 = ic2 + a2 * ic1 + a3 * v3;
    ic1 = 2 * v1 - ic1;
    ic2 = 2 * v2 - ic2;
    out[i] = mode === 'lp' ? v2 : mode === 'bp' ? k * v1 : mode === 'hp' ? v0 - k * v1 - v2 : v0 - k * v1;
  }
  return out;
}

/** One-pole low-pass (fc Hz). */
export function onePoleLp(x, fc, out = new Float64Array(x.length)) {
  const a = 1 - Math.exp((-TWO_PI * fc) / SR);
  let y = 0;
  for (let i = 0; i < x.length; i++) {
    y += a * (x[i] - y);
    out[i] = y;
  }
  return out;
}

/** Remove DC (mean) and apply fade-in/out in place. */
export function finishOneShot(x, fadeInMs = 0.4, fadeOutMs = 6) {
  let m = 0;
  for (let i = 0; i < x.length; i++) m += x[i];
  m /= x.length;
  for (let i = 0; i < x.length; i++) x[i] -= m;
  fadeEdges(x, fadeInMs, fadeOutMs);
  return x;
}
export function fadeEdges(x, inMs, outMs) {
  const ni = Math.round((inMs * SR) / 1000);
  const no = Math.round((outMs * SR) / 1000);
  for (let i = 0; i < ni && i < x.length; i++) x[i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / ni);
  for (let i = 0; i < no && i < x.length; i++) x[x.length - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / no);
  return x;
}

/* ───────────────────────── Curves ───────────────────────── */
/**
 * Piecewise curve over beat positions. points = [[beat, value], …].
 * mode 'db' -> value in dB, linear in dB, returns linear gain; 'log' -> geometric interpolation (Hz);
 * 'lin' -> linear. `beatToSample(b)` maps beats to sample indices.
 */
export function makeCurve(points, n, beatToSample, mode = 'lin') {
  const out = new Float64Array(n);
  const xs = points.map((p) => beatToSample(p[0]));
  const vs = points.map((p) => p[1]);
  const conv = (v) => (mode === 'db' ? dbToLin(v) : v);
  const interp = (a, b, t) => (mode === 'log' ? a * Math.pow(b / a, t) : a + (b - a) * t);
  for (let i = 0; i < n; i++) {
    let v;
    if (i <= xs[0]) v = vs[0];
    else if (i >= xs[xs.length - 1]) v = vs[vs.length - 1];
    else {
      let s = 0;
      while (i >= xs[s + 1]) s++;
      const t = (i - xs[s]) / (xs[s + 1] - xs[s]);
      v = interp(vs[s], vs[s + 1], t);
    }
    out[i] = conv(v);
  }
  return out;
}

/* ───────────────────────── Limiter ───────────────────────── */
/**
 * Look-ahead brick-wall limiter with a stereo-linked gain curve.
 * Returns the gain array g (<= 1) such that |x[i]*g[i]| <= ceiling for every sample.
 */
export function limiterGain(L, R, ceilingLin, { lookMs = 2.5, releaseMs = 120 } = {}) {
  const n = L.length;
  const la = Math.round((lookMs * SR) / 1000);
  const req = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const p = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    req[i] = p > ceilingLin ? ceilingLin / p : 1;
  }
  // forward sliding minimum over [k, k+la]
  const mn = new Float64Array(n);
  const dq = new Int32Array(n + la + 2);
  let head = 0;
  let tail = 0;
  for (let k = n - 1 + la; k >= 0; k--) {
    // we add index k (if inside), window [k, k+la] => iterate k descending, push k, pop > k+la
    if (k < n) {
      while (tail > head && req[dq[tail - 1]] >= req[k]) tail--;
      dq[tail++] = k;
    }
    if (k < n) {
      while (dq[head] > k + la) head++;
      mn[k] = req[dq[head]];
    }
  }
  // release smoothing (instant attack)
  const rc = 1 - Math.exp(-1 / ((releaseMs / 1000) * SR));
  const e = new Float64Array(n);
  let prev = 1;
  for (let i = 0; i < n; i++) {
    prev = mn[i] < prev ? mn[i] : prev + (mn[i] - prev) * rc;
    e[i] = prev;
  }
  // moving average over [i-la, i] smooths the attack, stays <= required gain
  const g = new Float64Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) {
    acc += e[i];
    if (i > la) acc -= e[i - la - 1];
    const cnt = Math.min(i + 1, la + 1);
    // pre-roll before 0 counts as gain 1 for the missing samples (x is silent/clean before 0)
    g[i] = (acc + (la + 1 - cnt)) / (la + 1);
  }
  return g;
}

/* ───────────────────────── Loudness (ITU-R BS.1770-4) ───────────────────────── */
function biq(x, b, a) {
  const y = new Float64Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = b[0] * x[i] + b[1] * x1 + b[2] * x2 - a[1] * y1 - a[2] * y2;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = v;
    y[i] = v;
  }
  return y;
}
export function kWeight(x) {
  const s1 = biq(x, [1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585]);
  return biq(s1, [1, -2, 1], [1, -1.99004745483398, 0.99007225036621]);
}
/** Returns { integrated, lra-ish short-term helper }. Works on pre-weighted arrays to allow reuse. */
export function kPower(L, R) {
  const kl = kWeight(L);
  const kr = kWeight(R);
  const p = new Float64Array(L.length + 1); // prefix sums of squared K-weighted samples (both channels)
  for (let i = 0; i < L.length; i++) p[i + 1] = p[i] + kl[i] * kl[i] + kr[i] * kr[i];
  return p;
}
export function lufsRange(prefix, s0, s1) {
  const z = (prefix[s1] - prefix[s0]) / Math.max(1, s1 - s0);
  return -0.691 + 10 * Math.log10(Math.max(z, 1e-12));
}
export function lufsIntegrated(prefix) {
  const n = prefix.length - 1;
  const blk = 19200;
  const hop = 4800;
  const zs = [];
  for (let s = 0; s + blk <= n; s += hop) zs.push((prefix[s + blk] - prefix[s]) / blk);
  const gate1 = zs.filter((z) => -0.691 + 10 * Math.log10(Math.max(z, 1e-12)) > -70);
  if (!gate1.length) return -Infinity;
  const mean1 = gate1.reduce((a, b) => a + b, 0) / gate1.length;
  const rel = -0.691 + 10 * Math.log10(mean1) - 10;
  const gate2 = gate1.filter((z) => -0.691 + 10 * Math.log10(z) > rel);
  const mean2 = gate2.reduce((a, b) => a + b, 0) / gate2.length;
  return -0.691 + 10 * Math.log10(mean2);
}

/* ───────────────────────── Resampling ───────────────────────── */
/** Cubic Hermite (Catmull-Rom) resample by playback `rate` (output step = rate input samples). */
export function resampleHermite(x, rate) {
  if (rate === 1) return Float64Array.from(x);
  const n = Math.max(1, Math.floor((x.length - 1) / rate) + 1);
  const o = new Float64Array(n);
  const at = (i) => (i < 0 ? 0 : i >= x.length ? 0 : x[i]);
  for (let j = 0; j < n; j++) {
    const pos = j * rate;
    const i = Math.floor(pos);
    const t = pos - i;
    const y0 = at(i - 1), y1 = at(i), y2 = at(i + 1), y3 = at(i + 2);
    const c1 = 0.5 * (y2 - y0);
    const c2 = y0 - 2.5 * y1 + 2 * y2 - 0.5 * y3;
    const c3 = 0.5 * (y3 - y0) + 1.5 * (y1 - y2);
    o[j] = ((c3 * t + c2) * t + c1) * t + y1;
  }
  return o;
}
/** Windowed-sinc sample-rate conversion (for importing a licensed track.wav). */
export function resampleSinc(x, srcSr, dstSr, taps = 24) {
  if (srcSr === dstSr) return Float64Array.from(x);
  const ratio = srcSr / dstSr;
  const n = Math.floor(x.length / ratio);
  const o = new Float64Array(n);
  const fc = Math.min(1, dstSr / srcSr) * 0.97;
  for (let j = 0; j < n; j++) {
    const pos = j * ratio;
    const i0 = Math.floor(pos);
    let acc = 0;
    for (let k = -taps + 1; k <= taps; k++) {
      const idx = i0 + k;
      if (idx < 0 || idx >= x.length) continue;
      const d = pos - idx;
      const s = d === 0 ? fc : Math.sin(Math.PI * fc * d) / (Math.PI * d);
      const w = 0.5 + 0.5 * Math.cos((Math.PI * d) / taps);
      acc += x[idx] * s * w;
    }
    o[j] = acc;
  }
  return o;
}

/* ───────────────────────── Reverb (stereo 8-line FDN) ───────────────────────── */
export function fdnReverb(inL, inR, { rt60 = 2.2, damp = 0.3, preMs = 14, hpHz = 120 } = {}) {
  const n = inL.length;
  const lens = [1559, 1693, 1867, 2063, 2287, 2503, 2729, 2957];
  const N = lens.length;
  const bufs = lens.map((l) => new Float64Array(l));
  const pos = new Int32Array(N);
  const gains = lens.map((l) => Math.pow(10, (-3 * l) / SR / rt60));
  const lp = new Float64Array(N);
  const pre = Math.round((preMs * SR) / 1000);
  const preL = new Float64Array(pre + 1);
  const preR = new Float64Array(pre + 1);
  let pp = 0;
  // two input all-pass diffusers per channel
  const apLens = [[241, 337], [263, 359]];
  const ap = apLens.map((pair) => pair.map((l) => ({ b: new Float64Array(l), p: 0 })));
  const apRun = (a, x, g) => {
    const d = a.b[a.p];
    const v = x - g * d;
    a.b[a.p] = v;
    a.p = (a.p + 1) % a.b.length;
    return d + g * v;
  };
  // input high-pass to keep low end clean
  const hpa = Math.exp((-TWO_PI * hpHz) / SR);
  let hl1 = 0, hr1 = 0, hlx = 0, hrx = 0;
  const outL = new Float64Array(n);
  const outR = new Float64Array(n);
  const y = new Float64Array(N);
  for (let i = 0; i < n; i++) {
    // pre-delay + HP
    const xl = inL[i];
    const xr = inR[i];
    const dl = preL[pp];
    const dr = preR[pp];
    preL[pp] = xl;
    preR[pp] = xr;
    pp = (pp + 1) % (pre + 1);
    hl1 = hpa * (hl1 + dl - hlx); hlx = dl;
    hr1 = hpa * (hr1 + dr - hrx); hrx = dr;
    let l = apRun(ap[0][1], apRun(ap[0][0], hl1, 0.6), 0.6);
    let r = apRun(ap[1][1], apRun(ap[1][0], hr1, 0.6), 0.6);
    let sum = 0;
    for (let k = 0; k < N; k++) {
      const o = bufs[k][pos[k]];
      lp[k] = (1 - damp) * o + damp * lp[k];
      y[k] = lp[k] * gains[k];
      sum += y[k];
    }
    const s = sum * (2 / N);
    let oL = 0;
    let oR = 0;
    for (let k = 0; k < N; k++) {
      const inj = (k & 1 ? r : l) * (k & 2 ? 0.4 : -0.4);
      bufs[k][pos[k]] = y[k] - s + inj;
      pos[k] = (pos[k] + 1) % lens[k];
      if (k & 1) oR += (k & 2 ? 1 : -1) * y[k];
      else oL += (k & 2 ? 1 : -1) * y[k];
    }
    outL[i] = oL * 0.5;
    outR[i] = oR * 0.5;
  }
  return [outL, outR];
}

/* ───────────────────────── Misc ───────────────────────── */
export function peakOf(...arrs) {
  let p = 0;
  for (const a of arrs) for (let i = 0; i < a.length; i++) { const v = Math.abs(a[i]); if (v > p) p = v; }
  return p;
}
/** Equal-power pan gains (centre = unity for each side of a mono source scaled by sqrt2). */
export function panGains(pan) {
  const th = ((Math.max(-1, Math.min(1, pan)) + 1) * Math.PI) / 4;
  return [Math.cos(th), Math.sin(th)];
}
export function saveJson(path, obj) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(obj, null, 2) + '\n');
}
