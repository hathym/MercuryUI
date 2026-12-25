import * as React from 'react';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { useTactilePress } from '../motion/physics';
import type { ExpressionLevel } from '../theme/Theme';
import type { ExpressiveMaterial } from '../expressive/RollingPicker';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Checkbox.module.css';

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.8 9.4l3.5 3.4 6.9-7.4" pathLength={100} className={styles.checkPath} />
    </svg>
  );
}

export interface CheckboxProps extends Omit<BaseCheckbox.Root.Props, 'className'> {
  /** Optional Mercury material tint when checked. */
  material?: ExpressiveMaterial;
  /** Component-level expression override (essential | expressive | experimental). */
  expression?: ExpressionLevel;
  className?: string;
}

export const Checkbox = React.forwardRef<HTMLElement, CheckboxProps>(function Checkbox(
  { material, expression, className, ...rest },
  ref,
) {
  const localRef = React.useRef<HTMLElement>(null);
  const merged = useMergedRefs<HTMLElement>(ref, localRef);
  useTactilePress(localRef, { maxTilt: 8, maxShift: 2, expression });

  return (
    <BaseCheckbox.Root
      {...rest}
      data-material={material}
      data-expression={expression}
      ref={merged as never}
      className={cx(styles.root, className)}
    >
      <BaseCheckbox.Indicator className={styles.indicator}>
        <CheckIcon />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
});
