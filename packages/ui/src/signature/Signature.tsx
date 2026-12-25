import * as React from 'react';
import { createPortal } from 'react-dom';
import { Button, type ButtonProps } from '../button/Button';
import { Popover } from '../popover/Popover';
import { Slider } from '../slider/Slider';
import { Spinner, StatusDot } from '../primitives/Primitives';
import { useResolvedMotion } from '../motion/MotionProvider';
import { MOTION_SPRINGS, rubberBand } from '../motion/spring';
import { useSpringAnimation } from '../motion/useSpring';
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
  const originRef = React.useRef<{ dx: number; dy: number } | null>(null);

  const openModal = () => {
    const r = triggerRef.current?.getBoundingClientRect();
    if (r) {
      originRef.current = {
        dx: r.left + r.width / 2 - window.innerWidth / 2,
        dy: r.top + r.height / 2 - window.innerHeight / 2,
      };
    } else {
      originRef.current = null;
    }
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

  const modalOriginStyle = originRef.current
    ? ({
        '--_from-x': `${Math.max(-180, Math.min(180, originRef.current.dx * 0.28)).toFixed(1)}px`,
        '--_from-y': `${Math.max(-140, Math.min(140, originRef.current.dy * 0.28)).toFixed(1)}px`,
      } as React.CSSProperties)
    : undefined;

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

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={layerRef}
            className={styles.expandBackdrop}
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className={styles.expandModal}
              style={modalOriginStyle}
            >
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
  const sheetRef = React.useRef<HTMLDivElement>(null);
  const [snapIndex, setSnapIndex] = React.useState(initialSnap);
  const [dragY, setDragY] = React.useState(0);
  const dragRef = React.useRef<{ startY: number; lastY: number; lastT: number; vy: number } | null>(null);

  React.useEffect(() => {
    if (open) {
      setSnapIndex(initialSnap);
      setDragY(0);
    }
  }, [open, initialSnap]);

  useModalA11y({
    open,
    containerRef: sheetRef,
    layerRef,
    onClose: () => onOpenChange(false),
  });

  if (!open || typeof document === 'undefined') return null;

  const currentFrac = snapPoints[Math.min(snapIndex, snapPoints.length - 1)] ?? 0.5;
  const heightPx = Math.round((typeof window !== 'undefined' ? window.innerHeight : 800) * currentFrac);

  return createPortal(
    <div ref={layerRef} className={styles.fluidLayer}>
      <div
        className={styles.fluidBackdrop}
        style={{ opacity: Math.max(0.15, 1 - Math.max(0, dragY) / 300) }}
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : 'Bottom sheet'}
        data-motion={resolvedMotion}
        className={styles.fluidSheet}
        style={{
          height: heightPx,
          transform: dragY !== 0 ? `translate3d(0, ${dragY}px, 0)` : undefined,
          transition:
            dragRef.current !== null || resolvedMotion === 'reduced'
              ? 'none'
              : 'height 340ms var(--mx-ease-spring), transform 320ms var(--mx-ease-spring)',
        }}
      >
        <div
          className={styles.fluidHandleZone}
          onPointerDown={(e) => {
            const now = performance.now();
            dragRef.current = { startY: e.clientY, lastY: e.clientY, lastT: now, vy: 0 };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = dragRef.current;
            if (!d) return;
            const now = performance.now();
            const dt = Math.max(1, now - d.lastT);
            d.vy = (e.clientY - d.lastY) / dt; // px/ms
            d.lastY = e.clientY;
            d.lastT = now;
            const dy = e.clientY - d.startY;
            setDragY(dy < 0 ? rubberBand(dy, 100, 0.4) : dy);
          }}
          onPointerUp={() => {
            const d = dragRef.current;
            if (!d) return;
            const vy = d.vy;
            dragRef.current = null;
            if (dragY > 110 || vy > 0.65) {
              if (snapIndex > 0) setSnapIndex((i) => i - 1);
              else onOpenChange(false);
            } else if ((dragY < -45 || vy < -0.55) && snapIndex < snapPoints.length - 1) {
              setSnapIndex((i) => i + 1);
            }
            setDragY(0);
          }}
          onPointerCancel={() => {
            dragRef.current = null;
            setDragY(0);
          }}
        >
          <span className={styles.fluidHandle} aria-hidden="true" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px 10px' }}>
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
        <div style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain', padding: '0 20px 24px' }}>{children}</div>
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
}

export interface MercuryDockProps {
  items: MercuryDockItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  magnify?: boolean;
  className?: string;
}

export function MercuryDock({
  items,
  activeId,
  onSelect,
  magnify = true,
  className,
}: MercuryDockProps) {
  const resolvedMotion = useResolvedMotion();
  const [pointerX, setPointerX] = React.useState<number | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const canMagnify = magnify && resolvedMotion !== 'reduced';

  return (
    <nav
      aria-label="Mercury dock"
      className={cx(styles.mercuryDock, className)}
      onPointerMove={(e) => {
        if (canMagnify && e.pointerType === 'mouse') setPointerX(e.clientX);
      }}
      onPointerLeave={() => setPointerX(null)}
    >
      {items.map((item, idx) => {
        let scale = 1;
        if (canMagnify && pointerX !== null && itemRefs.current[idx]) {
          const r = itemRefs.current[idx]!.getBoundingClientRect();
          const dist = Math.abs(pointerX - (r.left + r.width / 2));
          scale = 1 + Math.max(0, 1 - dist / 100) * 0.18;
        }
        return (
          <button
            key={item.id}
            ref={(el) => { itemRefs.current[idx] = el; }}
            type="button"
            data-active={activeId === item.id ? '' : undefined}
            aria-current={activeId === item.id ? 'page' : undefined}
            onClick={() => onSelect?.(item.id)}
            className={styles.mercuryDockItem}
            style={{ transform: scale > 1.005 ? `scale(${scale.toFixed(3)}) translateY(${-((scale - 1) * 10).toFixed(1)}px)` : undefined }}
          >
            {item.icon}
            <span>{item.label}</span>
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

/* ── 8. DynamicIsland ── */
export type DynamicIslandState = 'idle' | 'loading' | 'success' | 'expanded';

export interface DynamicIslandProps {
  state: DynamicIslandState;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function DynamicIsland({
  state,
  title,
  subtitle,
  actions,
  onClick,
  className,
}: DynamicIslandProps) {
  const isExpanded = state === 'expanded';
  return (
    <div
      role="status"
      aria-live="polite"
      onClick={onClick}
      className={cx(styles.island, className)}
      style={{
        width: isExpanded ? 320 : state === 'idle' ? 236 : 252,
        padding: isExpanded ? '14px 16px' : '9px 15px',
        cursor: onClick ? 'pointer' : undefined,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, whiteSpace: 'nowrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 540 }}>
          {state === 'loading' ? (
            <Spinner size="xs" tone="accent" />
          ) : state === 'success' ? (
            <StatusDot tone="success" />
          ) : (
            <StatusDot tone="accent" />
          )}
          <span>{title}</span>
        </span>
        {subtitle && !isExpanded && <span style={{ fontSize: 11.5, color: '#a8a8b5', fontVariantNumeric: 'tabular-nums' }}>{subtitle}</span>}
      </div>
      {isExpanded && (
        <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {subtitle && <span style={{ fontSize: 12, color: '#b6b6c2' }}>{subtitle}</span>}
          {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
        </div>
      )}
    </div>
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
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const list = query.trim()
    ? suggestions.filter((s) => s.toLowerCase().includes(query.toLowerCase()))
    : recents.length
      ? recents
      : suggestions.slice(0, 5);

  return (
    <div className={cx(styles.morphSearch, className)}>
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className={styles.morphSearchTrigger}>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" />
            <path d="M13.5 13.5L17 17" />
          </svg>
          <span>{placeholder}</span>
        </button>
      ) : (
        <div className={styles.morphSearchExpanded}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderBottom: '1px solid var(--mx-color-rim)' }}>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setOpen(false);
                if (e.key === 'Enter' && list[0]) {
                  onSelect(list[0]);
                  setOpen(false);
                  setQuery('');
                }
              }}
              placeholder={placeholder}
              aria-label={placeholder}
              style={{ flex: 1, border: 0, background: 'transparent', color: 'var(--mx-color-text)', font: 'inherit', fontSize: 14, outline: 'none' }}
            />
            <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
              Esc
            </Button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', padding: 6 }}>
            <span style={{ padding: '4px 8px', fontSize: 11, color: 'var(--mx-color-text-subtle)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {query.trim() ? 'Suggestions' : 'Recent'}
            </span>
            {list.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  onSelect(item);
                  setOpen(false);
                  setQuery('');
                }}
                style={{
                  appearance: 'none',
                  textAlign: 'start',
                  padding: '8px 10px',
                  border: 0,
                  borderRadius: 'var(--mx-radius-sm)',
                  background: 'transparent',
                  color: 'var(--mx-color-text)',
                  font: 'inherit',
                  fontSize: 13,
                  cursor: 'pointer',
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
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
