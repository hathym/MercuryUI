import * as React from 'react';
import { cx } from '../utils/refs';
import styles from './Primitives.module.css';

/* ── Text ── */
export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'p' | 'span' | 'div' | 'label' | 'code' | 'small';
  variant?: 'body' | 'label' | 'caption' | 'mono' | 'numeric';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  tone?: 'primary' | 'secondary' | 'muted' | 'subtle' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
  truncate?: boolean;
}

export function Text({
  as: Tag = 'p',
  variant = 'body',
  size,
  weight,
  tone,
  truncate,
  className,
  ...rest
}: TextProps) {
  return (
    <Tag
      {...rest}
      data-variant={variant}
      data-size={size}
      data-weight={weight}
      data-tone={tone}
      data-truncate={truncate ? '' : undefined}
      className={cx(styles.text, className)}
    />
  );
}

/* ── Heading ── */
export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: 'display' | 'heading' | 'title' | 'md' | 'sm';
}

export function Heading({
  level = 2,
  size,
  className,
  ...rest
}: HeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  const resolvedSize =
    size ?? (level === 1 ? 'display' : level === 2 ? 'heading' : level === 3 ? 'title' : 'md');
  return <Tag {...rest} data-size={resolvedSize} className={cx(styles.heading, className)} />;
}

/* ── Link ── */
export interface LinkProps extends React.ComponentProps<'a'> {
  variant?: 'default' | 'subtle';
  underline?: 'hover' | 'always';
  external?: boolean;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = 'default', underline = 'hover', external, className, target, rel, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      {...rest}
      target={external ? target ?? '_blank' : target}
      rel={external ? rel ?? 'noopener noreferrer' : rel}
      data-variant={variant}
      data-underline={underline}
      className={cx(styles.link, className)}
    />
  );
});

/* ── Icon ── */
export interface IconProps extends React.ComponentProps<'span'> {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
}

export function Icon({ size = 'md', label, className, children, ...rest }: IconProps) {
  return (
    <span
      {...rest}
      data-size={size}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx(styles.icon, className)}
    >
      {children}
    </span>
  );
}

/* ── VisuallyHidden ── */
export function VisuallyHidden({
  className,
  ...rest
}: React.ComponentProps<'span'>) {
  return <span {...rest} className={cx(styles.visuallyHidden, className)} />;
}

/* ── Divider ── */
export interface DividerProps extends React.ComponentProps<'div'> {
  orientation?: 'horizontal' | 'vertical';
  label?: React.ReactNode;
  inset?: boolean;
}

export function Divider({
  orientation = 'horizontal',
  label,
  inset,
  className,
  ...rest
}: DividerProps) {
  return (
    <div
      {...rest}
      role="separator"
      aria-orientation={orientation}
      data-orientation={orientation}
      data-labeled={label ? '' : undefined}
      data-inset={inset ? '' : undefined}
      className={cx(styles.divider, className)}
    >
      {label}
    </div>
  );
}

/* ── StatusDot ── */
export interface StatusDotProps extends React.ComponentProps<'span'> {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
  label?: React.ReactNode;
}

export function StatusDot({
  tone = 'success',
  label,
  className,
  ...rest
}: StatusDotProps) {
  if (!label) {
    return (
      <span
        {...rest}
        data-tone={tone}
        className={cx(styles.statusDot, className)}
      />
    );
  }
  return (
    <span {...rest} className={cx(styles.statusWrap, className)}>
      <span
        data-tone={tone}
        className={styles.statusDot}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}

/* ── Tag ── */
export interface TagProps extends React.ComponentProps<'span'> {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
}

export function Tag({
  tone = 'neutral',
  size = 'md',
  icon,
  onRemove,
  removeLabel = 'Remove tag',
  className,
  children,
  ...rest
}: TagProps) {
  return (
    <span {...rest} data-tone={tone} data-size={size} className={cx(styles.tag, className)}>
      {icon}
      <span>{children}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          className={styles.tagRemove}
        >
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l6 6M9 3l-6 6" />
          </svg>
        </button>
      )}
    </span>
  );
}

/* ── Spinner ── */
export interface SpinnerProps extends React.ComponentProps<'span'> {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'accent' | 'muted';
  label?: string;
}

export function Spinner({
  size = 'md',
  tone = 'default',
  label = 'Loading',
  className,
  ...rest
}: SpinnerProps) {
  return (
    <span
      {...rest}
      role="status"
      aria-label={label}
      data-size={size}
      data-tone={tone}
      className={cx(styles.spinner, className)}
    />
  );
}

/* ── CircularProgress ── */
export interface CircularProgressProps extends React.ComponentProps<'div'> {
  /** 0 to 100. Omit for indeterminate mode. */
  value?: number;
  size?: number;
  thickness?: number;
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
  showValue?: boolean;
  label?: string;
}

export function CircularProgress({
  value,
  size = 44,
  thickness = 4,
  tone = 'accent',
  showValue = false,
  label = 'Progress',
  className,
  ...rest
}: CircularProgressProps) {
  const indeterminate = value === undefined;
  const clamped = indeterminate ? 28 : Math.max(0, Math.min(100, value));
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);

  return (
    <div
      {...rest}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : Math.round(clamped)}
      data-tone={tone}
      className={cx(styles.circular, className)}
      style={{ width: size, height: size, ...rest.style }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={thickness} className={styles.circularTrack} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={thickness}
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          data-indeterminate={indeterminate ? '' : undefined}
          className={styles.circularBar}
        />
      </svg>
      {showValue && !indeterminate && (
        <span className={styles.circularLabel}>{Math.round(clamped)}%</span>
      )}
    </div>
  );
}

/* ── AvatarGroup ── */
export interface AvatarGroupProps extends React.ComponentProps<'div'> {
  max?: number;
}

export function AvatarGroup({ max, className, children, ...rest }: AvatarGroupProps) {
  const items = React.Children.toArray(children);
  const visible = max !== undefined && items.length > max ? items.slice(0, max) : items;
  const overflow = max !== undefined && items.length > max ? items.length - max : 0;

  return (
    <div {...rest} role="group" className={cx(styles.avatarGroup, className)}>
      {visible}
      {overflow > 0 && (
        <span className={styles.avatarOverflow} aria-label={`${overflow} more`}>
          +{overflow}
        </span>
      )}
    </div>
  );
}

export const RadialProgress = CircularProgress;
