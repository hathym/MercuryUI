import * as React from 'react';
export interface TooltipBarItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
}
export interface TooltipBarProps {
    items: TooltipBarItem[];
    side?: 'top' | 'bottom';
    sideOffset?: number;
    'aria-label'?: string;
    className?: string;
}
/**
 * Icon action bar backed by ONE shared Base UI Tooltip handle.
 * Moving across items smoothly glides and resizes the single tooltip pill.
 * Never hover-only: every button exposes `aria-label`, works via keyboard focus,
 * and activates immediately on touch tap.
 */
export declare function TooltipBar({ items, side, sideOffset, 'aria-label': ariaLabel, className, }: TooltipBarProps): React.JSX.Element;
