import * as React from 'react';
import { MOTION_SPRINGS, rubberBand } from '../motion/spring';
import { useSpringAnimation } from '../motion/useSpring';
import { cx } from '../utils/refs';
import styles from './Expressive.module.css';

export interface LiquidRangeProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: React.ReactNode;
  formatValue?: (value: number) => string;
  formatThumb?: (value: number) => string;
  fillColor?: string;
  trackColor?: string;
  ticks?: number;
  'aria-label'?: string;
  className?: string;
}

/**
 * Finger-first plump tactile slider with physical rubber-band overdrag elongation.
 * Pulling past 0% or 100% stretches the whole capsule horizontally and springs back on release.
 */
export function LiquidRange({
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  formatValue,
  formatThumb,
  fillColor = 'var(--mx-palette-tangerine)',
  trackColor = 'var(--mx-color-surface-interactive)',
  ticks = 11,
  'aria-label': ariaLabel,
  className,
}: LiquidRangeProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const [overdrag, setOverdrag] = React.useState(0);
  const [velTilt, setVelTilt] = React.useState(0);
  const dragRef = React.useRef<{
    pointerId: number;
    lastX: number;
    left: number;
    width: number;
  } | null>(null);

  const overSpring = useSpringAnimation((v) => setOverdrag(v), MOTION_SPRINGS.elastic);
  const tiltSpring = useSpringAnimation((v) => setVelTilt(v), MOTION_SPRINGS.squish);

  const ratio = max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0;

  const updateFromClientX = (clientX: number, left: number, width: number) => {
    const raw = (clientX - left) / Math.max(1, width);

    if (raw < 0) {
      const stretch = rubberBand(raw * 110, 26, 0.6);
      overSpring.setImmediate(stretch);
    } else if (raw > 1) {
      const stretch = rubberBand((raw - 1) * 110, 26, 0.6);
      overSpring.setImmediate(stretch);
    } else if (overSpring.stateRef.current.value !== 0 || overSpring.stateRef.current.target !== 0) {
      overSpring.animateTo(0);
    }

    const clamped = Math.max(0, Math.min(1, raw));
    const stepped = Math.round((min + clamped * (max - min)) / step) * step;
    const finalVal = Number(Math.max(min, Math.min(max, stepped)).toFixed(4));
    if (finalVal !== value) onValueChange(finalVal);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || dragRef.current) return;
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without an active pointer.
    }
    dragRef.current = {
      pointerId: e.pointerId,
      lastX: e.clientX,
      left: rect.left,
      width: rect.width,
    };
    setDragging(true);
    updateFromClientX(e.clientX, rect.left, rect.width);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.lastX;
    drag.lastX = e.clientX;
    const targetTilt = Math.max(-14, Math.min(14, dx * 0.9));
    tiltSpring.animateTo(targetTilt);
    updateFromClientX(e.clientX, drag.left, drag.width);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    overSpring.animateTo(0);
    tiltSpring.animateTo(0);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const bigStep = step * 5;
    let next = value;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = value + step;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = value - step;
    else if (e.key === 'PageUp') next = value + bigStep;
    else if (e.key === 'PageDown') next = value - bigStep;
    else if (e.key === 'Home') next = min;
    else if (e.key === 'End') next = max;
    else return;
    e.preventDefault();
    onValueChange(Math.max(min, Math.min(max, next)));
  };

  const display = formatValue ? formatValue(value) : String(value);
  const scaleX = 1 + Math.min(0.065, Math.abs(overdrag) / 280);
  const scaleY = 1 - Math.min(0.065, Math.abs(overdrag) / 360);
  const translateX = overdrag * 0.48;
  // Keep thumb neatly inset inside the 58px pill capsule
  const thumbPct = 6 + ratio * 88;
  const fillPct = Math.max(12, thumbPct + 4);

  return (
    <div className={cx(styles.liquidRangeWrap, className)}>
      {(label || formatValue) && (
        <div className={styles.liquidRangeHead}>
          {label && <span className={styles.liquidRangeLabel}>{label}</span>}
          <span className={styles.liquidRangeValue}>{display}</span>
        </div>
      )}

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel ?? (typeof label === 'string' ? label : 'Value')}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={display}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={onKeyDown}
        className={styles.liquidRangeTrack}
        style={
          {
            '--_track-bg': trackColor,
            '--_fill-bg': fillColor,
            transform: `translate3d(${translateX.toFixed(1)}px, 0, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`,
            transformOrigin: overdrag < 0 ? 'right center' : 'left center',
          } as React.CSSProperties
        }
      >
        <div className={styles.liquidRangeFill} style={{ width: `${fillPct}%` }} />

        {ticks > 0 && (
          <div className={styles.liquidRangeTicks} aria-hidden="true">
            {Array.from({ length: ticks }, (_, idx) => {
              const t = ticks > 1 ? idx / (ticks - 1) : 0;
              const passed = t <= ratio;
              const near = Math.abs(t - ratio) < 0.08;
              return (
                <span
                  key={idx}
                  className={styles.liquidRangeTick}
                  data-passed={passed ? '' : undefined}
                  data-near={near && dragging ? '' : undefined}
                />
              );
            })}
          </div>
        )}

        <div
          className={styles.liquidRangeThumb}
          aria-hidden="true"
          style={{
            left: `${thumbPct}%`,
            transform: `scale(${dragging ? '1.14, 0.94' : '1, 1'}) rotate(${velTilt.toFixed(1)}deg)`,
          }}
        >
          {formatThumb ? formatThumb(value) : Math.round(ratio * 100)}
        </div>
      </div>
    </div>
  );
}
