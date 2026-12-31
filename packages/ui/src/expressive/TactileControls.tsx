import * as React from 'react';
import { useMotionSettings, useResolvedMotion } from '../motion/MotionProvider';
import { stepSpring, type SpringConfig, type SpringState } from '../motion/spring';
import { cx } from '../utils/refs';
import { MATERIAL_CLASS, type ExpressiveMaterial } from './RollingPicker';
import styles from './Expressive.module.css';

/* ── 1. StickerBadge ── */
export interface StickerBadgeProps {
  children: React.ReactNode;
  material?: ExpressiveMaterial;
  shape?: 'pill' | 'ticket' | 'blob';
  rotate?: number;
  onClick?: () => void;
  pressed?: boolean;
  className?: string;
}

export function StickerBadge({
  children,
  material = 'butter',
  shape = 'pill',
  rotate = 0,
  onClick,
  pressed,
  className,
}: StickerBadgeProps) {
  const style = { '--_rot': `${rotate}deg` } as React.CSSProperties;
  if (onClick) {
    return (
      <button
        type="button"
        aria-pressed={pressed}
        onClick={onClick}
        data-shape={shape}
        data-interactive="true"
        className={cx(styles.sticker, MATERIAL_CLASS[material], className)}
        style={style}
      >
        {children}
      </button>
    );
  }
  return (
    <span
      data-shape={shape}
      className={cx(styles.sticker, MATERIAL_CLASS[material], className)}
      style={style}
    >
      {children}
    </span>
  );
}

/* ── 2. KineticType (Variable-Font Responsive Headline) ── */
export interface KineticTypeProps {
  text: string;
  size?: string;
  baseWeight?: number;
  peakWeight?: number;
  className?: string;
}

export function KineticType({
  text,
  size = 'clamp(42px, 7vw, 84px)',
  baseWeight = 620,
  peakWeight = 800,
  className,
}: KineticTypeProps) {
  const [focusIdx, setFocusIdx] = React.useState<number | null>(null);
  const [pressed, setPressed] = React.useState(false);
  const reduced = useResolvedMotion() === 'reduced';

  return (
    <span
      className={cx(styles.kineticRoot, className)}
      style={{ fontSize: size }}
      data-reduced-motion={reduced ? '' : undefined}
      onPointerLeave={() => {
        setFocusIdx(null);
        setPressed(false);
      }}
      onPointerDown={reduced ? undefined : () => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => {
        setFocusIdx(null);
        setPressed(false);
      }}
    >
      <span className={styles.kineticText}>{text}</span>
      {Array.from(text).map((char, idx) => {
        const dist = reduced || focusIdx === null ? 99 : Math.abs(idx - focusIdx);
        const influence = dist <= 2 ? Math.max(0, 1 - dist * 0.42) : 0;
        const wght = Math.round(baseWeight + (peakWeight - baseWeight) * influence);
        const wdth = Math.round(92 + 8 * influence - (pressed && influence > 0 ? 12 : 0));
        const liftY = influence > 0 ? -(influence * (pressed ? 2 : 9)) : 0;
        const tilt = focusIdx === null ? 0 : (idx - focusIdx) * 2.2 * influence;
        return (
          <span
            key={idx}
            className={styles.kineticGlyph}
            aria-hidden="true"
            onPointerEnter={reduced ? undefined : () => setFocusIdx(idx)}
            style={{
              fontVariationSettings: `'wght' ${wght}, 'wdth' ${wdth}`,
              transform: `translate3d(0, ${liftY.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        );
      })}
    </span>
  );
}

/* ── 3. OrbitMenu (Radial Unfolding Action Arc) ── */
export interface OrbitMenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  material?: ExpressiveMaterial;
  onSelect: () => void;
}

export interface OrbitMenuProps {
  items: OrbitMenuItem[];
  radius?: number;
  label?: string;
  className?: string;
}

export function OrbitMenu({ items, radius = 84, label = 'Toggle orbit menu', className }: OrbitMenuProps) {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className={cx(styles.orbitRoot, className)}>
      {items.map((item, idx) => {
        const angle = (-Math.PI / 2) + (idx / Math.max(1, items.length)) * Math.PI * 2;
        const ox = Math.cos(angle) * radius;
        const oy = Math.sin(angle) * radius;
        return (
          <button
            key={item.id}
            type="button"
            tabIndex={open ? 0 : -1}
            aria-label={item.label}
            title={item.label}
            data-open={open ? 'true' : 'false'}
            className={cx(styles.orbitItem, MATERIAL_CLASS[item.material ?? 'butter'])}
            style={
              {
                '--_ox': `${ox.toFixed(1)}px`,
                '--_oy': `${oy.toFixed(1)}px`,
                '--_delay': `${open ? idx * 32 : 0}ms`,
              } as React.CSSProperties
            }
            onClick={() => {
              item.onSelect();
              setOpen(false);
            }}
          >
            {item.icon}
          </button>
        );
      })}

      <button
        type="button"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className={styles.orbitTrigger}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}

/* ── 4. MorphingFab ── */
export type MorphingFabPlacement = 'auto' | 'up' | 'down' | 'inline';
export type MorphingFabAlign = 'center' | 'start' | 'end';

export interface MorphingFabProps {
  label: string;
  material?: ExpressiveMaterial;
  icon?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: MorphingFabPlacement;
  align?: MorphingFabAlign;
  children: (close: () => void) => React.ReactNode;
  className?: string;
}

type ResolvedFabPlacement = 'up' | 'down' | 'inline';

interface MorphFabGeo {
  w0: number;
  h0: number;
  w1: number;
  h1: number;
  r0: number;
  r1: number;
  maxW: number;
  shiftX: number;
  placement: ResolvedFabPlacement;
}

const fabClamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
const fabLerp = (a: number, b: number, t: number) => a + (b - a) * t;
const fabSmoothstep = (edge0: number, edge1: number, x: number) => {
  const t = fabClamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

function findClippingAncestor(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.documentElement) {
    const cs = getComputedStyle(node);
    const ov = `${cs.overflow} ${cs.overflowX} ${cs.overflowY}`;
    if (/(hidden|clip|auto|scroll)/.test(ov)) return node;
    node = node.parentElement;
  }
  return null;
}

function getInnerBounds(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  const pl = parseFloat(cs.paddingLeft) || 0;
  const pr = parseFloat(cs.paddingRight) || 0;
  const pt = parseFloat(cs.paddingTop) || 0;
  const pb = parseFloat(cs.paddingBottom) || 0;
  const bl = parseFloat(cs.borderLeftWidth) || 0;
  const br = parseFloat(cs.borderRightWidth) || 0;
  const bt = parseFloat(cs.borderTopWidth) || 0;
  const bb = parseFloat(cs.borderBottomWidth) || 0;
  return {
    left: rect.left + bl + pl,
    right: rect.right - br - pr,
    top: rect.top + bt + pt,
    bottom: rect.bottom - bb - pb,
    width: Math.max(0, rect.width - bl - br - pl - pr),
    height: Math.max(0, rect.height - bt - bb - pt - pb),
  };
}

function readFabSprings(el: HTMLElement | null): { open: SpringConfig; close: SpringConfig } {
  const expr =
    el?.closest('[data-expression]')?.getAttribute('data-expression') ??
    (typeof document !== 'undefined' ? document.documentElement.getAttribute('data-expression') : null);
  if (expr === 'essential') {
    return {
      open: { response: 0.28, dampingRatio: 0.96 },
      close: { response: 0.24, dampingRatio: 0.98 },
    };
  }
  if (expr === 'experimental') {
    return {
      open: { response: 0.46, dampingRatio: 0.68 },
      close: { response: 0.34, dampingRatio: 0.84 },
    };
  }
  return {
    open: { response: 0.42, dampingRatio: 0.78 },
    close: { response: 0.32, dampingRatio: 0.9 },
  };
}

export function MorphingFab({
  label,
  material = 'ink',
  icon,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  placement = 'auto',
  align = 'center',
  children,
  className,
}: MorphingFabProps) {
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = isControlled ? openProp : internalOpen;

  const [renderPanel, setRenderPanel] = React.useState(open);
  const resolvedMotion = useResolvedMotion();
  const settings = useMotionSettings();

  const panelId = React.useId();
  const shellRef = React.useRef<HTMLDivElement>(null);
  const surfaceRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const triggerIconRef = React.useRef<HTMLSpanElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  const springRef = React.useRef<SpringState>({
    value: open ? 1 : 0,
    velocity: 0,
    target: open ? 1 : 0,
  });
  const rafRef = React.useRef(0);
  const geoRef = React.useRef<MorphFabGeo | null>(null);
  const openRef = React.useRef(open);
  openRef.current = open;
  const motionRef = React.useRef(resolvedMotion);
  motionRef.current = resolvedMotion;
  const settingsRef = React.useRef(settings);
  settingsRef.current = settings;
  const placementRef = React.useRef(placement);
  placementRef.current = placement;
  const alignRef = React.useRef(align);
  alignRef.current = align;

  const setOpenState = React.useCallback(
    (next: boolean, restoreFocus = false) => {
      if (next) setRenderPanel(true);
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
      if (!next && restoreFocus) {
        requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
      }
    },
    [isControlled, onOpenChange],
  );

  // Sync renderPanel if controlled `open` flips to true from outside.
  if (open && !renderPanel) {
    setRenderPanel(true);
  }

  const handleOpen = React.useCallback(() => setOpenState(true), [setOpenState]);
  const handleClose = React.useCallback(() => setOpenState(false), [setOpenState]);
  const handleCloseWithFocus = React.useCallback(() => setOpenState(false, true), [setOpenState]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpenState(false, true);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const shell = shellRef.current;
      if (shell && e.target instanceof Node && !shell.contains(e.target)) {
        setOpenState(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, setOpenState]);

  const clearAllStyles = React.useCallback(() => {
    const shell = shellRef.current;
    const surface = surfaceRef.current;
    const trigger = triggerRef.current;
    const triggerIcon = triggerIconRef.current;
    const panel = panelRef.current;
    const closeBtn = closeBtnRef.current;

    if (shell) {
      shell.style.minWidth = '';
      shell.style.minHeight = '';
      shell.removeAttribute('data-overlay');
      shell.removeAttribute('data-morphing');
    }
    if (surface) {
      surface.style.width = '';
      surface.style.height = '';
      surface.style.maxWidth = '';
      surface.style.borderRadius = '';
      surface.style.transform = '';
      surface.removeAttribute('data-overlay');
      surface.removeAttribute('data-settled');
      surface.removeAttribute('data-morphing');
    }
    if (trigger) {
      trigger.style.opacity = '';
      trigger.style.transform = '';
      trigger.style.filter = '';
      trigger.style.pointerEvents = '';
    }
    if (triggerIcon) {
      triggerIcon.style.transform = '';
    }
    if (panel) {
      panel.style.width = '';
      panel.style.minWidth = '';
      panel.style.maxWidth = '';
      panel.style.opacity = '';
      panel.style.transform = '';
      panel.style.filter = '';
      panel.style.pointerEvents = '';
      panel.style.visibility = '';
    }
    if (closeBtn) {
      closeBtn.style.transform = '';
    }
  }, []);

  const applyFrame = React.useCallback((progress: number, geo: MorphFabGeo, mode: typeof resolvedMotion) => {
    const surface = surfaceRef.current;
    const trigger = triggerRef.current;
    const triggerIcon = triggerIconRef.current;
    const panel = panelRef.current;
    const closeBtn = closeBtnRef.current;
    if (!surface) return;

    const pClamped = fabClamp(progress, 0, 1);
    const overshoot = progress > 1 ? progress - 1 : progress < 0 ? progress : 0;

    // Subtle axis lead: width leads slightly on open and trails slightly on close,
    // making the pill feel like it unfurls smoothly into a card and gathers back into a pill.
    const wEase = 1 - Math.pow(1 - pClamped, 1.32);
    const hEase = Math.pow(pClamped, 1.08);

    const w = Math.max(geo.w0 * 0.92, fabLerp(geo.w0, geo.w1, wEase) + (geo.w1 - geo.w0) * overshoot * 0.85);
    const h = Math.max(geo.h0 * 0.92, fabLerp(geo.h0, geo.h1, hEase) + (geo.h1 - geo.h0) * overshoot * 0.85);
    const radius = Math.min(w / 2, h / 2, fabLerp(geo.r0, geo.r1, pClamped));

    surface.style.width = `${w.toFixed(2)}px`;
    surface.style.height = `${h.toFixed(2)}px`;
    surface.style.borderRadius = `${radius.toFixed(2)}px`;

    if (geo.placement !== 'inline') {
      const nudgeX = geo.shiftX * wEase;
      surface.style.transform = Math.abs(nudgeX) > 0.05 ? `translate3d(${nudgeX.toFixed(2)}px, 0, 0)` : '';
    } else {
      surface.style.transform = '';
    }

    // Trigger cross-morph (dissolves cleanly in [0, 0.30] before panel arrives)
    if (trigger) {
      const tVis = 1 - fabSmoothstep(0, 0.3, pClamped);
      const tDrift = (1 - tVis) * (geo.placement === 'up' ? -6 : 6);
      const tScale = fabLerp(0.9, 1, tVis);
      trigger.style.opacity = tVis <= 0.002 ? '0' : tVis >= 0.998 ? '' : tVis.toFixed(3);
      trigger.style.pointerEvents = tVis < 0.5 ? 'none' : '';
      const baseTransform = alignRef.current === 'center' ? 'translateX(-50%) ' : '';
      trigger.style.transform =
        tVis >= 0.998
          ? alignRef.current === 'center'
            ? 'translateX(-50%)'
            : ''
          : `${baseTransform}translate3d(0, ${tDrift.toFixed(2)}px, 0) scale(${tScale.toFixed(4)})`;
      if (mode === 'liquid') {
        const blur = (1 - tVis) * 2.2;
        trigger.style.filter = blur > 0.12 && tVis > 0.01 ? `blur(${blur.toFixed(2)}px)` : '';
      } else {
        trigger.style.filter = '';
      }
    }

    if (triggerIcon) {
      const tOut = fabSmoothstep(0, 0.3, pClamped);
      triggerIcon.style.transform = tOut > 0.002 ? `rotate(${(tOut * 45).toFixed(1)}deg)` : '';
    }

    // Panel cross-morph (emerges cleanly in [0.34, 0.88] with scale-in so text never clips side walls)
    if (panel) {
      const pVis = fabSmoothstep(0.34, 0.88, pClamped);
      const pDrift = (1 - pVis) * (geo.placement === 'up' ? 8 : -8);
      const pScale = fabLerp(0.88, 1, pVis);
      panel.style.opacity = pVis <= 0.002 ? '0' : pVis >= 0.998 ? '1' : pVis.toFixed(3);
      panel.style.pointerEvents = pVis < 0.65 ? 'none' : 'auto';
      const baseTransform = alignRef.current === 'center' ? 'translateX(-50%) ' : '';
      panel.style.transform =
        pVis >= 0.998
          ? alignRef.current === 'center'
            ? 'translateX(-50%)'
            : ''
          : `${baseTransform}translate3d(0, ${pDrift.toFixed(2)}px, 0) scale(${pScale.toFixed(4)})`;
      if (mode === 'liquid') {
        const blur = (1 - pVis) * (1 - pVis) * 3.6;
        panel.style.filter = blur > 0.12 && pVis > 0.01 ? `blur(${blur.toFixed(2)}px)` : '';
      } else {
        panel.style.filter = '';
      }
    }

    if (closeBtn) {
      const pVis = fabSmoothstep(0.34, 0.88, pClamped);
      closeBtn.style.transform =
        pVis >= 0.998 ? '' : `rotate(${((1 - pVis) * -45).toFixed(1)}deg) scale(${fabLerp(0.76, 1, pVis).toFixed(3)})`;
    }
  }, []);

  const settleOpen = React.useCallback((geo: MorphFabGeo) => {
    const shell = shellRef.current;
    const surface = surfaceRef.current;
    const trigger = triggerRef.current;
    const triggerIcon = triggerIconRef.current;
    const panel = panelRef.current;
    const closeBtn = closeBtnRef.current;

    if (shell) {
      shell.removeAttribute('data-morphing');
    }
    if (surface) {
      surface.setAttribute('data-settled', 'open');
      surface.removeAttribute('data-morphing');
      surface.style.width = '';
      surface.style.height = '';
      surface.style.maxWidth = `${geo.maxW}px`;
      surface.style.borderRadius = `${geo.r1}px`;
      if (geo.placement !== 'inline') {
        surface.style.transform = Math.abs(geo.shiftX) > 0.05 ? `translate3d(${geo.shiftX.toFixed(2)}px, 0, 0)` : '';
      } else {
        surface.style.transform = '';
      }
    }
    if (trigger) {
      trigger.style.opacity = '0';
      trigger.style.pointerEvents = 'none';
      trigger.style.filter = '';
      trigger.style.transform = '';
    }
    if (triggerIcon) {
      triggerIcon.style.transform = '';
    }
    if (panel) {
      panel.style.width = 'max-content';
      panel.style.minWidth = `${Math.min(256, geo.maxW)}px`;
      panel.style.maxWidth = `${geo.maxW}px`;
      panel.style.opacity = '';
      panel.style.transform = '';
      panel.style.filter = '';
      panel.style.pointerEvents = '';
      panel.style.visibility = '';
    }
    if (closeBtn) {
      closeBtn.style.transform = '';
    }
  }, []);

  React.useLayoutEffect(() => {
    const shell = shellRef.current;
    const surface = surfaceRef.current;
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    if (!shell || !surface || !trigger) return;

    const spring = springRef.current;
    const target = open ? 1 : 0;
    spring.target = target;

    // If closed at rest with no panel mounted, ensure clean styles and exit.
    if (!open && !renderPanel && spring.value === 0) {
      geoRef.current = null;
      clearAllStyles();
      return;
    }

    const measureGeometry = (): MorphFabGeo => {
      const prevGeo = geoRef.current;
      const w0 = Math.max(56, Math.ceil(trigger.offsetWidth) || prevGeo?.w0 || 160);
      const h0 = Math.max(56, Math.ceil(trigger.offsetHeight) || prevGeo?.h0 || 60);

      const clipAncestor = findClippingAncestor(shell);
      const viewportBounds = {
        left: 12,
        right: window.innerWidth - 12,
        top: 12,
        bottom: window.innerHeight - 12,
        width: Math.max(200, window.innerWidth - 24),
        height: Math.max(200, window.innerHeight - 24),
      };
      const clipBounds = clipAncestor ? getInnerBounds(clipAncestor) : viewportBounds;
      const maxW = Math.max(w0, Math.floor(Math.min(clipBounds.width, viewportBounds.width, 360)));

      let w1 = prevGeo?.w1 ?? Math.max(w0, Math.min(280, maxW));
      let h1 = prevGeo?.h1 ?? Math.max(h0, 148);

      if (panel) {
        panel.style.minWidth = `${Math.min(256, maxW)}px`;
        panel.style.maxWidth = `${maxW}px`;
        panel.style.width = 'max-content';
        const naturalW = Math.ceil(panel.offsetWidth);
        w1 = Math.max(w0, Math.min(maxW, naturalW));
        panel.style.width = `${w1}px`;
        h1 = Math.max(h0, Math.ceil(panel.offsetHeight));
      }

      const tokenRadius = parseFloat(getComputedStyle(surface).getPropertyValue('--mx-radius-lg'));
      const r0 = h0 / 2;
      const r1 = Math.min(w1 / 2, h1 / 2, Number.isFinite(tokenRadius) && tokenRadius > 0 ? tokenRadius : 28);

      // Keep placement stable if reversing mid-flight; otherwise resolve cleanly.
      let resolvedPlacement: ResolvedFabPlacement;
      if (prevGeo && (spring.value > 0.01 || !open)) {
        resolvedPlacement = prevGeo.placement;
      } else {
        const shellRect = shell.getBoundingClientRect();
        const extraH = Math.max(0, h1 - h0);
        const aboveInClip = shellRect.top - clipBounds.top;
        const belowInClip = clipBounds.bottom - shellRect.bottom;
        const aboveVis = Math.min(aboveInClip, shellRect.top - 12);
        const belowVis = Math.min(belowInClip, window.innerHeight - shellRect.bottom - 12);

        if (placementRef.current === 'inline') {
          resolvedPlacement = 'inline';
        } else if (placementRef.current === 'up') {
          resolvedPlacement = 'up';
        } else if (placementRef.current === 'down') {
          resolvedPlacement = 'down';
        } else if (aboveVis >= extraH + 8) {
          resolvedPlacement = 'up';
        } else if (belowVis >= extraH + 8) {
          resolvedPlacement = 'down';
        } else if (aboveInClip >= extraH + 8) {
          resolvedPlacement = 'up';
        } else if (belowInClip >= extraH + 8) {
          resolvedPlacement = 'down';
        } else {
          resolvedPlacement = 'inline';
        }
      }

      // Compute horizontal clamp shift so overlay never overflows left/right bounds.
      let shiftX = 0;
      if (resolvedPlacement !== 'inline') {
        const shellRect = shell.getBoundingClientRect();
        const boundLeft = Math.max(clipBounds.left, viewportBounds.left);
        const boundRight = Math.min(clipBounds.right, viewportBounds.right);
        let targetLeft: number;
        if (alignRef.current === 'start') {
          targetLeft = shellRect.left;
        } else if (alignRef.current === 'end') {
          targetLeft = shellRect.right - w1;
        } else {
          targetLeft = shellRect.left + shellRect.width / 2 - w1 / 2;
        }
        const targetRight = targetLeft + w1;
        if (targetLeft < boundLeft) shiftX = boundLeft - targetLeft;
        else if (targetRight > boundRight) shiftX = boundRight - targetRight;
      }

      return { w0, h0, w1, h1, r0, r1, maxW, shiftX, placement: resolvedPlacement };
    };

    const geo = measureGeometry();
    geoRef.current = geo;

    if (geo.placement !== 'inline') {
      shell.style.minWidth = `${geo.w0}px`;
      shell.style.minHeight = `${geo.h0}px`;
      shell.setAttribute('data-overlay', geo.placement);
      surface.setAttribute('data-overlay', geo.placement);
    } else {
      shell.style.minWidth = '';
      shell.style.minHeight = '';
      shell.removeAttribute('data-overlay');
      surface.removeAttribute('data-overlay');
    }

    if (motionRef.current === 'reduced') {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      spring.value = target;
      spring.velocity = 0;
      if (open) {
        settleOpen(geo);
      } else {
        geoRef.current = null;
        clearAllStyles();
        setRenderPanel(false);
      }
      return;
    }

    // Prepare morphing state synchronously before paint (zero flash).
    surface.removeAttribute('data-settled');
    surface.setAttribute('data-morphing', '');
    shell.setAttribute('data-morphing', '');
    if (panel) {
      panel.style.width = `${geo.w1}px`;
      panel.style.visibility = '';
    }

    applyFrame(spring.value, geo, motionRef.current);

    if (spring.value === target && spring.velocity === 0) {
      if (open) {
        settleOpen(geo);
      } else {
        geoRef.current = null;
        clearAllStyles();
        setRenderPanel(false);
      }
      return;
    }

    cancelAnimationFrame(rafRef.current);
    const springs = readFabSprings(shell);
    const cfg = target === 1 ? springs.open : springs.close;
    let prevTs = performance.now();

    const tick = (now: number) => {
      const rawDt = Math.max(0.001, Math.min(0.05, (now - prevTs) / 1000));
      prevTs = now;
      const scale = Math.max(0.05, settingsRef.current.timeScale || 1);
      const done = stepSpring(spring, cfg, rawDt * scale);

      applyFrame(spring.value, geo, motionRef.current);

      if (!done) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      rafRef.current = 0;
      if (target === 1 && openRef.current) {
        settleOpen(geo);
      } else if (target === 0 && !openRef.current) {
        spring.value = 0;
        spring.velocity = 0;
        geoRef.current = null;
        clearAllStyles();
        setRenderPanel(false);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [open, renderPanel, resolvedMotion, applyFrame, clearAllStyles, settleOpen]);

  React.useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <div
      ref={shellRef}
      data-open={open ? 'true' : 'false'}
      data-align={align}
      className={cx(styles.morphFabShell, className)}
    >
      <div
        ref={surfaceRef}
        data-open={open ? 'true' : 'false'}
        data-align={align}
        className={cx(styles.morphFabSurface, MATERIAL_CLASS[material])}
      >
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          tabIndex={open ? -1 : 0}
          aria-hidden={open || undefined}
          onClick={handleOpen}
          className={styles.morphFabTrigger}
        >
          <span ref={triggerIconRef} className={styles.morphFabIcon} aria-hidden="true">
            {icon ?? (
              <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                <path d="M10 4v12M4 10h12" />
              </svg>
            )}
          </span>
          <span className={styles.morphFabLabel}>{label}</span>
        </button>

        {renderPanel && (
          <div
            ref={panelRef}
            id={panelId}
            role="region"
            aria-label={label}
            aria-hidden={!open || undefined}
            className={styles.morphFabPanel}
          >
            <div className={styles.morphFabPanelHead}>
              <span className={styles.morphFabPanelTitle}>{label}</span>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label={`Close ${label}`}
                tabIndex={open ? 0 : -1}
                onClick={handleCloseWithFocus}
                className={styles.morphFabClose}
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>
            <div className={styles.morphFabPanelBody}>{children(handleClose)}</div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── 5. SegmentedGauge (Scrubbable Radial Pill Dial) ── */
export interface SegmentedGaugeProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  segments?: number;
  unit?: string;
  label?: string;
  activeColor?: string;
  size?: number;
  className?: string;
}

export function SegmentedGauge({
  value,
  onValueChange,
  min = 0,
  max = 100,
  segments = 24,
  unit = '',
  label = 'Dial',
  activeColor = 'var(--mx-palette-tangerine)',
  size = 224,
  className,
}: SegmentedGaugeProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = React.useState(false);

  const ratio = max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0;
  const activeCount = Math.round(ratio * segments);

  const updateFromPointer = (clientX: number, clientY: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cxPos = rect.left + rect.width / 2;
    const cyPos = rect.top + rect.height / 2;
    const rad = Math.atan2(clientY - cyPos, clientX - cxPos);
    // Map sweep from 135deg (bottom-left) clockwise 270deg to 45deg (bottom-right)
    let deg = (rad * 180) / Math.PI;
    if (deg < 0) deg += 360;
    let rel = deg - 135;
    if (rel < -45) rel += 360;
    const clamped = Math.max(0, Math.min(270, rel));
    const next = Math.round(min + (clamped / 270) * (max - min));
    if (next !== value) onValueChange(next);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromPointer(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromPointer(e.clientX, e.clientY);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = Math.max(1, Math.round((max - min) / segments));
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onValueChange(Math.min(max, value + step));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onValueChange(Math.max(min, value - step));
    }
  };

  const half = size / 2;
  const radius = half - 22;

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={`${value}${unit}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      onKeyDown={onKeyDown}
      className={cx(styles.gaugeWrap, className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        {Array.from({ length: segments }, (_, i) => {
          const t = i / Math.max(1, segments - 1);
          const deg = 135 + t * 270;
          const isLit = i < activeCount;
          const isHead = i === Math.max(0, activeCount - 1) && activeCount > 0;
          const segLen = isHead ? 26 : isLit ? 20 : 14;
          const segW = isHead ? 8 : 6;
          return (
            <g
              key={i}
              transform={`translate(${half} ${half}) rotate(${deg}) translate(${radius - segLen / 2} 0)`}
            >
              <rect
                x={-segLen / 2}
                y={-segW / 2}
                width={segLen}
                height={segW}
                rx={segW / 2}
                fill={isLit ? activeColor : 'currentColor'}
                opacity={isLit ? 1 : 0.16}
                style={{ transition: 'width 180ms ease-out, opacity 140ms ease-out' }}
              />
            </g>
          );
        })}
      </svg>

      <div className={styles.gaugeCenter}>
        <div className={styles.gaugeVal}>
          {value}
          {unit}
        </div>
        <div className={styles.gaugeSub}>{label}</div>
      </div>
    </div>
  );
}

/* ── 6. ElasticAccordion ── */
export interface ElasticAccordionItem {
  id: string;
  title: string;
  material?: ExpressiveMaterial;
  content: React.ReactNode;
}

export interface ElasticAccordionProps {
  items: ElasticAccordionItem[];
  defaultOpenId?: string;
  className?: string;
}

export function ElasticAccordion({ items, defaultOpenId, className }: ElasticAccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className={cx(styles.elasticAccList, className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            data-open={isOpen ? 'true' : 'false'}
            className={cx(styles.elasticAccItem, item.material && MATERIAL_CLASS[item.material])}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className={styles.elasticAccBtn}
            >
              <span>{item.title}</span>
              <span className={styles.elasticAccPlus} aria-hidden="true">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </span>
            </button>
            <div className={styles.elasticAccBodyWrap}>
              <div className={styles.elasticAccBody}>
                <div className={styles.elasticAccBodyInner}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── 7. PeelCard ── */
export interface PeelCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  frontMaterial?: ExpressiveMaterial;
  backMaterial?: ExpressiveMaterial;
  peelLabel?: string;
  closeLabel?: string;
  className?: string;
}

export function PeelCard({
  front,
  back,
  frontMaterial = 'peach',
  backMaterial = 'ink',
  peelLabel = 'Peel ↗',
  closeLabel = 'Close ↙',
  className,
}: PeelCardProps) {
  const [peeled, setPeeled] = React.useState(false);

  return (
    <div
      data-peeled={peeled ? 'true' : 'false'}
      className={cx(styles.peelCard, className)}
      style={
        {
          '--_back-bg':
            backMaterial === 'ink'
              ? 'var(--mx-surface-ink-card, var(--mx-palette-ink))'
              : `var(--mx-palette-${backMaterial})`,
          '--_back-fg': backMaterial === 'ink' ? 'var(--mx-palette-milk)' : 'var(--mx-palette-ink)',
        } as React.CSSProperties
      }
    >
      <div className={styles.peelBack} aria-hidden={!peeled}>
        {back}
      </div>
      <div className={cx(styles.peelFront, MATERIAL_CLASS[frontMaterial])} aria-hidden={peeled}>
        {front}
      </div>
      <button
        type="button"
        aria-pressed={peeled}
        className={styles.peelCornerBtn}
        onClick={() => setPeeled((p) => !p)}
      >
        {peeled ? closeLabel : peelLabel}
      </button>
    </div>
  );
}

/* ── 8. MagneticDock ── */
export interface MagneticDockItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

export interface MagneticDockProps {
  items: MagneticDockItem[];
  value: string;
  onValueChange: (id: string) => void;
  'aria-label'?: string;
  className?: string;
}

export function MagneticDock({
  items,
  value,
  onValueChange,
  'aria-label': ariaLabel = 'Navigation',
  className,
}: MagneticDockProps) {
  const [pull, setPull] = React.useState<{ id: string; x: number; y: number } | null>(null);

  return (
    <nav aria-label={ariaLabel} className={cx(styles.magDock, className)}>
      {items.map((item) => {
        const isActive = item.id === value;
        const offset = pull?.id === item.id ? pull : null;
        return (
          <button
            key={item.id}
            type="button"
            data-active={isActive ? 'true' : undefined}
            aria-current={isActive ? 'page' : undefined}
            className={styles.magDockItem}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - r.left) / r.width - 0.5) * 10;
              const y = ((e.clientY - r.top) / r.height - 0.5) * 8;
              setPull({ id: item.id, x, y });
            }}
            onPointerLeave={() => setPull(null)}
            onClick={() => onValueChange(item.id)}
            style={
              offset
                ? { transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0) scale(1.04)` }
                : undefined
            }
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
