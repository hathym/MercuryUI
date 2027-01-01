import { createVelocityTracker, type VelocityTracker } from '../motion/physics';
import * as React from 'react';
import { useResolvedMotion } from '../motion/MotionProvider';
import { rubberBand } from '../motion/spring';
import { useSpringAnimation } from '../motion/useSpring';
import styles from './DynamicIsland.module.css';

export type DynamicIslandState = 'idle' | 'loading' | 'success' | 'expanded';

export interface DynamicIslandProps {
  state: DynamicIslandState;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  /** When provided, set state to expanded in response to opening. */
  onExpandedChange?: (expanded: boolean) => void;
  /** A second activity that joins the main surface when it opens. */
  secondary?: { label: string; icon: React.ReactNode; onClick?: () => void };
}

const clamp = (x: number) => Math.min(1, Math.max(0, x));

function useAxis(target: number, response = .46) {
  const [value, set] = React.useState(target);
  const spring = useSpringAnimation(set, { response, dampingRatio: .86 });
  const initial = React.useRef(true);
  const reduced = useResolvedMotion() === 'reduced';
  React.useLayoutEffect(() => {
    if (initial.current || reduced) {
      initial.current = false;
      spring.setImmediate(target);
    }
    else if (spring.stateRef.current.target !== target) spring.animateTo(target);
  }, [target, reduced, spring.animateTo, spring.setImmediate, spring.stateRef]);
  return { value, ...spring };
}

// Join the two curved edges with tangent arcs. The waist closes before
// the satellite reaches its final position, in either direction.
function bridge(edge: number, gap: number, y: number) {
  const t = clamp(1 - gap / 10);
  const a = 1.12 * t;
  const dx = 22 * (1 - Math.cos(a));
  const dy = 22 * Math.sin(a);
  const left = edge - dx, right = edge + gap + dx;
  const mid = edge + gap / 2;
  const neck = (14 + Math.max(0, -gap) * .24) * t * t;
  const handle = (right - left) * .24;
  const rise = Math.min(dy - neck, handle * Math.cos(a) / Math.sin(a));
  return [1, -1].map((s, i) =>
    (i ? 'L' : 'M') + left + ' ' + (y + s * dy) +
    ' C' + (left + handle) + ' ' + (y + s * (dy - rise)) + ' ' +
    (mid - handle) + ' ' + (y + s * neck) + ' ' + mid + ' ' + (y + s * neck) +
    ' S' + (right - handle) + ' ' + (y + s * (dy - rise)) + ' ' + right + ' ' + (y + s * dy) +
    ' L' + (right + 3) + ' ' + (y + s * dy) + ' V' + y + ' H' + (left - 3) + ' Z'
  ).join(' ');
}

// Keep outgoing labels in the same coordinate system until their springs rest.
// A clock tick within one state updates in place.
function Labels({ state, title, subtitle, progress }: Pick<DynamicIslandProps, 'state' | 'title' | 'subtitle'> & { progress: number }) {
  const previousRef = React.useRef({ state, title, subtitle });
  const [outgoing, retire] = React.useState<typeof previousRef.current>();
  const alpha = useAxis(1, .34);
  const reduced = useResolvedMotion() === 'reduced';
  React.useLayoutEffect(() => {
    const previous = previousRef.current;
    if (previous.state !== state && !reduced &&
        (previous.title !== title || previous.subtitle !== subtitle)) {
      retire(previous);
      alpha.setImmediate(0);
      alpha.animateTo(1, { onComplete: () => retire(undefined) });
    }
    previousRef.current = { state, title, subtitle };
  }, [state, title, subtitle, reduced, alpha.setImmediate, alpha.animateTo]);

  const part = clamp(alpha.value);
  return <>
    {outgoing && part < 1 && <span aria-hidden="true" className={styles.departing}
      style={{ opacity: 1 - part, transform: 'scale(' + (1 - .12 * part) + ')' }}>
      {outgoing.title}<span className={styles.sub}>{outgoing.subtitle}</span>
    </span>}
    <span className={styles.title} aria-live="polite" style={{ opacity: part,
      transform: 'scale(' + (.9 + part * .1 + progress * .095) + ')' }}>{title}</span>
    {subtitle != null && <span className={styles.sub} style={{ opacity: part }}>{subtitle}</span>}
  </>;
}

export function DynamicIsland({
  state, title, subtitle, actions, secondary, onClick, className, onExpandedChange,
}: DynamicIslandProps) {
  const mode = useResolvedMotion();
  const expanded = state === 'expanded';
  const [local, setLocal] = React.useState<boolean>();
  const controlled = !!onExpandedChange;
  const open = controlled ? expanded : onClick ? expanded : local ?? expanded;
  React.useLayoutEffect(() => setLocal(undefined), [state]);
  const change = (next: boolean) => {
    if (controlled) onExpandedChange(next);
    else if (onClick) { if (next !== open) onClick(); }
    else setLocal(next);
  };
  const host = React.useRef<HTMLDivElement>(null);
  const control = React.useRef<HTMLButtonElement>(null);
  const detail = React.useRef<HTMLDivElement>(null);
  const copy = React.useRef<HTMLSpanElement>(null);
  const [size, measure] = React.useState({ room: 350, compact: 200, extra: 0 });
  React.useLayoutEffect(() => {
    const update = () => {
      if (!host.current || !copy.current || !detail.current) return;
      const measuredRoom = host.current.clientWidth;
      const labels = Array.from(copy.current.children).filter(el => !el.hasAttribute('aria-hidden'));
      const compact = Math.max(144, labels.reduce((sum, el) => sum + el.scrollWidth,
        71 + (labels.length - 1) * 18));
      const extra = detail.current.offsetHeight;
      measure(old => {
        const room = measuredRoom > 0 ? measuredRoom : old.room;
        return old.room === room && old.compact === compact && old.extra === extra
          ? old : { room, compact, extra };
      });
    };
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    for (const ref of [host, detail, copy]) if (ref.current) observer?.observe(ref.current);
    const mutations = new MutationObserver(update);
    if (copy.current) mutations.observe(copy.current, { childList: true, characterData: true, subtree: true });
    update();
    return () => { observer?.disconnect(); mutations.disconnect(); };
  }, []);
  const last = React.useRef(secondary);
  React.useLayoutEffect(() => { if (secondary) last.current = secondary }, [secondary]);
  const unfold = useAxis(+open);
  const p = clamp(unfold.value);
  const presence = clamp(useAxis(+!!secondary).value);
  const activity = secondary ?? (presence > 0 ? last.current : undefined);
  const split = presence * (1 - p);
  const [pressed, press] = React.useState(false);
  const pressure = useAxis(+pressed, .18).value;
  const compact = useAxis(Math.max(0, Math.min(size.compact, size.room - 56 * presence))).value;
  const extra = useAxis(size.extra).value;
  const full = Math.min(350, size.room);
  const width = Math.max(0, Math.min(size.room - 56 * split,
    compact + (full - compact) * unfold.value));
  const height = Math.max(42, 48 + (20 + extra) * unfold.value);
  const radius = 24 + 11 * p;
  const gap = 62 * split - 50;
  const x = width + gap + 22;
  const y = 24 + 10 * p;
  const reveal = clamp((p - .23) / .77);
  const drag = React.useRef<{ id: number; start: number; origin: number; moved: boolean; last: number; tracker: VelocityTracker } | null>(null);
  const suppress = React.useRef(false);

  function release(e: React.PointerEvent, cancel = false) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    press(false);
    if (!d.moved) return;
    suppress.current = true;
    const velocity = cancel ? 0 : Math.max(-3, Math.min(3, d.tracker.getVelocity(e.timeStamp)));
    const next = cancel ? open : d.last + velocity * .12 > .5;
    if (next !== open) change(next);
    unfold.animateTo(+(controlled || onClick ? open : next), { velocity });
  }

  return (
    <div ref={host} className={[styles.host, className].filter(Boolean).join(' ')}
      data-motion={mode} onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          e.stopPropagation();
          control.current?.focus();
          change(false);
        }
      }}>
      <div className={styles.body} style={{
        width, height, marginRight: 56 * split,
        transform: 'scale(' + (1 - pressure * .032) + ',' + (1 - pressure * .052) + ')',
      }}>
        <svg aria-hidden="true" className={styles.skin} width={width + 56 * split} height={height}>
          <rect width={width} height={height} rx={radius} />
          {presence > 0 && <>
            <circle cx={x} cy={y} r={22} />
            {mode === 'liquid' && gap > -17 && gap < 10 && <path d={bridge(width, gap, y)} />}
          </>}
        </svg>
        <div className={styles.clip} style={{ borderRadius: radius }}>
          <button type="button" ref={control} className={styles.trigger} aria-expanded={open}
            style={{ height: 2 * y, paddingRight: 17 + Math.max(0, 52 - 62 * split) * presence }}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0) return;
              suppress.current = false;
              press(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              const tracker = createVelocityTracker();
              tracker.reset(p, e.timeStamp);
              drag.current = { id: e.pointerId, start: e.clientY, origin: p, moved: false,
                last: p, tracker };
            }}
            onPointerMove={e => {
              const d = drag.current;
              if (!d || d.id !== e.pointerId) return;
              const delta = e.clientY - d.start;
              if (!d.moved && Math.abs(delta) < 5) return;
              d.moved = true;
              const raw = d.origin + delta / Math.max(72, size.extra + 20);
              const value = clamp(raw) + rubberBand(raw - clamp(raw), .13);
              d.tracker.push(value, e.timeStamp);
              d.last = value;
              if (mode !== 'reduced') unfold.setImmediate(value);
            }}
            onPointerUp={e => release(e)} onPointerCancel={e => release(e, true)}
            onLostPointerCapture={e => release(e, true)}
            onClick={e => {
              if (e.detail && suppress.current) return;
              if (controlled) {
                change(!open);
                onClick?.();
              } else if (onClick) {
                onClick();
              } else {
                change(!open);
              }
            }}>
            <span aria-hidden="true" className={styles.mark} data-state={state}>
              {state === 'success' ? '✓' : state === 'loading' ? null :
                [7, 15, 21, 12, 6].map((h,i) => <i key={i} style={{ height: h }} />)}
            </span>
            <span ref={copy} className={styles.copy} aria-live="off">
              <Labels state={state} title={title} subtitle={subtitle} progress={p} />
            </span>
          </button>
          <div ref={detail} className={styles.detail} inert={!open} aria-hidden={!open}
            style={{ width: full, opacity: reveal, transform: 'scale(' + (.8 + .2 * reveal) + ')' }}>
            {actions}
          </div>
        </div>
        {activity && <button type="button" className={styles.activity} aria-label={activity.label}
          inert={!secondary} aria-hidden={!secondary} onClick={() => activity.onClick ? activity.onClick() : change(!open)}
          style={{ left: x - 22, top: y - 22, opacity: clamp((presence - .48) * 2), transform: 'scale(' + (.6 + .4 * presence) + ')' }}>
          {activity.icon}
        </button>}
      </div>
    </div>
  );
}
