import * as React from 'react';
export type ExpressiveMaterial = 'butter' | 'pistachio' | 'peach' | 'bubblegum' | 'periwinkle' | 'tangerine' | 'sky' | 'sage' | 'ink' | 'milk';
export declare const MATERIAL_CLASS: Record<ExpressiveMaterial, string>;
export interface RollingPickerItem {
    value: string | number;
    label: string;
}
export interface RollingPickerProps {
    items: RollingPickerItem[];
    value: string | number;
    onValueChange: (value: string | number) => void;
    label?: string;
    material?: ExpressiveMaterial;
    loop?: boolean;
    /** Enable 3D cylindrical drum perspective (`true` for default 520px depth, or a custom perspective distance in px). */
    perspective?: boolean | number;
    'aria-label'?: string;
    className?: string;
}
/**
 * Physically weighted rolling drum picker.
 * Supports pointer drag with velocity inertia, rubber-band boundaries, wheel scrubbing,
 * step buttons, optional 3D cylindrical perspective, and full keyboard navigation (ArrowUp/Down, Home, End).
 */
export declare function RollingPicker({ items, value, onValueChange, label, material, loop, perspective, 'aria-label': ariaLabel, className, }: RollingPickerProps): React.JSX.Element;
