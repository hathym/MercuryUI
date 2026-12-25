import * as React from 'react';
import { cx } from '../utils/refs';
import styles from './Chip.module.css';

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
    </svg>
  );
}

export interface BadgeProps extends React.ComponentProps<'span'> {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
  variant?: 'soft' | 'solid' | 'outline';
  size?: 'sm' | 'md';
  dot?: boolean;
}

export function Badge({
  tone = 'neutral',
  variant = 'soft',
  size = 'md',
  dot,
  className,
  children,
  ...rest
}: BadgeProps) {
  if (dot && !children) {
    return <span {...rest} data-tone={tone} className={cx(styles.dot, className)} />;
  }
  return (
    <span
      {...rest}
      data-tone={tone}
      data-variant={variant}
      data-size={size}
      className={cx(styles.badge, className)}
    >
      {dot && <span data-tone={tone} className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}

export interface ChipProps extends Omit<React.ComponentProps<'button'>, 'onClick'> {
  selected?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  /** Accessible label for the remove button when the chip is also selectable via `onClick`. */
  removeLabel?: string;
}

export function Chip({
  selected,
  onClick,
  onRemove,
  removeLabel,
  className,
  children,
  ...rest
}: ChipProps) {
  const id = React.useId();

  if (onRemove) {
    if (onClick) {
      const labelId = `${id}-label`;
      const removeId = rest.id ? `${rest.id}-remove` : `${id}-remove`;
      const prefixId = `${id}-remove-prefix`;
      return (
        <span
          data-selected={selected ? '' : undefined}
          data-disabled={rest.disabled ? '' : undefined}
          className={cx(styles.chip, className)}
        >
          <button
            type="button"
            {...rest}
            aria-pressed={selected}
            onClick={onClick}
            className={styles.chipAction}
          >
            <span id={labelId}>{children}</span>
          </button>
          <button
            type="button"
            id={removeId}
            aria-label={removeLabel}
            aria-labelledby={removeLabel ? undefined : `${prefixId} ${labelId}`}
            disabled={rest.disabled}
            onClick={onRemove}
            className={styles.chipRemove}
          >
            {!removeLabel && (
              <span id={prefixId} className={styles.srOnly}>
                Remove
              </span>
            )}
            <CloseIcon />
          </button>
        </span>
      );
    }

    const buttonId = rest.id ?? `${id}-remove`;
    const prefixId = `${id}-remove-prefix`;
    const hasCustomLabel = Boolean(rest['aria-label'] || rest['aria-labelledby']);
    return (
      <span
        data-selected={selected ? '' : undefined}
        data-disabled={rest.disabled ? '' : undefined}
        className={cx(styles.chip, className)}
      >
        <span id={id}>{children}</span>
        <button
          type="button"
          {...rest}
          id={buttonId}
          aria-label={hasCustomLabel ? rest['aria-label'] : 'Remove'}
          aria-labelledby={
            hasCustomLabel ? rest['aria-labelledby'] : `${prefixId} ${id}`
          }
          onClick={onRemove}
          className={styles.chipRemove}
        >
          {!hasCustomLabel && (
            <span id={prefixId} className={styles.srOnly}>
              Remove
            </span>
          )}
          <CloseIcon />
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      {...rest}
      aria-pressed={selected}
      data-selected={selected ? '' : undefined}
      onClick={onClick}
      className={cx(styles.chip, className)}
    >
      {children}
    </button>
  );
}
