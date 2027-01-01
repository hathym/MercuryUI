import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import type { ExpressionLevel } from '../theme/Theme.js';
import type { ExpressiveMaterial } from '../expressive/RollingPicker.js';
export type ButtonVariant = 'neutral' | 'accent' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'quiet';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'xs' | 'sm' | 'md' | 'lg' | 'pill';
export type ButtonShape = 'pill' | 'circle' | 'squircle' | 'asymmetric';
export type ButtonState = 'idle' | 'loading' | 'success' | 'error';
export interface ButtonProps extends Omit<BaseButton.Props, 'className'> {
    variant?: ButtonVariant;
    shape?: ButtonShape;
    size?: ButtonSize;
    radius?: ButtonRadius;
    loading?: boolean;
    /** Fluid interactive state machine: idle -> loading -> success. */
    status?: ButtonState;
    loadingLabel?: React.ReactNode;
    successLabel?: React.ReactNode;
    /** Full-surface Mercury material override (butter, pistachio, peach, bubblegum, periwinkle, tangerine, sky, sage, ink). */
    material?: ExpressiveMaterial;
    /** Component-level expression override (essential | expressive | experimental). */
    expression?: ExpressionLevel;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    fullWidth?: boolean;
    className?: string;
    ref?: React.Ref<HTMLButtonElement>;
}
export declare function Button(props: ButtonProps): React.JSX.Element;
