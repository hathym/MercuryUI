import { Progress as BaseProgress } from '@base-ui/react/progress';
import { cx } from '../utils/refs';
import styles from './Progress.module.css';

export interface ProgressProps extends Omit<BaseProgress.Root.Props, 'className'> {
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function Progress({ label, showValue = true, className, ...rest }: ProgressProps) {
  return (
    <BaseProgress.Root {...rest} className={cx(styles.root, className)}>
      {label && <BaseProgress.Label className={styles.label}>{label}</BaseProgress.Label>}
      {showValue && rest.value !== null && (
        <BaseProgress.Value className={styles.value} />
      )}
      <BaseProgress.Track className={styles.track}>
        <BaseProgress.Indicator className={styles.indicator} />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
