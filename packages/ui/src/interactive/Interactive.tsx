import * as React from 'react';
import { Button } from '../button/Button';
import { Popover } from '../popover/Popover';
import { CarouselGallery } from '../gallery/CarouselGallery';
import { FilmstripGallery } from '../gallery/FilmstripGallery';
import { MasonryGallery } from '../gallery/MasonryGallery';
import { cx } from '../utils/refs';
import styles from './Interactive.module.css';

/* ── Gallery Aliases ── */
export const Carousel = CarouselGallery;
export const ImageGallery = FilmstripGallery;
export const Filmstrip = FilmstripGallery;
export const MasonryGrid = MasonryGallery;

/* ── ImageZoom ── */
export interface ImageZoomProps {
  src: string;
  alt: string;
  scale?: number;
  className?: string;
}

export function ImageZoom({ src, alt, scale = 2.1, className }: ImageZoomProps) {
  const [zoomed, setZoomed] = React.useState(false);
  const [origin, setOrigin] = React.useState('50% 50%');

  const updateOrigin = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={zoomed ? `Zoom out ${alt}` : `Zoom in ${alt}`}
      aria-pressed={zoomed}
      data-zoomed={zoomed ? '' : undefined}
      className={cx(styles.zoomStage, className)}
      onClick={(e) => {
        updateOrigin(e as unknown as React.PointerEvent<HTMLDivElement>);
        setZoomed((z) => !z);
      }}
      onPointerMove={(e) => {
        if (zoomed) updateOrigin(e);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setZoomed((z) => !z);
        }
        if (e.key === 'Escape') setZoomed(false);
      }}
    >
      <img
        src={src}
        alt={alt}
        className={styles.zoomImg}
        style={{ transformOrigin: origin, transform: zoomed ? `scale(${scale})` : 'scale(1)' }}
      />
    </div>
  );
}

/* ── ImageComparison ── */
export interface ImageComparisonProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  initialPosition?: number;
  height?: number;
  className?: string;
}

export function ImageComparison({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before',
  afterAlt = 'After',
  initialPosition = 50,
  height = 240,
  className,
}: ImageComparisonProps) {
  const [pct, setPct] = React.useState(initialPosition);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  const setFromClientX = (clientX: number) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    setPct(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={wrapRef}
      className={cx(styles.compareWrap, className)}
      style={{ height }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons > 0) setFromClientX(e.clientX);
      }}
    >
      <img src={afterSrc} alt={afterAlt} className={styles.compareLayer} draggable={false} />
      <div className={styles.compareOverlay} style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
        <img src={beforeSrc} alt={beforeAlt} className={styles.compareLayer} draggable={false} />
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Comparison position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        className={styles.compareHandle}
        style={{ left: `${pct}%` }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPct((p) => Math.max(4, p - 4));
          if (e.key === 'ArrowRight') setPct((p) => Math.min(96, p + 4));
        }}
      />
    </div>
  );
}

/* ── ResizablePanels ── */
export interface ResizablePanelsProps {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultRatio?: number;
  minRatio?: number;
  maxRatio?: number;
  height?: number;
  className?: string;
}

export function ResizablePanels({
  left,
  right,
  defaultRatio = 42,
  minRatio = 20,
  maxRatio = 80,
  height = 220,
  className,
}: ResizablePanelsProps) {
  const [ratio, setRatio] = React.useState(defaultRatio);
  const hostRef = React.useRef<HTMLDivElement>(null);

  const updateX = (clientX: number) => {
    const r = hostRef.current?.getBoundingClientRect();
    if (!r) return;
    const next = ((clientX - r.left) / r.width) * 100;
    setRatio(Math.max(minRatio, Math.min(maxRatio, next)));
  };

  return (
    <div ref={hostRef} className={cx(styles.resizable, className)} style={{ height }}>
      <div style={{ width: `${ratio}%`, minWidth: 0, overflow: 'auto', padding: 14 }}>{left}</div>
      <button
        type="button"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize panels"
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        aria-valuenow={Math.round(ratio)}
        className={styles.resizeHandle}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons > 0) updateX(e.clientX);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setRatio((r) => Math.max(minRatio, r - 4));
          if (e.key === 'ArrowRight') setRatio((r) => Math.min(maxRatio, r + 4));
        }}
      />
      <div style={{ flex: 1, minWidth: 0, overflow: 'auto', padding: 14 }}>{right}</div>
    </div>
  );
}

/* ── ScrollProgress & ScrollShadow ── */
export function ScrollProgress({
  progress,
  className,
}: {
  /** 0 to 1. If omitted, tracks window scroll automatically. */
  progress?: number;
  className?: string;
}) {
  const [auto, setAuto] = React.useState(0);
  React.useEffect(() => {
    if (progress !== undefined) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setAuto(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [progress]);

  const value = progress ?? auto;
  return (
    <div
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      className={cx(styles.scrollProgressTrack, className)}
    >
      <div className={styles.scrollProgressBar} style={{ transform: `scaleX(${value})` }} />
    </div>
  );
}

export function ScrollShadow({
  maxHeight = 220,
  className,
  children,
  ...rest
}: React.ComponentProps<'div'> & { maxHeight?: number | string }) {
  return (
    <div {...rest} className={cx(styles.scrollShadow, className)} style={{ maxHeight, ...rest.style }}>
      {children}
    </div>
  );
}

/* ── DraggableList & ReorderableGrid ── */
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

export function DraggableList({ items, onReorder, layout = 'list', className }: DraggableListProps) {
  const [dragIdx, setDragIdx] = React.useState<number | null>(null);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    const [picked] = next.splice(from, 1);
    next.splice(to, 0, picked);
    onReorder(next);
  };

  return (
    <div
      role="list"
      className={className}
      style={
        layout === 'grid'
          ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(210px, 100%), 1fr))', gap: 10, width: '100%' }
          : { display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }
      }
    >
      {items.map((item, idx) => (
        <div
          key={item.id}
          role="listitem"
          draggable
          data-layout={layout}
          data-dragging={dragIdx === idx ? '' : undefined}
          onDragStart={() => setDragIdx(idx)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (dragIdx !== null) move(dragIdx, idx);
            setDragIdx(null);
          }}
          onDragEnd={() => setDragIdx(null)}
          className={styles.dragItem}
        >
          <div className={styles.dragMain}>
            <span className={styles.dragLabelGroup}>
              <span className={styles.dragGrip} aria-hidden="true">⋮⋮</span>
              <span className={styles.dragCopy}>
                <span className={styles.dragLabel}>{item.label}</span>
                {layout === 'grid' && item.meta != null && (
                  <span className={styles.dragMeta}>{item.meta}</span>
                )}
              </span>
            </span>
            <span className={styles.dragActions}>
              {layout === 'list' && item.meta != null && (
                <span className={styles.dragMeta}>{item.meta}</span>
              )}
              <Button size="sm" variant="quiet" disabled={idx === 0} aria-label="Move up" onClick={() => move(idx, idx - 1)}>
                ↑
              </Button>
              <Button size="sm" variant="quiet" disabled={idx === items.length - 1} aria-label="Move down" onClick={() => move(idx, idx + 1)}>
                ↓
              </Button>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ReorderableGrid(props: Omit<DraggableListProps, 'layout'>) {
  return <DraggableList {...props} layout="grid" />;
}

/* ── KanbanBoard ── */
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

export function KanbanBoard({ columns, onMoveCard, className }: KanbanBoardProps) {
  const dragRef = React.useRef<{ cardId: string; fromColId: string } | null>(null);

  return (
    <div className={cx(styles.kanban, className)}>
      {columns.map((col, colIdx) => (
        <div
          key={col.id}
          className={styles.kanbanCol}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (dragRef.current && dragRef.current.fromColId !== col.id) {
              onMoveCard(dragRef.current.cardId, dragRef.current.fromColId, col.id);
            }
            dragRef.current = null;
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2px' }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>{col.title}</span>
            <span style={{ fontSize: 11, color: 'var(--mx-color-text-subtle)', fontVariantNumeric: 'tabular-nums' }}>
              {col.cards.length}
            </span>
          </div>
          {col.cards.map((card) => (
            <div
              key={card.id}
              draggable
              onDragStart={() => {
                dragRef.current = { cardId: card.id, fromColId: col.id };
              }}
              className={styles.kanbanCard}
            >
              <span style={{ fontWeight: 540 }}>{card.title}</span>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <span style={{ fontSize: 11, color: 'var(--mx-color-text-subtle)' }}>{card.tag ?? ''}</span>
                <span style={{ display: 'inline-flex', gap: 2 }}>
                  {colIdx > 0 && (
                    <Button
                      size="sm"
                      variant="quiet"
                      aria-label={`Move ${card.title} left`}
                      onClick={() => onMoveCard(card.id, col.id, columns[colIdx - 1].id)}
                    >
                      ←
                    </Button>
                  )}
                  {colIdx < columns.length - 1 && (
                    <Button
                      size="sm"
                      variant="quiet"
                      aria-label={`Move ${card.title} right`}
                      onClick={() => onMoveCard(card.id, col.id, columns[colIdx + 1].id)}
                    >
                      →
                    </Button>
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ── FloatingToolbar & SelectionToolbar ── */
export interface ToolbarAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}

export function FloatingToolbar({
  actions,
  ariaLabel = 'Toolbar',
  className,
}: {
  actions: ToolbarAction[];
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div role="toolbar" aria-label={ariaLabel} className={cx(styles.floatingToolbar, className)}>
      {actions.map((a) => (
        <Button
          key={a.id}
          size="sm"
          variant={a.active ? 'primary' : 'ghost'}
          onClick={a.onClick}
          aria-pressed={a.active}
        >
          {a.icon}
          {a.label}
        </Button>
      ))}
    </div>
  );
}

export const SelectionToolbar = FloatingToolbar;

/* ── EmojiPicker & ReactionBar ── */
export interface EmojiOption {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface GlyphDef {
  id: string;
  label: string;
  d: string;
  dots?: ReadonlyArray<readonly [number, number]>;
}

const GLYPH_DEFS: readonly GlyphDef[] = [
  // Row 1 — Reactions & signals
  {
    id: 'thumbs-up',
    label: 'Approve',
    d: 'M4 9.5h2.5v7H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM6.5 9.5l2.7-5.4a1.55 1.55 0 0 1 2.7 1.15V8h3.3a1.6 1.6 0 0 1 1.58 1.9l-.85 4.8a2 2 0 0 1-1.97 1.8H6.5',
  },
  {
    id: 'heart',
    label: 'Love',
    d: 'M10 16.4l-5.6-5.4A3.75 3.75 0 0 1 9.7 5.7l.3.35.3-.35a3.75 3.75 0 0 1 5.3 5.3L10 16.4z',
  },
  {
    id: 'flame',
    label: 'Momentum',
    d: 'M10.2 2.8c.45 2.2-1.15 3.6-1.15 5.1 0 .95.65 1.55 1.45 1.55 1 0 1.7-.95 1.8-2.05 1.65 1.15 2.7 3 2.7 5.1a5 5 0 1 1-10 0c0-3.1 2-5.4 5.2-9.7z',
  },
  {
    id: 'bolt',
    label: 'Fast',
    d: 'M11 2.8L4.8 11h4.6l-.4 6.2L15.2 9h-4.6l.4-6.2z',
  },
  {
    id: 'star',
    label: 'Star',
    d: 'M10 3.2l2.05 4.18 4.6.67-3.33 3.25.79 4.58L10 13.72l-4.11 2.16.79-4.58-3.33-3.25 4.6-.67L10 3.2z',
  },
  {
    id: 'trophy',
    label: 'Milestone',
    d: 'M6.4 3.5h7.2v4.1a3.6 3.6 0 0 1-7.2 0V3.5zM6.4 5H4.2A1.2 1.2 0 0 0 3 6.2v.5A2.3 2.3 0 0 0 5.3 9h1.1M13.6 5h2.2A1.2 1.2 0 0 1 17 6.2v.5A2.3 2.3 0 0 1 14.7 9h-1.1M10 11.2v4.3M7 16.5h6',
  },
  {
    id: 'eye',
    label: 'Watching',
    d: 'M2.6 10s2.7-4.8 7.4-4.8 7.4 4.8 7.4 4.8-2.7 4.8-7.4 4.8S2.6 10 2.6 10zM10 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z',
  },
  // Row 2 — Minimal geometric expressions
  {
    id: 'smile',
    label: 'Happy',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.2 11.8c.7 1.2 1.7 1.8 2.8 1.8s2.1-.6 2.8-1.8',
    dots: [[7.6, 8.5], [12.4, 8.5]],
  },
  {
    id: 'laugh',
    label: 'Delighted',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM6.8 11.2h6.4a3.2 3.2 0 0 1-6.4 0zM6.7 8.4c.4-.6 1.2-.6 1.6 0M11.7 8.4c.4-.6 1.2-.6 1.6 0',
  },
  {
    id: 'wink',
    label: 'Playful',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.2 11.8c.7 1.2 1.7 1.8 2.8 1.8s2.1-.6 2.8-1.8M11.4 8.5h2.2',
    dots: [[7.6, 8.5]],
  },
  {
    id: 'neutral',
    label: 'Neutral',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.5 12.6h5',
    dots: [[7.6, 8.5], [12.4, 8.5]],
  },
  {
    id: 'surprised',
    label: 'Surprised',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM10 13.9a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z',
    dots: [[7.6, 8.2], [12.4, 8.2]],
  },
  {
    id: 'thinking',
    label: 'Curious',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.6 13c1.4-.4 3.2-.5 4.8-.1M11.2 6.5l2.2-.4',
    dots: [[7.6, 8.9], [12.4, 9.1]],
  },
  {
    id: 'cool',
    label: 'Confident',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.8 12.9c.9.7 2.2.8 3.6.1M5.4 8.1h3.4v1.6a1.4 1.4 0 0 1-1.4 1.4H6.8a1.4 1.4 0 0 1-1.4-1.4V8.1zm5.8 0h3.4v1.6a1.4 1.4 0 0 1-1.4 1.4h-.6a1.4 1.4 0 0 1-1.4-1.4V8.1zm-2.4.5h2.4',
  },
  // Row 3 — Actions & collaboration
  {
    id: 'check',
    label: 'Verified',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.1 10.2l2 2 4-4.2',
  },
  {
    id: 'pin',
    label: 'Pinned',
    d: 'M7 4h6M8 4v4.2L6 10.5v1.5h8v-1.5l-2-2.3V4M10 12v4.8',
  },
  {
    id: 'bookmark',
    label: 'Saved',
    d: 'M5.8 3.5h8.4a1 1 0 0 1 1 1v12.2L10 13.5l-5.2 3.2V4.5a1 1 0 0 1 1-1z',
  },
  {
    id: 'comment',
    label: 'Comment',
    d: 'M4.5 4h11A1.5 1.5 0 0 1 17 5.5v6a1.5 1.5 0 0 1-1.5 1.5H8.8L5.2 16v-3H4.5A1.5 1.5 0 0 1 3 11.5v-6A1.5 1.5 0 0 1 4.5 4z',
  },
  {
    id: 'bell',
    label: 'Notify',
    d: 'M14.5 12.5V8.8a4.5 4.5 0 1 0-9 0v3.7L4 14.5h12l-1.5-2zM8.5 16.5a1.7 1.7 0 0 0 3 0',
  },
  {
    id: 'flag',
    label: 'Flagged',
    d: 'M5 16.8V3.8M5 4.5h9.5l-1.8 3.2 1.8 3.3H5',
  },
  {
    id: 'link',
    label: 'Link',
    d: 'M8.2 13H6.5a3 3 0 0 1 0-6h1.7M11.8 7h1.7a3 3 0 0 1 0 6h-1.7M7.5 10h5',
  },
  // Row 4 — Craft, code & time
  {
    id: 'search',
    label: 'Inspect',
    d: 'M9.2 14.4a5.2 5.2 0 1 0 0-10.4 5.2 5.2 0 0 0 0 10.4zM13.2 13.2L16.5 16.5',
  },
  {
    id: 'code',
    label: 'Code',
    d: 'M6.5 7L3.5 10l3 3M13.5 7l3 3-3 3M11.2 5.5l-2.4 9',
  },
  {
    id: 'sliders',
    label: 'Tune',
    d: 'M4 6h12M4 10h12M4 14h12M7.5 4.5v3M12.5 8.5v3M8.5 12.5v3',
  },
  {
    id: 'layers',
    label: 'Design',
    d: 'M10 3.5L3.5 7 10 10.5 16.5 7 10 3.5zM3.5 10.5L10 14l6.5-3.5M3.5 13.8L10 17l6.5-3.2',
  },
  {
    id: 'compass',
    label: 'Explore',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12.8 7.2l-1.5 4.1-4.1 1.5 1.5-4.1 4.1-1.5z',
  },
  {
    id: 'sun',
    label: 'Light',
    d: 'M10 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM10 3v1.6M10 15.4V17M3 10h1.6M15.4 10H17M5.1 5.1l1.1 1.1M13.8 13.8l1.1 1.1M14.9 5.1l-1.1 1.1M6.2 13.8l-1.1 1.1',
  },
  {
    id: 'moon',
    label: 'Night',
    d: 'M15.4 12.6A5.8 5.8 0 0 1 7.4 4.6a5.8 5.8 0 1 0 8 8z',
  },
];

function GlyphSvg({ def, size = 18 }: { def: GlyphDef; size?: number }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={def.d} />
      {def.dots?.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="0.95" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}

const GLYPH_MAP = new Map(GLYPH_DEFS.map((g) => [g.id, g]));

const DEFAULT_EMOJI_OPTIONS: EmojiOption[] = GLYPH_DEFS.map((def) => ({
  id: def.id,
  label: def.label,
  icon: <GlyphSvg def={def} size={18} />,
}));

export function EmojiPicker({
  onSelect,
  value,
  items = DEFAULT_EMOJI_OPTIONS,
  className,
}: {
  onSelect: (emoji: string) => void;
  value?: string;
  items?: EmojiOption[];
  className?: string;
}) {
  return (
    <div className={cx(styles.emojiGrid, className)} role="grid" aria-label="Reaction picker">
      {items.map((item) => {
        const selected = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-pressed={value !== undefined ? selected : undefined}
            data-selected={selected ? '' : undefined}
            onClick={() => onSelect(item.id)}
            className={styles.emojiBtn}
          >
            {item.icon}
          </button>
        );
      })}
    </div>
  );
}

/* ── ReactionBar ── */
export interface ReactionOption {
  emoji: string;
  /** Optional custom icon node; when omitted, matching built-in glyph IDs render as Mercury vector icons. */
  icon?: React.ReactNode;
  label?: string;
  count: number;
  reacted?: boolean;
}

export function ReactionBar({
  items,
  onToggle,
  className,
}: {
  items: ReactionOption[];
  onToggle: (emoji: string) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label="Reactions" className={className} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 6 }}>
      {items.map((item) => {
        const glyph = GLYPH_MAP.get(item.emoji);
        const visual = item.icon ?? (glyph ? <GlyphSvg def={glyph} size={15} /> : item.emoji);
        return (
          <Button
            key={item.emoji}
            size="sm"
            variant={item.reacted ? 'primary' : 'neutral'}
            aria-label={item.label ? `${item.label}, ${item.count}` : glyph ? `${glyph.label}, ${item.count}` : undefined}
            aria-pressed={item.reacted}
            onClick={() => onToggle(item.emoji)}
          >
            <span className={styles.reactionGlyph} aria-hidden="true">{visual}</span>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>{item.count}</span>
          </Button>
        );
      })}
    </div>
  );
}

/* ── ShareSheet ── */
export interface ShareSheetProps {
  url: string;
  title?: string;
  trigger: React.ReactElement;
  onShare?: (channel: string) => void;
}

export function ShareSheet({ url, title = 'Share', trigger, onShare }: ShareSheetProps) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      onShare?.('copy');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <Popover.Root>
      <Popover.Trigger render={trigger} />
      <Popover.Portal>
        <Popover.Positioner sideOffset={12}>
          <Popover.Popup style={{ width: 280 }}>
            <Popover.Title>{title}</Popover.Title>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <input
                type="text"
                readOnly
                value={url}
                aria-label="Share URL"
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: 36,
                  padding: '0 10px',
                  border: 0,
                  borderRadius: 'var(--mx-radius-sm)',
                  background: 'var(--mx-color-surface-inset)',
                  color: 'var(--mx-color-text-muted)',
                  fontSize: 12,
                }}
              />
              <Button size="sm" variant="primary" onClick={copy}>
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              {['Messages', 'Email', 'X'].map((ch) => (
                <Button key={ch} size="sm" variant="outline" onClick={() => onShare?.(ch)}>
                  {ch}
                </Button>
              ))}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
