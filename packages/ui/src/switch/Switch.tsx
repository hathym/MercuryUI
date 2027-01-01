import * as React from 'react';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { useResolvedMotion } from '../motion/MotionProvider';
import { createVelocityTracker } from '../motion/physics';
import { playTactile } from '../motion/sound';
import { rubberBand } from '../motion/spring';
import { useExpression, type ExpressionLevel } from '../theme/Theme';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Switch.module.css';

export interface SwitchProps extends Omit<BaseSwitch.Root.Props, 'className'> {
  /** Component-level expression override (essential | expressive | experimental). */
  expression?: ExpressionLevel;
  className?: string;
}

/**
 * Tactile draggable switch with stretchable thumb, track displacement reaction,
 * magnetic endpoints, and velocity-aware snapping.
 * Preserves full Base UI Switch accessibility, keyboard, and form behavior.
 */
export const Switch = React.forwardRef<HTMLElement, SwitchProps>(function Switch(
  {
    checked: checkedProp,
    defaultChecked = false,
    onCheckedChange,
    disabled,
    expression,
    className,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onClick,
    ...rest
  },
  ref,
) {
  const resolvedMotion = useResolvedMotion();
  const expr = useExpression(expression);
  const isControlled = checkedProp !== undefined;
  const [innerChecked, setInnerChecked] = React.useState(defaultChecked);
  const checked = isControlled ? checkedProp : innerChecked;

  const rootRef = React.useRef<HTMLElement>(null);
  const mergedRef = useMergedRefs<HTMLElement>(ref, rootRef);

  const dragRef = React.useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startChecked: boolean;
    travel: number;
    velocity: ReturnType<typeof createVelocityTracker>;
    suppressNextClick: boolean;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startChecked: false,
    travel: 28,
    velocity: createVelocityTracker(0.7),
    suppressNextClick: false,
  });

  const handleCheckedChange: NonNullable<BaseSwitch.Root.Props['onCheckedChange']> = (
    next,
    details,
  ) => {
    playTactile('snap');
    if (!isControlled) setInnerChecked(next);
    onCheckedChange?.(next, details);
  };

  const resetDragVisuals = () => {
    const el = rootRef.current;
    if (!el) return;
    el.removeAttribute('data-dragging');
    el.style.removeProperty('--mx-sw-drag-x');
    el.style.removeProperty('--mx-sw-stretch');
    el.style.removeProperty('--mx-sw-track-x');
  };

  const handlePointerDown: NonNullable<BaseSwitch.Root.Props['onPointerDown']> = (e) => {
    onPointerDown?.(e);
    if (disabled || e.button !== 0 || resolvedMotion === 'reduced') return;
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const travel = Math.max(20, rect.width - rect.height);
    const d = dragRef.current;
    d.active = true;
    d.moved = false;
    d.startX = e.clientX;
    d.startChecked = Boolean(checked);
    d.travel = travel;
    d.suppressNextClick = false;
    d.velocity.reset(e.clientX, e.timeStamp);
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointerId.
    }
  };

  const handlePointerMove: NonNullable<BaseSwitch.Root.Props['onPointerMove']> = (e) => {
    onPointerMove?.(e);
    const d = dragRef.current;
    const el = rootRef.current;
    if (!d.active || !el) return;

    const dx = e.clientX - d.startX;
    d.velocity.push(e.clientX, e.timeStamp);

    if (Math.abs(dx) > 4) {
      d.moved = true;
      el.setAttribute('data-dragging', '');
    }
    if (!d.moved) return;

    const base = d.startChecked ? d.travel : 0;
    const raw = base + dx;
    let clamped = raw;
    let over = 0;
    if (raw < 0) {
      clamped = 0;
      over = rubberBand(raw, 14, 0.55);
    } else if (raw > d.travel) {
      clamped = d.travel;
      over = rubberBand(raw - d.travel, 14, 0.55);
    }

    // Thumb stretches dynamically with pull tension and speed
    const amp = expr === 'essential' ? 0.35 : expr === 'experimental' ? 1.4 : 1;
    const pullMag = Math.min(1, (Math.abs(dx) / (d.travel * 1.15)) + Math.abs(over) / 14);
    const extraW = pullMag * 9 * amp;
    const trackShift = (over * 0.45 + (dx / d.travel) * 2.2) * amp;

    const thumbOffset = Math.max(0, Math.min(d.travel - extraW, clamped - (d.startChecked ? extraW : 0)));
    el.style.setProperty('--mx-sw-drag-x', `${thumbOffset.toFixed(2)}px`);
    el.style.setProperty('--mx-sw-stretch', `${extraW.toFixed(2)}px`);
    el.style.setProperty('--mx-sw-track-x', `${trackShift.toFixed(2)}px`);
  };

  const finishDrag = (clientX: number, commit: boolean, timestamp?: number) => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    const moved = d.moved;
    resetDragVisuals();

    if (moved && commit) {
      const dx = clientX - d.startX;
      const vx = d.velocity.getVelocity(timestamp);
      const base = d.startChecked ? d.travel : 0;
      // Velocity-aware magnetic snapping: fast flicks commit even below 50%
      const projected = base + dx + vx * 0.045;
      const nextChecked = projected >= d.travel * 0.5;
      d.suppressNextClick = true;
      if (nextChecked !== d.startChecked) {
        playTactile('snap');
        if (!isControlled) setInnerChecked(nextChecked);
        onCheckedChange?.(nextChecked, {} as never);
      }
      window.setTimeout(() => {
        d.suppressNextClick = false;
      }, 60);
    }
  };

  const handlePointerUp: NonNullable<BaseSwitch.Root.Props['onPointerUp']> = (e) => {
    onPointerUp?.(e);
    finishDrag(e.clientX, true, e.timeStamp);
  };

  const handlePointerCancel: NonNullable<BaseSwitch.Root.Props['onPointerCancel']> = (e) => {
    onPointerCancel?.(e);
    finishDrag(e.clientX, false);
  };

  const handleClick: NonNullable<BaseSwitch.Root.Props['onClick']> = (e) => {
    if (dragRef.current.suppressNextClick) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onClick?.(e);
  };

  return (
    <BaseSwitch.Root
      {...rest}
      checked={checked}
      disabled={disabled}
      onCheckedChange={handleCheckedChange}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onClick={handleClick}
      data-expression={expression}
      ref={mergedRef as never}
      className={cx(styles.root, className)}
    >
      <span className={styles.trackCueOn} aria-hidden="true" />
      <span className={styles.trackCueOff} aria-hidden="true" />
      <BaseSwitch.Thumb data-motion={resolvedMotion} className={styles.thumb}>
        <span className={styles.thumbCore} aria-hidden="true" />
      </BaseSwitch.Thumb>
    </BaseSwitch.Root>
  );
});
