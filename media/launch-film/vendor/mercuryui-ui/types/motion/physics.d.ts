import * as React from 'react';
import { type TactileSoundKind } from './sound.js';
import { type ExpressionLevel } from '../theme/Theme.js';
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
export declare function createVelocityTracker(smoothing?: number): VelocityTracker;
/**
 * Projects a resting position from an initial coordinate + velocity using natural friction.
 */
export declare function projectInertia(position: number, velocity: number, deceleration?: number): number;
/**
 * Snaps a projected coordinate to the nearest magnetic anchor point.
 */
export declare function snapToNearest(projected: number, anchors: readonly number[]): number;
/**
 * Clamps a coordinate to `[min, max]` while applying asymptotic rubber-band stretch beyond edges.
 */
export declare function elasticClamp(value: number, min: number, max: number, overflowLimit?: number, constant?: number): {
    value: number;
    overscroll: number;
};
/**
 * Multiplier for motion amplitude by expression level.
 */
export declare function expressionAmplitude(level: ExpressionLevel): number;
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
/**
 * Imperative, zero-rerender directional compression & press physics hook.
 * Writes `--mx-press-x`, `--mx-press-y`, `--mx-press-dx`, `--mx-press-dy`,
 * `--mx-press-rx`, `--mx-press-ry`, and `data-pressing` directly to the DOM.
 */
export declare function useTactilePress(ref: React.RefObject<HTMLElement | null>, options?: TactilePressOptions): void;
/**
 * Imperative magnetic hover attraction hook (zero React re-renders).
 * Pulls the target slightly toward pointer coordinates via `--mx-mag-x` / `--mx-mag-y`.
 */
export declare function useMagneticPull(ref: React.RefObject<HTMLElement | null>, options?: {
    strength?: number;
    expression?: ExpressionLevel;
}): void;
