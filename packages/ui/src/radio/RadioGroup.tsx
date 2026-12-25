import * as React from 'react';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { cx } from '../utils/refs';
import styles from './RadioGroup.module.css';

function Root({
  className,
  ...rest
}: Omit<BaseRadioGroup.Props, 'className'> & { className?: string }) {
  return <BaseRadioGroup {...rest} className={cx(styles.group, className)} />;
}

export interface RadioItemProps extends Omit<BaseRadio.Root.Props, 'className'> {
  children?: React.ReactNode;
  className?: string;
}

const Item = React.forwardRef<HTMLElement, RadioItemProps>(function Item(
  { children, className, ...rest },
  ref,
) {
  return (
    <label className={cx(styles.row, className)}>
      <BaseRadio.Root {...rest} ref={ref as never} className={styles.radio}>
        <svg viewBox="0 0 26 26" width="26" height="26" className={styles.svg} aria-hidden="true">
          <circle cx="13" cy="13" r="13" className={styles.outer} />
          <circle cx="13" cy="13" r="12.25" className={styles.ring} />
          <circle cx="13" cy="13" r="5" className={styles.innerDot} />
        </svg>
        <BaseRadio.Indicator className={styles.indicator} />
      </BaseRadio.Root>
      {children && <span className={styles.label}>{children}</span>}
    </label>
  );
});

export const RadioGroup = {
  Root,
  Item,
};
