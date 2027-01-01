import * as React from 'react';
import { useResolvedMotion } from '../motion/MotionProvider';
import { playTactile } from '../motion/sound';
import { MOTION_SPRINGS, rubberBand } from '../motion/spring';
import { useSpringAnimation } from '../motion/useSpring';
import { useExpression, type ExpressionLevel } from '../theme/Theme';
import type { ExpressiveMaterial } from '../expressive/RollingPicker';
import { cx } from '../utils/refs';
import styles from './Experimental.module.css';

/* ── 1. StretchableButton ── */
export interface StretchableButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  material?: ExpressiveMaterial;
  maxStretch?: number;
  expression?: ExpressionLevel;
}

/**
 * Pointer-following rubber-band button that physically stretches toward your finger
 * and snaps back with elastic recoil on release.
 */
export function StretchableButton({
  material = 'tangerine',
  maxStretch = 22,
  expression,
  children,
  className,
  onClick,
  ...rest
}: StretchableButtonProps) {
  const resolvedMotion = useResolvedMotion();
  const expr = useExpression(expression);
  const btnRef = React.useRef<HTMLButtonElement>(null);
  const dragRef = React.useRef<{ active: boolean; sx: number; sy: number; dx: number; dy: number }>({
    active: false,
    sx: 0,
    sy: 0,
    dx: 0,
    dy: 0,
  });

  const applyTransform = React.useCallback((dx: number, dy: number) => {
    const el = btnRef.current;
    if (!el) return;
    const dist = Math.hypot(dx, dy);
    const sx = 1 + Math.min(0.14, Math.abs(dx) / 150);
    const sy = 1 + Math.min(0.12, Math.abs(dy) / 160) - Math.min(0.06, dist / 260);
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${Math.max(0.88, sy).toFixed(3)})`;
  }, []);

  const springX = useSpringAnimation((x) => {
    applyTransform(x, springY.stateRef.current.value);
  }, MOTION_SPRINGS.recoil);
  const springY = useSpringAnimation((y) => {
    applyTransform(springX.stateRef.current.value, y);
  }, MOTION_SPRINGS.recoil);

  const amp = resolvedMotion === 'reduced' ? 0 : expr === 'essential' ? 0.35 : expr === 'experimental' ? 1.35 : 1;

  return (
    <button
      ref={btnRef}
      type="button"
      data-material={material}
      data-expression={expression}
      className={cx(styles.stretchBtn, className)}
      onPointerDown={(e) => {
        if (e.button !== 0 || amp === 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        springX.stop();
        springY.stop();
        dragRef.current = { active: true, sx: e.clientX, sy: e.clientY, dx: 0, dy: 0 };
        applyTransform(0, 2);
      }}
      onPointerMove={(e) => {
        const d = dragRef.current;
        if (!d.active) return;
        d.dx = rubberBand(e.clientX - d.sx, maxStretch * amp, 0.55);
        d.dy = rubberBand(e.clientY - d.sy, maxStretch * amp, 0.55);
        springX.setImmediate(d.dx);
        springY.setImmediate(d.dy);
        applyTransform(d.dx, d.dy);
      }}
      onPointerUp={() => {
        if (!dragRef.current.active) return;
        dragRef.current.active = false;
        springX.animateTo(0);
        springY.animateTo(0);
      }}
      onPointerCancel={() => {
        dragRef.current.active = false;
        springX.animateTo(0);
        springY.animateTo(0);
      }}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ── 2. MorphingCheckbox ── */
export interface MorphingCheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  material?: ExpressiveMaterial;
  className?: string;
}

const SPARKS = [
  { x: '-18px', y: '-16px', c: 'var(--mx-palette-tangerine)' },
  { x: '19px', y: '-14px', c: 'var(--mx-palette-butter)' },
  { x: '20px', y: '14px', c: 'var(--mx-palette-periwinkle)' },
  { x: '-17px', y: '16px', c: 'var(--mx-palette-bubblegum)' },
];

export function MorphingCheckbox({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  label,
  material = 'pistachio',
  className,
}: MorphingCheckboxProps) {
  const isControlled = checkedProp !== undefined;
  const [inner, setInner] = React.useState(defaultChecked);
  const checked = isControlled ? checkedProp : inner;
  const [burst, setBurst] = React.useState(false);

  const toggle = () => {
    const next = !checked;
    playTactile(next ? 'pop' : 'tap');
    if (!isControlled) setInner(next);
    onCheckedChange?.(next);
    if (next) {
      setBurst(true);
      window.setTimeout(() => setBurst(false), 480);
    }
  };

  return (
    <label className={cx(styles.morphCheckWrap, className)}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        data-checked={checked ? 'true' : 'false'}
        data-burst={burst ? 'true' : 'false'}
        data-material={material}
        onClick={toggle}
        className={styles.morphCheckBtn}
      >
        {SPARKS.map((sp, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={styles.morphSpark}
            style={{ background: sp.c, '--_sx': sp.x, '--_sy': sp.y } as React.CSSProperties}
          />
        ))}
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path
            d="M3.5 8.4l3 3 6-6.4"
            pathLength={100}
            style={{
              strokeDasharray: 100,
              strokeDashoffset: checked ? 0 : 100,
              transition: 'stroke-dashoffset 280ms var(--mx-ease-out)',
            }}
          />
        </svg>
      </button>
      {label && (
        <span className={styles.morphCheckLabel} data-checked={checked ? 'true' : 'false'}>
          {label}
        </span>
      )}
    </label>
  );
}

/* ── 3. LiquidProgress ── */
export interface LiquidProgressProps {
  value: number;
  max?: number;
  label?: string;
  material?: ExpressiveMaterial;
  className?: string;
}

export function LiquidProgress({
  value,
  max = 100,
  label,
  material = 'tangerine',
  className,
}: LiquidProgressProps) {
  const pct = Math.max(0, Math.min(100, Math.round((value / Math.max(1, max)) * 100)));
  const fillBg = `var(--mx-palette-${material})`;

  return (
    <div
      role="progressbar"
      aria-label={label ?? 'Progress'}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cx(styles.liqProgRoot, className)}
    >
      {label && (
        <div className={styles.liqProgHead}>
          <span className={styles.liqProgLabel}>{label}</span>
          <span className={styles.liqProgPct}>{pct}%</span>
        </div>
      )}
      <div className={styles.liqProgTrack}>
        <div
          className={styles.liqProgFill}
          style={{ width: `${Math.max(14, pct)}%`, background: fillBg }}
        >
          <svg viewBox="0 0 240 44" preserveAspectRatio="none" className={styles.liqProgWave} aria-hidden="true">
            <path d="M0 24 Q 40 8 80 24 T 160 24 T 240 24 L 240 44 L 0 44 Z" fill="#FAF9F6" />
          </svg>
          {(!label || pct >= 22) && <span className={styles.liqProgPillText}>{pct}%</span>}
        </div>
      </div>
    </div>
  );
}

/* ── 4. StickerReactions ── */
export interface StickerReactionItem {
  id: string;
  emoji: string;
  label: string;
  count: number;
  active?: boolean;
  material?: ExpressiveMaterial;
}

export interface StickerReactionsProps {
  items: StickerReactionItem[];
  onToggle?: (id: string) => void;
  className?: string;
}

const ROTATIONS = [-2.5, 2, -1.8, 2.8, -2, 1.5];

export function StickerReactions({ items, onToggle, className }: StickerReactionsProps) {
  const [inner, setInner] = React.useState(items);
  const list = onToggle ? items : inner;

  const handleClick = (id: string) => {
    playTactile('pop');
    if (onToggle) {
      onToggle(id);
      return;
    }
    setInner((prev) =>
      prev.map((it) =>
        it.id === id
          ? { ...it, active: !it.active, count: it.active ? Math.max(0, it.count - 1) : it.count + 1 }
          : it,
      ),
    );
  };

  return (
    <div className={cx(styles.stickerBar, className)} role="group" aria-label="Sticker reactions">
      {list.map((item, i) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={Boolean(item.active)}
          aria-label={`${item.label}, ${item.count}`}
          data-active={item.active ? 'true' : 'false'}
          onClick={() => handleClick(item.id)}
          className={styles.stickerReactBtn}
          style={
            {
              '--_rot': `${ROTATIONS[i % ROTATIONS.length]}deg`,
              '--_mat': `var(--mx-palette-${item.material ?? 'butter'})`,
            } as React.CSSProperties
          }
        >
          <span aria-hidden="true">{item.emoji}</span>
          <span>{item.label}</span>
          <span key={item.count} className={styles.stickerReactCount}>
            {item.count}
          </span>
        </button>
      ))}
    </div>
  );
}

/* ── 5. MagneticSegmentedControl ── */
export interface MagneticSegmentOption {
  value: string;
  label: React.ReactNode;
}

export interface MagneticSegmentedControlProps {
  options: MagneticSegmentOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  'aria-label'?: string;
  className?: string;
}

export function MagneticSegmentedControl({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  'aria-label': ariaLabel = 'Options',
  className,
}: MagneticSegmentedControlProps) {
  const isControlled = valueProp !== undefined;
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value ?? '');
  const active = isControlled ? valueProp : inner;

  const listRef = React.useRef<HTMLDivElement>(null);
  const pillRef = React.useRef<HTMLSpanElement>(null);
  const initRef = React.useRef(false);

  const apply = React.useCallback((left: number, width: number) => {
    const el = pillRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
    el.style.width = `${Math.max(24, width).toFixed(1)}px`;
  }, []);

  const leftSpring = useSpringAnimation((l) => apply(l, widthSpring.stateRef.current.value), MOTION_SPRINGS.magnetic);
  const widthSpring = useSpringAnimation((w) => apply(leftSpring.stateRef.current.value, w), MOTION_SPRINGS.snappy);

  const sync = React.useCallback(
    (animate: boolean) => {
      const list = listRef.current;
      if (!list) return;
      const btn = list.querySelector<HTMLElement>('[data-active="true"]');
      if (!btn) return;
      const lr = list.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      const nextL = br.left - lr.left + list.scrollLeft;
      const nextW = br.width;
      if (!animate || !initRef.current) {
        initRef.current = true;
        leftSpring.setImmediate(nextL);
        widthSpring.setImmediate(nextW);
        apply(nextL, nextW);
      } else {
        leftSpring.animateTo(nextL);
        widthSpring.animateTo(nextW);
      }
    },
    [apply, leftSpring, widthSpring],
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
    <div ref={listRef} role="radiogroup" aria-label={ariaLabel} className={cx(styles.magSegRoot, className)}>
      <span ref={pillRef} aria-hidden="true" className={styles.magSegIndicator} />
      {options.map((opt) => {
        const isActive = opt.value === active;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            data-active={isActive ? 'true' : 'false'}
            className={styles.magSegBtn}
            onClick={() => select(opt.value)}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const dx = ((e.clientX - r.left) / r.width - 0.5) * 6;
              e.currentTarget.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
            }}
            onPointerLeave={(e) => {
              e.currentTarget.style.transform = '';
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ── 6. ElasticBottomNavigation ── */
export interface ElasticBottomNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface ElasticBottomNavigationProps {
  items: ElasticBottomNavItem[];
  value: string;
  onValueChange: (id: string) => void;
  'aria-label'?: string;
  className?: string;
}

export function ElasticBottomNavigation({
  items,
  value,
  onValueChange,
  'aria-label': ariaLabel = 'Bottom navigation',
  className,
}: ElasticBottomNavigationProps) {
  const navRef = React.useRef<HTMLElement>(null);
  const pillRef = React.useRef<HTMLSpanElement>(null);
  const initRef = React.useRef(false);

  const apply = React.useCallback((left: number, width: number) => {
    const el = pillRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
    el.style.width = `${Math.max(36, width).toFixed(1)}px`;
  }, []);

  const leftSpring = useSpringAnimation((l) => apply(l, widthSpring.stateRef.current.value), MOTION_SPRINGS.elastic);
  const widthSpring = useSpringAnimation((w) => apply(leftSpring.stateRef.current.value, w), MOTION_SPRINGS.snappy);

  const sync = React.useCallback(
    (animate: boolean) => {
      const nav = navRef.current;
      if (!nav) return;
      const btn = nav.querySelector<HTMLElement>('[data-active="true"]');
      if (!btn) return;
      const nr = nav.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      const nextL = br.left - nr.left;
      const nextW = br.width;
      if (!animate || !initRef.current) {
        initRef.current = true;
        leftSpring.setImmediate(nextL);
        widthSpring.setImmediate(nextW);
        apply(nextL, nextW);
      } else {
        leftSpring.animateTo(nextL);
        widthSpring.animateTo(nextW);
      }
    },
    [apply, leftSpring, widthSpring],
  );

  React.useLayoutEffect(() => {
    sync(true);
  }, [value, sync]);

  React.useEffect(() => {
    const onResize = () => sync(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [sync]);

  return (
    <nav ref={navRef} aria-label={ariaLabel} className={cx(styles.elasticNav, className)}>
      <span ref={pillRef} aria-hidden="true" className={styles.elasticNavPill} />
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            data-active={active ? 'true' : 'false'}
            aria-current={active ? 'page' : undefined}
            className={styles.elasticNavBtn}
            onClick={() => onValueChange(item.id)}
          >
            <span className={styles.elasticNavIcon} aria-hidden="true">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* ── 7. MorphingNotification ── */
export interface MorphingNotificationProps {
  title: React.ReactNode;
  summary?: React.ReactNode;
  icon?: React.ReactNode;
  tone?: 'tangerine' | 'butter' | 'pistachio' | 'periwinkle' | 'bubblegum';
  children?: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}

function DefaultNotifIcon() {
  return (
    <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7" cy="7" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MorphingNotification({
  title,
  summary,
  icon,
  tone = 'tangerine',
  children,
  defaultExpanded = false,
  className,
}: MorphingNotificationProps) {
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const resolvedMotion = useResolvedMotion();
  const hostRef = React.useRef<HTMLDivElement>(null);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const textRef = React.useRef<HTMLSpanElement>(null);
  const drawerRef = React.useRef<HTMLDivElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const plusVertRef = React.useRef<SVGLineElement>(null);
  const mountedRef = React.useRef(false);
  const expandedRef = React.useRef(expanded);
  expandedRef.current = expanded;

  const dimsRef = React.useRef({
    room: 380,
    compactW: 260,
    expandedW: 360,
    compactR: 26,
    bodyH: 0,
  });

  const applyFrame = React.useCallback((raw: number) => {
    const p = Math.max(0, Math.min(1, raw));
    const overshoot = raw - p;
    const { room, compactW, expandedW, compactR, bodyH } = dimsRef.current;

    const card = cardRef.current;
    if (card) {
      const targetW = compactW + (expandedW - compactW) * p + overshoot * Math.min(8, expandedW - compactW);
      const w = Math.max(compactW, Math.min(room, targetW));
      const r = compactR + (24 - compactR) * p;
      card.style.width = `${w.toFixed(2)}px`;
      card.style.borderRadius = `${Math.max(16, r).toFixed(2)}px`;
    }

    const drawer = drawerRef.current;
    if (drawer) {
      const h = Math.max(0, bodyH * raw);
      drawer.style.height = `${h.toFixed(2)}px`;
      drawer.style.visibility = !expandedRef.current && p <= 0.004 ? 'hidden' : '';
    }

    const body = bodyRef.current;
    if (body) {
      const reveal = Math.max(0, Math.min(1, (p - 0.1) / 0.78));
      body.style.opacity = reveal.toFixed(3);
      body.style.transform =
        reveal >= 0.999
          ? ''
          : `translate3d(0, ${((1 - reveal) * -6).toFixed(2)}px, 0) scale(${(0.97 + 0.03 * reveal).toFixed(4)})`;
    }

    const plusVert = plusVertRef.current;
    if (plusVert) {
      plusVert.style.transform = `scaleY(${Math.max(0, 1 - p).toFixed(3)})`;
    }
  }, []);

  const spring = useSpringAnimation(applyFrame, { response: 0.31, dampingRatio: 0.85 });

  React.useLayoutEffect(() => {
    const measure = () => {
      const host = hostRef.current;
      const trigger = triggerRef.current;
      const text = textRef.current;
      const body = bodyRef.current;
      if (!host || !trigger || !text) return;

      const room = host.clientWidth || 380;
      const expandedW = Math.min(380, room);

      let textW = 0;
      for (const child of Array.from(text.children)) {
        textW = Math.max(textW, child.scrollWidth);
      }
      // dot (32) + gaps (20) + padding (25) + toggle icon (22) + breathing room (11)
      const naturalW = Math.ceil(textW + 110);
      const measuredCompactW = Math.min(expandedW, Math.max(Math.min(196, expandedW), Math.min(328, naturalW)));
      const settledCollapsed = !expandedRef.current && spring.stateRef.current.value <= 0.01;
      const compactW = settledCollapsed
        ? measuredCompactW
        : Math.min(expandedW, dimsRef.current.compactW);
      const headerH = trigger.offsetHeight || 52;
      const compactR = settledCollapsed ? Math.min(28, headerH / 2) : dimsRef.current.compactR;

      if (body) {
        body.style.width = `${expandedW}px`;
      }
      const bodyH = body ? body.offsetHeight : 0;

      dimsRef.current = { room, compactW, expandedW, compactR, bodyH };
      applyFrame(spring.stateRef.current.value);
    };

    let cancelled = false;
    measure();
    document.fonts?.ready?.then(() => {
      if (!cancelled) measure();
    });
    if (typeof ResizeObserver === 'undefined') {
      return () => {
        cancelled = true;
      };
    }
    const ro = new ResizeObserver(measure);
    if (hostRef.current) ro.observe(hostRef.current);
    if (bodyRef.current) ro.observe(bodyRef.current);
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [applyFrame, spring, title, summary, children]);

  React.useLayoutEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      spring.setImmediate(expanded ? 1 : 0);
      return;
    }
    if (expanded && drawerRef.current) {
      drawerRef.current.style.visibility = '';
    }
    spring.animateTo(expanded ? 1 : 0);
  }, [expanded, spring]);

  React.useEffect(() => {
    if (!expanded) return;
    const onDocKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      const active = document.activeElement;
      if (active && active !== document.body && !hostRef.current?.contains(active)) return;
      e.stopPropagation();
      setExpanded(false);
      triggerRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener('keydown', onDocKeyDown);
    return () => document.removeEventListener('keydown', onDocKeyDown);
  }, [expanded]);

  return (
    <div
      ref={hostRef}
      className={cx(styles.morphNotifHost, className)}
      data-expanded={expanded ? 'true' : 'false'}
      data-motion={resolvedMotion}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && expanded) {
          e.stopPropagation();
          setExpanded(false);
          triggerRef.current?.focus({ preventScroll: true });
        }
      }}
    >
      <div
        ref={cardRef}
        data-expanded={expanded ? 'true' : 'false'}
        className={styles.morphNotif}
      >
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className={styles.morphNotifTrigger}
        >
          <span className={styles.morphNotifDot} data-tone={tone} aria-hidden="true">
            {icon ?? <DefaultNotifIcon />}
          </span>
          <span ref={textRef} className={styles.morphNotifHeading}>
            <span className={styles.morphNotifTitle}>{title}</span>
            {summary && <span className={styles.morphNotifSummary}>{summary}</span>}
          </span>
          <span className={styles.morphNotifToggle} aria-hidden="true">
            <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <line x1="2" y1="6" x2="10" y2="6" />
              <line ref={plusVertRef} x1="6" y1="2" x2="6" y2="10" style={{ transformOrigin: '6px 6px' }} />
            </svg>
          </span>
        </button>

        {children != null && (
          <div
            ref={drawerRef}
            className={styles.morphNotifDrawer}
            inert={!expanded}
            aria-hidden={!expanded}
          >
            <div ref={bodyRef} className={styles.morphNotifBody}>
              {children}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
