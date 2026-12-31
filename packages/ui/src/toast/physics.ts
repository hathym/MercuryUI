import type { ResolvedToastSprings, ToastSpringConfig, ToastSpringSettings } from './types';

export const DEFAULT_TOAST_SPRINGS: ResolvedToastSprings = {
  enter: { stiffness: 320, damping: 26, mass: 1 },
  morph: { stiffness: 340, damping: 27, mass: 1 },
  stack: { stiffness: 400, damping: 36, mass: 1 },
};

/** Closed-form damped spring position from 0 -> 1 with zero initial velocity. */
function springPosition(t: number, k: number, c: number, m: number): number {
  const w0 = Math.sqrt(k / m);
  const z = c / (2 * Math.sqrt(k * m));
  if (z < 1) {
    const wd = w0 * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
  }
  if (z === 1) return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  const s = w0 * Math.sqrt(z * z - 1);
  const r1 = -z * w0 + s;
  const r2 = -z * w0 - s;
  return 1 - (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r2 - r1);
}

/**
 * Bakes a spring into a CSS `linear()` easing curve and settle duration (ms)
 * so CSS transitions and keyframes run off the main thread.
 */
export function toastSpringEasing(config: ToastSpringConfig = {}): { easing: string; duration: number } {
  const { stiffness = 170, damping = 18, mass = 1 } = config;
  const f = (t: number) => springPosition(t, stiffness, damping, mass);
  const dt = 1 / 120;
  const maxT = 5;
  let settle = 0;
  for (let t = 0; t <= maxT; t += dt) {
    if (Math.abs(1 - f(t)) > 0.001) settle = t;
  }
  settle = Math.max(settle + dt, 0.05);
  const steps = Math.max(2, Math.ceil(settle * 60));
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    pts.push(String(+f((i / steps) * settle).toFixed(4)));
  }
  pts[steps] = '1';
  return { easing: `linear(${pts.join(',')})`, duration: Math.round(settle * 1000) };
}

export function mergeToastSprings(
  current: ResolvedToastSprings,
  patch?: ToastSpringSettings,
): ResolvedToastSprings {
  if (!patch) return current;
  return {
    enter: { ...current.enter, ...patch.enter },
    morph: { ...current.morph, ...patch.morph },
    stack: { ...current.stack, ...patch.stack },
  };
}

/**
 * Sub-stepped mass-spring-damper on a single scalar value.
 * Preserves instantaneous velocity when retargeted mid-flight.
 */
export class ToastSpring {
  v = 0;
  to: number;
  cfg: Required<ToastSpringConfig>;

  constructor(public x: number, cfg: ToastSpringConfig) {
    this.to = x;
    this.cfg = { stiffness: 170, damping: 18, mass: 1, ...cfg };
  }

  tune(c: ToastSpringConfig): void {
    Object.assign(this.cfg, c);
  }

  /** Advance by `dt` seconds. Returns `true` while still moving. */
  step(dt: number): boolean {
    const { stiffness: k, damping: c, mass: m } = this.cfg;
    const h = 1 / 240;
    for (let t = 0; t < dt; t += h) {
      this.v += ((-k * (this.x - this.to) - c * this.v) / m) * h;
      this.x += this.v * h;
    }
    if (Math.abs(this.v) < 0.05 && Math.abs(this.x - this.to) < 0.05) {
      this.x = this.to;
      this.v = 0;
      return false;
    }
    return true;
  }
}

/* Single shared rAF loop across all animating toasts. */
const tasks = new Set<(dt: number) => boolean>();
let raf = 0;
let last = 0;

function tick(now: number) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
  last = now;
  for (const task of tasks) {
    if (!task(dt)) tasks.delete(task);
  }
  raf = tasks.size ? requestAnimationFrame(tick) : 0;
}

export function runToastFrame(task: (dt: number) => boolean): void {
  tasks.add(task);
  if (!raf && typeof requestAnimationFrame === 'function') {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
}

export function stopToastFrame(task: (dt: number) => boolean): void {
  tasks.delete(task);
  if (!tasks.size && raf && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(raf);
    raf = 0;
  }
}
