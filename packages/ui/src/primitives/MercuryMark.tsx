import * as React from 'react';
import { cx } from '../utils/refs';
import styles from './MercuryMark.module.css';

/**
 * Tangent-continuous merging-droplets mark on a 24×24 viewBox.
 * Flat, single-color, optically centered mark legible down to 14px.
 */
export const MERCURY_MARK_PATH =
  'M 15.35 14.45 C 15.24 11.35 16.16 10.66 17.92 10.26 A 3.50 3.50 0 1 0 13.74 6.08 C 13.34 7.84 12.65 8.76 9.55 8.65 A 6.00 6.00 0 1 0 15.35 14.45 Z';

export interface MercuryMarkProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  /** Enables a gentle fluid pulse/coalesce animation (respects reduced motion). */
  animated?: boolean;
  label?: string;
}

export function MercuryMark({
  size = 20,
  animated = false,
  label,
  className,
  ...rest
}: MercuryMarkProps) {
  return (
    <svg
      {...rest}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx(styles.mark, animated && styles.animated, className)}
    >
      {animated ? (
        <>
          <circle className={styles.dropMain} cx="9.6" cy="14.4" r="5.6" />
          <circle className={styles.dropSatellite} cx="16.6" cy="7.4" r="3.4" />
        </>
      ) : (
        <path d={MERCURY_MARK_PATH} />
      )}
    </svg>
  );
}
