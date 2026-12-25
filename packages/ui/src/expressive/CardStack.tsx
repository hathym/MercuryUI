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
  const [drag, setDrag] = React.useState({ x: 0, y: 0, active: false, grabBias: 1 });
  const [flying, setFlying] = React.useState<{ id: string; x: number; y: number; rot: number } | null>(null);
  const pointerRef = React.useRef<{
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    vx: number;
    vy: number;
    grabBias: number;
  } | null>(null);

  const springX = useSpringAnimation((x) => setDrag((d) => ({ ...d, x })), MOTION_SPRINGS.throw);
  const springY = useSpringAnimation((y) => setDrag((d) => ({ ...d, y })), MOTION_SPRINGS.throw);

  const remaining = cards.slice(index);
  const topCard = remaining[0];

  const dismiss = React.useCallback(
    (dir: 'left' | 'right', vx = 0, vy = 0) => {
      if (!topCard) return;
      const targetX = dir === 'right' ? 560 : -560;
      const targetY = vy * 0.15 - 24;
      setFlying({
        id: topCard.id,
        x: targetX + vx * 0.08,
        y: targetY,
        rot: dir === 'right' ? 22 : -22,
      });
      onSwipe?.(topCard, dir);

      window.setTimeout(() => {
        setFlying(null);
        springX.setImmediate(0);
        springY.setImmediate(0);
        setDrag({ x: 0, y: 0, active: false, grabBias: 1 });
        setIndex((i) => i + 1);
      }, 220);
    },
    [onSwipe, springX, springY, topCard],
  );

  const rewind = React.useCallback(() => {
    setFlying(null);
    springX.setImmediate(0);
    springY.setImmediate(0);
    setDrag({ x: 0, y: 0, active: false, grabBias: 1 });
    setIndex(0);
    onReset?.();
  }, [onReset, springX, springY]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!topCard || flying) return;
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    if (e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / Math.max(1, rect.height);
    const grabBias = relY < 0.5 ? 1 : -0.75;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      vx: 0,
      vy: 0,
      grabBias,
    };
    setDrag({ x: 0, y: 0, active: true, grabBias });
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId) return;
    const now = performance.now();
    const dt = Math.max(0.008, (now - p.lastTime) / 1000);
    p.vx = p.vx * 0.5 + ((e.clientX - p.lastX) / dt) * 0.5;
    p.vy = p.vy * 0.5 + ((e.clientY - p.lastY) / dt) * 0.5;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.lastTime = now;

    const x = e.clientX - p.startX;
    const y = (e.clientY - p.startY) * 0.72;
    springX.setImmediate(x);
    springY.setImmediate(y);
    setDrag({ x, y, active: true, grabBias: p.grabBias });
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = pointerRef.current;
    if (!p || p.id !== e.pointerId) return;
    pointerRef.current = null;
    const x = e.clientX - p.startX;
    const shouldThrow = Math.abs(x) > 105 || Math.abs(p.vx) > 680;
    if (shouldThrow) {
      const dir = x + p.vx * 0.12 >= 0 ? 'right' : 'left';
      dismiss(dir, p.vx, p.vy);
    } else {
      setDrag((d) => ({ ...d, active: false }));
      springX.animateTo(0, { velocity: p.vx * 0.25 });
      springY.animateTo(0, { velocity: p.vy * 0.25 });
    }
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

  const dragProgress = Math.min(1, Math.abs(drag.x) / 140);
  const keepOpacity = drag.x > 18 ? Math.min(1, (drag.x - 18) / 90) : 0;
  const passOpacity = drag.x < -18 ? Math.min(1, (-drag.x - 18) / 90) : 0;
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
              const isFlying = flying?.id === card.id;

              const lift = Math.max(0, depth - dragProgress * 0.85);
              const scale = isTop
                ? drag.active
                  ? 1.025
                  : 1
                : Math.max(0.84, 1 - lift * 0.052);
              const yOffset = isTop ? drag.y : lift * 14;
              const xOffset = isTop
                ? drag.x
                : (REST_OFFSETS_X[depth] ?? 0) * (1 - dragProgress * 0.55);
              const rot = isTop
                ? (drag.x / 18) * drag.grabBias
                : (REST_ROTATIONS[depth] ?? 0) * (1 - dragProgress * 0.4);

              const transform = isFlying
                ? `translate3d(${flying.x}px, ${flying.y}px, 0) rotate(${flying.rot}deg) scale(0.95)`
                : `translate3d(${xOffset.toFixed(1)}px, ${yOffset.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

              return (
                <div
                  key={card.id}
                  data-top={isTop ? 'true' : undefined}
                  data-dragging={isTop && drag.active ? 'true' : undefined}
                  onPointerDown={isTop ? onPointerDown : undefined}
                  onPointerMove={isTop ? onPointerMove : undefined}
                  onPointerUp={isTop ? onPointerUp : undefined}
                  onPointerCancel={isTop ? onPointerUp : undefined}
                  className={styles.stackCard}
                  style={{
                    zIndex: 10 - depth,
                    transform,
                    opacity: isFlying ? 0 : 1,
                    transition:
                      isFlying
                        ? 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 210ms ease-out'
                        : isTop && drag.active
                          ? 'none'
                          : 'transform 420ms var(--mx-ease-bouncy)',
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
                      {passLabel} →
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
          disabled={!topCard || Boolean(flying)}
          onClick={() => dismiss('left')}
        >
          ← {passLabel}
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
          ↺
        </button>
        <button
          type="button"
          className={styles.stackActionBtn}
          data-tone="keep"
          disabled={!topCard || Boolean(flying)}
          onClick={() => dismiss('right')}
        >
          {keepLabel}
        </button>
      </div>
    </div>
  );
}
