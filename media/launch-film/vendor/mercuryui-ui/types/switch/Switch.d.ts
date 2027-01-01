import * as React from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { type ExpressionLevel } from '../theme/Theme.js';
export interface SwitchProps extends Omit<BaseSwitch.Root.Props, 'className'> {
    /** Component-level expression override (essential | expressive | experimental). */
    expression?: ExpressionLevel;
    className?: string;
}
/**
 * Tactile draggable switch with stretchable thumb, track displacement reaction,
 * magnetic endpoints, and velocity-aware snapping.
 * Preserves full Base UI Switch accessibility, keyboard, and form behavior.
 */
export declare const Switch: React.ForwardRefExoticComponent<Omit<SwitchProps, "ref"> & React.RefAttributes<HTMLElement>>;
