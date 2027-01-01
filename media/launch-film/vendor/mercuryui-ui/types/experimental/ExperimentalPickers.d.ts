import * as React from 'react';
import { type ExpressiveMaterial } from '../expressive/RollingPicker.js';
export interface ElasticNumberPadProps {
    value: string;
    onValueChange: (next: string) => void;
    onConfirm?: (value: string) => void;
    prefix?: string;
    maxLength?: number;
    allowDecimal?: boolean;
    className?: string;
}
export declare function ElasticNumberPad({ value, onValueChange, onConfirm, prefix, maxLength, allowDecimal, className, }: ElasticNumberPadProps): React.JSX.Element;
export interface RollingTimePickerProps {
    hour: number;
    minute: number;
    onChange: (next: {
        hour: number;
        minute: number;
    }) => void;
    minuteStep?: number;
    /** Enable 3D cylindrical drum perspective on both hour and minute drums. */
    perspective?: boolean | number;
    className?: string;
}
export declare function RollingTimePicker({ hour, minute, onChange, minuteStep, perspective, className, }: RollingTimePickerProps): React.JSX.Element;
export interface KineticCalendarProps {
    value?: Date;
    onValueChange?: (date: Date) => void;
    markedDays?: number[];
    className?: string;
}
export declare function KineticCalendar({ value, onValueChange, markedDays, className, }: KineticCalendarProps): React.JSX.Element;
export interface InteractiveRadialDialProps {
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max?: number;
    unit?: string;
    label?: string;
    color?: string;
    size?: number;
    className?: string;
}
/**
 * Rotary dial built on SegmentedGauge with discrete detents and central readout.
 */
export declare function InteractiveRadialDial({ value, onValueChange, min, max, unit, label, color, size, className, }: InteractiveRadialDialProps): React.JSX.Element;
export interface WalletCardItem {
    id: string;
    title: string;
    subtitle?: string;
    amount: string;
    last4?: string;
    material: ExpressiveMaterial;
}
export interface SwipeableCardWalletProps {
    cards: WalletCardItem[];
    activeId?: string;
    onActiveChange?: (id: string) => void;
    className?: string;
}
export declare function SwipeableCardWallet({ cards, activeId: activeProp, onActiveChange, className, }: SwipeableCardWalletProps): React.JSX.Element;
export interface PullToRevealProps {
    revealContent: React.ReactNode;
    children: React.ReactNode;
    threshold?: number;
    className?: string;
}
export declare function PullToReveal({ revealContent, children, threshold, className, }: PullToRevealProps): React.JSX.Element;
export interface DraggableColorMixerProps {
    onApplyColor?: (hex: string) => void;
    className?: string;
}
export declare function DraggableColorMixer({ onApplyColor, className }: DraggableColorMixerProps): React.JSX.Element;
