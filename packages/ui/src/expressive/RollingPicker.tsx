import { createVelocityTracker, projectInertia, type VelocityTracker } from '../motion/physics';
import * as React from 'react';
import { useResolvedMotion } from '../motion/MotionProvider';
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
  /** Enable 3D cylindrical drum perspective (`true` for default 520px depth, or a custom perspective distance in px). */
  perspective?: boolean | number;
  'aria-label'?: string;
  className?: string;
}

const ITEM_HEIGHT = 44;
const CYLINDER_STEP_DEG = 28;
const CYLINDER_RADIUS = Math.round(ITEM_HEIGHT / ((CYLINDER_STEP_DEG * Math.PI) / 180));

/**
 * Physically weighted rolling drum picker.
 * Supports pointer drag with velocity inertia, rubber-band boundaries, wheel scrubbing,
 * step buttons, optional 3D cylindrical perspective, and full keyboard navigation (ArrowUp/Down, Home, End).
 */
export function RollingPicker({
  items,
  value,
  onValueChange,
  label,
  material,
  loop = false,
  perspective = false,
  'aria-label': ariaLabel,
  className,
}: RollingPickerProps) {
  const resolvedMotion = useResolvedMotion();
  const use3D = Boolean(perspective) && resolvedMotion !== 'reduced';
  const perspectivePx = typeof perspective === 'number' && perspective > 0 ? perspective : 520;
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
    velocity: VelocityTracker;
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
    if (e.button !== 0 || dragRef.current?.active) return;
    spring.stop();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without an active pointer.
    }
    const currentPos = spring.stateRef.current.value;
    const velocity = createVelocityTracker();
    velocity.reset(currentPos, e.timeStamp);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      startPos: currentPos,
      velocity,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || !d.active || d.pointerId !== e.pointerId) return;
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

    d.velocity.push(pos, e.timeStamp);
    spring.setImmediate(pos);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || !d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    const current = spring.stateRef.current.value;
    if (e.type !== 'pointerup') {
      spring.animateTo(activeIndex, { velocity: 0 });
      return;
    }
    const velocity = Math.max(-36, Math.min(36, d.velocity.getVelocity(e.timeStamp)));
    commitIndex(projectInertia(current, velocity), velocity);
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

  // Render a 5-slot (or 7-slot in 3D cylinder mode) window around visualIndex for 120Hz performance.
  const centerIdx = Math.round(visualIndex);
  const offsets = use3D ? [-3, -2, -1, 0, 1, 2, 3] : [-2, -1, 0, 1, 2];
  const longestLabel = React.useMemo(
    () => items.reduce((best, it) => (it.label.length > best.length ? it.label : best), ''),
    [items],
  );

  return (
    <div
      role="spinbutton"
      tabIndex={0}
      aria-label={ariaLabel ?? label ?? 'Picker'}
      aria-valuenow={activeIndex}
      aria-valuemin={0}
      aria-valuemax={Math.max(0, items.length - 1)}
      aria-valuetext={items[activeIndex]?.label ?? ''}
      data-perspective={use3D ? '' : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onWheel={onWheel}
      onKeyDown={onKeyDown}
      className={cx(styles.rollingRoot, material && MATERIAL_CLASS[material], className)}
      style={use3D ? ({ '--_rolling-perspective': `${perspectivePx}px` } as React.CSSProperties) : undefined}
    >
      {label && <span className={styles.rollingLabel}>{label}</span>}
      <span className={styles.rollingSizer} aria-hidden="true">{longestLabel}</span>
      <div className={styles.rollingDrum}>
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
            let transform: string;
            let opacity: number;
            if (use3D) {
              const angle = -dist * CYLINDER_STEP_DEG;
              // Hide slots that have wrapped past the horizon of the cylinder.
              if (Math.abs(angle) >= 88) return null;
              transform = `translate3d(0, -50%, 0) translateZ(-${CYLINDER_RADIUS}px) rotateX(${angle.toFixed(2)}deg) translateZ(${CYLINDER_RADIUS}px)`;
              opacity = Math.max(0.12, Math.cos((angle * Math.PI) / 180) ** 1.6);
            } else {
              const y = dist * ITEM_HEIGHT;
              const scale = Math.max(0.72, 1 - Math.abs(dist) * 0.15);
              transform = `translate3d(0, calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
              opacity = Math.max(0.14, 1 - Math.abs(dist) * 0.42);
            }
            return (
              <div
                key={`${rawSlotIndex}-${item.value}`}
                className={styles.rollingItem}
                style={{ transform, opacity }}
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
    </div>
  );
}
