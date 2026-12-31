import * as React from 'react';
import { LineChart, type LineChartProps } from '../charts/LineChart';
import { Sparkline } from '../charts/Sparkline';
import { Badge } from '../chip/Chip';
import { Button } from '../button/Button';
import { CircularProgress } from '../primitives/Primitives';
import { ListRow } from '../list-row/ListRow';
import { rubberBand } from '../motion/spring';
import { cx } from '../utils/refs';
import styles from './DataDisplay.module.css';

/* ── DataTable & SortableTable ── */
export interface DataColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: 'start' | 'end';
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends { id: string | number }> {
  data: T[];
  columns: DataColumn<T>[];
  emptyText?: string;
  selectedId?: string | number | null;
  onRowClick?: (row: T) => void;
  className?: string;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  emptyText = 'No records to display.',
  selectedId,
  onRowClick,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<{ key: string; dir: 'asc' | 'desc' } | null>(null);

  const sorted = React.useMemo(() => {
    if (!sort) return data;
    return [...data].sort((a, b) => {
      const av = a[sort.key as keyof T];
      const bv = b[sort.key as keyof T];
      if (av === bv) return 0;
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av ?? '').localeCompare(String(bv ?? ''));
      return sort.dir === 'asc' ? cmp : -cmp;
    });
  }, [data, sort]);

  const toggleSort = (key: string) => {
    setSort((prev) =>
      prev?.key === key
        ? prev.dir === 'asc'
          ? { key, dir: 'desc' }
          : null
        : { key, dir: 'asc' },
    );
  };

  return (
    <div className={cx(styles.tableWrap, className)}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => {
              const activeSort = sort?.key === col.key ? sort.dir : undefined;
              return (
                <th
                  key={col.key}
                  className={styles.th}
                  style={{ textAlign: col.align ?? 'start' }}
                  aria-sort={
                    activeSort === 'asc'
                      ? 'ascending'
                      : activeSort === 'desc'
                        ? 'descending'
                        : col.sortable
                          ? 'none'
                          : undefined
                  }
                >
                  {col.sortable ? (
                    <button type="button" onClick={() => toggleSort(col.key)} className={styles.sortBtn}>
                      <span>{col.header}</span>
                      <span aria-hidden="true">
                        {activeSort === 'asc' ? '↑' : activeSort === 'desc' ? '↓' : '↕'}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.td} style={{ textAlign: 'center', color: 'var(--mx-color-text-subtle)', padding: 24 }}>
                {emptyText}
              </td>
            </tr>
          ) : (
            sorted.map((row) => (
              <tr
                key={row.id}
                data-selected={selectedId === row.id ? '' : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                style={onRowClick ? { cursor: 'pointer' } : undefined}
                className={styles.tr}
              >
                {columns.map((col) => (
                  <td key={col.key} className={styles.td} style={{ textAlign: col.align ?? 'start' }}>
                    {col.render ? col.render(row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export const SortableTable = DataTable;

/* ── VirtualizedList ── */
export interface VirtualizedListProps<T> {
  items: T[];
  itemHeight: number;
  height: number;
  overscan?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
}

export function VirtualizedList<T>({
  items,
  itemHeight,
  height,
  overscan = 4,
  renderItem,
  className,
}: VirtualizedListProps<T>) {
  const [scrollTop, setScrollTop] = React.useState(0);
  const totalHeight = items.length * itemHeight;
  const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const end = Math.min(items.length, Math.ceil((scrollTop + height) / itemHeight) + overscan);

  return (
    <div
      className={cx(styles.virtContainer, className)}
      style={{ height }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      role="list"
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {items.slice(start, end).map((item, i) => {
          const index = start + i;
          return (
            <div
              key={index}
              role="listitem"
              style={{
                position: 'absolute',
                top: index * itemHeight,
                left: 0,
                right: 0,
                height: itemHeight,
              }}
            >
              {renderItem(item, index)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const ListItem = ListRow;

/* ── SwipeableListItem ── */
export interface SwipeableListItemProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actionLabel?: string;
  actionTone?: 'danger' | 'accent';
  onAction: () => void;
  className?: string;
}

export function SwipeableListItem({
  title,
  subtitle,
  actionLabel = 'Archive',
  actionTone = 'danger',
  onAction,
  className,
}: SwipeableListItemProps) {
  const [offset, setOffset] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const startX = React.useRef<number | null>(null);

  return (
    <div className={cx(styles.swipeHost, className)}>
      <div className={styles.swipeActions}>
        <button
          type="button"
          data-tone={actionTone}
          onClick={() => {
            setOffset(0);
            onAction();
          }}
          className={styles.swipeActionBtn}
        >
          {actionLabel}
        </button>
      </div>
      <div
        data-dragging={dragging ? '' : undefined}
        className={styles.swipeFace}
        style={{ transform: `translate3d(${offset}px, 0, 0)` }}
        onPointerDown={(e) => {
          startX.current = e.clientX - offset;
          setDragging(true);
        }}
        onPointerMove={(e) => {
          if (startX.current === null || e.buttons === 0) return;
          const dx = e.clientX - startX.current;
          setOffset(dx < -88 ? -88 + rubberBand(dx + 88, 60) : Math.min(0, dx));
        }}
        onPointerUp={() => {
          startX.current = null;
          setDragging(false);
          setOffset((cur) => (cur < -44 ? -84 : 0));
        }}
        onPointerCancel={() => {
          startX.current = null;
          setDragging(false);
          setOffset(0);
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 540 }}>{title}</div>
          {subtitle && <div style={{ fontSize: 12, color: 'var(--mx-color-text-muted)' }}>{subtitle}</div>}
        </div>
        {/* Non-gesture keyboard fallback */}
        <Button size="sm" variant="quiet" onClick={onAction}>
          {actionLabel}
        </Button>
      </div>
    </div>
  );
}

/* ── Timeline & ActivityFeed ── */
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

export function Timeline({ items, lineWidth = 1, className }: TimelineProps) {
  return (
    <ol
      className={cx(styles.timeline, className)}
      style={{ '--mx-timeline-line-width': `${lineWidth}px` } as React.CSSProperties}
    >
      {items.map((item) => (
        <li key={item.id} className={styles.timelineItem}>
          <span data-tone={item.tone ?? 'accent'} className={styles.timelineDot} aria-hidden="true" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 540 }}>{item.title}</span>
              <span style={{ fontSize: 11, color: 'var(--mx-color-text-subtle)', whiteSpace: 'nowrap' }}>
                {item.time}
              </span>
            </div>
            {item.description && (
              <p style={{ margin: '3px 0 0', fontSize: 13, color: 'var(--mx-color-text-muted)' }}>
                {item.description}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export const ActivityFeed = Timeline;

/* ── TreeView ── */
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

export function TreeView({
  nodes,
  selectedId,
  onSelect,
  defaultExpanded = [],
  className,
}: TreeViewProps) {
  const [expanded, setExpanded] = React.useState<Set<string>>(() => new Set(defaultExpanded));

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderNodes = (list: TreeNode[], depth: number) => (
    <ul role={depth === 0 ? 'tree' : 'group'} className={styles.treeList}>
      {list.map((node) => {
        const hasChildren = Boolean(node.children?.length);
        const isOpen = expanded.has(node.id);
        return (
          <li key={node.id} role="treeitem" aria-expanded={hasChildren ? isOpen : undefined} aria-selected={selectedId === node.id}>
            <button
              type="button"
              data-selected={selectedId === node.id ? '' : undefined}
              className={styles.treeRow}
              style={{ paddingInlineStart: 10 + depth * 16 }}
              onClick={() => {
                if (hasChildren) toggle(node.id);
                onSelect?.(node);
              }}
            >
              <span style={{ width: 14, textAlign: 'center', opacity: 0.6 }} aria-hidden="true">
                {hasChildren ? (isOpen ? '▾' : '▸') : '·'}
              </span>
              {node.icon}
              <span>{node.label}</span>
            </button>
            {hasChildren && isOpen && renderNodes(node.children!, depth + 1)}
          </li>
        );
      })}
    </ul>
  );

  return <div className={className}>{renderNodes(nodes, 0)}</div>;
}

/* ── DescriptionList ── */
export interface DescriptionItem {
  term: React.ReactNode;
  detail: React.ReactNode;
}

export function DescriptionList({ items, className }: { items: DescriptionItem[]; className?: string }) {
  return (
    <dl className={cx(styles.dl, className)}>
      {items.map((item, idx) => (
        <div key={idx}>
          <dt className={styles.dt}>{item.term}</dt>
          <dd className={styles.dd}>{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── StatCard ── */
export interface StatCardProps {
  label: string;
  value: React.ReactNode;
  delta?: string;
  deltaTone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
  sparkline?: number[];
  className?: string;
}

export function StatCard({
  label,
  value,
  delta,
  deltaTone = 'success',
  sparkline,
  className,
}: StatCardProps) {
  return (
    <div className={cx(styles.statCard, className)}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontSize: 13, color: 'var(--mx-color-text-muted)' }}>{label}</span>
        {delta && (
          <Badge size="sm" tone={deltaTone}>
            {delta}
          </Badge>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
        <span className={styles.statValue}>{value}</span>
        {sparkline && <Sparkline data={sparkline} />}
      </div>
    </div>
  );
}

/* ── AreaChart, RadialProgress, Gauge, Heatmap, CalendarHeatmap, ChartTooltip, ChartLegend ── */
export function AreaChart(props: Omit<LineChartProps, 'variant'>) {
  return <LineChart {...props} variant="area" />;
}

export const RadialProgress = CircularProgress;

export interface GaugeProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  unit?: string;
  size?: number;
  className?: string;
}

export function Gauge({
  value,
  min = 0,
  max = 100,
  label,
  unit = '%',
  size = 152,
  className,
}: GaugeProps) {
  const pct = Math.max(0, Math.min(1, (value - min) / Math.max(1, max - min)));
  const r = size * 0.38;
  const cxPos = size / 2;
  const cyPos = size * 0.58;
  const arcLen = Math.PI * r;
  return (
    <div
      role="meter"
      aria-label={label ?? 'Gauge'}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      className={className}
      style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}
    >
      <svg width={size} height={size * 0.68} viewBox={`0 0 ${size} ${size * 0.68}`}>
        <path
          d={`M ${cxPos - r} ${cyPos} A ${r} ${r} 0 0 1 ${cxPos + r} ${cyPos}`}
          fill="none"
          stroke="var(--mx-color-surface-highlight)"
          strokeWidth={12}
          strokeLinecap="round"
        />
        <path
          d={`M ${cxPos - r} ${cyPos} A ${r} ${r} 0 0 1 ${cxPos + r} ${cyPos}`}
          fill="none"
          stroke="var(--mx-color-accent)"
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={`${arcLen * pct} ${arcLen}`}
          style={{ transition: 'stroke-dasharray 360ms var(--mx-ease-out)' }}
        />
        <text
          x={cxPos}
          y={cyPos - 6}
          textAnchor="middle"
          fill="var(--mx-color-text)"
          style={{ fontFamily: 'var(--mx-font-display)', fontSize: 22, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}
        >
          {Math.round(value)}
          {unit}
        </text>
        {label && (
          <text x={cxPos} y={cyPos + 14} textAnchor="middle" fill="var(--mx-color-text-muted)" style={{ fontSize: 11 }}>
            {label}
          </text>
        )}
      </svg>
    </div>
  );
}

export interface HeatmapProps {
  values: number[];
  columns?: number;
  ariaLabel?: string;
  className?: string;
}

export function Heatmap({ values, columns = 7, ariaLabel = 'Activity heatmap', className }: HeatmapProps) {
  const max = Math.max(1, ...values);
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cx(styles.heatmapGrid, className)}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {values.map((v, idx) => {
        const level = Math.max(0, Math.min(1, v / max));
        const bg =
          level === 0
            ? 'var(--mx-color-surface-interactive)'
            : `color-mix(in oklch, var(--mx-color-accent) ${Math.round(18 + level * 82)}%, var(--mx-color-surface-interactive))`;
        return <div key={idx} title={`${v}`} className={styles.heatCell} style={{ background: bg }} />;
      })}
    </div>
  );
}

export function CalendarHeatmap(props: Omit<HeatmapProps, 'columns'>) {
  return <Heatmap {...props} columns={14} />;
}

export function ChartLegend({
  items,
  className,
}: {
  items: Array<{ label: string; color: string; value?: string }>;
  className?: string;
}) {
  return (
    <div className={cx(styles.chartLegend, className)}>
      {items.map((item) => (
        <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: item.color }} aria-hidden="true" />
          <span>{item.label}</span>
          {item.value && <strong style={{ color: 'var(--mx-color-text)' }}>{item.value}</strong>}
        </span>
      ))}
    </div>
  );
}

export function ChartTooltip({
  title,
  items,
  className,
}: {
  title: string;
  items: Array<{ label: string; value: string; color?: string }>;
  className?: string;
}) {
  return (
    <div className={cx(styles.chartTooltipCard, className)}>
      <span style={{ color: 'var(--mx-color-text-subtle)', fontWeight: 540 }}>{title}</span>
      {items.map((item) => (
        <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          {item.color && <span style={{ width: 8, height: 8, borderRadius: '50%', background: item.color }} />}
          <span>{item.label}:</span>
          <strong style={{ color: 'var(--mx-color-text)' }}>{item.value}</strong>
        </span>
      ))}
    </div>
  );
}
