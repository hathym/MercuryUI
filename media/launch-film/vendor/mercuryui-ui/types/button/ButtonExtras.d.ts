import * as React from 'react';
import { type ButtonProps } from './Button.js';
export interface IconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'fullWidth'> {
    'aria-label': string;
}
export declare function IconButton({ shape, variant, ...rest }: IconButtonProps): React.JSX.Element;
export interface ButtonGroupProps extends React.ComponentProps<'div'> {
    attached?: boolean;
    orientation?: 'horizontal' | 'vertical';
}
export declare function ButtonGroup({ attached, orientation, className, ...rest }: ButtonGroupProps): React.JSX.Element;
export interface SplitButtonOption {
    id: string;
    label: string;
    icon?: React.ReactNode;
    shortcut?: string;
    tone?: 'default' | 'danger';
    disabled?: boolean;
    onSelect: () => void;
}
export interface SplitButtonProps {
    label: React.ReactNode;
    onClick: () => void;
    options: SplitButtonOption[];
    variant?: ButtonProps['variant'];
    size?: ButtonProps['size'];
    loading?: boolean;
    disabled?: boolean;
    menuLabel?: string;
    className?: string;
}
export declare function SplitButton({ label, onClick, options, variant, size, loading, disabled, menuLabel, className, }: SplitButtonProps): React.JSX.Element;
