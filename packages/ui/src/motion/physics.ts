import * as React from 'react';
import { useResolvedMotion } from './MotionProvider';
import { playTactile, type TactileSoundKind } from './sound';
import { rubberBand } from './spring';
import { useExpression, type ExpressionLevel } from '../theme/Theme';

/**
 * Shared physics-based interaction primitives for Mercury's 3-stage motion model:
 *   1. Anticipation: immediate contact response (directional compression / lift)
 *   2. Response: direct manipulation with elastic resistance and velocity tracking
 *   3. Resolution: velocity-preserving settlement and recoil
 */

export interface VelocityTracker {
  push: (value: number, timestamp?: number) => void;
  getVelocity: () => number;
  reset: (value?: number, timestamp?: number) => void;
}

/**
 * Exponentially smoothed velocity tracker (units per second).
 * Handles noisy touch sampling and preserves instantaneous flick velocity on release.
 */
export function createVelocityTracker(smoothing = 0.72): VelocityTracker {
  let lastVal = 0;
  let lastTime = 0;
  let velocity = 0;
  let initialized = false;

  return {
    push(value: number, timestamp = performance.now()) {
      if (!initialized) {
        lastVal = value;
        lastTime = timestamp;
        velocity = 0;
        initialized = true;
        return;
      }
      const dt = (timestamp - lastTime) / 1000;
      if (dt > 0.002 && dt < 0.2) {
        const instant = (value - lastVal) / dt;
        velocity = velocity * (1 - smoothing) + instant * smoothing;
      } else if (dt >= 0.2) {
        velocity = 0;
      }
      lastVal = value;
      lastTime = timestamp;
    },
    getVelocity() {
      return velocity;
    },
    reset(value = 0, timestamp = performance.now()) {
      lastVal = value;
      lastTime = timestamp;
      velocity = 0;
      initialized = true;
    },
  };
}

/**
 * Projects a resting position from an initial coordinate + velocity using natural friction.
 */
export function projectInertia(position: number, velocity: number, deceleration = 0.996): number {
  const rate = Math.max(0.9, Math.min(0.999, deceleration));
  return position + (velocity / 1000) * (rate / (1 - rate)) * 0.45;
}

/**
 * Snaps a projected coordinate to the nearest magnetic anchor point.
 */
export function snapToNearest(projected: number, anchors: readonly number[]): number {
  if (anchors.length === 0) return projected;
  let best = anchors[0];
  let bestDist = Math.abs(projected - best);
  for (let i = 1; i < anchors.length; i++) {
    const d = Math.abs(projected - anchors[i]);
    if (d < bestDist) {
      bestDist = d;
      best = anchors[i];
    }
  }
  return best;
}

/**
 * Clamps a coordinate to `[min, max]` while applying asymptotic rubber-band stretch beyond edges.
 */
export function elasticClamp(
  value: number,
  min: number,
  max: number,
  overflowLimit = 48,
  constant = 0.55,
): { value: number; overscroll: number } {
  if (value < min) {
    const over = rubberBand(value - min, overflowLimit, constant);
    return { value: min, overscroll: over };
  }
  if (value > max) {
    const over = rubberBand(value - max, overflowLimit, constant);
    return { value: max, overscroll: over };
  }
  return { value, overscroll: 0 };
}

/**
 * Multiplier for motion amplitude by expression level.
 */
export function expressionAmplitude(level: ExpressionLevel): number {
  if (level === 'essential') return 0.35;
  if (level === 'experimental') return 1.45;
  return 1;
}

export interface TactilePressOptions {
  /** Max directional tilt in degrees on edge press (default 5). */
  maxTilt?: number;
  /** Max directional shift in pixels toward touch point (default 3). */
  maxShift?: number;
  /** Optional acoustic micro-sound on press (plays only when global Mercury sound is enabled). */
  sound?: TactileSoundKind;
  /** Component-level expression override. */
  expression?: ExpressionLevel;
}

const MIN_PRESS_MS = 95;
const SLOW_PRESS_MS = 220;

/**
 * Imperative, zero-rerender directional compression & 3-stage press physics hook.
 * Writes `--mx-press-x`, `--mx-press-y`, `--mx-press-dx`, `--mx-press-dy`,
 * `--mx-press-rx`, `--mx-press-ry`, and `data-pressing` / `data-recoil` directly to the DOM.
 *
 * Differentiates quick taps (crisp snap) from slow deliberate presses (deeper compression + springy recoil).
 */
export function useTactilePress(
  ref: React.RefObject<HTMLElement | null>,
  options?: TactilePressOptions,
) {
  const resolvedMotion = useResolvedMotion();
  const expression = useExpression(options?.expression);
  const motionRef = React.useRef(resolvedMotion);
  motionRef.current = resolvedMotion;
  const exprRef = React.useRef(expression);
  exprRef.current = expression;
  const maxTilt = options?.maxTilt ?? 5;
  const maxShift = options?.maxShift ?? 3;
  const soundKind = options?.sound ?? 'tap';

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let downAt = 0;
    let releaseTimer = 0;
    let recoilTimer = 0;
    let isPressed = false;

    const isDisabled = () => el.matches(':disabled, [data-disabled], [aria-disabled="true"]');

    const applyOrigin = (clientX: number, clientY: number) => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - r.left) / r.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - r.top) / r.height) * 2 - 1));
      const amp = motionRef.current === 'reduced' ? 0 : expressionAmplitude(exprRef.current);
      el.style.setProperty('--mx-press-x', `${((nx + 1) * 50).toFixed(1)}%`);
      el.style.setProperty('--mx-press-y', `${((ny + 1) * 50).toFixed(1)}%`);
      el.style.setProperty('--mx-press-dx', `${(nx * maxShift * amp).toFixed(2)}px`);
      el.style.setProperty('--mx-press-dy', `${(ny * maxShift * amp).toFixed(2)}px`);
      el.style.setProperty('--mx-press-rx', `${(-ny * maxTilt * amp).toFixed(2)}deg`);
      el.style.setProperty('--mx-press-ry', `${(nx * maxTilt * amp).toFixed(2)}deg`);
    };

    const resetOrigin = () => {
      el.style.removeProperty('--mx-press-dx');
      el.style.removeProperty('--mx-press-dy');
      el.style.removeProperty('--mx-press-rx');
      el.style.removeProperty('--mx-press-ry');
    };

    const startPress = (clientX?: number, clientY?: number) => {
      window.clearTimeout(releaseTimer);
      window.clearTimeout(recoilTimer);
      el.removeAttribute('data-recoil');
      downAt = performance.now();
      isPressed = true;
      playTactile(soundKind);
      if (clientX !== undefined && clientY !== undefined) {
        applyOrigin(clientX, clientY);
      }
      el.setAttribute('data-pressing', '');
    };

    const endPress = (withRecoil = true) => {
      if (!isPressed && !el.hasAttribute('data-pressing')) return;
      isPressed = false;
      window.clearTimeout(releaseTimer);
      const heldMs = performance.now() - downAt;
      const wait = Math.max(0, MIN_PRESS_MS - heldMs);
      const isDeepHold = heldMs >= SLOW_PRESS_MS;

      releaseTimer = window.setTimeout(() => {
        el.removeAttribute('data-pressing');
        resetOrigin();
        if (withRecoil && motionRef.current !== 'reduced' && exprRef.current !== 'essential') {
          el.setAttribute('data-recoil', isDeepHold ? 'deep' : 'tap');
          window.clearTimeout(recoilTimer);
          recoilTimer = window.setTimeout(() => {
            el.removeAttribute('data-recoil');
          }, 340);
        }
      }, wait);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || isDisabled()) return;
      startPress(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPressed) return;
      applyOrigin(e.clientX, e.clientY);
    };

    const onPointerUp = () => endPress(true);
    const onPointerCancel = () => endPress(false);
    const onPointerLeave = () => {
      if (isPressed) endPress(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || isDisabled()) return;
      if (e.key === ' ') startPress();
      if (e.key === 'Enter') {
        startPress();
        endPress(true);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') endPress(true);
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerCancel);
    el.addEventListener('pointerleave', onPointerLeave);
    el.addEventListener('keydown', onKeyDown);
    el.addEventListener('keyup', onKeyUp);
    el.addEventListener('blur', onPointerCancel);

    return () => {
      window.clearTimeout(releaseTimer);
      window.clearTimeout(recoilTimer);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerCancel);
      el.removeEventListener('pointerleave', onPointerLeave);
      el.removeEventListener('keydown', onKeyDown);
      el.removeEventListener('keyup', onKeyUp);
      el.removeEventListener('blur', onPointerCancel);
    };
  }, [ref, maxTilt, maxShift, soundKind]);
}

/**
 * Imperative magnetic hover attraction hook (zero React re-renders).
 * Pulls the target slightly toward pointer coordinates via `--mx-mag-x` / `--mx-mag-y`.
 */
export function useMagneticPull(
  ref: React.RefObject<HTMLElement | null>,
  options?: { strength?: number; expression?: ExpressionLevel },
) {
  const resolvedMotion = useResolvedMotion();
  const expression = useExpression(options?.expression);
  const strength = options?.strength ?? 8;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const amp = resolvedMotion === 'reduced' ? 0 : expressionAmplitude(expression);
    if (amp <= 0 || expression === 'essential') {
      el.style.removeProperty('--mx-mag-x');
      el.style.removeProperty('--mx-mag-y');
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.setProperty('--mx-mag-x', `${(nx * strength * amp).toFixed(2)}px`);
      el.style.setProperty('--mx-mag-y', `${(ny * strength * amp).toFixed(2)}px`);
    };

    const onLeave = () => {
      el.style.setProperty('--mx-mag-x', '0px');
      el.style.setProperty('--mx-mag-y', '0px');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [ref, resolvedMotion, expression, strength]);
}
