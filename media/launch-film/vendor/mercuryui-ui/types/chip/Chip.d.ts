import * as React from 'react';
export interface BadgeProps extends React.ComponentProps<'span'> {
    tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
    variant?: 'soft' | 'solid' | 'outline';
    size?: 'sm' | 'md';
    dot?: boolean;
}
export declare function Badge({ tone, variant, size, dot, className, children, ...rest }: BadgeProps): React.JSX.Element;
export interface ChipProps extends Omit<React.ComponentProps<'button'>, 'onClick'> {
    selected?: boolean;
    onClick?: () => void;
    onRemove?: () => void;
    /** Accessible label for the remove button when the chip is also selectable via `onClick`. */
    removeLabel?: string;
}
export declare function Chip({ selected, onClick, onRemove, removeLabel, className, children, ...rest }: ChipProps): React.JSX.Element;
