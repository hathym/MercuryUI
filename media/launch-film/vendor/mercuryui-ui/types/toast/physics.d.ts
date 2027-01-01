import type { ResolvedToastSprings, ToastSpringConfig, ToastSpringSettings } from './types.js';
export declare const DEFAULT_TOAST_SPRINGS: ResolvedToastSprings;
/**
 * Bakes a spring into a CSS `linear()` easing curve and settle duration (ms)
 * so CSS transitions and keyframes run off the main thread.
 */
export declare function toastSpringEasing(config?: ToastSpringConfig): {
    easing: string;
    duration: number;
};
export declare function mergeToastSprings(current: ResolvedToastSprings, patch?: ToastSpringSettings): ResolvedToastSprings;
/**
 * Sub-stepped mass-spring-damper on a single scalar value.
 * Preserves instantaneous velocity when retargeted mid-flight.
 */
export declare class ToastSpring {
    x: number;
    v: number;
    to: number;
    cfg: Required<ToastSpringConfig>;
    constructor(x: number, cfg: ToastSpringConfig);
    tune(c: ToastSpringConfig): void;
    /** Advance by `dt` seconds. Returns `true` while still moving. */
    step(dt: number): boolean;
}
export declare function runToastFrame(task: (dt: number) => boolean): void;
export declare function stopToastFrame(task: (dt: number) => boolean): void;
