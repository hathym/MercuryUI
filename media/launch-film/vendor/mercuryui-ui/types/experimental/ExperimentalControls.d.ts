import * as React from 'react';
import { type ExpressionLevel } from '../theme/Theme.js';
import type { ExpressiveMaterial } from '../expressive/RollingPicker.js';
export interface StretchableButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    material?: ExpressiveMaterial;
    maxStretch?: number;
    expression?: ExpressionLevel;
}
/**
 * Pointer-following rubber-band button that physically stretches toward your finger
 * and snaps back with elastic recoil on release.
 */
export declare function StretchableButton({ material, maxStretch, expression, children, className, onClick, ...rest }: StretchableButtonProps): React.JSX.Element;
export interface MorphingCheckboxProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    label?: React.ReactNode;
    material?: ExpressiveMaterial;
    className?: string;
}
export declare function MorphingCheckbox({ checked: checkedProp, defaultChecked, onCheckedChange, label, material, className, }: MorphingCheckboxProps): React.JSX.Element;
export interface LiquidProgressProps {
    value: number;
    max?: number;
    label?: string;
    material?: ExpressiveMaterial;
    className?: string;
}
export declare function LiquidProgress({ value, max, label, material, className, }: LiquidProgressProps): React.JSX.Element;
export interface StickerReactionItem {
    id: string;
    emoji: string;
    label: string;
    count: number;
    active?: boolean;
    material?: ExpressiveMaterial;
}
export interface StickerReactionsProps {
    items: StickerReactionItem[];
    onToggle?: (id: string) => void;
    className?: string;
}
export declare function StickerReactions({ items, onToggle, className }: StickerReactionsProps): React.JSX.Element;
export interface MagneticSegmentOption {
    value: string;
    label: React.ReactNode;
}
export interface MagneticSegmentedControlProps {
    options: MagneticSegmentOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    'aria-label'?: string;
    className?: string;
}
export declare function MagneticSegmentedControl({ options, value: valueProp, defaultValue, onValueChange, 'aria-label': ariaLabel, className, }: MagneticSegmentedControlProps): React.JSX.Element;
export interface ElasticBottomNavItem {
    id: string;
    label: string;
    icon: React.ReactNode;
}
export interface ElasticBottomNavigationProps {
    items: ElasticBottomNavItem[];
    value: string;
    onValueChange: (id: string) => void;
    'aria-label'?: string;
    className?: string;
}
export declare function ElasticBottomNavigation({ items, value, onValueChange, 'aria-label': ariaLabel, className, }: ElasticBottomNavigationProps): React.JSX.Element;
export interface MorphingNotificationProps {
    title: React.ReactNode;
    summary?: React.ReactNode;
    icon?: React.ReactNode;
    tone?: 'tangerine' | 'butter' | 'pistachio' | 'periwinkle' | 'bubblegum';
    children?: React.ReactNode;
    defaultExpanded?: boolean;
    className?: string;
}
export declare function MorphingNotification({ title, summary, icon, tone, children, defaultExpanded, className, }: MorphingNotificationProps): React.JSX.Element;
