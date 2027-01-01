import * as React from 'react';
import { type ExpressiveMaterial } from './RollingPicker.js';
export interface StickerBadgeProps {
    children: React.ReactNode;
    material?: ExpressiveMaterial;
    shape?: 'pill' | 'ticket' | 'blob';
    rotate?: number;
    onClick?: () => void;
    pressed?: boolean;
    className?: string;
}
export declare function StickerBadge({ children, material, shape, rotate, onClick, pressed, className, }: StickerBadgeProps): React.JSX.Element;
export interface KineticTypeProps {
    text: string;
    size?: string;
    baseWeight?: number;
    peakWeight?: number;
    className?: string;
}
export declare function KineticType({ text, size, baseWeight, peakWeight, className, }: KineticTypeProps): React.JSX.Element;
export interface OrbitMenuItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    material?: ExpressiveMaterial;
    onSelect: () => void;
}
export interface OrbitMenuProps {
    items: OrbitMenuItem[];
    radius?: number;
    label?: string;
    className?: string;
}
export declare function OrbitMenu({ items, radius, label, className }: OrbitMenuProps): React.JSX.Element;
export type MorphingFabPlacement = 'auto' | 'up' | 'down' | 'inline';
export type MorphingFabAlign = 'center' | 'start' | 'end';
export interface MorphingFabProps {
    label: string;
    material?: ExpressiveMaterial;
    icon?: React.ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    placement?: MorphingFabPlacement;
    align?: MorphingFabAlign;
    children: (close: () => void) => React.ReactNode;
    className?: string;
}
export declare function MorphingFab({ label, material, icon, open: openProp, defaultOpen, onOpenChange, placement, align, children, className, }: MorphingFabProps): React.JSX.Element;
export interface SegmentedGaugeProps {
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max?: number;
    segments?: number;
    unit?: string;
    label?: string;
    activeColor?: string;
    size?: number;
    className?: string;
}
export declare function SegmentedGauge({ value, onValueChange, min, max, segments, unit, label, activeColor, size, className, }: SegmentedGaugeProps): React.JSX.Element;
export interface ElasticAccordionItem {
    id: string;
    title: string;
    material?: ExpressiveMaterial;
    content: React.ReactNode;
}
export interface ElasticAccordionProps {
    items: ElasticAccordionItem[];
    defaultOpenId?: string;
    className?: string;
}
export declare function ElasticAccordion({ items, defaultOpenId, className }: ElasticAccordionProps): React.JSX.Element;
export interface PeelCardProps {
    front: React.ReactNode;
    back: React.ReactNode;
    frontMaterial?: ExpressiveMaterial;
    backMaterial?: ExpressiveMaterial;
    peelLabel?: string;
    closeLabel?: string;
    className?: string;
}
export declare function PeelCard({ front, back, frontMaterial, backMaterial, peelLabel, closeLabel, className, }: PeelCardProps): React.JSX.Element;
export interface MagneticDockItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
}
export interface MagneticDockProps {
    items: MagneticDockItem[];
    value: string;
    onValueChange: (id: string) => void;
    'aria-label'?: string;
    className?: string;
}
export declare function MagneticDock({ items, value, onValueChange, 'aria-label': ariaLabel, className, }: MagneticDockProps): React.JSX.Element;
