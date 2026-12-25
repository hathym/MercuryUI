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

export const MOTION_DURATIONS = {
  press: 85,
  hover: 150,
  toggle: 240,
  selection: 280,
  popover: 260,
  modal: 360,
  morph: 440,
} as const;

export const MOTION_EASING = {
  out: 'cubic-bezier(0.22, 1, 0.36, 1)',
  inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  press: 'cubic-bezier(0.2, 0, 0, 1)',
} as const;

export const MOTION_SPRINGS: Record<
  | 'snappy'
  | 'tactile'
  | 'selection'
  | 'popoverOpen'
  | 'popoverClose'
  | 'sheet'
  | 'expressive'
  | 'gentle'
  | 'squish'
  | 'elastic'
  | 'throw'
  | 'dial'
  | 'magnetic'
  | 'button'
  | 'switchSnap'
  | 'sliderDetent'
  | 'checkboxStamp'
  | 'inputLift'
  | 'toastDrop'
  | 'cardLift'
  | 'recoil',
  SpringConfig
> = {
  snappy: { response: 0.22, dampingRatio: 0.86 },
  tactile: { response: 0.28, dampingRatio: 0.72 },
  selection: { response: 0.32, dampingRatio: 0.76 },
  popoverOpen: { response: 0.34, dampingRatio: 0.78 },
  popoverClose: { response: 0.26, dampingRatio: 0.96 },
  sheet: { response: 0.38, dampingRatio: 0.82 },
  expressive: { response: 0.44, dampingRatio: 0.74 },
  gentle: { response: 0.5, dampingRatio: 0.9 },
  squish: { response: 0.24, dampingRatio: 0.62 },
  elastic: { response: 0.34, dampingRatio: 0.58 },
  throw: { response: 0.44, dampingRatio: 0.72 },
  dial: { response: 0.26, dampingRatio: 0.74 },
  magnetic: { response: 0.2, dampingRatio: 0.68 },
  /* Individual component motion personalities */
  button: { response: 0.23, dampingRatio: 0.66 },
  switchSnap: { response: 0.29, dampingRatio: 0.64 },
  sliderDetent: { response: 0.2, dampingRatio: 0.78 },
  checkboxStamp: { response: 0.26, dampingRatio: 0.56 },
  inputLift: { response: 0.32, dampingRatio: 0.88 },
  toastDrop: { response: 0.36, dampingRatio: 0.7 },
  cardLift: { response: 0.34, dampingRatio: 0.72 },
  recoil: { response: 0.31, dampingRatio: 0.54 },
};

const REST_DELTA = 0.0005;
const REST_SPEED = 0.005;

export function stepSpring(s: SpringState, cfg: SpringConfig, dt: number): boolean {
  const w0 = (2 * Math.PI) / Math.max(cfg.response, 0.01);
  const zeta = Math.min(Math.max(cfg.dampingRatio, 0.05), 1);
  const x0 = s.value - s.target;
  const v0 = s.velocity;
  let x: number;
  let v: number;

  if (zeta < 0.9999) {
    const a = zeta * w0;
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const e = Math.exp(-a * dt);
    const cos = Math.cos(wd * dt);
    const sin = Math.sin(wd * dt);
    x = e * (x0 * cos + ((v0 + a * x0) / wd) * sin);
    v = e * (v0 * cos - ((a * v0 + w0 * w0 * x0) / wd) * sin);
  } else {
    const e = Math.exp(-w0 * dt);
    const b = v0 + w0 * x0;
    x = e * (x0 + b * dt);
    v = e * (v0 - w0 * b * dt);
  }

  s.value = s.target + x;
  s.velocity = v;

  if (Math.abs(x) < REST_DELTA && Math.abs(v) < REST_SPEED) {
    s.value = s.target;
    s.velocity = 0;
    return true;
  }
  return false;
}

/**
 * Apple-style rubber-band resistance for overscroll and elastic drag past limits.
 * Returns a damped displacement that smoothly approaches `dimension` asymptotically.
 */
export function rubberBand(distance: number, dimension: number, constant = 0.55): number {
  if (dimension <= 0) return 0;
  const sign = distance < 0 ? -1 : 1;
  const abs = Math.abs(distance);
  return sign * ((abs * constant * dimension) / (dimension + constant * abs));
}
