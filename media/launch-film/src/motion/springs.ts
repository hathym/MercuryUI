import { MOTION_SPRINGS, stepSpring, type SpringConfig, type SpringState } from '@mercuryui/ui';
import { FPS } from '../timing/beatGrid.ts';

/**
 * Deterministic, INTERRUPTIBLE springs for Remotion.
 *
 * Mercury's own runtime springs (`useSpringAnimation`) are requestAnimationFrame driven and cannot be
 * rendered frame-by-frame. This module replays the very same analytical solver (`stepSpring` from
 * `@mercuryui/ui`, the SwiftUI response/dampingRatio model) as a PURE FUNCTION OF THE FRAME:
 * a list of retarget keys is integrated from the first key to `frame`, preserving velocity at every
 * retarget — so a spring that is redirected mid-flight behaves exactly like it does in the product.
 */
export type { SpringConfig };
export { MOTION_SPRINGS };

export interface SpringKey {
  /** Frame at which the target changes (fractional ok). */
  frame: number;
  target: number;
  /** Optional spring for the segment that starts here. */
  cfg?: SpringConfig;
  /** Optional velocity kick (units/second) added at the retarget. */
  kick?: number;
}

export interface SpringSample {
  value: number;
  velocity: number; // units per second
  target: number;
}

const SNAPPY: SpringConfig = MOTION_SPRINGS.snappy;

export function springAt(frame: number, initial: number, keys: readonly SpringKey[], cfg: SpringConfig = SNAPPY): SpringSample {
  const s: SpringState = { value: initial, velocity: 0, target: initial };
  if (keys.length === 0 || frame <= keys[0].frame) return { value: initial, velocity: 0, target: initial };
  let t = keys[0].frame;
  let active = cfg;
  for (let i = 0; i < keys.length; i++) {
    const k = keys[i];
    if (k.frame > frame) break;
    if (k.frame > t) {
      stepSpring(s, active, (k.frame - t) / FPS);
      t = k.frame;
    }
    s.target = k.target;
    if (k.kick) s.velocity += k.kick;
    active = k.cfg ?? active;
  }
  if (frame > t) stepSpring(s, active, (frame - t) / FPS);
  return { value: s.value, velocity: s.velocity, target: s.target };
}

/** Convenience: just the value. */
export const spr = (frame: number, initial: number, keys: readonly SpringKey[], cfg?: SpringConfig): number =>
  springAt(frame, initial, keys, cfg).value;

/** One-shot spring from a to b starting at `start` (not interruptible). */
export const springTo = (frame: number, start: number, from: number, to: number, cfg: SpringConfig = SNAPPY): number =>
  springAt(frame, from, [{ frame: start, target: to }], cfg).value;

/* ── tactile presets tuned for the film (same response/damping language as MOTION_SPRINGS) ── */
export const SPR = {
  snappy: MOTION_SPRINGS.snappy,
  tactile: MOTION_SPRINGS.tactile,
  selection: MOTION_SPRINGS.selection,
  squish: MOTION_SPRINGS.squish,
  elastic: MOTION_SPRINGS.elastic,
  magnetic: MOTION_SPRINGS.magnetic,
  throw: MOTION_SPRINGS.throw,
  popoverOpen: MOTION_SPRINGS.popoverOpen,
  popoverClose: MOTION_SPRINGS.popoverClose,
  sheet: MOTION_SPRINGS.sheet,
  /** Film-specific: fast attack, crisp settle */
  snap: { response: 0.2, dampingRatio: 0.78 } as SpringConfig,
  /** Film-specific: slow glide for camera / big fields */
  glide: { response: 0.62, dampingRatio: 0.96 } as SpringConfig,
  /** Film-specific: overshoot for 'experimental' expression */
  boing: { response: 0.3, dampingRatio: 0.5 } as SpringConfig,
} as const;

/** Tactile press squish: scaleX 1.04 / scaleY 0.94 while pressed, released with a bouncy settle. */
export function pressSquish(
  frame: number,
  presses: ReadonlyArray<{ down: number; up: number }>,
  amount = 1,
): { sx: number; sy: number; pressed: boolean } {
  const keys: SpringKey[] = [];
  let pressed = false;
  for (const p of presses) {
    keys.push({ frame: p.down, target: 1, cfg: SPR.snap });
    keys.push({ frame: p.up, target: 0, cfg: SPR.squish });
    if (frame >= p.down && frame < p.up) pressed = true;
  }
  const k = spr(frame, 0, keys, SPR.snap);
  return { sx: 1 + 0.04 * amount * k, sy: 1 - 0.06 * amount * k, pressed };
}

export const clamp = (v: number, lo = 0, hi = 1): number => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
/** Linear progress of `frame` through [from, to] clamped to 0..1. */
export const prog = (frame: number, from: number, to: number): number => clamp((frame - from) / (to - from));
export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);
export const easeInCubic = (t: number): number => t * t * t;
export const easeInOutCubic = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutExpo = (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
export const easeInOutQuart = (t: number): number => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);
export const smoothstep = (t: number): number => t * t * (3 - 2 * t);
/** Deterministic 0..1 hash noise for a seed. */
export const hash = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
