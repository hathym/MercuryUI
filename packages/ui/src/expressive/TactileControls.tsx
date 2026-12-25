import * as React from 'react';
import { useResolvedMotion } from '../motion/MotionProvider';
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
export interface MorphingFabProps {
  label: string;
  material?: ExpressiveMaterial;
  children: (close: () => void) => React.ReactNode;
  className?: string;
}

export function MorphingFab({ label, material = 'ink', children, className }: MorphingFabProps) {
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
    <div className={cx(styles.morphFabShell, className)}>
      <div
        className={cx(styles.morphFabSurface, MATERIAL_CLASS[material])}
        style={{
          borderRadius: open ? 28 : 9999,
        }}
      >
        {open ? (
          <div className={styles.morphFabPanel}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <span style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 750, fontSize: 16 }}>{label}</span>
              <button
                type="button"
                aria-label={`Close ${label}`}
                onClick={() => setOpen(false)}
                style={{
                  appearance: 'none',
                  width: 32,
                  height: 32,
                  border: 0,
                  borderRadius: 999,
                  background: 'oklch(1 0 0 / 0.14)',
                  color: 'inherit',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                ✕
              </button>
            </div>
            {children(() => setOpen(false))}
          </div>
        ) : (
          <button
            type="button"
            aria-expanded={false}
            onClick={() => setOpen(true)}
            className={styles.morphFabTrigger}
          >
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
              <path d="M10 4v12M4 10h12" />
            </svg>
            <span>{label}</span>
          </button>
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
