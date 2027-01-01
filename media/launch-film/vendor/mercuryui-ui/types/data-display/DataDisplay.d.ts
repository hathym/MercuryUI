import * as React from 'react';
import { type LineChartProps } from '../charts/LineChart.js';
import { CircularProgress } from '../primitives/Primitives.js';
import { ListRow } from '../list-row/ListRow.js';
export interface DataColumn<T> {
    key: keyof T & string;
    header: string;
    sortable?: boolean;
    align?: 'start' | 'end';
    render?: (row: T) => React.ReactNode;
}
export interface DataTableProps<T extends {
    id: string | number;
}> {
    data: T[];
    columns: DataColumn<T>[];
    emptyText?: string;
    selectedId?: string | number | null;
    onRowClick?: (row: T) => void;
    className?: string;
}
export declare function DataTable<T extends {
    id: string | number;
}>({ data, columns, emptyText, selectedId, onRowClick, className, }: DataTableProps<T>): React.JSX.Element;
export declare const SortableTable: typeof DataTable;
export interface VirtualizedListProps<T> {
    items: T[];
    itemHeight: number;
    height: number;
    overscan?: number;
    renderItem: (item: T, index: number) => React.ReactNode;
    className?: string;
}
export declare function VirtualizedList<T>({ items, itemHeight, height, overscan, renderItem, className, }: VirtualizedListProps<T>): React.JSX.Element;
export declare const ListItem: typeof ListRow;
export interface SwipeableListItemProps {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    actionLabel?: string;
    actionTone?: 'danger' | 'accent';
    onAction: () => void;
    className?: string;
}
export declare function SwipeableListItem({ title, subtitle, actionLabel, actionTone, onAction, className, }: SwipeableListItemProps): React.JSX.Element;
export interface TimelineEntry {
    id: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    time: string;
    tone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
}
export interface TimelineProps {
    items: TimelineEntry[];
    /** Thickness of the vertical connector line in pixels (default 1). */
    lineWidth?: number;
    className?: string;
}
export declare function Timeline({ items, lineWidth, className }: TimelineProps): React.JSX.Element;
export declare const ActivityFeed: typeof Timeline;
export interface TreeNode {
    id: string;
    label: string;
    icon?: React.ReactNode;
    children?: TreeNode[];
}
export interface TreeViewProps {
    nodes: TreeNode[];
    selectedId?: string;
    onSelect?: (node: TreeNode) => void;
    defaultExpanded?: string[];
    className?: string;
}
export declare function TreeView({ nodes, selectedId, onSelect, defaultExpanded, className, }: TreeViewProps): React.JSX.Element;
export interface DescriptionItem {
    term: React.ReactNode;
    detail: React.ReactNode;
}
export declare function DescriptionList({ items, className }: {
    items: DescriptionItem[];
    className?: string;
}): React.JSX.Element;
export interface StatCardProps {
    label: string;
    value: React.ReactNode;
    delta?: string;
    deltaTone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
    sparkline?: number[];
    className?: string;
}
export declare function StatCard({ label, value, delta, deltaTone, sparkline, className, }: StatCardProps): React.JSX.Element;
export declare function AreaChart(props: Omit<LineChartProps, 'variant'>): React.JSX.Element;
export declare const RadialProgress: typeof CircularProgress;
export interface GaugeProps {
    value: number;
    min?: number;
    max?: number;
    label?: string;
    unit?: string;
    size?: number;
    className?: string;
}
export declare function Gauge({ value, min, max, label, unit, size, className, }: GaugeProps): React.JSX.Element;
export interface HeatmapProps {
    values: number[];
    columns?: number;
    ariaLabel?: string;
    className?: string;
}
export declare function Heatmap({ values, columns, ariaLabel, className }: HeatmapProps): React.JSX.Element;
export declare function CalendarHeatmap(props: Omit<HeatmapProps, 'columns'>): React.JSX.Element;
export declare function ChartLegend({ items, className, }: {
    items: Array<{
        label: string;
        color: string;
        value?: string;
    }>;
    className?: string;
}): React.JSX.Element;
export declare function ChartTooltip({ title, items, className, }: {
    title: string;
    items: Array<{
        label: string;
        value: string;
        color?: string;
    }>;
    className?: string;
}): React.JSX.Element;
