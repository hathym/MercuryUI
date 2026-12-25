import { useResolvedMotion } from '../motion/MotionProvider';

/**
 * Live reduced-motion detector combining MotionProvider resolution and the OS media query.
 */
export function useReducedMotion(): boolean {
  return useResolvedMotion() === 'reduced';
}
