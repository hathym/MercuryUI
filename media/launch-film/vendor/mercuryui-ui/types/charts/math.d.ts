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
export declare function smoothCurvePath(pts: Point[]): string;
export declare function areaFillPath(pts: Point[], baselineY: number): string;
/**
 * Computes clean "nice" max value and tick marks starting from 0 (or min).
 */
export declare function niceTicks(minRaw: number, maxRaw: number, count?: number): {
    min: number;
    max: number;
    ticks: number[];
};
/**
 * Tracks live element width via ResizeObserver so SVG charts never distort text or strokes.
 */
export declare function useContainerWidth(ref: React.RefObject<HTMLElement | null>, fallback?: number): number;
/** A shared signed scale for Cartesian charts. Always include zero; an empty
 * or all-zero series uses [0, 1] so the mapping is still defined. */
export declare function valueScale(values: number[], top: number, height: number): {
    yAt: (v: number) => number;
    zeroY: number;
    ticks: number[];
};
export declare function formatCompact(value: number): string;
/** Mercury's calm, harmonious dark-first categorical palette (OKLCH). */
/**
 * Chart ramp backed by semantic tokens so charts share the system palette
 * and follow the active theme. Values are CSS var() references; apply them
 * through `style` (not SVG presentation attributes, which reject var()).
 */
export declare const CHART_PALETTE: string[];
