import * as React from 'react';
export interface DockProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    'aria-label'?: string;
    className?: string;
    children?: React.ReactNode;
}
declare function Root({ value, defaultValue, onValueChange, className, children, ...rest }: DockProps): React.JSX.Element;
declare function List({ className, children, onKeyDown, ...rest }: Omit<React.ComponentProps<'div'>, 'role'>): React.JSX.Element;
export interface DockItemProps extends Omit<React.ComponentProps<'button'>, 'value' | 'type' | 'role' | 'aria-checked' | 'tabIndex'> {
    value: string;
}
declare function Item({ value, className, disabled, onClick, children, ...rest }: DockItemProps): React.JSX.Element;
/**
 * Segmented bottom pill single-select dock using the radiogroup pattern.
 * The active indicator slides smoothly between items via measured
 * `--active-tab-left` and `--active-tab-width` CSS variables.
 */
export declare const Dock: {
    Root: typeof Root;
    List: typeof List;
    Item: typeof Item;
};
export {};
