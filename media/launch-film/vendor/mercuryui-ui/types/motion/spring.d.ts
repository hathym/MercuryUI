/**
 * Frame-rate independent analytical damped spring (unit mass) and centralized
 * Mercury motion presets. Behaves identically at 60, 90, 120 and 240 Hz and can
 * be retargeted mid-flight while preserving instantaneous velocity.
 *
 * Parameters follow the SwiftUI response / dampingRatio model:
 *   response      roughly the natural period in seconds (smaller = snappier)
 *   dampingRatio  1 = critically damped (no overshoot), 0.62 = playful tactile bounce
 */
export interface SpringConfig {
    response: number;
    dampingRatio: number;
}
export interface SpringState {
    value: number;
    velocity: number;
    target: number;
}
export declare const MOTION_DURATIONS: {
    readonly press: 95;
    readonly hover: 180;
    readonly toggle: 290;
    readonly selection: 330;
    readonly popover: 240;
    readonly modal: 420;
    readonly morph: 480;
};
export declare const MOTION_EASING: {
    readonly out: 'cubic-bezier(0.22, 1, 0.36, 1)';
    readonly inOut: 'cubic-bezier(0.4, 0, 0.2, 1)';
    readonly press: 'cubic-bezier(0.2, 0, 0, 1)';
};
export declare const MOTION_SPRINGS: Record<'snappy' | 'tactile' | 'selection' | 'popoverOpen' | 'popoverClose' | 'sheet' | 'expressive' | 'gentle' | 'squish' | 'elastic' | 'throw' | 'dial' | 'magnetic' | 'button' | 'switchSnap' | 'sliderDetent' | 'checkboxStamp' | 'inputLift' | 'toastDrop' | 'cardLift' | 'recoil', SpringConfig>;
export declare function stepSpring(s: SpringState, cfg: SpringConfig, dt: number): boolean;
/**
 * Apple-style rubber-band resistance for overscroll and elastic drag past limits.
 * Returns a damped displacement that smoothly approaches `dimension` asymptotically.
 */
export declare function rubberBand(distance: number, dimension: number, constant?: number): number;
