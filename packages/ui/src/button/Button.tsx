import * as React from 'react';
import { Button as BaseButton } from '@base-ui/react/button';
import { useTactilePress } from '../motion/physics';
import type { ExpressionLevel } from '../theme/Theme';
import type { ExpressiveMaterial } from '../expressive/RollingPicker';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Button.module.css';

export type ButtonVariant =
  | 'neutral'
  | 'accent'
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'quiet';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'xs' | 'sm' | 'md' | 'lg' | 'pill';
export type ButtonShape = 'pill' | 'circle' | 'squircle' | 'asymmetric';
export type ButtonState = 'idle' | 'loading' | 'success' | 'error';

export interface ButtonProps extends Omit<BaseButton.Props, 'className'> {
  variant?: ButtonVariant;
  shape?: ButtonShape;
  size?: ButtonSize;
  radius?: ButtonRadius;
  loading?: boolean;
  /** Fluid interactive state machine: idle -> loading -> success. */
  status?: ButtonState;
  loadingLabel?: React.ReactNode;
  successLabel?: React.ReactNode;
  /** Full-surface Mercury material override (butter, pistachio, peach, bubblegum, periwinkle, tangerine, sky, sage, ink). */
  material?: ExpressiveMaterial;
  /** Component-level expression override (essential | expressive | experimental). */
  expression?: ExpressionLevel;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  ref?: React.Ref<HTMLButtonElement>;
}

function SuccessCheckIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={styles.successSvg}
      aria-hidden="true"
    >
      <path d="M3.8 9.4l3.4 3.4 7-7.4" pathLength={100} className={styles.successPath} />
    </svg>
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = 'neutral',
    shape = 'pill',
    size = 'md',
    radius,
    loading = false,
    status,
    loadingLabel,
    successLabel,
    material,
    expression,
    leftIcon,
    rightIcon,
    fullWidth = false,
    disabled,
    children,
    className,
    ref,
    ...rest
  } = props;

  const local = React.useRef<HTMLButtonElement>(null);
  const merged = useMergedRefs<HTMLButtonElement>(ref, local);
  useTactilePress(local, { maxTilt: 2, maxShift: 1.5, expression });

  const resolvedState: ButtonState = status ?? (loading ? 'loading' : 'idle');
  const normalizedVariant =
    variant === 'primary' ? 'accent' : variant === 'secondary' ? 'neutral' : variant;
  const isDisabled = Boolean(disabled || resolvedState === 'loading');

  return (
    <BaseButton
      data-variant={normalizedVariant}
      data-shape={shape}
      data-size={size}
      data-radius={radius}
      data-material={material}
      data-expression={expression}
      data-state={resolvedState}
      data-loading={resolvedState === 'loading' ? '' : undefined}
      data-full={fullWidth ? '' : undefined}
      aria-busy={resolvedState === 'loading' || undefined}
      disabled={isDisabled}
      {...rest}
      ref={merged}
      className={cx(styles.button, className)}
    >
      <span className={styles.content} key={resolvedState}>
        {resolvedState === 'loading' && (
          <>
            <span className={styles.spinner} aria-hidden="true" />
            {loadingLabel !== undefined ? (
              <span className={styles.label}>{loadingLabel}</span>
            ) : (
              children && <span className={styles.label}>{children}</span>
            )}
          </>
        )}
        {resolvedState === 'success' && (
          <>
            <SuccessCheckIcon />
            <span className={styles.label}>{successLabel ?? children ?? 'Done'}</span>
          </>
        )}
        {resolvedState === 'error' && (
          <>
            <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <circle cx="9" cy="9" r="6.5" />
              <path d="M9 5.8v3.6M9 12.2h.01" />
            </svg>
            <span className={styles.label}>{children ?? 'Retry'}</span>
          </>
        )}
        {resolvedState === 'idle' && (
          <>
            {leftIcon && <span className={styles.iconLead}>{leftIcon}</span>}
            {children !== undefined && children !== null && (
              <span className={styles.label}>{children}</span>
            )}
            {rightIcon && <span className={styles.iconTrail}>{rightIcon}</span>}
          </>
        )}
      </span>
    </BaseButton>
  );
}
