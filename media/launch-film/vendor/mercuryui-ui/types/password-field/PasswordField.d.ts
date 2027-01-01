import * as React from 'react';
import { PasswordFieldPreview as BasePassword } from '@base-ui/react/password-field';
export interface PasswordFieldProps extends Omit<BasePassword.Root.Props, 'children'>, Omit<BasePassword.Input.Props, 'id' | 'ref' | 'className' | 'children'> {
    /** Styles the group; native input attributes and handlers go to the input. */
    className?: string;
}
export declare const PasswordField: React.ForwardRefExoticComponent<PasswordFieldProps & React.RefAttributes<HTMLInputElement>>;
