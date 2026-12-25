import * as React from 'react';
import { PasswordFieldPreview as BasePassword } from '@base-ui/react/password-field';
import { cx } from '../utils/refs';
import styles from './PasswordField.module.css';

function EyeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 10s2.8-5 7.5-5 7.5 5 7.5 5-2.8 5-7.5 5-7.5-5-7.5-5z" />
      <circle cx="10" cy="10" r="2.2" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3l14 14" />
      <path d="M8.5 5.2A7 7 0 0 1 10 5c4.7 0 7.5 5 7.5 5a13 13 0 0 1-2.5 3.1M6 6.8A13 13 0 0 0 2.5 10S5.3 15 10 15c1.1 0 2.1-.2 3-.6" />
    </svg>
  );
}

export interface PasswordFieldProps extends Omit<BasePassword.Root.Props, 'children'>,
  Omit<BasePassword.Input.Props, 'id' | 'ref' | 'className' | 'children'> {
  /** Styles the group; native input attributes and handlers go to the input. */
  className?: string;
}

export const PasswordField = React.forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordField({
    id, disabled, revealed, defaultRevealed, onRevealedChange,
    placeholder = 'Enter password', className, ...inputProps
  }, ref) {
    return (
      <BasePassword.Root {...{ id, disabled, revealed, defaultRevealed, onRevealedChange }}>
        <BasePassword.Group className={cx(styles.group, className)}>
          <BasePassword.Input {...inputProps} ref={ref} placeholder={placeholder} className={styles.input} />
          <BasePassword.Toggle aria-label="Toggle password visibility" className={styles.toggle}>
            <BasePassword.ToggleIndicator match="off">
              <EyeIcon />
            </BasePassword.ToggleIndicator>
            <BasePassword.ToggleIndicator match="on">
              <EyeOffIcon />
            </BasePassword.ToggleIndicator>
          </BasePassword.Toggle>
        </BasePassword.Group>
      </BasePassword.Root>
    );
  },
);
