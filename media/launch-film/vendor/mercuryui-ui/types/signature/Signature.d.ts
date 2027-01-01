import * as React from 'react';
import { type ButtonProps } from '../button/Button.js';
export type LiquidButtonState = 'idle' | 'loading' | 'success' | 'error';
export interface LiquidButtonProps extends Omit<ButtonProps, 'loading'> {
    status?: LiquidButtonState;
    loadingLabel?: React.ReactNode;
    successLabel?: React.ReactNode;
    errorLabel?: React.ReactNode;
}
export declare function LiquidButton({ status, loadingLabel, successLabel, errorLabel, children, className, ...rest }: LiquidButtonProps): React.JSX.Element;
export interface MorphingPopoverProps {
    trigger: React.ReactElement;
    title?: React.ReactNode;
    description?: React.ReactNode;
    children: React.ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
}
export declare function MorphingPopover({ trigger, title, description, children, side, }: MorphingPopoverProps): React.JSX.Element;
export interface LiquidTabOption {
    value: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
}
export interface LiquidTabsProps {
    options: LiquidTabOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    'aria-label'?: string;
    className?: string;
}
export declare function LiquidTabs({ options, value, defaultValue, onValueChange, 'aria-label': ariaLabel, className, }: LiquidTabsProps): React.JSX.Element;
export interface ExpandableCardProps {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    preview?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}
export declare function ExpandableCard({ title, subtitle, preview, children, className, }: ExpandableCardProps): React.JSX.Element;
export interface FluidBottomSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: React.ReactNode;
    /** Snap points as fractions of viewport height (0.2 to 0.94). */
    snapPoints?: number[];
    initialSnap?: number;
    children: React.ReactNode;
}
export declare function FluidBottomSheet({ open, onOpenChange, title, snapPoints, initialSnap, children, }: FluidBottomSheetProps): React.ReactPortal | null;
export interface MercuryDockItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
}
export interface MercuryDockProps {
    items: MercuryDockItem[];
    activeId?: string;
    defaultActiveId?: string;
    onSelect?: (id: string) => void;
    magnify?: boolean;
    className?: string;
}
export declare function MercuryDock({ items, activeId, defaultActiveId, onSelect, magnify, className, }: MercuryDockProps): React.JSX.Element;
export interface ElasticSwitchProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    'aria-label'?: string;
    className?: string;
}
export declare function ElasticSwitch({ checked, defaultChecked, onCheckedChange, 'aria-label': ariaLabel, className, }: ElasticSwitchProps): React.JSX.Element;
export interface SmartToastItem {
    id: string;
    title: string;
    description?: string;
    tone?: 'accent' | 'success' | 'warning' | 'danger';
    /** Optional 0–100 progress rendered as an inset bar inside the toast body. */
    progress?: number;
    undoLabel?: string;
    onUndo?: () => void;
}
export interface SmartToastStackProps {
    items: SmartToastItem[];
    onDismiss: (id: string) => void;
    className?: string;
}
export declare function SmartToastStack({ items, onDismiss, className }: SmartToastStackProps): React.JSX.Element;
export declare const StackedToasts: typeof SmartToastStack;
export interface LiquidSliderProps {
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    formatValue?: (v: number) => string;
    'aria-label'?: string;
    className?: string;
}
export declare function LiquidSlider({ value, defaultValue, onValueChange, min, max, step, formatValue, 'aria-label': ariaLabel, className, }: LiquidSliderProps): React.JSX.Element;
export interface MorphingSearchProps {
    suggestions: string[];
    recents?: string[];
    onSelect: (value: string) => void;
    placeholder?: string;
    className?: string;
}
export declare function MorphingSearch({ suggestions, recents, onSelect, placeholder, className, }: MorphingSearchProps): React.JSX.Element;
export interface AnimatedNumberProps {
    value: number;
    format?: Intl.NumberFormatOptions;
    locale?: string;
    prefix?: string;
    suffix?: string;
    className?: string;
}
export declare function AnimatedNumber({ value, format, locale, prefix, suffix, className, }: AnimatedNumberProps): React.JSX.Element;
export declare const AnimatedCounter: typeof AnimatedNumber;
export declare const NumberTicker: typeof AnimatedNumber;
