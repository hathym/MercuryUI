import { Meter as BaseMeter } from '@base-ui/react/meter';
import { cx } from '../utils/refs';
import styles from './Meter.module.css';

export interface MeterProps extends Omit<BaseMeter.Root.Props, 'className'> {
  label?: string;
  showValue?: boolean;
  tone?: 'auto' | 'neutral' | 'accent' | 'danger';
  className?: string;
}

export function Meter({
  label,
  showValue = true,
  tone = 'auto',
  value,
  max = 100,
  className,
  ...rest
}: MeterProps) {
  const ratio = max > 0 ? value / max : 0;
  const resolvedTone = tone === 'auto' ? (ratio >= 0.85 ? 'danger' : 'accent') : tone;

  return (
    <BaseMeter.Root {...rest} value={value} max={max} className={cx(styles.root, className)}>
      {label && <BaseMeter.Label className={styles.label}>{label}</BaseMeter.Label>}
      {showValue && <BaseMeter.Value className={styles.value} />}
      <BaseMeter.Track className={styles.track}>
        <BaseMeter.Indicator data-tone={resolvedTone} className={styles.indicator} />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}
