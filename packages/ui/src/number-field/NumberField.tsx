import { NumberField as BaseNumber } from '@base-ui/react/number-field';
import { cx } from '../utils/refs';
import styles from './NumberField.module.css';

function MinusIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M3.5 8h9" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M8 3.5v9M3.5 8h9" />
    </svg>
  );
}

export interface NumberFieldProps extends Omit<BaseNumber.Root.Props, 'className'> {
  'aria-label'?: string;
  className?: string;
}

export function NumberField({ 'aria-label': ariaLabel = 'Quantity', className, ...rest }: NumberFieldProps) {
  return (
    <BaseNumber.Root {...rest} className={cx(className)}>
      <BaseNumber.Group className={styles.group}>
        <BaseNumber.Decrement aria-label={`Decrease ${ariaLabel}`} className={styles.btn}>
          <MinusIcon />
        </BaseNumber.Decrement>
        <BaseNumber.Input aria-label={ariaLabel} className={styles.input} />
        <BaseNumber.Increment aria-label={`Increase ${ariaLabel}`} className={styles.btn}>
          <PlusIcon />
        </BaseNumber.Increment>
      </BaseNumber.Group>
    </BaseNumber.Root>
  );
}
