import * as React from 'react';
import { Slider as BaseSlider } from '@base-ui/react/slider';
import { type ExpressionLevel } from '../theme/Theme.js';
export interface SliderProps extends Omit<BaseSlider.Root.Props, 'className'> {
    'aria-label'?: string;
    /** Optional visible label paired with integrated value pill. */
    label?: string;
    /** Show integrated numeric readout badge. Defaults to true when `label` is set. */
    showValue?: boolean;
    formatValue?: (value: number) => string;
    /** Render discrete tick marks along the track. */
    ticks?: number | boolean;
    /** Component-level expression override (essential | expressive | experimental). */
    expression?: ExpressionLevel;
    className?: string;
}
export declare const Slider: React.ForwardRefExoticComponent<Omit<SliderProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
