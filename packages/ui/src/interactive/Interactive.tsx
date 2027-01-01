import * as React from 'react';
import { Button } from '../button/Button';
import { Popover } from '../popover/Popover';
import { CarouselGallery } from '../gallery/CarouselGallery';
import { FilmstripGallery } from '../gallery/FilmstripGallery';
import { MasonryGallery } from '../gallery/MasonryGallery';
import { cx } from '../utils/refs';
import { GLYPH_DEFS, GLYPH_MAP, GlyphSvg } from '../utils/reactionGlyphs';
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

  const updateOrigin = (clientX: number, clientY: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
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
        if (e.detail > 0) {
          updateOrigin(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        } else if (!zoomed) {
          setOrigin('50% 50%');
        }
        setZoomed((z) => !z);
      }}
      onPointerMove={(e) => {
        if (zoomed) updateOrigin(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setZoomed((z) => {
            if (!z) setOrigin('50% 50%');
            return !z;
          });
        }
        if (e.key === 'Escape') {
          setZoomed(false);
          setOrigin('50% 50%');
        }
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
