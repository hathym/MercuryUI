import * as React from 'react';
import { CarouselGallery } from '../gallery/CarouselGallery.js';
import { FilmstripGallery } from '../gallery/FilmstripGallery.js';
import { MasonryGallery } from '../gallery/MasonryGallery.js';
export declare const Carousel: typeof CarouselGallery;
export declare const ImageGallery: typeof FilmstripGallery;
export declare const Filmstrip: typeof FilmstripGallery;
export declare const MasonryGrid: typeof MasonryGallery;
export interface ImageZoomProps {
    src: string;
    alt: string;
    scale?: number;
    className?: string;
}
export declare function ImageZoom({ src, alt, scale, className }: ImageZoomProps): React.JSX.Element;
export interface ImageComparisonProps {
    beforeSrc: string;
    afterSrc: string;
    beforeAlt?: string;
    afterAlt?: string;
    initialPosition?: number;
    height?: number;
    className?: string;
}
export declare function ImageComparison({ beforeSrc, afterSrc, beforeAlt, afterAlt, initialPosition, height, className, }: ImageComparisonProps): React.JSX.Element;
export interface ResizablePanelsProps {
    left: React.ReactNode;
    right: React.ReactNode;
    defaultRatio?: number;
    minRatio?: number;
    maxRatio?: number;
    height?: number;
    className?: string;
}
export declare function ResizablePanels({ left, right, defaultRatio, minRatio, maxRatio, height, className, }: ResizablePanelsProps): React.JSX.Element;
export declare function ScrollProgress({ progress, className, }: {
    /** 0 to 1. If omitted, tracks window scroll automatically. */
    progress?: number;
    className?: string;
}): React.JSX.Element;
export declare function ScrollShadow({ maxHeight, className, children, ...rest }: React.ComponentProps<'div'> & {
    maxHeight?: number | string;
}): React.JSX.Element;
export interface ReorderItem {
    id: string;
    label: React.ReactNode;
    meta?: React.ReactNode;
}
export interface DraggableListProps {
    items: ReorderItem[];
    onReorder: (items: ReorderItem[]) => void;
    layout?: 'list' | 'grid';
    className?: string;
}
export declare function DraggableList({ items, onReorder, layout, className }: DraggableListProps): React.JSX.Element;
export declare function ReorderableGrid(props: Omit<DraggableListProps, 'layout'>): React.JSX.Element;
export interface KanbanCard {
    id: string;
    title: string;
    tag?: string;
}
export interface KanbanColumn {
    id: string;
    title: string;
    cards: KanbanCard[];
}
export interface KanbanBoardProps {
    columns: KanbanColumn[];
    onMoveCard: (cardId: string, fromColId: string, toColId: string) => void;
    className?: string;
}
export declare function KanbanBoard({ columns, onMoveCard, className }: KanbanBoardProps): React.JSX.Element;
export interface ToolbarAction {
    id: string;
    label: string;
    icon?: React.ReactNode;
    active?: boolean;
    onClick: () => void;
}
export declare function FloatingToolbar({ actions, ariaLabel, className, }: {
    actions: ToolbarAction[];
    ariaLabel?: string;
    className?: string;
}): React.JSX.Element;
export declare const SelectionToolbar: typeof FloatingToolbar;
export interface EmojiOption {
    id: string;
    label: string;
    icon: React.ReactNode;
}
export declare function EmojiPicker({ onSelect, value, items, className, }: {
    onSelect: (emoji: string) => void;
    value?: string;
    items?: EmojiOption[];
    className?: string;
}): React.JSX.Element;
export interface ReactionOption {
    emoji: string;
    /** Optional custom icon node; when omitted, matching built-in glyph IDs render as Mercury vector icons. */
    icon?: React.ReactNode;
    label?: string;
    count: number;
    reacted?: boolean;
}
export declare function ReactionBar({ items, onToggle, className, }: {
    items: ReactionOption[];
    onToggle: (emoji: string) => void;
    className?: string;
}): React.JSX.Element;
export interface ShareSheetProps {
    url: string;
    title?: string;
    trigger: React.ReactElement;
    onShare?: (channel: string) => void;
}
export declare function ShareSheet({ url, title, trigger, onShare }: ShareSheetProps): React.JSX.Element;
