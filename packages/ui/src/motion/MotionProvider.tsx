import * as React from 'react';
import type { SpringConfig } from './spring';

/**
 * liquid   droplet morph with a connecting neck and content blur (default)
 * plain    same surface morph without the neck and blur (weak devices, rendering issues)
 * reduced  short opacity fade, no spatial motion
 * system   liquid, or reduced when the OS asks for reduced motion
 */
export type MotionMode = 'system' | 'liquid' | 'plain' | 'reduced';
export type ResolvedMotion = 'liquid' | 'plain' | 'reduced';

export interface MorphStats {
  direction: 'open' | 'close';
  mode: ResolvedMotion;
  frames: number;
  durationMs: number;
  avgFrameMs: number;
  worstFrameMs: number;
}

export interface MotionSettings {
  mode: MotionMode;
  open: SpringConfig;
  close: SpringConfig;
  /** Debug only: slows every morph down (1 = real time). */
  timeScale: number;
  /** Debug only: called after every morph settles. */
  onStats?: (stats: MorphStats) => void;
}

export const defaultMotion: MotionSettings = {
  mode: 'system',
  open: { response: 0.27, dampingRatio: 0.82 },
  close: { response: 0.205, dampingRatio: 0.94 },
  timeScale: 1,
};

interface MotionContextValue extends MotionSettings {
  /** Reactive resolved mode for the nearest provider; null on the fallback context. */
  resolvedMotion: ResolvedMotion | null;
  /** True only when a provider downgraded from liquid due to slow morph frames. */
  performanceDowngraded: boolean;
  reportPerformance: (stats: MorphStats) => void;
}

const noopReport = () => {};

const defaultContext: MotionContextValue = {
  ...defaultMotion,
  resolvedMotion: null,
  performanceDowngraded: false,
  reportPerformance: noopReport,
};

const MotionContext = React.createContext<MotionContextValue>(defaultContext);

/* Shared OS reduced-motion subscription so every consumer listens through one MediaQueryList. */
const reducedMotionListeners = new Set<() => void>();
let reducedMotionQuery: MediaQueryList | null = null;

function ensureReducedMotionQuery(): MediaQueryList | null {
  if (typeof matchMedia === 'undefined') return null;
  if (!reducedMotionQuery) {
    reducedMotionQuery = matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionQuery.addEventListener('change', () => {
      for (const listener of reducedMotionListeners) listener();
    });
  }
  return reducedMotionQuery;
}

function subscribeReducedMotion(listener: () => void) {
  ensureReducedMotionQuery();
  reducedMotionListeners.add(listener);
  return () => {
    reducedMotionListeners.delete(listener);
  };
}

function getReducedMotionSnapshot(): boolean {
  return ensureReducedMotionQuery()?.matches ?? false;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/** Live OS `prefers-reduced-motion: reduce` state; updates while mounted. */
export function useOsReducedMotion(): boolean {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
}

export function MotionProvider(props: Partial<MotionSettings> & { children: React.ReactNode }) {
  const { children, mode, open, close, timeScale, onStats } = props;
  const parent = React.useContext(MotionContext);
  const osReduced = useOsReducedMotion();
  const [performanceDowngraded, setPerformanceDowngraded] = React.useState(false);
  const slowMorphsRef = React.useRef(0);

  const reportPerformance = React.useCallback((stats: MorphStats) => {
    if (stats.mode === 'liquid' && stats.frames > 4 && stats.avgFrameMs > 25) {
      slowMorphsRef.current += 1;
      if (slowMorphsRef.current >= 2) setPerformanceDowngraded(true);
    }
  }, []);

  const effectiveMode = mode ?? parent.mode;
  const inheritedDowngrade = parent.performanceDowngraded;
  const isDowngraded = performanceDowngraded || inheritedDowngrade;
  const resolvedMotion: ResolvedMotion =
    effectiveMode === 'system'
      ? osReduced
        ? 'reduced'
        : isDowngraded
          ? 'plain'
          : 'liquid'
      : effectiveMode;

  const value = React.useMemo<MotionContextValue>(
    () => ({
      mode: effectiveMode,
      open: open ?? parent.open,
      close: close ?? parent.close,
      timeScale: timeScale ?? parent.timeScale,
      onStats: onStats ?? parent.onStats,
      resolvedMotion,
      performanceDowngraded: isDowngraded,
      reportPerformance,
    }),
    [effectiveMode, open, close, timeScale, onStats, parent, resolvedMotion, isDowngraded, reportPerformance],
  );
  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotionSettings(): MotionSettings {
  return React.useContext(MotionContext);
}

/** Reactive resolved motion mode (tracks OS preference and per-provider performance downgrade). */
export function useResolvedMotion(): ResolvedMotion {
  const ctx = React.useContext(MotionContext);
  const osReduced = useOsReducedMotion();
  if (ctx.resolvedMotion) return ctx.resolvedMotion;
  if (ctx.mode !== 'system') return ctx.mode;
  return osReduced ? 'reduced' : 'liquid';
}

/** Reports morph performance to the nearest provider for per-provider downgrade. */
export function useReportMorphPerformance(): (stats: MorphStats) => void {
  return React.useContext(MotionContext).reportPerformance;
}

/**
 * Pure-ish resolution helper for call sites outside React. Respects the current OS
 * preference and an optional slow-morph count; components should use `useResolvedMotion()`.
 */
export function resolveMotion(mode: MotionMode, slowMorphs = 0): ResolvedMotion {
  if (mode !== 'system') return mode;
  if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'reduced';
  }
  return slowMorphs >= 2 ? 'plain' : 'liquid';
}
