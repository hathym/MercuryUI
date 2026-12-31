import type { ToastType } from './types';

/**
 * Soft mallet tone synthesizer built on Web Audio sine partials (zero audio assets).
 * Loading and progress ticks remain silent. Respects browser autoplay locks cleanly.
 */
let sharedCtx: AudioContext | undefined;

/* [frequency Hz, start offset s, level] */
const CUES: Partial<Record<ToastType, readonly [number, number, number][]>> = {
  success: [
    [392, 0, 1],
    [523.3, 0.1, 1],
  ],
  error: [
    [233.1, 0, 1],
    [185, 0.13, 1],
  ],
  warning: [
    [349.2, 0, 0.8],
    [349.2, 0.16, 0.6],
  ],
  info: [[466.2, 0, 0.9]],
};

function strike(ctx: AudioContext, out: AudioNode, freq: number, at: number, level: number) {
  const t = ctx.currentTime + at;
  const f = freq * (1 + (Math.random() - 0.5) * 0.008);
  for (const [mult, gain, decay] of [
    [1, 0.6, 0.5],
    [2, 0.06, 0.15],
  ] as const) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.value = f * mult;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain * level, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + decay + 0.05);
  }
}

export function playToastChime(type: ToastType, volume = 0.5): void {
  const cue = CUES[type];
  if (!cue || typeof window === 'undefined') return;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;

  try {
    sharedCtx ??= new Ctor();
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume().catch(() => {});
    }
    if (sharedCtx.state === 'closed') return;

    const master = sharedCtx.createGain();
    master.gain.value = Math.min(1, Math.max(0, volume)) * 0.45;

    const soften = sharedCtx.createBiquadFilter();
    soften.type = 'lowpass';
    soften.frequency.value = 1300;

    const echo = sharedCtx.createDelay();
    echo.delayTime.value = 0.11;
    const wet = sharedCtx.createGain();
    wet.gain.value = 0.1;

    master.connect(soften);
    soften.connect(sharedCtx.destination);
    soften.connect(echo).connect(wet).connect(sharedCtx.destination);

    for (const [freq, at, level] of cue) {
      strike(sharedCtx, master, freq, at, level);
    }
  } catch {
    // Sound is optional; never disrupt toast rendering.
  }
}
