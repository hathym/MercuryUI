import * as React from 'react';
export interface LiquidRangeProps {
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    label?: React.ReactNode;
    formatValue?: (value: number) => string;
    formatThumb?: (value: number) => string;
    fillColor?: string;
    trackColor?: string;
    ticks?: number;
    'aria-label'?: string;
    className?: string;
}
/**
 * Finger-first plump tactile slider with physical rubber-band overdrag elongation.
 * Pulling past 0% or 100% stretches the whole capsule horizontally and springs back on release.
 */
export declare function LiquidRange({ value, onValueChange, min, max, step, label, formatValue, formatThumb, fillColor, trackColor, ticks, 'aria-label': ariaLabel, className, }: LiquidRangeProps): React.JSX.Element;
