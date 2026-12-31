import type { ToastIcons, ToastType } from './types';

/**
 * 24x24 stroke paths drawn with `pathLength={1}` so CSS stroke-dashoffset animations
 * can draw them smoothly. Path 0 is always the outer ring (rendered as a spinning arc
 * during `loading`, closing into a full circle on transition).
 */
const RING = 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18';

export const DEFAULT_TOAST_ICONS: Record<ToastType, string[]> = {
  success: [RING, 'M7.9 12.4l3 3 5.3-6'],
  error: [RING, 'M9.3 9.3l5.4 5.4', 'M14.7 9.3l-5.4 5.4'],
  warning: [RING, 'M12 7.6v5.2', 'M12 16.3h.01'],
  info: [RING, 'M12 11v5.2', 'M12 7.8h.01'],
  loading: [RING],
};

export function mergeToastIcons(
  current: Record<ToastType, string[]>,
  patch?: ToastIcons,
): Record<ToastType, string[]> {
  if (!patch) return current;
  const next: Record<ToastType, string[]> = { ...current };
  for (const type of Object.keys(patch) as ToastType[]) {
    const paths = patch[type];
    if (paths && paths.length > 0) {
      next[type] = [...paths];
    }
  }
  return next;
}
