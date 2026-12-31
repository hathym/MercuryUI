import * as React from 'react';
import { createPortal } from 'react-dom';
import { useMotionSettings, useResolvedMotion } from '../motion/MotionProvider';
import { useExpression, useTheme, type ExpressionLevel } from '../theme/Theme';
import { cx } from '../utils/refs';
import {
  bindToast,
  registerToastViewport,
  restoreFocusAfterToastDismiss,
  retainToastKeys,
} from './bind';
import { toastSpringEasing } from './physics';
import { createToaster, toast, TOAST_TIMING, type ToasterStore } from './store';
import type {
  ToastHeldMode,
  ToastIcons,
  ToastItem,
  ToastLabels,
  ToastPosition,
  ToastSoundOption,
  ToastSpringSettings,
  ToastTheme,
  ToastType,
  ToasterState,
} from './types';
import styles from './Toast.module.css';

const ToastStoreContext = React.createContext<ToasterStore>(toast);

interface ToastSlotProps {
  item: ToastItem;
  index: number;
  labels: ToastLabels;
  icons: Record<ToastType, string[]>;
  defaultFilled: boolean;
  store: ToasterStore;
  reducedRef: React.RefObject<boolean>;
  timeScaleRef: React.RefObject<number>;
}

function ToastSlot({
  item,
  index,
  labels,
  icons,
  defaultFilled,
  store,
  reducedRef,
  timeScaleRef,
}: ToastSlotProps) {
  const slotRef = React.useRef<HTMLDivElement>(null);

  const isSticky = item.duration === 0 && item.type !== 'loading' && !item.secondary;
  const isFilled = item.filled ?? defaultFilled;

  React.useEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    return bindToast(el, item.id, store, {
      reducedMotion: () => reducedRef.current,
      timeScale: () => timeScaleRef.current,
    });
  }, [item.id, store, reducedRef, timeScaleRef]);

  const slotStyle = {
    '--mx-toast-i': index,
  } as React.CSSProperties;

  const progressStyle = {
    '--mx-toast-pg': item.progress,
  } as React.CSSProperties;

  const handleAction = () => store.act(item.id, 'action');
  const handleSecondary = () => store.act(item.id, 'secondary');
  const handleDismiss = () => {
    restoreFocusAfterToastDismiss(slotRef.current);
    store.close(item.id);
  };

  const iconPaths = icons[item.type] ?? icons.info;

  return (
    <div
      ref={slotRef}
      className={styles.slot}
      data-toast-slot=""
      tabIndex={-1}
      style={slotStyle}
    >
      <div
        className={cx(styles.pill, item.className)}
        data-phase={item.phase}
        data-type={item.type}
        data-filled={isFilled && !item.material ? 'true' : undefined}
        data-material={item.material}
      >
        {(item.action || item.secondary) && item.duration > 0 && <div className={styles.timer} />}

        {item.progress !== undefined && (
          <div className={styles.progress} data-toast-progress="" style={progressStyle} />
        )}

        <div className={styles.icon}>
          {item.image ? (
            <img className={styles.media} src={item.image} alt="" width={28} height={28} />
          ) : (
            <div className={styles.badge}>
              <svg
                className={styles.svg}
                data-toast-svg=""
                viewBox="0 0 24 24"
                width={22}
                height={22}
                aria-hidden="true"
              >
                {iconPaths.map((d) => (
                  <path key={d} d={d} pathLength={1} />
                ))}
              </svg>
            </div>
          )}
        </div>

        <div className={styles.body} data-toast-body="">
          <div className={styles.copy} data-toast-copy="">
            <div className={styles.title} data-toast-title="">
              {item.title}
              {item.count > 1 && <span className={styles.count}>×{item.count}</span>}
              {item.meta && <span className={styles.meta}>{item.meta}</span>}
            </div>
            {item.description && <div className={styles.desc}>{item.description}</div>}
          </div>

          {item.secondary && (
            <button
              type="button"
              className={cx(styles.action, styles.secondary)}
              data-toast-action=""
              tabIndex={item.phase === 'open' ? 0 : -1}
              onClick={handleSecondary}
            >
              {item.secondary.label}
            </button>
          )}

          {item.action && (
            <button
              type="button"
              className={styles.action}
              data-toast-action=""
              tabIndex={item.phase === 'open' ? 0 : -1}
              onClick={handleAction}
            >
              {item.action.label}
            </button>
          )}

          {isSticky && (
            <button
              type="button"
              className={styles.close}
              data-toast-close=""
              aria-label={labels.dismiss}
              tabIndex={item.phase === 'open' ? 0 : -1}
              onClick={handleDismiss}
            >
              <svg viewBox="0 0 24 24" width={12} height={12} aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export interface ToasterProps {
  /** Viewport edge placement. Defaults to `'top-center'`. */
  position?: ToastPosition;
  /** Color polarity. Defaults to `'system'` (follows ThemeProvider or OS preference). */
  theme?: ToastTheme;
  /** How new toasts interact with held toasts (`'list'` | `'queue'` | `'replace'`). */
  held?: ToastHeldMode;
  /** Optional Web Audio chimes (`true`, `false`, `'mercury'`, or custom callback). */
  sound?: ToastSoundOption;
  /** Master sound volume (`0` to `1`). Defaults to `0.5`. */
  volume?: number;
  /** Fill pills with semantic status surfaces by default. */
  filled?: boolean;
  /** Custom spring stiffness/damping for enter, morph, and stack motions. */
  springs?: ToastSpringSettings;
  /** Custom 24x24 SVG stroke path lists per status type. */
  icons?: ToastIcons;
  /** Localized accessible labels for the region and dismiss button. */
  labels?: Partial<ToastLabels>;
  /** Extra clearance from the bottom viewport edge (px). */
  bottomOffset?: number;
  /** Extra clearance from the top viewport edge (px). */
  topOffset?: number;
  /** Expression level override (`'essential'` | `'expressive'` | `'experimental'`). */
  expression?: ExpressionLevel;
  /** Optional isolated toast store from `createToaster()`. Defaults to global `toast`. */
  store?: ToasterStore;
  /** Additional CSS class applied to the toast viewport. */
  className?: string;
  /** Inline style overrides applied to the toast viewport. */
  style?: React.CSSProperties;
  /** Optional children — `<Toaster />` works both standalone and as an app wrapper. */
  children?: React.ReactNode;
}

/**
 * Spring-morphing toast viewport inspired by Ding and styled with MercuryUI materials.
 * Mount once at the root of your app (standalone `<Toaster />` or wrapping `<Toaster>{children}</Toaster>`),
 * then call `toast.success()`, `toast.error()`, `toast.promise()`, or `useToast()` anywhere.
 */
export function Toaster({
  position,
  theme,
  held,
  sound,
  volume,
  filled,
  springs,
  icons,
  labels,
  bottomOffset,
  topOffset,
  expression: expressionOverride,
  store = toast,
  className,
  style,
  children,
}: ToasterProps) {
  const state = React.useSyncExternalStore(store.subscribe, store.getState, store.getState);
  const resolvedMotion = useResolvedMotion();
  const motionSettings = useMotionSettings();
  const { resolvedTheme } = useTheme();
  const expression = useExpression(expressionOverride);

  const reducedRef = React.useRef(resolvedMotion === 'reduced');
  const timeScaleRef = React.useRef(motionSettings.timeScale);
  reducedRef.current = resolvedMotion === 'reduced';
  timeScaleRef.current = motionSettings.timeScale;

  const [mounted, setMounted] = React.useState(false);
  const viewportRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const regionLabel = labels?.region;
  const dismissLabel = labels?.dismiss;

  React.useEffect(() => {
    store.configure({
      position,
      theme,
      held,
      sound,
      volume,
      filled,
      springs,
      icons,
    });
  }, [store, position, theme, held, sound, volume, filled, springs, icons]);

  React.useEffect(() => {
    if (regionLabel !== undefined || dismissLabel !== undefined) {
      store.configure({ labels: { region: regionLabel, dismiss: dismissLabel } });
    }
  }, [store, regionLabel, dismissLabel]);

  React.useEffect(() => retainToastKeys(), []);

  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el || !mounted) return;
    return registerToastViewport(el, store);
  }, [mounted, store]);

  /* Promote the active viewport to the Top Layer via popover="manual" when supported. */
  const hasToasts = state.toasts.length > 0;
  React.useLayoutEffect(() => {
    const el = viewportRef.current as (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void }) | null;
    if (!el || !mounted || typeof el.showPopover !== 'function') return;
    try {
      if (hasToasts) {
        if (!el.matches(':popover-open')) el.showPopover();
      } else if (el.matches(':popover-open')) {
        el.hidePopover();
      }
    } catch {
      // Ignore if disconnected or unsupported in current environment.
    }
  }, [hasToasts, mounted]);

  const springCssVars = React.useMemo(() => {
    const enter = toastSpringEasing(state.springs.enter);
    const stack = toastSpringEasing(state.springs.stack);
    return {
      '--mx-toast-pop': enter.easing,
      '--mx-toast-pop-dur': `${enter.duration}ms`,
      '--mx-toast-stack': stack.easing,
      '--mx-toast-stack-dur': `${stack.duration}ms`,
    } as React.CSSProperties;
  }, [state.springs]);

  const effectiveTheme = state.theme === 'system' ? resolvedTheme : state.theme;
  const toastCount = state.toasts.length;

  const viewportStyle: React.CSSProperties = {
    ...springCssVars,
    ...(bottomOffset !== undefined ? { ['--mx-toast-offset-bottom' as string]: `${bottomOffset}px` } : null),
    ...(topOffset !== undefined ? { ['--mx-toast-offset-top' as string]: `${topOffset}px` } : null),
    ...style,
  };

  const supportsPopover =
    typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');

  const overlay = mounted
    ? createPortal(
        <div className={styles.liveHost} role="region" aria-label={state.labels.region}>
          <div className={styles.sr} role="status">
            {state.status}
          </div>
          <div className={styles.sr} role="alert">
            {state.alert}
          </div>
          <div
            ref={viewportRef}
            popover={supportsPopover ? 'manual' : undefined}
            className={cx(styles.viewport, className)}
            data-toast-viewport=""
            data-position={state.position}
            data-toast-theme={effectiveTheme}
            data-expression={expression}
            data-motion={resolvedMotion}
            style={viewportStyle}
            onPointerEnter={() => store.pause()}
            onPointerLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) {
                store.resume();
              }
            }}
            onFocus={(event) => {
              if (event.target.matches(':focus-visible')) {
                store.pause();
              }
            }}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(event.relatedTarget as Node | null) &&
                !event.currentTarget.matches(':hover')
              ) {
                store.resume();
              }
            }}
          >
            {state.toasts.map((item, idx) => (
              <ToastSlot
                key={item.id}
                item={item}
                index={toastCount - 1 - idx}
                labels={state.labels}
                icons={state.icons}
                defaultFilled={state.filled}
                store={store}
                reducedRef={reducedRef}
                timeScaleRef={timeScaleRef}
              />
            ))}
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <ToastStoreContext.Provider value={store}>
      {children}
      {overlay}
    </ToastStoreContext.Provider>
  );
}

/**
 * Returns the nearest `<Toaster>` store (or the global `toast` controller) along with
 * reactive `toasts` state and backwards-compatible `add()` support.
 */
export function useToast(): ToasterStore & { toasts: ToastItem[]; state: ToasterState } {
  const store = React.useContext(ToastStoreContext);
  const state = React.useSyncExternalStore(store.subscribe, store.getState, store.getState);
  return React.useMemo(
    () => ({
      ...store,
      toasts: state.toasts,
      state,
    }),
    [store, state],
  );
}

export { toast, createToaster, TOAST_TIMING, type ToasterStore };
