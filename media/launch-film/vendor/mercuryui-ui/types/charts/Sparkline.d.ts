import * as React from 'react';
export interface SparklineProps {
    data: number[];
    width?: number;
    height?: number;
    color?: string;
    showFill?: boolean;
    showEndDot?: boolean;
    'aria-label'?: string;
    className?: string;
}
export declare function Sparkline({ data, width, height, color, showFill, showEndDot, 'aria-label': ariaLabel, className, }: SparklineProps): React.JSX.Element;
