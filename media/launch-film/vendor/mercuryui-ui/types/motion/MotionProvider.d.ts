import * as React from 'react';
import type { SpringConfig } from './spring.js';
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
export declare const defaultMotion: MotionSettings;
/** Live OS `prefers-reduced-motion: reduce` state; updates while mounted. */
export declare function useOsReducedMotion(): boolean;
export declare function MotionProvider(props: Partial<MotionSettings> & {
    children: React.ReactNode;
}): React.JSX.Element;
export declare function useMotionSettings(): MotionSettings;
/** Reactive resolved motion mode (tracks OS preference and per-provider performance downgrade). */
export declare function useResolvedMotion(): ResolvedMotion;
/** Reports morph performance to the nearest provider for per-provider downgrade. */
export declare function useReportMorphPerformance(): (stats: MorphStats) => void;
/**
 * Pure-ish resolution helper for call sites outside React. Respects the current OS
 * preference and an optional slow-morph count; components should use `useResolvedMotion()`.
 */
export declare function resolveMotion(mode: MotionMode, slowMorphs?: number): ResolvedMotion;
