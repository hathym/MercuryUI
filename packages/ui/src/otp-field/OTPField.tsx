import { OTPField as BaseOTP } from '@base-ui/react/otp-field';
import { cx } from '../utils/refs';
import styles from './OTPField.module.css';

export interface OTPFieldProps extends Omit<BaseOTP.Root.Props, 'className' | 'length'> {
  length?: number;
  className?: string;
}

export function OTPField({ length = 6, className, ...rest }: OTPFieldProps) {
  return (
    <BaseOTP.Root {...rest} length={length} className={cx(styles.root, className)}>
      {Array.from({ length }, (_, index) => (
        <BaseOTP.Input
          key={index}
          className={styles.slot}
          aria-label={index === 0 ? undefined : `Digit ${index + 1} of ${length}`}
        />
      ))}
    </BaseOTP.Root>
  );
}
