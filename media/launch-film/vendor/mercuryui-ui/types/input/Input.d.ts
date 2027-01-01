import * as React from 'react';
import { Field as BaseField } from '@base-ui/react/field';
import { Input as BaseInput } from '@base-ui/react/input';
import type { ExpressionLevel } from '../theme/Theme.js';
export interface InputProps extends Omit<BaseInput.Props, 'className'> {
    shape?: 'rounded' | 'pill';
    /** Animated floating/lifting label integrated into the tactile field. */
    label?: string;
    /** Natural clear button that emerges when the input has content. */
    clearable?: boolean;
    onClear?: () => void;
    /** Kinetic character counter (uses `maxLength` when provided). */
    showCount?: boolean;
    /** Friendly contextual validation state. */
    status?: 'default' | 'error' | 'success' | 'warning';
    /** Contextual validation or helper copy below the field. */
    hint?: string;
    /** Component-level expression override (essential | expressive | experimental). */
    expression?: ExpressionLevel;
    className?: string;
}
export declare const Input: React.ForwardRefExoticComponent<Omit<InputProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
export declare const Field: {
    Root({ className, ...rest }: Omit<BaseField.Root.Props, 'className'> & {
        className?: string;
    }): React.JSX.Element;
    Label({ className, ...rest }: Omit<BaseField.Label.Props, 'className'> & {
        className?: string;
    }): React.JSX.Element;
    Description({ className, ...rest }: Omit<BaseField.Description.Props, 'className'> & {
        className?: string;
    }): React.JSX.Element;
    Error({ className, ...rest }: Omit<BaseField.Error.Props, 'className'> & {
        className?: string;
    }): React.JSX.Element;
    Control: React.ForwardRefExoticComponent<Omit<InputProps, "ref"> & React.RefAttributes<HTMLInputElement>>;
};
