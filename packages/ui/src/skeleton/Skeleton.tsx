import { cx } from '../utils/refs';
import styles from './Skeleton.module.css';

export interface SkeletonProps extends React.ComponentProps<'span'> {
  width?: number | string;
  height?: number | string;
  shape?: 'rounded' | 'pill' | 'circle';
}

export function Skeleton({
  width = '100%',
  height = 16,
  shape = 'rounded',
  style,
  className,
  ...rest
}: SkeletonProps) {
  return (
    <span
      {...rest}
      aria-hidden="true"
      data-shape={shape}
      className={cx(styles.skeleton, className)}
      style={{ width, height, ...style }}
    />
  );
}
