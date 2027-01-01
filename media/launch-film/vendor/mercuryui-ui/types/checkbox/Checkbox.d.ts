import * as React from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import type { ExpressionLevel } from '../theme/Theme.js';
import type { ExpressiveMaterial } from '../expressive/RollingPicker.js';
export interface CheckboxProps extends Omit<BaseCheckbox.Root.Props, 'className'> {
    /** Optional Mercury material tint when checked. */
    material?: ExpressiveMaterial;
    /** Component-level expression override (essential | expressive | experimental). */
    expression?: ExpressionLevel;
    className?: string;
}
export declare const Checkbox: React.ForwardRefExoticComponent<Omit<CheckboxProps, "ref"> & React.RefAttributes<HTMLElement>>;
