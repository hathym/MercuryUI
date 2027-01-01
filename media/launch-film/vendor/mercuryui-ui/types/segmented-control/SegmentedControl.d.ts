import * as React from 'react';
export interface SegmentedOption {
    value: string;
    label: string;
    icon?: React.ReactNode;
    disabled?: boolean;
}
export interface SegmentedControlProps {
    options: SegmentedOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    size?: 'sm' | 'md' | 'lg';
    'aria-label'?: string;
    className?: string;
}
/**
 * Compact inline sliding-pill single-select switcher with drag-to-select support.
 */
export declare function SegmentedControl({ options, value, defaultValue, onValueChange, size, 'aria-label': ariaLabel, className, }: SegmentedControlProps): React.JSX.Element;
