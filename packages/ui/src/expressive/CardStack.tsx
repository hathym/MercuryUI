import { useMotionSettings, useResolvedMotion } from '../motion/MotionProvider';
import { createVelocityTracker, projectInertia, type VelocityTracker } from '../motion/physics';
import * as React from 'react';
import { MOTION_SPRINGS } from '../motion/spring';
import { useSpringAnimation } from '../motion/useSpring';
import { cx } from '../utils/refs';
import styles from './Expressive.module.css';

export interface CardStackItem {
  id: string;
  title: string;
  render: (state: { isTop: boolean; dragging: boolean }) => React.ReactNode;
}

export interface CardStackProps {
  cards: CardStackItem[];
  onSwipe?: (card: CardStackItem, direction: 'left' | 'right') => void;
  onReset?: () => void;
  keepLabel?: string;
  passLabel?: string;
  className?: string;
}

const REST_ROTATIONS = [0, 5.2, -5.8, 3.4];
const REST_OFFSETS_X = [0, 16, -16, 10];

/**
 * Tactile swipeable illustrated card stack with 2D grab physics, angular torque,
 * velocity-based fling dismissal, depth cascade, and full button/keyboard alternatives.
 */
export function CardStack({
  cards,
  onSwipe,
  onReset,
  keepLabel = 'Keep',
  passLabel = 'Next',
  className,
}: CardStackProps) {
  const [index, setIndex] = React.useState(0);
  const reduced = useResolvedMotion() === 'reduced';
  const { timeScale } = useMotionSettings();
  const [drag, setDrag] = React.useState({ x: 0, y: 0, active: false, grabBias: 0 });
  const [flight, setFlight] = React.useState<{
    card: CardStackItem;
    dir: 'left' | 'right';
    sign: number;
    vx: number;
    vy: number;
    duration: number;
    distance: number;
  } | null>(null);
  const [progress, setProgress] = React.useState(0);
  const timeScaleRef = React.useRef(timeScale);
  timeScaleRef.current = timeScale;
  const onSwipeRef = React.useRef(onSwipe);
  onSwipeRef.current = onSwipe;
  const pointerRef = React.useRef<{
    id: number;
    startX: number;
    startY: number;
    downX: number;
    downY: number;
    moved: boolean;
    vx: VelocityTracker;
    vy: VelocityTracker;
    width: number;
  } | null>(null);

  const springX = useSpringAnimation((x) => setDrag((d) => ({ ...d, x })), MOTION_SPRINGS.throw);
  const springY = useSpringAnimation((y) => setDrag((d) => ({ ...d, y })), MOTION_SPRINGS.throw);
  const [liftAmount, setLiftAmount] = React.useState(0);
  const liftSpring = useSpringAnimation(setLiftAmount, MOTION_SPRINGS.cardLift);
  const remaining = cards.slice(index);
  const topCard = remaining[0];

  const resetPose = React.useCallback(() => {
    pointerRef.current = null;
    setFlight(null);
    setProgress(0);
    springX.setImmediate(0);
    springY.setImmediate(0);
    liftSpring.setImmediate(0);
    setDrag({ x: 0, y: 0, active: false, grabBias: 0 });
  }, [springX, springY, liftSpring]);

  React.useLayoutEffect(() => {
    if (!flight) return;
    if (flight.card.id !== topCard?.id) {
      resetPose();
      return;
    }
    const finish = () => {
      resetPose();
      setIndex((i) => i + 1);
      onSwipeRef.current?.(flight.card, flight.dir);
    };
    if (reduced) {
      finish();
      return;
    }
    let elapsed = 0;
    let prev = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const dt = Math.max(0, now - prev) * Math.max(0.05, timeScaleRef.current || 1) / 1000;
      prev = now;
      elapsed += dt;
      const t = elapsed / flight.duration;
      if (t >= 1) return finish();
      setProgress(t);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [flight, reduced, resetPose, topCard?.id]);

  const dismiss = (dir: 'left' | 'right', vx = 0, vy = 0, width = 340) => {
    if (!topCard || flight || pointerRef.current) return;
    springX.stop();
    springY.stop();
    liftSpring.stop();
    setDrag((d) => ({ ...d, active: false }));
    const sign = dir === 'right' ? 1 : -1;
    const distance = Math.max(width * 0.75, width * 1.55 - sign * springX.stateRef.current.value);
    const duration = Math.max(0.18, Math.min(0.36, distance / (1250 + Math.abs(vx) * 0.55)));
    setFlight({ card: topCard, dir, sign, vx, vy, distance, duration });
  };

  const rewind = () => {
    resetPose();
    setIndex(0);
    onReset?.();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!topCard || flight || pointerRef.current || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const grabBias = Math.max(-1, Math.min(1, 1 - 2 * (e.clientY - rect.top) / Math.max(1, rect.height)));
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without an active pointer.
    }
    springX.stop();
    springY.stop();
    const vx = createVelocityTracker();
    const vy = createVelocityTracker();
    vx.reset(e.clientX, e.timeStamp);
    vy.reset(e.clientY, e.timeStamp);
    pointerRef.current = {
      id: e.pointerId,
      startX: e.clientX - springX.stateRef.current.value,
      startY: e.clientY - springY.stateRef.current.value,
      downX: e.clientX,
      downY: e.clientY,
      moved: false,
      width: e.currentTarget.offsetWidth,
      vx, vy,
    };
    liftSpring.animateTo(1);
    setDrag((d) => ({ ...d, active: true, grabBias }));
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId) return;
    if (!p.moved && Math.hypot(e.clientX - p.downX, e.clientY - p.downY) > 8) {
      p.moved = true;
    }
    p.vx.push(e.clientX, e.timeStamp);
    p.vy.push(e.clientY, e.timeStamp);
    springX.setImmediate(e.clientX - p.startX);
    springY.setImmediate(e.clientY - p.startY);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId) return;
    pointerRef.current = null;
    const cancel = e.type !== 'pointerup';
    const vx = cancel ? 0 : Math.max(-3200, Math.min(3200, p.vx.getVelocity(e.timeStamp)));
    const vy = cancel ? 0 : Math.max(-2200, Math.min(2200, p.vy.getVelocity(e.timeStamp)));
    const x = springX.stateRef.current.value;
    const projected = projectInertia(x, vx);
    const threshold = Math.min(110, p.width * 0.32);
    if (!cancel && p.moved && Math.abs(projected) >= threshold) {
      dismiss(projected > 0 ? 'right' : 'left', vx, vy, p.width);
      return;
    }
    setDrag((d) => ({ ...d, active: false }));
    liftSpring.animateTo(0);
    springX.animateTo(0, { velocity: vx });
    springY.animateTo(0, { velocity: vy });
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!topCard) {
      if (e.key === 'Enter' || e.key === ' ' || e.key.toLowerCase() === 'r') {
        e.preventDefault();
        rewind();
      }
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      dismiss('right');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      dismiss('left');
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      rewind();
    }
  };

  // Cubic Hermite travel starts at the measured speed and coasts out of view.
  const t = progress;
  const seconds = t * (flight?.duration ?? 0);
  const x = drag.x + (flight
    ? flight.vx * seconds * (1 - t) ** 2 + flight.sign * flight.distance * t * t * (2 - t)
    : 0);
  const y = drag.y + (flight
    ? flight.vy * seconds * (1 - t / 2) + 780 * seconds ** 2 - 460 * t * t * (1 - t)
    : 0);
  const rotation = reduced ? 0 : 17 * Math.tanh(drag.x * drag.grabBias / 180)
    + (flight ? flight.sign * (drag.grabBias * 24 + 6) * t : 0);
  const dragProgress = reduced ? 0 : Math.min(1, Math.abs(x) / 140 + t);
  const keepOpacity = x > 18 ? Math.min(1, (x - 18) / 90) : 0;
  const passOpacity = x < -18 ? Math.min(1, (-x - 18) / 90) : 0;
  const visible = remaining.slice(0, 4);

  return (
    <div
      className={cx(styles.stackScene, className)}
      onKeyDown={onKeyDown}
    >
      <div
        className={styles.stackStage}
        role="region"
        aria-label="Swipeable card stack. Use left and right arrow keys or the buttons below."
        tabIndex={0}
      >
        {visible.length === 0 ? (
          <div
            className={cx(styles.stackCard, styles.matMilk)}
            style={{
              background: 'var(--mx-color-surface-subtle)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              padding: 32,
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 32, fontWeight: 750, letterSpacing: '-0.04em' }}>
              Deck complete
            </div>
            <p style={{ margin: 0, maxWidth: '28ch', color: 'var(--mx-color-text-muted)', fontSize: 15 }}>
              Every card explored. Deal the stack again to replay the tactile physics.
            </p>
            <button type="button" className={styles.stackActionBtn} data-tone="keep" onClick={rewind}>
              Deal again
            </button>
          </div>
        ) : (
          visible
            .slice()
            .reverse()
            .map((card, revIdx) => {
              const depth = visible.length - 1 - revIdx;
              const isTop = depth === 0;
              const isFlying = isTop && !!flight;
              const blend = (values: number[]) =>
                (values[depth] ?? 0) * (1 - dragProgress) + (values[depth - 1] ?? 0) * dragProgress;
              const lift = depth - dragProgress;
              const scale = isTop
                ? 1 + (reduced ? 0 : liftAmount * 0.025 - t * 0.06)
                : 1 - lift * 0.052;
              const yOffset = isTop ? y : lift * 14;
              const xOffset = isTop ? x : blend(REST_OFFSETS_X);
              const rot = isTop ? rotation : blend(REST_ROTATIONS);
              const transform = `translate3d(${xOffset}px, ${yOffset}px, 0) rotate(${rot}deg) scale(${scale})`;

              return (
                <div
                  key={card.id}
                  data-top={isTop ? 'true' : undefined}
                  data-dragging={isTop && drag.active ? 'true' : undefined}
                  onPointerDown={isTop ? onPointerDown : undefined}
                  onPointerMove={isTop ? onPointerMove : undefined}
                  onPointerUp={isTop ? onPointerUp : undefined}
                  onPointerCancel={isTop ? onPointerUp : undefined}
                  onLostPointerCapture={isTop ? onPointerUp : undefined}
                  onDragStart={(e) => e.preventDefault()}
                  className={styles.stackCard}
                  style={{
                    zIndex: 10 - depth,
                    transform,
                    opacity: isFlying ? Math.min(1, (1 - t) * 2) : 1,
                    transition: 'none',
                  }}
                >
                  {isTop && keepOpacity > 0.02 && (
                    <div
                      className={cx(styles.stackStamp, styles.stackStampRight)}
                      style={{ opacity: keepOpacity, transform: `rotate(-10deg) scale(${0.86 + keepOpacity * 0.18})` }}
                    >
                      {keepLabel}
                    </div>
                  )}
                  {isTop && passOpacity > 0.02 && (
                    <div
                      className={cx(styles.stackStamp, styles.stackStampLeft)}
                      style={{ opacity: passOpacity, transform: `rotate(10deg) scale(${0.86 + passOpacity * 0.18})` }}
                    >
                      {passLabel}
                    </div>
                  )}
                  {card.render({ isTop, dragging: isTop && drag.active })}
                </div>
              );
            })
        )}
      </div>

      {/* Accessible non-gesture controls */}
      <div className={styles.stackControls} role="group" aria-label="Card deck actions">
        <button
          type="button"
          className={styles.stackActionBtn}
          data-tone="pass"
          disabled={!topCard || Boolean(flight)}
          onClick={() => dismiss('left')}
        >
          {passLabel}
        </button>
        <button
          type="button"
          className={styles.stackActionBtn}
          data-tone="rewind"
          data-circle=""
          aria-label="Rewind deck"
          title="Rewind deck"
          onClick={rewind}
        >
          &#8634;
        </button>
        <button
          type="button"
          className={styles.stackActionBtn}
          data-tone="keep"
          disabled={!topCard || Boolean(flight)}
          onClick={() => dismiss('right')}
        >
          {keepLabel}
        </button>
      </div>
    </div>
  );
}
