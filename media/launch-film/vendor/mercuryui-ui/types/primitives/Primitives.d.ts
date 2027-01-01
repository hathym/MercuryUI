import * as React from 'react';
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
    as?: 'p' | 'span' | 'div' | 'label' | 'code' | 'small';
    variant?: 'body' | 'label' | 'caption' | 'mono' | 'numeric';
    size?: 'xs' | 'sm' | 'md' | 'lg';
    weight?: 'regular' | 'medium' | 'semibold' | 'bold';
    tone?: 'primary' | 'secondary' | 'muted' | 'subtle' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
    truncate?: boolean;
}
export declare function Text({ as: Tag, variant, size, weight, tone, truncate, className, ...rest }: TextProps): React.JSX.Element;
export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    size?: 'display' | 'heading' | 'title' | 'md' | 'sm';
}
export declare function Heading({ level, size, className, ...rest }: HeadingProps): React.JSX.Element;
export interface LinkProps extends React.ComponentProps<'a'> {
    variant?: 'default' | 'subtle';
    underline?: 'hover' | 'always';
    external?: boolean;
}
export declare const Link: React.ForwardRefExoticComponent<Omit<LinkProps, "ref"> & React.RefAttributes<HTMLAnchorElement>>;
export interface IconProps extends React.ComponentProps<'span'> {
    size?: 'xs' | 'sm' | 'md' | 'lg';
    label?: string;
}
export declare function Icon({ size, label, className, children, ...rest }: IconProps): React.JSX.Element;
export declare function VisuallyHidden({ className, ...rest }: React.ComponentProps<'span'>): React.JSX.Element;
export interface DividerProps extends React.ComponentProps<'div'> {
    orientation?: 'horizontal' | 'vertical';
    label?: React.ReactNode;
    inset?: boolean;
}
export declare function Divider({ orientation, label, inset, className, ...rest }: DividerProps): React.JSX.Element;
export interface StatusDotProps extends React.ComponentProps<'span'> {
    tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
    label?: React.ReactNode;
}
export declare function StatusDot({ tone, label, className, ...rest }: StatusDotProps): React.JSX.Element;
export interface TagProps extends React.ComponentProps<'span'> {
    tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
    size?: 'sm' | 'md' | 'lg';
    icon?: React.ReactNode;
    onRemove?: () => void;
    removeLabel?: string;
}
export declare function Tag({ tone, size, icon, onRemove, removeLabel, className, children, ...rest }: TagProps): React.JSX.Element;
export interface SpinnerProps extends React.ComponentProps<'span'> {
    size?: 'xs' | 'sm' | 'md' | 'lg';
    tone?: 'default' | 'accent' | 'muted';
    label?: string;
}
export declare function Spinner({ size, tone, label, className, ...rest }: SpinnerProps): React.JSX.Element;
export interface CircularProgressProps extends React.ComponentProps<'div'> {
    /** 0 to 100. Omit for indeterminate mode. */
    value?: number;
    size?: number;
    thickness?: number;
    tone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
    showValue?: boolean;
    label?: string;
}
export declare function CircularProgress({ value, size, thickness, tone, showValue, label, className, ...rest }: CircularProgressProps): React.JSX.Element;
export interface AvatarGroupProps extends React.ComponentProps<'div'> {
    max?: number;
}
export declare function AvatarGroup({ max, className, children, ...rest }: AvatarGroupProps): React.JSX.Element;
