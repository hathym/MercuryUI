import * as React from 'react';
import { useMotionSettings, useResolvedMotion } from './MotionProvider';
import { MOTION_SPRINGS, stepSpring, type SpringConfig, type SpringState } from './spring';

/**
 * Imperative, zero-rerender interruptible spring runner.
 * Calls `onUpdate(value)` on every animation frame with velocity preserved across retargets.
 */
export function useSpringAnimation(
  onUpdate: (value: number) => void,
  config: SpringConfig = MOTION_SPRINGS.tactile,
) {
  const resolvedMotion = useResolvedMotion();
  const settings = useMotionSettings();
  const stateRef = React.useRef<SpringState>({ value: 0, velocity: 0, target: 0 });
  const rafRef = React.useRef(0);
  const completion = React.useRef<(() => void) | undefined>(undefined);
  const updateRef = React.useRef(onUpdate);
  updateRef.current = onUpdate;
  const configRef = React.useRef(config);
  configRef.current = config;
  const settingsRef = React.useRef(settings);
  settingsRef.current = settings;
  const motionRef = React.useRef(resolvedMotion);
  motionRef.current = resolvedMotion;

  const stop = React.useCallback(() => {
    completion.current = undefined;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
  }, []);

  const setImmediate = React.useCallback(
    (value: number) => {
      stop();
      stateRef.current.value = value;
      stateRef.current.target = value;
      stateRef.current.velocity = 0;
      updateRef.current(value);
    },
    [stop],
  );

  const animateTo = React.useCallback(
    (target: number, opts?: { velocity?: number; config?: SpringConfig; onComplete?: () => void }) => {
      const s = stateRef.current;
      s.target = target;
      if (opts?.velocity !== undefined) s.velocity = opts.velocity;

      if (motionRef.current === 'reduced') {
        stop();
        s.value = target;
        s.velocity = 0;
        updateRef.current(target);
        opts?.onComplete?.();
        return;
      }

      const cfg = opts?.config ?? configRef.current;
      stop();
      completion.current = opts?.onComplete;
      let prev = performance.now();

      const tick = (now: number) => {
        const rawDt = Math.max(0.001, Math.min(0.05, (now - prev) / 1000));
        prev = now;
        const scale = Math.max(0.05, settingsRef.current.timeScale || 1);
        const done = stepSpring(s, cfg, rawDt * scale);
        updateRef.current(s.value);
        if (!done) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = 0;
          completion.current = undefined;
          opts?.onComplete?.();
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [stop],
  );

  React.useLayoutEffect(() => {
    if (resolvedMotion !== 'reduced' || !rafRef.current) return;
    const finish = completion.current;
    setImmediate(stateRef.current.target);
    finish?.();
  }, [resolvedMotion, setImmediate]);

  React.useEffect(() => stop, [stop]);

  return React.useMemo(() => ({ stateRef, animateTo, setImmediate, stop }), [animateTo, setImmediate, stop]);
}
