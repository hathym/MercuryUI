import * as React from 'react';

export interface Point {
  x: number;
  y: number;
}

/**
 * Generates a smooth, monotonic-ish cubic Bézier SVG path through `pts`
 * using Fritsch-Carlson style tangent clamping so curves never overshoot
 * above local maxima or below the baseline (critical for real metrics!).
 */
export function smoothCurvePath(pts: Point[]): string {
  const n = pts.length;
  if (n === 0) return '';
  if (n === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  if (n === 2) {
    return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} L ${pts[1].x.toFixed(1)} ${pts[1].y.toFixed(1)}`;
  }

  // Compute segment slopes
  const dxs: number[] = [];
  const dys: number[] = [];
  const ms: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    const dx = pts[i + 1].x - pts[i].x;
    const dy = pts[i + 1].y - pts[i].y;
    dxs.push(dx);
    dys.push(dy);
    ms.push(dx !== 0 ? dy / dx : 0);
  }

  // Monotone tangents
  const tangents: number[] = [ms[0]];
  for (let i = 1; i < n - 1; i++) {
    const m0 = ms[i - 1];
    const m1 = ms[i];
    if (m0 * m1 <= 0) {
      tangents.push(0);
    } else {
      const dx0 = dxs[i - 1];
      const dx1 = dxs[i];
      const common = dx0 + dx1;
      tangents.push((3 * common) / ((common + dx1) / m0 + (common + dx0) / m1));
    }
  }
  tangents.push(ms[n - 2]);

  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const dx = dxs[i] / 3;
    const cp1x = p0.x + dx;
    const cp1y = p0.y + tangents[i] * dx;
    const cp2x = p1.x - dx;
    const cp2y = p1.y - tangents[i + 1] * dx;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export function areaFillPath(pts: Point[], baselineY: number): string {
  if (pts.length === 0) return '';
  const curve = smoothCurvePath(pts);
  const last = pts[pts.length - 1];
  const first = pts[0];
  return `${curve} L ${last.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`;
}

/**
 * Computes clean "nice" max value and tick marks starting from 0 (or min).
 */
export function niceTicks(minRaw: number, maxRaw: number, count = 4): { min: number; max: number; ticks: number[] } {
  if (maxRaw <= minRaw) {
    return { min: 0, max: Math.max(10, minRaw || 10), ticks: [0, 5, 10] };
  }
  const span = maxRaw - minRaw;
  const roughStep = span / Math.max(1, count - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const norm = roughStep / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10) * mag;
  const min = Math.floor(minRaw / step) * step;
  const max = Math.ceil(maxRaw / step) * step;
  const ticks: number[] = [];
  for (let v = min; v <= max + step * 0.001; v += step) {
    ticks.push(Math.abs(v) < step * 1e-10 ? 0 : Number(v.toPrecision(12)));
  }
  return { min, max, ticks };
}

/**
 * Tracks live element width via ResizeObserver so SVG charts never distort text or strokes.
 */
export function useContainerWidth(ref: React.RefObject<HTMLElement | null>, fallback = 320): number {
  const [width, setWidth] = React.useState(fallback);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const w = Math.floor(el.getBoundingClientRect().width);
      if (w > 0) setWidth(w);
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return width;
}

/** A shared signed scale for Cartesian charts. Always include zero; an empty
 * or all-zero series uses [0, 1] so the mapping is still defined. */
export function valueScale(values: number[], top: number, height: number) {
  const lo = values.reduce((min, v) => Math.min(min, v), 0);
  const hi = values.reduce((max, v) => Math.max(max, v), 0);
  const { min, max, ticks } = niceTicks(lo, lo === hi ? 1 : hi);
  const yAt = (v: number) => top + ((max - v) / (max - min)) * height;
  return { yAt, zeroY: yAt(0), ticks };
}

export function formatCompact(value: number): string {
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (Math.abs(value) >= 10_000) return `${(value / 1_000).toFixed(0)}k`;
  if (Math.abs(value) >= 1_000) return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}k`;
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

/** Mercury's calm, harmonious dark-first categorical palette (OKLCH). */
/**
 * Chart ramp backed by semantic tokens so charts share the system palette
 * and follow the active theme. Values are CSS var() references; apply them
 * through `style` (not SVG presentation attributes, which reject var()).
 */
export const CHART_PALETTE = [
  'var(--mx-chart-1)', // accent
  'var(--mx-chart-2)', // success
  'var(--mx-chart-3)', // warning
  'var(--mx-chart-4)', // danger
  'var(--mx-chart-5)', // neutral subtle
  'var(--mx-chart-6)', // neutral muted
];
