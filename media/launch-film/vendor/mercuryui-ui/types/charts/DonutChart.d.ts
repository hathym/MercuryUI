import * as React from 'react';
export interface DonutDatum {
    id: string;
    label: string;
    value: number;
    color?: string;
}
export interface DonutChartProps {
    data: DonutDatum[];
    size?: number;
    thickness?: number;
    centerLabel?: string;
    showLegend?: boolean;
    formatValue?: (value: number) => string;
    className?: string;
}
export declare function DonutChart({ data, size, thickness, centerLabel, showLegend, formatValue, className, }: DonutChartProps): React.JSX.Element;
