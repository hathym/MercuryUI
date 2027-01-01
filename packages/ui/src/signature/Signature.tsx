import { createVelocityTracker, type VelocityTracker } from '../motion/physics';
import * as React from 'react';
import { createPortal } from 'react-dom';
import { Button, type ButtonProps } from '../button/Button';
import { Popover } from '../popover/Popover';
import { Slider } from '../slider/Slider';
import { Spinner, StatusDot } from '../primitives/Primitives';
import { useResolvedMotion } from '../motion/MotionProvider';
import { MOTION_SPRINGS, rubberBand } from '../motion/spring';
import { playTactile } from '../motion/sound';
import { useSpringAnimation } from '../motion/useSpring';
import { useSelectionPill } from '../highlight/useSelectionPill';
import { cx } from '../utils/refs';
import { useModalA11y } from '../utils/useModalA11y';
import styles from './Signature.module.css';

/* ── 1. LiquidButton ── */
export type LiquidButtonState = 'idle' | 'loading' | 'success' | 'error';

export interface LiquidButtonProps extends Omit<ButtonProps, 'loading'> {
  status?: LiquidButtonState;
  loadingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  errorLabel?: React.ReactNode;
}

export function LiquidButton({
  status = 'idle',
  loadingLabel = 'Working…',
  successLabel = 'Done',
  errorLabel = 'Retry',
  children,
  className,
  ...rest
}: LiquidButtonProps) {
  return (
    <Button
      radius="pill"
      {...rest}
      disabled={rest.disabled || status === 'loading'}
      aria-busy={status === 'loading' || undefined}
      data-state={status}
      className={cx(styles.liquidBtn, className)}
    >
      <span key={status} className={styles.liquidLabel}>
        {status === 'loading' && <Spinner size="xs" />}
        {status === 'success' && (
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.5 8.5l3 3 6-6.5" />
          </svg>
        )}
        {status === 'error' && (
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="8" cy="8" r="6" />
            <path d="M8 5.2v3.3M8 10.8h.01" />
          </svg>
        )}
        <span>
          {status === 'loading'
            ? loadingLabel
            : status === 'success'
              ? successLabel
              : status === 'error'
                ? errorLabel
                : children}
        </span>
      </span>
    </Button>
  );
}

/* ── 2. MorphingPopover ── */
export interface MorphingPopoverProps {
  trigger: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export function MorphingPopover({
  trigger,
  title,
  description,
  children,
  side = 'bottom',
}: MorphingPopoverProps) {
  return (
    <Popover.Root>
      <Popover.Trigger render={trigger} />
      <Popover.Portal>
        <Popover.Positioner side={side} sideOffset={14}>
          <Popover.Popup>
            {title && <Popover.Title>{title}</Popover.Title>}
            {description && <Popover.Description>{description}</Popover.Description>}
            <div style={{ marginTop: title || description ? 10 : 0 }}>{children}</div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

/* ── 3. LiquidTabs ── */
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

export function LiquidTabs({
  options,
  value,
  defaultValue,
  onValueChange,
  'aria-label': ariaLabel = 'Tabs',
  className,
}: LiquidTabsProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value ?? '');
  const active = isControlled ? value : inner;
  const listRef = React.useRef<HTMLDivElement>(null);
  const pillRef = React.useRef<HTMLSpanElement>(null);
  const initializedRef = React.useRef(false);

  const applyPill = React.useCallback((left: number, width: number) => {
    const pill = pillRef.current;
    if (!pill) return;
    pill.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
    pill.style.width = `${Math.max(24, width).toFixed(1)}px`;
  }, []);

  // Dual independent pixel springs preserve exact spatial px/s velocity across rapid mid-flight retargets.
  const leftSpring = useSpringAnimation((l) => {
    applyPill(l, widthSpring.stateRef.current.value);
  }, MOTION_SPRINGS.selection);
  const widthSpring = useSpringAnimation((w) => {
    applyPill(leftSpring.stateRef.current.value, w);
  }, MOTION_SPRINGS.snappy);

  const sync = React.useCallback(
    (animate: boolean) => {
      const list = listRef.current;
      const pill = pillRef.current;
      if (!list || !pill) return;
      const btn = list.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!btn) return;
      const lr = list.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      const nextL = br.left - lr.left + list.scrollLeft;
      const nextW = br.width;
      if (!animate || !initializedRef.current) {
        initializedRef.current = true;
        leftSpring.setImmediate(nextL);
        widthSpring.setImmediate(nextW);
        applyPill(nextL, nextW);
      } else {
        // Animate directly toward the new pixel coordinates without resetting velocity.
        leftSpring.animateTo(nextL);
        widthSpring.animateTo(nextW);
      }
    },
    [applyPill, leftSpring, widthSpring],
  );

  React.useLayoutEffect(() => {
    sync(true);
  }, [active, sync]);

  React.useEffect(() => {
    const onResize = () => sync(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [sync]);

  const select = (next: string) => {
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  return (
    <div ref={listRef} role="tablist" aria-label={ariaLabel} className={cx(styles.liquidTabs, className)}>
      <span ref={pillRef} aria-hidden="true" className={styles.liquidTabIndicator} />
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={opt.value === active}
          onClick={() => select(opt.value)}
          className={styles.liquidTabBtn}
        >
          {opt.icon}
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ── 4. ExpandableCard ── */
export interface ExpandableCardProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  preview?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function ExpandableCard({
  title,
  subtitle,
  preview,
  children,
  className,
}: ExpandableCardProps) {
  const [open, setOpen] = React.useState(false);
  const titleId = React.useId();
  const triggerRef = React.useRef<HTMLDivElement>(null);
  const layerRef = React.useRef<HTMLDivElement>(null);
  const modalRef = React.useRef<HTMLDivElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const [present, setPresent] = React.useState(false);
  const bounds = React.useRef({ dx: 0, dy: 0, sx: 1, sy: 1 });
  const morph = useSpringAnimation(value => {
    const modal = modalRef.current;
    const layer = layerRef.current;
    if (!modal || !layer) return;
    const { dx, dy, sx, sy } = bounds.current;
    const t = 1 - value;
    layer.style.opacity = String(Math.min(1, value * 3));
    modal.style.transform = t === 0 ? '' :
      `translate3d(${dx * t}px, ${dy * t}px, 0) scale(${1 + (sx - 1) * t}, ${1 + (sy - 1) * t})`;
    modal.style.setProperty('--reveal', String(Math.max(0, Math.min(1, (value - .24) / .76))));
  }, MOTION_SPRINGS.sheet);

  React.useLayoutEffect(() => {
    const modal = modalRef.current;
    const origin = triggerRef.current?.getBoundingClientRect();
    if (!modal || !origin) return;
    if (!present) {
      const target = modal.getBoundingClientRect();
      bounds.current = {
        dx: origin.left + origin.width / 2 - target.left - target.width / 2,
        dy: origin.top + origin.height / 2 - target.top - target.height / 2,
        sx: origin.width / Math.max(1, target.width),
        sy: origin.height / Math.max(1, target.height),
      };
      morph.setImmediate(0);
      setPresent(true);
    }
    if (!open) triggerRef.current?.focus({ preventScroll: true });
    morph.animateTo(+open, { onComplete: () => setPresent(open) });
  }, [open, present, morph]);

  const openModal = () => {
    triggerRef.current?.focus({ preventScroll: true });
    setOpen(true);
  };

  useModalA11y({
    open,
    containerRef: modalRef,
    layerRef,
    initialFocusRef: closeRef,
    returnFocusRef: triggerRef,
    onClose: () => setOpen(false),
  });

  return (
    <>
      <div
        ref={triggerRef}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={openModal}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal();
          }
        }}
        className={cx(styles.expandCard, className)}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
          <div>
            <div style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 520, fontSize: 15 }}>{title}</div>
            {subtitle && <div style={{ fontSize: 12.5, color: 'var(--mx-color-text-muted)', marginTop: 2 }}>{subtitle}</div>}
          </div>
          <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--mx-color-text-muted)', whiteSpace: 'nowrap' }}>Open ↗</span>
        </div>
        {preview && <div style={{ marginTop: 12 }}>{preview}</div>}
      </div>

      {(open || present) &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={layerRef}
            className={styles.expandBackdrop}
            aria-hidden={!open}
            style={{ pointerEvents: open ? undefined : 'none' }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div
              inert={!open}
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className={styles.expandModal}
            >
              <div style={{ opacity: 'var(--reveal, 0)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
                <div>
                  <h3 id={titleId} style={{ margin: 0, fontFamily: 'var(--mx-font-display)', fontSize: 20, fontWeight: 540, letterSpacing: 'var(--mx-tracking-tight)' }}>{title}</h3>
                  {subtitle && <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--mx-color-text-muted)' }}>{subtitle}</p>}
                </div>
                <Button ref={closeRef} size="sm" variant="neutral" onClick={() => setOpen(false)} aria-label="Close expanded card">
                  Close
                </Button>
              </div>
              {children}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/* ── 5. FluidBottomSheet ── */
export interface FluidBottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: React.ReactNode;
  /** Snap points as fractions of viewport height (0.2 to 0.94). */
  snapPoints?: number[];
  initialSnap?: number;
  children: React.ReactNode;
}

const SHEET_INTERACTIVE_SELECTOR =
  'button, a, input, textarea, select, label, [role="button"], [role="slider"], [role="switch"], [role="checkbox"], [role="radio"], [contenteditable="true"], [data-no-sheet-drag]';

function findScrollableAncestor(target: HTMLElement | null, boundary: HTMLElement | null): HTMLElement | null {
  let node: HTMLElement | null = target;
  while (node && node !== boundary) {
    const overflowY = getComputedStyle(node).overflowY;
    if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight + 1) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

export function FluidBottomSheet({
  open,
  onOpenChange,
  title,
  snapPoints = [0.42, 0.85],
  initialSnap = 0,
  children,
}: FluidBottomSheetProps) {
  const resolvedMotion = useResolvedMotion();
  const titleId = React.useId();
  const layerRef = React.useRef<HTMLDivElement>(null);
  const backdropRef = React.useRef<HTMLDivElement>(null);
  const sheetRef = React.useRef<HTMLDivElement>(null);
  const handleRef = React.useRef<HTMLDivElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const didDragRef = React.useRef(false);
  const [snapIndex, setSnapIndex] = React.useState(initialSnap);
  const [present, setPresent] = React.useState(open);
  const dragRef = React.useRef<{
    id: number;
    startX: number;
    startY: number;
    origin: number;
    last: number;
    tracker: VelocityTracker;
    active: boolean;
    fromHandle: boolean;
    scrollEl: HTMLElement | null;
  } | null>(null);
  const [viewport, resize] = React.useState(() => typeof window === 'undefined' ? 800 : window.innerHeight);
  const viewportRef = React.useRef(viewport);
  viewportRef.current = viewport;
  const snapPointsRef = React.useRef(snapPoints);
  snapPointsRef.current = snapPoints;
  const applyHeight = React.useCallback((h: number) => {
    const clamped = Math.max(0, h);
    const sheet = sheetRef.current;
    if (sheet) {
      const corner = Math.max(0, Math.min(38, clamped / 2));
      sheet.style.height = `${clamped}px`;
      sheet.style.borderTopLeftRadius = `${corner}px`;
      sheet.style.borderTopRightRadius = `${corner}px`;
    }
    const backdrop = backdropRef.current;
    if (backdrop) {
      const denom = Math.max(1, viewportRef.current * (snapPointsRef.current[0] || 0.5));
      backdrop.style.opacity = String(Math.max(0, Math.min(1, clamped / denom)));
    }
  }, []);
  const spring = useSpringAnimation(applyHeight, MOTION_SPRINGS.sheet);
  const target = viewport * (snapPoints[snapIndex] ?? .5);

  React.useLayoutEffect(() => {
    if (!open) return;
    setPresent(true);
    setSnapIndex(initialSnap);
    const update = () => resize(window.innerHeight);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [open, initialSnap]);

  React.useLayoutEffect(() => {
    if (!open) {
      dragRef.current = null;
      sheetRef.current?.removeAttribute('data-dragging');
    }
    if (!dragRef.current?.active && (open || present)) {
      applyHeight(spring.stateRef.current.value);
      spring.animateTo(open ? target : 0, { onComplete: () => setPresent(open) });
    }
  }, [open, present, target, spring, applyHeight]);

  // Keep touch-action synced so touch drags work anywhere on non-scrollable sheets or below max snap.
  React.useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!body || !open) return;
    const syncTouchAction = () => {
      const scrollable = body.scrollHeight > body.clientHeight + 1;
      const atMax = snapIndex >= snapPoints.length - 1;
      body.style.touchAction = scrollable && atMax ? 'pan-y' : 'none';
    };
    syncTouchAction();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncTouchAction);
    ro.observe(body);
    return () => ro.disconnect();
  }, [open, snapIndex, snapPoints.length, children]);

  function release(e: React.PointerEvent, cancel = false) {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    sheetRef.current?.removeAttribute('data-dragging');
    if (!d.active) return;
    const moved = Math.hypot(e.clientX - d.startX, e.clientY - d.startY) >= 5;
    if (d.fromHandle) {
      didDragRef.current = true;
      requestAnimationFrame(() => {
        didDragRef.current = false;
      });
    }
    if (!moved) {
      spring.animateTo(target);
      if (!cancel && e.type === 'pointerup' && d.fromHandle && snapPoints.length >= 2) {
        setSnapIndex((i) => (i + 1) % snapPoints.length);
      }
      return;
    }
    const velocity = cancel ? 0 : Math.max(-1800, Math.min(1800, -d.tracker.getVelocity(e.timeStamp)));
    const projected = cancel ? target : d.origin + d.startY - d.last + velocity * .16;
    const next = snapPoints.reduce((best, point, index) =>
      Math.abs(point * viewport - projected) < Math.abs((snapPoints[best] ?? .5) * viewport - projected) ? index : best, snapIndex);
    if (!cancel && projected < (snapPoints[0] ?? .5) * viewport * .58) {
      // Return to the current snap unless the parent commits the close.
      spring.animateTo(target, { velocity });
      onOpenChange(false);
    } else {
      setSnapIndex(next);
      spring.animateTo((snapPoints[next] ?? .5) * viewport, { velocity });
    }
  }

  useModalA11y({
    open,
    containerRef: sheetRef,
    layerRef,
    onClose: () => onOpenChange(false),
  });

  if ((!open && !present) || typeof document === 'undefined') return null;

  return createPortal(
    <div ref={layerRef} className={styles.fluidLayer} aria-hidden={!open} style={{ pointerEvents: open ? undefined : 'none' }}>
      <div
        ref={backdropRef}
        className={styles.fluidBackdrop}
        style={{ opacity: 0 }}
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      <div
        inert={!open}
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Bottom sheet'}
        data-motion={resolvedMotion}
        className={styles.fluidSheet}
        style={{ height: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          const el = e.target instanceof HTMLElement ? e.target : null;
          const fromHandle = Boolean(handleRef.current && el && handleRef.current.contains(el));
          if (!fromHandle && el?.closest(SHEET_INTERACTIVE_SELECTOR)) return;

          const scrollEl = fromHandle ? null : findScrollableAncestor(el, sheetRef.current);
          // Let clicks on a native scrollbar scroll without dragging the sheet.
          if (scrollEl) {
            const sr = scrollEl.getBoundingClientRect();
            if (e.clientX >= sr.left + scrollEl.clientWidth) return;
          }

          const tracker = createVelocityTracker();
          tracker.reset(e.clientY, e.timeStamp);
          if (fromHandle) {
            // Keep native selection drags from stealing pointer capture in WebKit.
            e.preventDefault();
            spring.stop();
            sheetRef.current?.setAttribute('data-dragging', '');
            dragRef.current = {
              id: e.pointerId,
              startX: e.clientX,
              startY: e.clientY,
              origin: spring.stateRef.current.value,
              last: e.clientY,
              tracker,
              active: true,
              fromHandle: true,
              scrollEl: null,
            };
            sheetRef.current?.setPointerCapture(e.pointerId);
            return;
          }

          // Prevent mouse drag on sheet chrome/non-scrollable surfaces from selecting text.
          if (e.pointerType === 'mouse' && (!scrollEl || scrollEl.scrollTop <= 0)) {
            e.preventDefault();
          }

          dragRef.current = {
            id: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            origin: spring.stateRef.current.value,
            last: e.clientY,
            tracker,
            active: false,
            fromHandle: false,
            scrollEl,
          };
        }}
        onPointerMove={e => {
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
              if (dy < 0 && snapIndex >= snapPoints.length - 1) {
                dragRef.current = null;
                return;
              }
            }
            d.active = true;
            d.startY = e.clientY;
            d.last = e.clientY;
            d.tracker.reset(e.clientY, e.timeStamp);
            d.origin = spring.stateRef.current.value;
            window.getSelection()?.removeAllRanges();
            spring.stop();
            sheetRef.current?.setAttribute('data-dragging', '');
            try {
              sheetRef.current?.setPointerCapture(e.pointerId);
            } catch {
              // ignore synthetic pointers without capture support
            }
          }

          d.tracker.push(e.clientY, e.timeStamp);
          d.last = e.clientY;
          const limit = viewport * (snapPoints.at(-1) ?? .5);
          const raw = d.origin + d.startY - d.last;
          spring.setImmediate(Math.max(0, raw > limit ? limit + rubberBand(raw - limit, 72) : raw));
        }}
        onPointerUp={e => release(e)}
        onPointerCancel={e => release(e, true)}
        onLostPointerCapture={e => release(e, true)}
      >
        <div ref={handleRef} className={styles.fluidHandleZone}>
          {snapPoints.length > 1 ? (
            <button
              type="button"
              className={styles.fluidHandleBtn}
              aria-label="Resize sheet"
              onPointerDown={() => {
                didDragRef.current = false;
              }}
              onClick={() => {
                if (didDragRef.current) {
                  didDragRef.current = false;
                  return;
                }
                setSnapIndex((i) => (i + 1) % snapPoints.length);
              }}
            >
              <span className={styles.fluidHandle} aria-hidden="true" />
            </button>
          ) : (
            <span className={styles.fluidHandle} aria-hidden="true" />
          )}
        </div>
        <div className={styles.fluidHeader}>
          <span id={titleId} style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 560, fontSize: 16, letterSpacing: 'var(--mx-tracking-tight)' }}>{title}</span>
          <div style={{ display: 'inline-flex', gap: 6 }}>
            {snapPoints.length > 1 && (
              <Button
                size="sm"
                variant="quiet"
                onClick={() => setSnapIndex((i) => (i + 1) % snapPoints.length)}
              >
                {snapIndex === snapPoints.length - 1 ? 'Compact' : 'Expand'}
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={() => onOpenChange(false)}>
              Done
            </Button>
          </div>
        </div>
        <div ref={bodyRef} className={styles.fluidBody}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/* ── 6. MercuryDock ── */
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

export function MercuryDock({
  items,
  activeId,
  defaultActiveId,
  onSelect,
  magnify = true,
  className,
}: MercuryDockProps) {
  const resolvedMotion = useResolvedMotion();
  const isControlled = activeId !== undefined;
  const [innerId, setInnerId] = React.useState(() => defaultActiveId ?? items[0]?.id);
  const currentId = isControlled ? activeId : innerId;
  const navRef = React.useRef<HTMLElement>(null);
  const pillRef = useSelectionPill();
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const iconRefs = React.useRef<Array<HTMLSpanElement | null>>([]);
  const canMagnify = magnify && resolvedMotion !== 'reduced';

  const select = (id: string) => {
    playTactile('tap');
    if (!isControlled) setInnerId(id);
    onSelect?.(id);
  };

  const resetProximity = () => {
    navRef.current?.removeAttribute('data-hovering');
    for (const iconEl of iconRefs.current) {
      if (iconEl) iconEl.style.removeProperty('--_s');
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canMagnify || e.pointerType !== 'mouse') return;
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    nav.style.setProperty('--_mx', `${(e.clientX - navRect.left).toFixed(1)}px`);
    nav.setAttribute('data-hovering', '');
    for (let i = 0; i < items.length; i++) {
      const btn = itemRefs.current[i];
      const iconEl = iconRefs.current[i];
      if (!btn || !iconEl) continue;
      const r = btn.getBoundingClientRect();
      const dist = Math.abs(e.clientX - (r.left + r.width / 2));
      const lift = Math.max(0, 1 - dist / 96);
      const scale = 1 + lift * 0.14;
      iconEl.style.setProperty('--_s', scale.toFixed(3));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (items.length === 0) return;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % items.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + items.length) % items.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = items.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const target = itemRefs.current[nextIdx];
    target?.focus();
    select(items[nextIdx]!.id);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Mercury dock"
      className={cx(styles.mercuryDock, className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetProximity}
    >
      <span ref={pillRef} className={styles.mercuryDockPill} aria-hidden="true" />
      {items.map((item, idx) => {
        const active = currentId === item.id;
        return (
          <button
            key={item.id}
            ref={(el) => { itemRefs.current[idx] = el; }}
            type="button"
            data-active={active ? '' : undefined}
            aria-current={active ? 'page' : undefined}
            onClick={() => select(item.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={styles.mercuryDockItem}
          >
            <span
              ref={(el) => { iconRefs.current[idx] = el; }}
              className={styles.mercuryDockIcon}
              aria-hidden="true"
            >
              {item.icon}
            </span>
            <span className={styles.mercuryDockLabel}>{item.label}</span>
            {item.badge != null && (
              <span className={styles.mercuryDockBadge}>{item.badge}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

/* ── 7. ElasticSwitch ── */
export interface ElasticSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  'aria-label'?: string;
  className?: string;
}

export function ElasticSwitch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  'aria-label': ariaLabel = 'Toggle switch',
  className,
}: ElasticSwitchProps) {
  const isControlled = checked !== undefined;
  const [inner, setInner] = React.useState(defaultChecked);
  const current = isControlled ? checked : inner;
  const [pressing, setPressing] = React.useState(false);
  const startX = React.useRef<number | null>(null);

  const setVal = (next: boolean) => {
    if (next === current) return;
    if (!isControlled) setInner(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={current}
      aria-label={ariaLabel}
      data-pressing={pressing ? '' : undefined}
      className={cx(styles.elasticSwitch, className)}
      onPointerDown={(e) => {
        setPressing(true);
        startX.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (startX.current === null || e.buttons === 0) return;
        const dx = e.clientX - startX.current;
        if (dx > 12) setVal(true);
        if (dx < -12) setVal(false);
      }}
      onPointerUp={() => {
        setPressing(false);
        startX.current = null;
      }}
      onPointerCancel={() => {
        setPressing(false);
        startX.current = null;
      }}
      onClick={() => setVal(!current)}
    >
      <span className={styles.elasticThumb} aria-hidden="true" />
    </button>
  );
}

/* ── 9. SmartToastStack / StackedToasts ── */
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

export function SmartToastStack({ items, onDismiss, className }: SmartToastStackProps) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <div
      className={cx(styles.toastStack, className)}
      onPointerEnter={() => setExpanded(true)}
      onPointerLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={() => setExpanded(false)}
      role="region"
      aria-label="Notifications"
    >
      {items.map((toast, idx) => {
        const depth = idx;
        const collapsed = !expanded && depth > 0;
        const collapsedOffset = collapsed ? -Math.min(depth, 2) * 58 : 0;
        const collapsedScale = collapsed ? Math.max(0.92, 1 - depth * 0.035) : 1;
        return (
          <div
            key={toast.id}
            data-collapsed={collapsed ? '' : undefined}
            className={styles.smartToast}
            style={{
              transform: `translateY(${collapsedOffset}px) scale(${collapsedScale})`,
              zIndex: items.length - idx,
              opacity: !expanded && depth > 2 ? 0 : collapsed ? Math.max(0.68, 1 - depth * 0.14) : 1,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
              <StatusDot tone={toast.tone ?? 'accent'} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 560 }}>{toast.title}</div>
                {toast.description && (
                  <div style={{ fontSize: 12, color: 'var(--mx-color-text-muted)' }}>{toast.description}</div>
                )}
                {toast.progress !== undefined && (
                  <div className={styles.toastProgressTrack} aria-hidden="true">
                    <div
                      className={styles.toastProgressFill}
                      style={{ width: `${Math.max(0, Math.min(100, toast.progress))}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {toast.onUndo && (
                <Button size="sm" variant="quiet" onClick={toast.onUndo}>
                  {toast.undoLabel ?? 'Undo'}
                </Button>
              )}
              <Button size="sm" variant="ghost" aria-label="Dismiss toast" onClick={() => onDismiss(toast.id)}>
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const StackedToasts = SmartToastStack;

/* ── 10. LiquidSlider ── */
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

export function LiquidSlider({
  value,
  defaultValue = 50,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  formatValue = (v) => String(v),
  'aria-label': ariaLabel = 'Slider',
  className,
}: LiquidSliderProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const current = isControlled ? value : inner;
  const [active, setActive] = React.useState(false);
  const pct = ((current - min) / Math.max(1, max - min)) * 100;

  return (
    <div
      className={cx(styles.liquidSliderWrap, className)}
      onPointerDown={() => setActive(true)}
      onPointerUp={() => setActive(false)}
      onPointerCancel={() => setActive(false)}
    >
      <span
        data-active={active ? '' : undefined}
        className={styles.liquidBubble}
        style={{ left: `${Math.max(6, Math.min(94, pct))}%` }}
        aria-hidden="true"
      >
        {formatValue(current)}
      </span>
      <Slider
        min={min}
        max={max}
        step={step}
        value={current}
        aria-label={ariaLabel}
        onValueChange={(next) => {
          const v = Array.isArray(next) ? next[0] : next;
          if (!isControlled) setInner(v);
          onValueChange?.(v);
        }}
      />
    </div>
  );
}

/* ── 11. MorphingSearch ── */
export interface MorphingSearchProps {
  suggestions: string[];
  recents?: string[];
  onSelect: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function MorphingSearch({
  suggestions,
  recents = [],
  onSelect,
  placeholder = 'Search Mercury…',
  className,
}: MorphingSearchProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const rootRef = React.useRef<HTMLDivElement>(null);
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const input = React.useRef<HTMLInputElement>(null);
  const results = React.useRef<HTMLDivElement>(null);
  const mountedRef = React.useRef(false);
  const applyLayout = React.useCallback((p: number, h: number) => {
    const root = rootRef.current;
    if (root) {
      root.style.width = `${194 + 166 * p}px`;
      root.style.borderRadius = `${24 + 6 * p}px`;
    }
    const drawer = drawerRef.current;
    if (drawer) drawer.style.height = `${Math.max(0, p * h)}px`;
    const listEl = results.current;
    if (listEl) {
      listEl.style.opacity = String(Math.max(0, (p - 0.2) / 0.8));
      listEl.style.transform = `scale(${0.92 + 0.08 * p})`;
    }
  }, []);
  const morph = useSpringAnimation(
    p => applyLayout(p, measure.stateRef.current.value),
    MOTION_SPRINGS.sheet,
  );
  const measure = useSpringAnimation(
    h => applyLayout(morph.stateRef.current.value, h),
    MOTION_SPRINGS.selection,
  );
  React.useLayoutEffect(() => {
    const node = results.current;
    if (!node) return;
    measure.setImmediate(node.offsetHeight);
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => measure.animateTo(node.offsetHeight));
    observer.observe(node);
    return () => observer.disconnect();
  }, [measure]);
  React.useLayoutEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      morph.setImmediate(+open);
    } else {
      morph.animateTo(+open);
    }
    if (open) input.current?.focus({ preventScroll: true });
  }, [open, morph]);
  const close = () => {
    setOpen(false);
    setQuery('');
    trigger.current?.focus({ preventScroll: true });
  };

  const list = query.trim()
    ? suggestions.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
    : recents.length
      ? recents
      : suggestions.slice(0, 5);

  return (
    <div ref={rootRef} className={cx(styles.morphSearch, className)}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) { event.stopPropagation(); close(); }
      }}
      style={{ width: 194, borderRadius: 24 }}>
      <div className={styles.searchRow}>
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <circle cx="9" cy="9" r="5.5" />
          <path d="M13.5 13.5L17 17" />
        </svg>
        <input ref={input} value={query} readOnly={!open} tabIndex={open ? 0 : -1}
          aria-hidden={!open} aria-label={placeholder} placeholder={placeholder}
          onChange={event => setQuery(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter' && open && list[0]) {
              event.preventDefault();
              onSelect(list[0]);
              close();
            }
          }} />
        <button ref={trigger} type="button" aria-expanded={open} aria-label={open ? 'Cancel' : placeholder}
          onClick={() => open ? close() : setOpen(true)}>
          {open ? 'Cancel' : null}
        </button>
      </div>
      <div ref={drawerRef} inert={!open} aria-hidden={!open} style={{ height: 0, overflow: 'hidden' }}>
        <div ref={results} className={styles.searchResults}
          style={{ opacity: 0, transform: 'scale(0.92)' }}>
          <span>{!list.length ? 'No matches' : query.trim() || !recents.length ? 'Suggestions' : 'Recent'}</span>
          {list.map(item => (
            <button type="button" key={item} onClick={() => { onSelect(item); close(); }}>{item}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── 12. AnimatedNumber / AnimatedCounter / NumberTicker ── */
export interface AnimatedNumberProps {
  value: number;
  format?: Intl.NumberFormatOptions;
  locale?: string;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function AnimatedNumber({
  value,
  format,
  locale,
  prefix = '',
  suffix = '',
  className,
}: AnimatedNumberProps) {
  const resolvedMotion = useResolvedMotion();
  const [display, setDisplay] = React.useState(value);
  const prevRef = React.useRef(value);

  React.useEffect(() => {
    const start = prevRef.current;
    prevRef.current = value;
    if (resolvedMotion === 'reduced' || start === value) {
      setDisplay(value);
      return;
    }

    const duration = 420;
    const t0 = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(start + (value - start) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, resolvedMotion]);

  const formatter = React.useMemo(
    () => new Intl.NumberFormat(locale, format),
    [locale, format],
  );

  return (
    <span className={cx(styles.animNum, className)}>
      {prefix}
      {formatter.format(format?.maximumFractionDigits ? display : Math.round(display))}
      {suffix}
    </span>
  );
}

export const AnimatedCounter = AnimatedNumber;
export const NumberTicker = AnimatedNumber;
