import { createVelocityTracker, type VelocityTracker } from '../motion/physics';
import * as React from 'react';
import { createPortal } from 'react-dom';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card';
import { Button } from '../button/Button';
import { Dialog } from '../dialog/Dialog';
import { cx } from '../utils/refs';
import { useModalA11y } from '../utils/useModalA11y';
import styles from './Overlays.module.css';

/* ── Tooltip ── */
export interface TooltipProps {
  content: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  children: React.ReactElement;
}

export function Tooltip({ content, side = 'top', delay = 300, children }: TooltipProps) {
  return (
    <BaseTooltip.Provider delay={delay}>
      <BaseTooltip.Root>
        <BaseTooltip.Trigger render={children} />
        <BaseTooltip.Portal>
          <BaseTooltip.Positioner side={side} sideOffset={8} collisionPadding={12} style={{ zIndex: 'var(--mx-z-tooltip)' }}>
            <BaseTooltip.Popup className={styles.tooltipPopup}>{content}</BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </BaseTooltip.Provider>
  );
}

/* ── HoverCard ── */
export interface HoverCardProps {
  trigger: React.ReactElement;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export function HoverCard({ trigger, children, side = 'bottom' }: HoverCardProps) {
  return (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger render={trigger} />
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner side={side} sideOffset={10} collisionPadding={16} style={{ zIndex: 'var(--mx-z-popover)' }}>
          <BasePreviewCard.Popup className={styles.hoverCard}>{children}</BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}

/* ── CommandPalette / SpotlightSearch ── */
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

export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = 'Search commands, components, actions…',
  emptyText = 'No matching commands.',
  title = 'Command palette',
}: CommandPaletteProps) {
  const [query, setQuery] = React.useState('');
  const [activeIdx, setActiveIdx] = React.useState(0);
  const listboxId = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const layerRef = React.useRef<HTMLDivElement>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
    }
  }, [open]);

  useModalA11y({
    open,
    containerRef: dialogRef,
    layerRef,
    initialFocusRef: inputRef,
    onClose: () => onOpenChange(false),
  });

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const matches = items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.description?.toLowerCase().includes(q) ||
        i.group?.toLowerCase().includes(q) ||
        i.keywords?.some((k) => k.toLowerCase().includes(q)),
    );
    const exact = matches.find((item) => item.label.toLowerCase() === q);
    return exact ? [exact, ...matches.filter((item) => item !== exact)] : matches;
  }, [items, query]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const g = item.group ?? 'Actions';
      const arr = map.get(g) ?? [];
      arr.push(item);
      map.set(g, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const flat = grouped.flatMap(([, list]) => list);
  const clampedIdx = Math.min(activeIdx, Math.max(0, flat.length - 1));

  React.useEffect(() => {
    if (!open) return;
    const el = document.getElementById(`${listboxId}-opt-${clampedIdx}`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [open, clampedIdx, listboxId]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={layerRef}
      className={styles.cmdBackdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={styles.cmdDialog}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIdx((i) => (flat.length ? (i + 1) % flat.length : 0));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIdx((i) => (flat.length ? (i - 1 + flat.length) % flat.length : 0));
          } else if (e.key === 'Home' && !query) {
            e.preventDefault();
            setActiveIdx(0);
          } else if (e.key === 'End' && !query) {
            e.preventDefault();
            setActiveIdx(Math.max(0, flat.length - 1));
          } else if (e.key === 'Enter' && flat[clampedIdx]) {
            e.preventDefault();
            flat[clampedIdx].onSelect();
            onOpenChange(false);
          }
        }}
      >
        <div className={styles.cmdSearchRow}>
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" />
            <path d="M13.5 13.5L17 17" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-activedescendant={flat[clampedIdx] ? `${listboxId}-opt-${clampedIdx}` : undefined}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            placeholder={placeholder}
            aria-label={title === 'Command palette' ? 'Search commands' : `Search ${title}`}
            className={styles.cmdInput}
          />
          <kbd className={styles.cmdShortcut}>Esc</kbd>
        </div>

        <div id={listboxId} className={styles.cmdList} role="listbox" aria-label={title}>
          {flat.length === 0 ? (
            <div
              role="status"
              style={{ padding: '28px 16px', textAlign: 'center', fontSize: 13, color: 'var(--mx-color-text-subtle)' }}
            >
              {emptyText}
            </div>
          ) : (
            grouped.map(([groupName, groupItems], groupIndex) => {
              const groupLabelId = `${listboxId}-group-${groupIndex}`;
              return (
                <div key={groupName} role="group" aria-labelledby={groupLabelId}>
                  <div id={groupLabelId} role="presentation" className={styles.cmdGroupLabel}>
                    {groupName}
                  </div>
                  {groupItems.map((item) => {
                    const idx = flat.indexOf(item);
                    return (
                      <button
                        key={item.id}
                        id={`${listboxId}-opt-${idx}`}
                        type="button"
                        tabIndex={-1}
                        role="option"
                        aria-selected={idx === clampedIdx}
                        data-active={idx === clampedIdx ? '' : undefined}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => {
                          item.onSelect();
                          onOpenChange(false);
                        }}
                        className={styles.cmdItem}
                      >
                        {item.icon}
                        <span className={styles.cmdItemText}>
                          <span className={styles.cmdItemLabel}>{item.label}</span>
                          {item.description && (
                            <span className={styles.cmdItemDesc}>{item.description}</span>
                          )}
                        </span>
                        {item.shortcut && <kbd className={styles.cmdShortcut}>{item.shortcut}</kbd>}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className={styles.cmdFooter}>
          <span>↑↓ Navigate · ↵ Run · Esc Close</span>
          <span>{flat.length} results</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export const SpotlightSearch = CommandPalette;

/* ── Drawer ── */
export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: 'left' | 'right' | 'bottom';
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onOpenChange,
  side = 'right',
  title,
  children,
  className,
}: DrawerProps) {
  const titleId = React.useId();
  const layerRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  useModalA11y({
    open,
    containerRef: panelRef,
    layerRef,
    onClose: () => onOpenChange(false),
  });

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div ref={layerRef} className={styles.modalLayer}>
      <div className={styles.drawerBackdrop} onClick={() => onOpenChange(false)} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Drawer'}
        data-side={side}
        className={cx(styles.drawerPanel, className)}
      >
        <div className={styles.drawerHead}>
          <span id={titleId} style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 560, fontSize: 16, letterSpacing: 'var(--mx-tracking-tight)' }}>
            {title}
          </span>
          <Button size="sm" variant="ghost" onClick={() => onOpenChange(false)} aria-label="Close drawer">
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </Button>
        </div>
        <div className={styles.drawerBody}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/* ── BottomSheet / Sheet / ActionSheet ── */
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

export function BottomSheet({
  open,
  onOpenChange,
  title,
  description,
  snapPoints,
  initialSnap = 0,
  children,
}: BottomSheetProps) {
  if (snapPoints && snapPoints.length > 0) {
    return (
      <FluidBottomSheetInline
        open={open}
        onOpenChange={onOpenChange}
        title={title}
        description={description}
        snapPoints={snapPoints}
        initialSnap={initialSnap}
      >
        {children}
      </FluidBottomSheetInline>
    );
  }
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange} variant="sheet">
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          {title && <Dialog.Title>{title}</Dialog.Title>}
          {description && <Dialog.Description>{description}</Dialog.Description>}
          <div style={{ marginTop: 14 }}>{children}</div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const SHEET_INTERACTIVE_SELECTOR =
  'button, a, input, textarea, select, label, [role="button"], [role="slider"], [role="switch"], [role="checkbox"], [role="radio"], [contenteditable="true"], [data-no-sheet-drag]';

function findSheetScrollable(target: HTMLElement | null, boundary: HTMLElement | null): HTMLElement | null {
  let node: HTMLElement | null = target;
  while (node && node !== boundary) {
    const oy = getComputedStyle(node).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight + 1) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

function FluidBottomSheetInline({
  open,
  onOpenChange,
  title,
  description,
  snapPoints,
  initialSnap,
  children,
}: Required<Pick<BottomSheetProps, 'open' | 'onOpenChange' | 'snapPoints' | 'initialSnap' | 'children'>> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
}) {
  const titleId = React.useId();
  const layerRef = React.useRef<HTMLDivElement>(null);
  const sheetRef = React.useRef<HTMLDivElement>(null);
  const handleRef = React.useRef<HTMLDivElement>(null);
  const didDragRef = React.useRef(false);
  const [snapIdx, setSnapIdx] = React.useState(initialSnap);
  const [dragY, setDragY] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const dragRef = React.useRef<{
    id: number;
    startX: number;
    startY: number;
    tracker: VelocityTracker;
    active: boolean;
    fromHandle: boolean;
    scrollEl: HTMLElement | null;
  } | null>(null);

  React.useEffect(() => {
    if (open) {
      setSnapIdx(Math.min(initialSnap, snapPoints.length - 1));
      setDragY(0);
      setDragging(false);
    }
  }, [open, initialSnap, snapPoints.length]);

  useModalA11y({
    open,
    containerRef: sheetRef,
    layerRef,
    onClose: () => onOpenChange(false),
  });

  if (!open || typeof document === 'undefined') return null;

  const activeSnap = snapPoints[Math.min(snapIdx, snapPoints.length - 1)] ?? 0.5;
  const heightVh = Math.round(activeSnap * 100);
  const backdropAlpha = Math.max(0.18, 1 - Math.max(0, dragY) / 380);

  const finishDrag = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    if (!d.active) {
      setDragging(false);
      return;
    }
    const moved = Math.hypot(e.clientX - d.startX, e.clientY - d.startY) >= 5;
    if (d.fromHandle) {
      didDragRef.current = true;
      requestAnimationFrame(() => {
        didDragRef.current = false;
      });
    }
    setDragging(false);
    if (!moved) {
      setDragY(0);
      if (e.type === 'pointerup' && d.fromHandle && snapPoints.length >= 2) {
        setSnapIdx((i) => (i + 1) % snapPoints.length);
      }
      return;
    }
    if (e.type !== 'pointerup') {
      setDragY(0);
      return;
    }
    const vy = d.tracker.getVelocity(e.timeStamp);
    if (dragY > 110 || vy > 750) {
      if (snapIdx > 0 && dragY < 220 && vy < 1300) {
        setSnapIdx((i) => Math.max(0, i - 1));
        setDragY(0);
      } else {
        onOpenChange(false);
      }
    } else if ((dragY < -24 || vy < -550) && snapIdx < snapPoints.length - 1) {
      setSnapIdx((i) => Math.min(snapPoints.length - 1, i + 1));
      setDragY(0);
    } else {
      setDragY(0);
    }
  };

  return createPortal(
    <div ref={layerRef} className={styles.modalLayer}>
      <div
        className={styles.drawerBackdrop}
        style={{ opacity: backdropAlpha, transition: dragging ? 'none' : 'opacity 220ms ease-out' }}
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Bottom sheet'}
        className={styles.drawerPanel}
        data-side="bottom"
        style={{
          height: `${heightVh}dvh`,
          maxHeight: '94dvh',
          borderRadius: 'var(--mx-radius-sheet) var(--mx-radius-sheet) 0 0',
          transform: `translate3d(0, ${dragY.toFixed(1)}px, 0)`,
          userSelect: dragging ? 'none' : undefined,
          transition: dragging
            ? 'none'
            : 'height 380ms var(--mx-ease-bouncy), transform 420ms var(--mx-ease-bouncy)',
        }}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          const el = e.target instanceof HTMLElement ? e.target : null;
          const fromHandle = Boolean(handleRef.current && el && handleRef.current.contains(el));
          if (!fromHandle && el?.closest(SHEET_INTERACTIVE_SELECTOR)) return;

          const scrollEl = fromHandle ? null : findSheetScrollable(el, sheetRef.current);
          if (scrollEl) {
            const sr = scrollEl.getBoundingClientRect();
            if (e.clientX >= sr.left + scrollEl.clientWidth) return;
          }

          const tracker = createVelocityTracker();
          tracker.reset(e.clientY, e.timeStamp);
          if (fromHandle) {
            e.preventDefault();
            sheetRef.current?.setPointerCapture(e.pointerId);
            setDragging(true);
            dragRef.current = {
              id: e.pointerId,
              startX: e.clientX,
              startY: e.clientY,
              tracker,
              active: true,
              fromHandle: true,
              scrollEl: null,
            };
            return;
          }

          if (e.pointerType === 'mouse' && (!scrollEl || scrollEl.scrollTop <= 0)) {
            e.preventDefault();
          }

          dragRef.current = {
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            tracker,
            active: false,
            fromHandle: false,
            scrollEl,
          };
        }}
        onPointerMove={(e) => {
          const d = dragRef.current;
          if (!d || d.id !== e.pointerId) return;
          if (!d.active) {
            const dx = e.clientX - d.startX;
            const dy = e.clientY - d.startY;
            if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
            if (Math.abs(dx) > Math.abs(dy)) {
              dragRef.current = null;
              return;
            }
            if (d.scrollEl) {
              if (dy > 0 && d.scrollEl.scrollTop > 0) {
                dragRef.current = null;
                return;
              }
              if (dy < 0 && snapIdx >= snapPoints.length - 1) {
                dragRef.current = null;
                return;
              }
            }
            d.active = true;
            d.startY = e.clientY;
            d.tracker.reset(e.clientY, e.timeStamp);
            window.getSelection()?.removeAllRanges();
            setDragging(true);
            try {
              sheetRef.current?.setPointerCapture(e.pointerId);
            } catch {
              // ignore
            }
          }
          d.tracker.push(e.clientY, e.timeStamp);
          const raw = e.clientY - d.startY;
          const damped = raw < 0 ? -Math.min(54, Math.abs(raw) * 0.28) : raw;
          setDragY(damped);
        }}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
      >
        <div
          ref={handleRef}
          style={{
            padding: '12px 0 8px',
            display: 'flex',
            justifyContent: 'center',
            cursor: dragging ? 'grabbing' : 'grab',
            touchAction: 'none',
          }}
        >
          {snapPoints.length > 1 ? (
            <button
              type="button"
              aria-label="Resize sheet"
              onPointerDown={() => {
                didDragRef.current = false;
              }}
              onClick={() => {
                if (didDragRef.current) {
                  didDragRef.current = false;
                  return;
                }
                setSnapIdx((i) => (i + 1) % snapPoints.length);
                setDragY(0);
              }}
              style={{
                appearance: 'none',
                border: 0,
                padding: 8,
                background: 'transparent',
                cursor: 'pointer',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: 'block',
                  width: dragging ? 72 : 52,
                  height: 6,
                  borderRadius: 999,
                  background: dragging ? 'var(--mx-color-accent)' : 'var(--mx-color-handle)',
                  transition: 'width 260ms var(--mx-ease-bouncy), background-color 180ms ease-out',
                }}
              />
            </button>
          ) : (
            <span
              aria-hidden="true"
              style={{
                display: 'block',
                width: dragging ? 72 : 52,
                height: 6,
                borderRadius: 999,
                background: dragging ? 'var(--mx-color-accent)' : 'var(--mx-color-handle)',
                transition: 'width 260ms var(--mx-ease-bouncy), background-color 180ms ease-out',
              }}
            />
          )}
        </div>
        <div className={styles.drawerHead} style={{ touchAction: 'none', userSelect: 'none', cursor: dragging ? 'grabbing' : 'grab' }}>
          <div>
            {title && (
              <span id={titleId} style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 750, fontSize: 20, letterSpacing: 'var(--mx-tracking-tight)', display: 'block' }}>
                {title}
              </span>
            )}
            {description && (
              <span style={{ fontSize: 13.5, color: 'var(--mx-color-text-muted)', display: 'block', marginTop: 2 }}>
                {description}
              </span>
            )}
          </div>
          <Button size="sm" variant="neutral" shape="circle" onClick={() => onOpenChange(false)} aria-label="Close sheet">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </Button>
        </div>
        <div className={styles.drawerBody}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export const Sheet = BottomSheet;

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

export function ActionSheet({ open, onOpenChange, title, actions }: ActionSheetProps) {
  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} title={title}>
      <div className={styles.actionSheetList}>
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            data-tone={action.tone}
            onClick={() => {
              action.onSelect();
              onOpenChange(false);
            }}
            className={styles.actionSheetBtn}
          >
            {action.icon}
            {action.label}
          </button>
        ))}
        <Button variant="ghost" fullWidth onClick={() => onOpenChange(false)}>
          Cancel
        </Button>
      </div>
    </BottomSheet>
  );
}

/* ── FullscreenDialog ── */
export interface FullscreenDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export function FullscreenDialog({
  open,
  onOpenChange,
  title,
  actions,
  children,
}: FullscreenDialogProps) {
  const titleId = React.useId();
  const panelRef = React.useRef<HTMLDivElement>(null);

  useModalA11y({
    open,
    containerRef: panelRef,
    onClose: () => onOpenChange(false),
  });

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className={styles.fullscreenPanel}
    >
      <div className={styles.drawerHead}>
        <span id={titleId} style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 560, fontSize: 17, letterSpacing: 'var(--mx-tracking-tight)' }}>{title}</span>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {actions}
          <Button size="sm" variant="neutral" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </div>
      <div className={styles.drawerBody}>{children}</div>
    </div>,
    document.body,
  );
}

/* ── SpeedDial ── */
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

export function SpeedDial({ actions, ariaLabel = 'Quick actions', className }: SpeedDialProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className={cx(styles.speedDial, className)}>
      <Button
        variant="primary"
        shape="circle"
        size="lg"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          transform: open ? 'rotate(45deg)' : undefined,
          transition: 'transform 220ms var(--mx-ease-out)',
          boxShadow: 'var(--mx-elevation-3)',
        }}
      >
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M10 4v12M4 10h12" />
        </svg>
      </Button>
      {open && (
        <div className={styles.speedDialActions} role="menu">
          {actions.map((action, idx) => (
            <div key={action.id} className={styles.speedDialItem} style={{ animationDelay: `${idx * 35}ms` }}>
              <span className={styles.speedDialTag}>{action.label}</span>
              <Button
                shape="circle"
                size="sm"
                aria-label={action.label}
                onClick={() => {
                  action.onClick();
                  setOpen(false);
                }}
              >
                {action.icon}
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
