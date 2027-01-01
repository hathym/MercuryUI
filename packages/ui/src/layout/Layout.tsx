import * as React from 'react';
import { projectInertia, createVelocityTracker, useTactilePress } from '../motion/physics';
import { rubberBand } from '../motion/spring';
import { useResolvedMotion } from '../motion/MotionProvider';
import type { ExpressionLevel } from '../theme/Theme';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Layout.module.css';

export type RadiusToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'pill';
export type ElevationLevel = 0 | 1 | 2 | 3 | 4 | 5;
export type CardSilhouette = 'soft' | 'editorial' | 'ticket' | 'asymmetric';

export type SurfaceTone =
  | 'canvas'
  | 'subtle'
  | 'surface'
  | 'raised'
  | 'float'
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

/* ── Surface ── */
export interface SurfaceProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'aside' | 'main' | 'header' | 'footer';
  tone?: SurfaceTone;
  elevation?: ElevationLevel;
  radius?: RadiusToken;
  padding?: number | string;
  interactive?: boolean;
  expression?: ExpressionLevel;
}

export function Surface({
  as: Tag = 'div',
  tone = 'surface',
  elevation = 1,
  radius = 'lg',
  padding,
  interactive,
  expression,
  className,
  style,
  ...rest
}: SurfaceProps) {
  return (
    <Tag
      {...rest}
      data-tone={tone}
      data-elevation={elevation}
      data-radius={radius}
      data-interactive={interactive ? '' : undefined}
      data-expression={expression}
      className={cx(styles.surface, (tone === 'ink' || tone === 'float') && 'mx-ink', className)}
      style={padding !== undefined ? { padding, ...style } : style}
    />
  );
}

/* ── Card ── */
export interface CardProps extends Omit<SurfaceProps, 'padding'> {
  /** Distinctive Mercury card silhouette. */
  silhouette?: CardSilhouette;
  /** Enable horizontal grab & swipe-to-dismiss physics. */
  dismissible?: boolean;
  onDismiss?: () => void;
  /** Visual stacked offset cue for overlapping deck compositions. */
  stackable?: boolean;
  ref?: React.Ref<HTMLDivElement>;
}

function CardRoot({
  tone = 'subtle',
  elevation = 1,
  radius = 'xl',
  silhouette = 'soft',
  interactive,
  dismissible = false,
  onDismiss,
  stackable = false,
  expression,
  className,
  style,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  ref,
  ...rest
}: CardProps) {
  const resolvedMotion = useResolvedMotion();
  const localRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRefs<HTMLDivElement>(ref, localRef);
  useTactilePress(interactive ? localRef : { current: null }, { maxTilt: 3.5, maxShift: 2, expression });

  const [dragX, setDragX] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);
  const dragRef = React.useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    x: number;
    moved: boolean;
    velocity: ReturnType<typeof createVelocityTracker>;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    x: 0,
    moved: false,
    velocity: createVelocityTracker(0.7),
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    onPointerDown?.(e);
    const d = dragRef.current;
    if (!dismissible || e.button !== 0 || d.active) return;
    d.active = true;
    d.pointerId = e.pointerId;
    d.startX = e.clientX;
    d.x = 0;
    d.moved = false;
    d.velocity.reset(0, e.timeStamp);
    setDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events.
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    onPointerMove?.(e);
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;
    const x = rubberBand(dx, 260, 0.72);
    d.x = x;
    d.velocity.push(x, e.timeStamp);
    setDragX(x);
  };

  const finishDrag = (e: React.PointerEvent<HTMLElement>, commit: boolean) => {
    const d = dragRef.current;
    if (!d.active || d.pointerId !== e.pointerId) return;
    d.active = false;
    setDragging(false);
    const vx = d.velocity.getVelocity(e.timeStamp);
    const projected = projectInertia(d.x, vx);
    d.x = 0;
    if (commit && d.moved && Math.abs(projected) > 100) {
      const dir = projected >= 0 ? 1 : -1;
      setDragX(dir * 420);
      setDismissed(true);
      window.setTimeout(() => onDismiss?.(), resolvedMotion === 'reduced' ? 40 : 260);
    } else {
      setDragX(0);
    }
  };

  const swipeStyle: React.CSSProperties | undefined = dismissible
    ? {
        transform: `translate3d(${dragX.toFixed(1)}px, 0, 0) rotate(${(dragX * 0.035).toFixed(2)}deg)`,
        opacity: dismissed ? 0 : Math.max(0.35, 1 - Math.abs(dragX) / 380),
        transition: dragging
          ? 'none'
          : 'transform 420ms var(--mx-ease-bouncy), opacity 240ms ease-out',
        cursor: dragging ? 'grabbing' : 'grab',
        touchAction: 'pan-y',
        ...style,
      }
    : style;

  return (
    <div
      ref={mergedRef}
      {...(rest as React.HTMLAttributes<HTMLDivElement>)}
      data-tone={tone}
      data-elevation={elevation}
      data-radius={radius}
      data-silhouette={silhouette}
      data-interactive={interactive ? '' : undefined}
      data-stackable={stackable ? '' : undefined}
      data-expression={expression}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => {
        onPointerUp?.(e);
        finishDrag(e, true);
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e);
        finishDrag(e, false);
      }}
      onLostPointerCapture={(e) => {
        onLostPointerCapture?.(e);
        finishDrag(e, false);
      }}
      className={cx(styles.surface, (tone === 'ink' || tone === 'float') && 'mx-ink', styles.card, className)}
      style={swipeStyle}
    />
  );
}

function CardHeader({ className, ...rest }: React.ComponentProps<'div'>) {
  return <div {...rest} className={cx(styles.cardHeader, className)} />;
}

function CardTitle({ className, ...rest }: React.ComponentProps<'h3'>) {
  return <h3 {...rest} className={cx(styles.cardTitle, className)} />;
}

function CardDescription({ className, ...rest }: React.ComponentProps<'p'>) {
  return <p {...rest} className={cx(styles.cardDescription, className)} />;
}

function CardBody({ className, ...rest }: React.ComponentProps<'div'>) {
  return <div {...rest} className={cx(styles.cardBody, className)} />;
}

function CardFooter({ className, ...rest }: React.ComponentProps<'div'>) {
  return <div {...rest} className={cx(styles.cardFooter, className)} />;
}

export const Card = Object.assign(CardRoot, {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Body: CardBody,
  Footer: CardFooter,
});

/* ── Stack ── */
export interface StackProps extends React.ComponentProps<'div'> {
  direction?: 'row' | 'column';
  gap?: number | string;
  align?: React.CSSProperties['alignItems'];
  justify?: React.CSSProperties['justifyContent'];
  wrap?: React.CSSProperties['flexWrap'];
}

export function Stack({
  direction = 'column',
  gap = 'var(--mx-space-3)',
  align,
  justify,
  wrap,
  className,
  style,
  ...rest
}: StackProps) {
  return (
    <div
      {...rest}
      className={cx(styles.stack, className)}
      style={{
        flexDirection: direction,
        gap,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap,
        ...style,
      }}
    />
  );
}

/* ── Grid ── */
export interface GridProps extends React.ComponentProps<'div'> {
  columns?: number | string;
  minColumnWidth?: string;
  gap?: number | string;
  align?: React.CSSProperties['alignItems'];
}

export function Grid({
  columns,
  minColumnWidth,
  gap = 'var(--mx-space-4)',
  align,
  className,
  style,
  ...rest
}: GridProps) {
  const gridTemplateColumns = minColumnWidth
    ? `repeat(auto-fit, minmax(min(${minColumnWidth}, 100%), 1fr))`
    : typeof columns === 'number'
      ? `repeat(${columns}, minmax(0, 1fr))`
      : columns;

  return (
    <div
      {...rest}
      className={cx(styles.grid, className)}
      style={{ gridTemplateColumns, gap, alignItems: align, ...style }}
    />
  );
}

/* ── Container ── */
export interface ContainerProps extends React.ComponentProps<'div'> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: number | string;
}

export function Container({
  size = 'lg',
  padding = '0 var(--mx-space-4)',
  className,
  style,
  ...rest
}: ContainerProps) {
  return (
    <div
      {...rest}
      data-size={size}
      className={cx(styles.container, className)}
      style={{ padding, ...style }}
    />
  );
}

/* ── AspectRatio ── */
export interface AspectRatioProps extends React.ComponentProps<'div'> {
  ratio?: number;
  radius?: RadiusToken;
}

export function AspectRatio({
  ratio = 16 / 9,
  radius = 'md',
  className,
  style,
  children,
  ...rest
}: AspectRatioProps) {
  return (
    <div
      {...rest}
      className={cx(styles.aspectRatio, className)}
      style={{
        aspectRatio: String(ratio),
        borderRadius: `var(--mx-radius-${radius})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
