import * as React from 'react';
export interface LineChartDatum {
    label: string;
    value: number;
}
export interface LineChartSeries {
    id: string;
    label: string;
    color?: string;
    data: LineChartDatum[];
}
export interface LineChartProps {
    /** Single series shorthand. */
    data?: LineChartDatum[];
    /** Multi-series mode (overrides `data`). Series are aligned by datum label. */
    series?: LineChartSeries[];
    variant?: 'area' | 'line';
    height?: number;
    color?: string;
    showGrid?: boolean;
    showAxes?: boolean;
    formatValue?: (value: number) => string;
    'aria-label'?: string;
    className?: string;
}
export declare function LineChart({ data, series: seriesProp, variant, height, color, showGrid, showAxes, formatValue, 'aria-label': ariaLabel, className, }: LineChartProps): React.JSX.Element;
