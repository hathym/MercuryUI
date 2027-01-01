/**
 * Meridian solar-arc scrub: one pure function of the frame, used by the picture (clock digits, sky
 * palette, drums, city strip) and by the foley sheet (hour-drum ticks), so they cannot disagree.
 */
import { beat, CUE } from './beatGrid.ts';
import { MERIDIAN } from './layout.ts';

export const MERIDIAN_SCRUB = {
  startBeat: CUE.meridianGrab,
  endBeat: CUE.meridianRelease,
  fromMin: 6 * 60 + 30,
  toMin: 22 * 60 + 15,
} as const;

const smoother = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);

/** Minutes after midnight (local time of the active city) at a given frame. */
export function meridianMinutes(frame: number): number {
  const f0 = beat(MERIDIAN_SCRUB.startBeat);
  const f1 = beat(MERIDIAN_SCRUB.endBeat);
  const p = Math.max(0, Math.min(1, (frame - f0) / (f1 - f0)));
  const e = smoother(Math.pow(p, 0.94));
  return MERIDIAN_SCRUB.fromMin + (MERIDIAN_SCRUB.toMin - MERIDIAN_SCRUB.fromMin) * e;
}

/** Design-space X of the sun/moon disc on the solar arc for a time of day (minutes). */
export function arcOrbX(minutes: number): number {
  const dayFraction = (((minutes % 1440) + 1440) % 1440) / 1440;
  const vbX = 20 + dayFraction * 360;
  return MERIDIAN.arc.x + (vbX / 400) * MERIDIAN.arc.w;
}
