import * as React from 'react';
export interface TooltipProps {
    content: React.ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
    children: React.ReactElement;
}
export declare function Tooltip({ content, side, delay, children }: TooltipProps): React.JSX.Element;
export interface HoverCardProps {
    trigger: React.ReactElement;
    children: React.ReactNode;
    side?: 'top' | 'bottom' | 'left' | 'right';
}
export declare function HoverCard({ trigger, children, side }: HoverCardProps): React.JSX.Element;
export interface CommandItem {
    id: string;
    label: string;
    description?: string;
    group?: string;
    keywords?: string[];
    shortcut?: string;
    icon?: React.ReactNode;
    onSelect: () => void;
}
export interface CommandPaletteProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    items: CommandItem[];
    placeholder?: string;
    emptyText?: string;
    title?: string;
}
export declare function CommandPalette({ open, onOpenChange, items, placeholder, emptyText, title, }: CommandPaletteProps): React.ReactPortal | null;
export declare const SpotlightSearch: typeof CommandPalette;
export interface DrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    side?: 'left' | 'right' | 'bottom';
    title?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}
export declare function Drawer({ open, onOpenChange, side, title, children, className, }: DrawerProps): React.ReactPortal | null;
export interface BottomSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: React.ReactNode;
    description?: React.ReactNode;
    /** Optional multi-snap heights as viewport fractions (e.g. [0.42, 0.86]) with rubber-band drag. */
    snapPoints?: number[];
    initialSnap?: number;
    children: React.ReactNode;
}
export declare function BottomSheet({ open, onOpenChange, title, description, snapPoints, initialSnap, children, }: BottomSheetProps): React.JSX.Element;
export declare const Sheet: typeof BottomSheet;
export interface ActionSheetAction {
    id: string;
    label: string;
    icon?: React.ReactNode;
    tone?: 'default' | 'danger';
    onSelect: () => void;
}
export interface ActionSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title?: string;
    actions: ActionSheetAction[];
}
export declare function ActionSheet({ open, onOpenChange, title, actions }: ActionSheetProps): React.JSX.Element;
export interface FullscreenDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: React.ReactNode;
    actions?: React.ReactNode;
    children: React.ReactNode;
}
export declare function FullscreenDialog({ open, onOpenChange, title, actions, children, }: FullscreenDialogProps): React.ReactPortal | null;
export interface SpeedDialAction {
    id: string;
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
}
export interface SpeedDialProps {
    actions: SpeedDialAction[];
    ariaLabel?: string;
    className?: string;
}
export declare function SpeedDial({ actions, ariaLabel, className }: SpeedDialProps): React.JSX.Element;
