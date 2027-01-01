import * as React from 'react';
import { RollingPicker, type ExpressiveMaterial } from '../expressive/RollingPicker';
import { SegmentedGauge } from '../expressive/TactileControls';
import { projectInertia, createVelocityTracker } from '../motion/physics';
import { rubberBand } from '../motion/spring';
import { cx } from '../utils/refs';
import styles from './Experimental.module.css';

/* ── 8. ElasticNumberPad ── */
export interface ElasticNumberPadProps {
  value: string;
  onValueChange: (next: string) => void;
  onConfirm?: (value: string) => void;
  prefix?: string;
  maxLength?: number;
  allowDecimal?: boolean;
  className?: string;
}

export function ElasticNumberPad({
  value,
  onValueChange,
  onConfirm,
  prefix = '$',
  maxLength = 7,
  allowDecimal = true,
  className,
}: ElasticNumberPadProps) {
  const pushDigit = (ch: string) => {
    if (ch === '.' && (!allowDecimal || value.includes('.'))) return;
    if (value.length >= maxLength) return;
    if (value === '0' && ch !== '.') {
      onValueChange(ch);
      return;
    }
    onValueChange(value + ch);
  };

  const backspace = () => {
    onValueChange(value.length <= 1 ? '0' : value.slice(0, -1));
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', allowDecimal ? '.' : 'C', '0', '⌫'];

  return (
    <div className={cx(styles.numPad, className)}>
      <div className={styles.numPadDisplay}>
        <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.78 }}>Amount</span>
        <span className={styles.numPadValue} aria-live="polite">
          {prefix}
          {value || '0'}
        </span>
      </div>
      <div className={styles.numPadGrid} role="group" aria-label="Number keypad">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            data-action={k === '⌫' ? 'backspace' : undefined}
            aria-label={k === '⌫' ? 'Backspace' : k === 'C' ? 'Clear' : k === '.' ? 'Decimal point' : `Digit ${k}`}
            className={styles.numKey}
            onClick={() => {
              if (k === '⌫') backspace();
              else if (k === 'C') onValueChange('0');
              else pushDigit(k);
            }}
          >
            {k}
          </button>
        ))}
      </div>
      {onConfirm && (
        <button
          type="button"
          data-action="confirm"
          className={styles.numKey}
          style={{ width: '100%', fontSize: 16 }}
          onClick={() => onConfirm(value)}
        >
          Send {prefix}
          {value || '0'} →
        </button>
      )}
    </div>
  );
}

/* ── 9. RollingTimePicker ── */
export interface RollingTimePickerProps {
  hour: number;
  minute: number;
  onChange: (next: { hour: number; minute: number }) => void;
  minuteStep?: number;
  /** Enable 3D cylindrical drum perspective on both hour and minute drums. */
  perspective?: boolean | number;
  className?: string;
}

const HOURS_24 = Array.from({ length: 24 }, (_, h) => ({
  value: h,
  label: String(h).padStart(2, '0'),
}));

export function RollingTimePicker({
  hour,
  minute,
  onChange,
  minuteStep = 5,
  perspective = false,
  className,
}: RollingTimePickerProps) {
  const minItems = React.useMemo(
    () =>
      Array.from({ length: Math.floor(60 / minuteStep) }, (_, idx) => {
        const m = idx * minuteStep;
        return { value: m, label: String(m).padStart(2, '0') };
      }),
    [minuteStep],
  );

  const snappedMin = Math.round(minute / minuteStep) * minuteStep % 60;

  return (
    <div className={cx(styles.timePickerCard, className)}>
      <div className={styles.timePickerDrums}>
        <RollingPicker
          label="Hour"
          material="butter"
          loop
          perspective={perspective}
          items={HOURS_24}
          value={hour}
          onValueChange={(v) => onChange({ hour: Number(v), minute: snappedMin })}
        />
        <RollingPicker
          label="Minute"
          material="pistachio"
          loop
          perspective={perspective}
          items={minItems}
          value={snappedMin}
          onValueChange={(v) => onChange({ hour, minute: Number(v) })}
        />
      </div>
    </div>
  );
}

/* ── 10. KineticCalendar ── */
export interface KineticCalendarProps {
  value?: Date;
  onValueChange?: (date: Date) => void;
  markedDays?: number[];
  className?: string;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export function KineticCalendar({
  value,
  onValueChange,
  markedDays = [4, 9, 14, 19, 24],
  className,
}: KineticCalendarProps) {
  const [innerDate, setInnerDate] = React.useState(() => value ?? new Date(2026, 11, 24));
  const selected = value ?? innerDate;
  const [viewYear, setViewYear] = React.useState(selected.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(selected.getMonth());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const markSet = React.useMemo(() => new Set(markedDays), [markedDays]);

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const selectDay = (day: number) => {
    const next = new Date(viewYear, viewMonth, day);
    if (!value) setInnerDate(next);
    onValueChange?.(next);
  };

  return (
    <div className={cx(styles.calRoot, className)} role="group" aria-label="Kinetic calendar">
      <div className={styles.calHeader}>
        <span className={styles.calMonth}>
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" className={styles.calNavBtn} aria-label="Previous month" onClick={() => shiftMonth(-1)}>
            ‹
          </button>
          <button type="button" className={styles.calNavBtn} aria-label="Next month" onClick={() => shiftMonth(1)}>
            ›
          </button>
        </div>
      </div>

      <div className={styles.calWeekdays} aria-hidden="true">
        {WEEKDAYS.map((w) => (
          <span key={w} className={styles.calWeekday}>{w}</span>
        ))}
      </div>

      <div className={styles.calGrid}>
        {Array.from({ length: startOffset }, (_, i) => (
          <span key={`empty-${i}`} aria-hidden="true" />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const isSelected =
            selected.getFullYear() === viewYear &&
            selected.getMonth() === viewMonth &&
            selected.getDate() === day;
          return (
            <button
              key={day}
              type="button"
              aria-pressed={isSelected}
              aria-label={`${MONTHS[viewMonth]} ${day}, ${viewYear}`}
              data-selected={isSelected ? 'true' : 'false'}
              data-marked={markSet.has(day) ? 'true' : 'false'}
              className={styles.calDay}
              onClick={() => selectDay(day)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── 11. InteractiveRadialDial ── */
export interface InteractiveRadialDialProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  unit?: string;
  label?: string;
  color?: string;
  size?: number;
  className?: string;
}

/**
 * Rotary dial built on SegmentedGauge with discrete detents and central readout.
 */
export function InteractiveRadialDial({
  value,
  onValueChange,
  min = 5,
  max = 90,
  unit = 'm',
  label = 'Focus',
  color = 'var(--mx-palette-tangerine)',
  size = 244,
  className,
}: InteractiveRadialDialProps) {
  return (
    <SegmentedGauge
      value={value}
      onValueChange={onValueChange}
      min={min}
      max={max}
      segments={28}
      unit={unit}
      label={label}
      activeColor={color}
      size={size}
      className={className}
    />
  );
}

/* ── 12. SwipeableCardWallet ── */
export interface WalletCardItem {
  id: string;
  title: string;
  subtitle?: string;
  amount: string;
  last4?: string;
  material: ExpressiveMaterial;
}

export interface SwipeableCardWalletProps {
  cards: WalletCardItem[];
  activeId?: string;
  onActiveChange?: (id: string) => void;
  className?: string;
}

export function SwipeableCardWallet({
  cards,
  activeId: activeProp,
  onActiveChange,
  className,
}: SwipeableCardWalletProps) {
  const [innerIdx, setInnerIdx] = React.useState(0);
  const activeIdx = activeProp
    ? Math.max(0, cards.findIndex((c) => c.id === activeProp))
    : innerIdx;

  const [dragX, setDragX] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const dragRef = React.useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    x: number;
    moved: boolean;
    suppressClick: boolean;
    vel: ReturnType<typeof createVelocityTracker>;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    x: 0,
    moved: false,
    suppressClick: false,
    vel: createVelocityTracker(0.7),
  });

  const cycleTo = (idx: number) => {
    const wrapped = ((idx % cards.length) + cards.length) % cards.length;
    setInnerIdx(wrapped);
    if (cards[wrapped]) onActiveChange?.(cards[wrapped].id);
  };

  const finishDrag = (e: React.PointerEvent, commit: boolean) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    setDragging(false);
    if (commit && d.moved) {
      d.suppressClick = true;
      window.setTimeout(() => {
        d.suppressClick = false;
      }, 60);
      const vx = d.vel.getVelocity(e.timeStamp);
      const projected = projectInertia(d.x, vx);
      if (Math.abs(projected) > 76) {
        cycleTo(activeIdx + (projected < 0 ? 1 : -1));
      }
    }
    d.x = 0;
    setDragX(0);
  };

  return (
    <div className={cx(styles.walletStage, className)} role="region" aria-label="Card wallet">
      {cards.map((card, i) => {
        const order = (i - activeIdx + cards.length) % cards.length;
        const isFront = order === 0;
        const yOffset = order * 24;
        const scale = 1 - order * 0.045;
        const isInk = card.material === 'ink';
        const bg = isInk ? 'var(--mx-surface-ink-card, var(--mx-palette-ink))' : `var(--mx-palette-${card.material})`;
        const fg = isInk ? 'var(--mx-palette-milk)' : 'var(--mx-palette-ink)';

        const tx = isFront ? dragX : 0;
        const rot = isFront ? dragX * 0.04 : order % 2 === 1 ? -1.4 : 1.4;

        return (
          <button
            key={card.id}
            type="button"
            className={styles.walletCard}
            aria-label={`${card.title}, balance ${card.amount}`}
            style={{
              background: bg,
              color: fg,
              zIndex: cards.length - order,
              transform: `translate3d(${tx.toFixed(1)}px, ${yOffset}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`,
              transition: isFront && dragging ? 'none' : undefined,
            }}
            onClick={() => {
              if (isFront && dragRef.current.suppressClick) {
                dragRef.current.suppressClick = false;
                return;
              }
              cycleTo(isFront ? activeIdx + 1 : i);
            }}
            onPointerDown={(e) => {
              const d = dragRef.current;
              if (!isFront || e.button !== 0 || d.active) return;
              d.active = true;
              d.pointerId = e.pointerId;
              d.startX = e.clientX;
              d.x = 0;
              d.moved = false;
              d.suppressClick = false;
              d.vel.reset(0, e.timeStamp);
              setDragging(true);
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // ignore
              }
            }}
            onPointerMove={(e) => {
              const d = dragRef.current;
              if (!isFront || !d.active || d.pointerId !== e.pointerId) return;
              const dx = e.clientX - d.startX;
              if (Math.abs(dx) > 4) d.moved = true;
              const x = rubberBand(dx, 240, 0.72);
              d.x = x;
              d.vel.push(x, e.timeStamp);
              setDragX(x);
            }}
            onPointerUp={(e) => {
              if (!isFront) return;
              finishDrag(e, true);
            }}
            onPointerCancel={(e) => {
              if (!isFront) return;
              finishDrag(e, false);
            }}
            onLostPointerCapture={(e) => {
              if (!isFront) return;
              finishDrag(e, false);
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <span style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 800, fontSize: 15 }}>
                {card.title}
              </span>
              {card.last4 && (
                <span style={{ fontFamily: 'var(--mx-font-mono)', fontSize: 12, opacity: 0.72 }}>
                  •••• {card.last4}
                </span>
              )}
            </div>

            <div>
              {card.subtitle && (
                <div style={{ fontSize: 12.5, opacity: 0.72, marginBottom: 4 }}>{card.subtitle}</div>
              )}
              <div
                style={{
                  fontFamily: 'var(--mx-font-display)',
                  fontSize: 36,
                  fontWeight: 800,
                  letterSpacing: 'var(--mx-tracking-display)',
                  lineHeight: 1,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {card.amount}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ── 13. PullToReveal ── */
export interface PullToRevealProps {
  revealContent: React.ReactNode;
  children: React.ReactNode;
  threshold?: number;
  className?: string;
}

export function PullToReveal({
  revealContent,
  children,
  threshold = 58,
  className,
}: PullToRevealProps) {
  const [pullY, setPullY] = React.useState(0);
  const [pinned, setPinned] = React.useState(false);
  const [dragging, setDragging] = React.useState(false);
  const startYRef = React.useRef<number | null>(null);

  const effectiveY = pinned ? threshold : pullY;

  return (
    <div className={cx(styles.pullHost, className)}>
      <div className={styles.pullSecret} aria-hidden={effectiveY < 10}>
        <div>{revealContent}</div>
        <button
          type="button"
          onClick={() => setPinned((p) => !p)}
          style={{
            appearance: 'none',
            border: 0,
            borderRadius: 999,
            padding: '5px 11px',
            background: 'var(--mx-palette-ink)',
            color: 'var(--mx-palette-milk)',
            fontFamily: 'var(--mx-font-display)',
            fontSize: 12,
            fontWeight: 750,
            cursor: 'pointer',
          }}
        >
          {pinned ? 'Hide' : 'Pin'}
        </button>
      </div>

      <div
        className={styles.pullCurtain}
        style={{
          marginTop: -56,
          transform: `translate3d(0, ${effectiveY.toFixed(1)}px, 0)`,
          transition: dragging ? 'none' : 'transform 420ms var(--mx-ease-bouncy)',
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          startYRef.current = e.clientY - effectiveY;
          setDragging(true);
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        onPointerMove={(e) => {
          if (startYRef.current === null) return;
          const raw = Math.max(0, e.clientY - startYRef.current);
          setPullY(rubberBand(raw, 118, 0.7));
        }}
        onPointerUp={() => {
          if (startYRef.current === null) return;
          startYRef.current = null;
          setDragging(false);
          setPinned(pullY >= threshold * 0.72);
          setPullY(0);
        }}
        onPointerCancel={() => {
          startYRef.current = null;
          setDragging(false);
          setPullY(0);
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}
        >
          <span
            style={{
              width: 38,
              height: 4,
              borderRadius: 99,
              background: 'var(--mx-color-handle)',
              display: 'inline-block',
            }}
          />
          <button
            type="button"
            onClick={() => setPinned((p) => !p)}
            style={{
              appearance: 'none',
              border: 0,
              background: 'transparent',
              color: 'var(--mx-color-text-muted)',
              fontFamily: 'var(--mx-font-display)',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {pinned ? 'Close tray ↑' : 'Pull down ↓'}
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ── 14. DraggableColorMixer ── */
const MIX_PIGMENTS = [
  { name: 'Tangerine', hex: '#FF784F', rgb: [255, 120, 79] as const },
  { name: 'Butter', hex: '#FFE58F', rgb: [255, 229, 143] as const },
  { name: 'Pistachio', hex: '#E5F5BC', rgb: [229, 245, 188] as const },
  { name: 'Periwinkle', hex: '#B8B8FF', rgb: [184, 184, 255] as const },
  { name: 'Bubblegum', hex: '#FFC9D8', rgb: [255, 201, 216] as const },
  { name: 'Sky', hex: '#AFE4FF', rgb: [175, 228, 255] as const },
];

function blendHex(a: readonly [number, number, number], b: readonly [number, number, number], ratio: number): string {
  const r = Math.round(a[0] * (1 - ratio) + b[0] * ratio);
  const g = Math.round(a[1] * (1 - ratio) + b[1] * ratio);
  const bl = Math.round(a[2] * (1 - ratio) + b[2] * ratio);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

export interface DraggableColorMixerProps {
  onApplyColor?: (hex: string) => void;
  className?: string;
}

export function DraggableColorMixer({ onApplyColor, className }: DraggableColorMixerProps) {
  const [leftIdx, setLeftIdx] = React.useState(0);
  const [rightIdx, setRightIdx] = React.useState(3);
  const [ratio, setRatio] = React.useState(0.5);
  const bowlRef = React.useRef<HTMLDivElement>(null);
  const scrubbingRef = React.useRef(false);

  const left = MIX_PIGMENTS[leftIdx];
  const right = MIX_PIGMENTS[rightIdx];
  const mixed = blendHex(left.rgb, right.rgb, ratio);

  const scrub = (clientX: number) => {
    const el = bowlRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setRatio(Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width))));
  };

  return (
    <div className={cx(styles.mixerRoot, className)}>
      <div
        ref={bowlRef}
        role="slider"
        tabIndex={0}
        aria-label={`Blend ${left.name} and ${right.name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(ratio * 100)}
        className={styles.mixerBowl}
        style={{ background: mixed, color: '#171717', cursor: 'ew-resize', touchAction: 'none' }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          scrubbingRef.current = true;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
          scrub(e.clientX);
        }}
        onPointerMove={(e) => {
          if (scrubbingRef.current) scrub(e.clientX);
        }}
        onPointerUp={() => {
          scrubbingRef.current = false;
        }}
        onPointerCancel={() => {
          scrubbingRef.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            setRatio((v) => Math.min(1, v + 0.1));
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setRatio((v) => Math.max(0, v - 0.1));
          }
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 13, fontWeight: 800, opacity: 0.88 }}>
            {left.name} {Math.round((1 - ratio) * 100)}% + {right.name} {Math.round(ratio * 100)}%
          </span>
          {onApplyColor && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onApplyColor(mixed);
              }}
              style={{
                appearance: 'none',
                border: 0,
                borderRadius: 999,
                padding: '6px 12px',
                background: '#171717',
                color: '#FAF9F6',
                fontFamily: 'var(--mx-font-display)',
                fontSize: 12,
                fontWeight: 750,
                cursor: 'pointer',
              }}
            >
              Tint Mercury
            </button>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em' }}>
            {mixed}
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.86 }}>Drag across bowl ↔</span>
        </div>
      </div>

      <div className={styles.mixerDroplets} role="group" aria-label="Pigment droplets">
        {MIX_PIGMENTS.map((p, idx) => {
          const isPicked = idx === leftIdx || idx === rightIdx;
          return (
            <button
              key={p.name}
              type="button"
              aria-label={`Mix with ${p.name}`}
              aria-pressed={isPicked}
              data-selected={isPicked ? 'true' : 'false'}
              className={styles.mixerDrop}
              style={{ background: p.hex }}
              onClick={() => {
                if (idx === leftIdx || idx === rightIdx) return;
                setLeftIdx(rightIdx);
                setRightIdx(idx);
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
