import * as React from 'react';
import { MOTION_SPRINGS, rubberBand } from '../motion/spring';
import { useSpringAnimation } from '../motion/useSpring';
import { cx } from '../utils/refs';
import styles from './Expressive.module.css';

export type ExpressiveMaterial =
  | 'butter'
  | 'pistachio'
  | 'peach'
  | 'bubblegum'
  | 'periwinkle'
  | 'tangerine'
  | 'sky'
  | 'sage'
  | 'ink'
  | 'milk';

export const MATERIAL_CLASS: Record<ExpressiveMaterial, string> = {
  butter: styles.matButter,
  pistachio: styles.matPistachio,
  peach: styles.matPeach,
  bubblegum: styles.matBubblegum,
  periwinkle: styles.matPeriwinkle,
  tangerine: styles.matTangerine,
  sky: styles.matSky,
  sage: styles.matSage,
  ink: styles.matInk,
  milk: styles.matMilk,
};

export interface RollingPickerItem {
  value: string | number;
  label: string;
}

export interface RollingPickerProps {
  items: RollingPickerItem[];
  value: string | number;
  onValueChange: (value: string | number) => void;
  label?: string;
  material?: ExpressiveMaterial;
  loop?: boolean;
  'aria-label'?: string;
  className?: string;
}

const ITEM_HEIGHT = 44;

/**
 * Physically weighted rolling drum picker.
 * Supports pointer drag with velocity inertia, rubber-band boundaries, wheel scrubbing,
 * step buttons, and full keyboard navigation (ArrowUp/Down, Home, End).
 */
export function RollingPicker({
  items,
  value,
  onValueChange,
  label,
  material,
  loop = false,
  'aria-label': ariaLabel,
  className,
}: RollingPickerProps) {
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );
  const [visualIndex, setVisualIndex] = React.useState(activeIndex);
  const dragRef = React.useRef<{
    active: boolean;
    pointerId: number;
    startY: number;
    startPos: number;
    lastY: number;
    lastTime: number;
    velocityItems: number;
  } | null>(null);

  const spring = useSpringAnimation((pos) => {
    setVisualIndex(pos);
  }, MOTION_SPRINGS.dial);

  React.useEffect(() => {
    if (!dragRef.current?.active) {
      const cur = spring.stateRef.current.value;
      if (Math.abs(activeIndex - cur) > 6) {
        const dir = activeIndex > cur ? -3 : 3;
        spring.setImmediate(activeIndex + dir);
      }
      spring.animateTo(activeIndex);
    }
  }, [activeIndex, spring]);

  const commitIndex = React.useCallback(
    (rawIdx: number, velocity = 0) => {
      if (!items.length) return;
      let nextIdx: number;
      if (loop) {
        nextIdx = ((Math.round(rawIdx) % items.length) + items.length) % items.length;
      } else {
        nextIdx = Math.max(0, Math.min(items.length - 1, Math.round(rawIdx)));
      }
      if (loop && Math.abs(nextIdx - rawIdx) > items.length / 2) {
        spring.setImmediate(nextIdx);
      } else {
        spring.animateTo(nextIdx, { velocity });
      }
      const item = items[nextIdx];
      if (item && item.value !== value) {
        onValueChange(item.value);
      }
    },
    [items, loop, onValueChange, spring, value],
  );

  const stepBy = (delta: number) => {
    commitIndex(activeIndex + delta);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const currentPos = spring.stateRef.current.value;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      startPos: currentPos,
      lastY: e.clientY,
      lastTime: performance.now(),
      velocityItems: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || !d.active || d.pointerId !== e.pointerId) return;
    const now = performance.now();
    const dt = Math.max(0.008, (now - d.lastTime) / 1000);
    const dy = e.clientY - d.startY;
    const deltaItems = -dy / ITEM_HEIGHT;
    const raw = d.startPos + deltaItems;

    let pos = raw;
    if (!loop) {
      if (raw < 0) pos = rubberBand(raw, 2.2, 0.5);
      else if (raw > items.length - 1) {
        pos = items.length - 1 + rubberBand(raw - (items.length - 1), 2.2, 0.5);
      }
    }

    const instVel = -(e.clientY - d.lastY) / ITEM_HEIGHT / dt;
    d.velocityItems = d.velocityItems * 0.55 + instVel * 0.45;
    d.lastY = e.clientY;
    d.lastTime = now;

    spring.setImmediate(pos);
    setVisualIndex(pos);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || !d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    const current = spring.stateRef.current.value;
    const projected = current + Math.max(-4, Math.min(4, d.velocityItems * 0.14));
    commitIndex(projected, d.velocityItems);
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const dir = e.deltaY > 0 ? 1 : -1;
    stepBy(dir);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      commitIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      commitIndex(items.length - 1);
    }
  };

  // Render a 5-slot window around visualIndex for buttery 120Hz performance even with 60+ items.
  const centerIdx = Math.round(visualIndex);
  const offsets = [-2, -1, 0, 1, 2];

  return (
    <div
      role="spinbutton"
      tabIndex={0}
      aria-label={ariaLabel ?? label ?? 'Picker'}
      aria-valuenow={activeIndex}
      aria-valuemin={0}
      aria-valuemax={Math.max(0, items.length - 1)}
      aria-valuetext={items[activeIndex]?.label ?? ''}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onWheel={onWheel}
      onKeyDown={onKeyDown}
      className={cx(styles.rollingRoot, material && MATERIAL_CLASS[material], className)}
    >
      {label && <span className={styles.rollingLabel}>{label}</span>}
      <div className={styles.rollingBand} aria-hidden="true" />
      <div className={styles.rollingViewport} aria-hidden="true">
        {offsets.map((slot) => {
          const rawSlotIndex = centerIdx + slot;
          let resolved = rawSlotIndex;
          if (loop && items.length > 0) {
            resolved = ((rawSlotIndex % items.length) + items.length) % items.length;
          }
          const item = items[resolved];
          if (!item) return null;
          const dist = rawSlotIndex - visualIndex;
          const y = dist * ITEM_HEIGHT;
          const scale = Math.max(0.72, 1 - Math.abs(dist) * 0.15);
          const opacity = Math.max(0.14, 1 - Math.abs(dist) * 0.42);
          return (
            <div
              key={`${rawSlotIndex}-${item.value}`}
              className={styles.rollingItem}
              style={{
                transform: `translate3d(0, calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`,
                opacity,
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>

      <div className={styles.rollingStepRow}>
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Previous ${label ?? 'value'}`}
          className={styles.rollingStepBtn}
          onClick={() => stepBy(-1)}
        >
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 10l4-4 4 4" />
          </svg>
        </button>
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Next ${label ?? 'value'}`}
          className={styles.rollingStepBtn}
          onClick={() => stepBy(1)}
        >
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
      </div>
    </div>
  );
}
