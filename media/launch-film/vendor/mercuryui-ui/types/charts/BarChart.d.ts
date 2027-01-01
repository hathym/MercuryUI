import * as React from 'react';
export interface BarChartDatum {
    label: string;
    value: number;
    color?: string;
}
export interface BarChartProps {
    data: BarChartDatum[];
    height?: number;
    color?: string;
    radius?: number;
    showGrid?: boolean;
    showAxes?: boolean;
    formatValue?: (value: number) => string;
    'aria-label'?: string;
    className?: string;
}
export declare function BarChart({ data, height, color, radius, showGrid, showAxes, formatValue, 'aria-label': ariaLabel, className, }: BarChartProps): React.JSX.Element;
