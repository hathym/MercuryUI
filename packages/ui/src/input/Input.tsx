import * as React from 'react';
import { Field as BaseField } from '@base-ui/react/field';
import { Input as BaseInput } from '@base-ui/react/input';
import type { ExpressionLevel } from '../theme/Theme';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Input.module.css';

export interface InputProps extends Omit<BaseInput.Props, 'className'> {
  shape?: 'rounded' | 'pill';
  /** Animated floating/lifting label integrated into the tactile field. */
  label?: string;
  /** Natural clear button that emerges when the input has content. */
  clearable?: boolean;
  onClear?: () => void;
  /** Kinetic character counter (uses `maxLength` when provided). */
  showCount?: boolean;
  /** Friendly contextual validation state. */
  status?: 'default' | 'error' | 'success' | 'warning';
  /** Contextual validation or helper copy below the field. */
  hint?: string;
  /** Component-level expression override (essential | expressive | experimental). */
  expression?: ExpressionLevel;
  className?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    shape = 'rounded',
    label,
    clearable = false,
    onClear,
    showCount = false,
    status = 'default',
    hint,
    expression,
    className,
    value,
    defaultValue,
    onChange,
    onFocus,
    onBlur,
    maxLength,
    id: idProp,
    placeholder,
    ...rest
  },
  ref,
) {
  const autoId = React.useId();
  const inputId = idProp ?? autoId;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const mergedRef = useMergedRefs(ref, inputRef);

  const isEnhanced = Boolean(label || clearable || showCount || hint || status !== 'default');
  const isControlled = value !== undefined;
  const [innerLen, setInnerLen] = React.useState(() => String(defaultValue ?? '').length);
  const [focused, setFocused] = React.useState(false);

  const charCount = isControlled ? String(value ?? '').length : innerLen;
  const hasValue = charCount > 0;

  if (!isEnhanced) {
    return (
      <BaseInput
        {...rest}
        id={idProp}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        ref={mergedRef}
        data-shape={shape}
        data-expression={expression}
        className={cx(styles.input, className)}
      />
    );
  }

  const nearLimit = Boolean(maxLength && charCount >= maxLength * 0.85);
  const atLimit = Boolean(maxLength && charCount >= maxLength);

  const handleClear = () => {
    if (!isControlled && inputRef.current) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        'value',
      )?.set;
      nativeSetter?.call(inputRef.current, '');
      inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      setInnerLen(0);
    }
    onClear?.();
    inputRef.current?.focus();
  };

  return (
    <div
      className={cx(styles.enhancedWrap, className)}
      data-focused={focused ? '' : undefined}
      data-filled={hasValue ? '' : undefined}
      data-status={status}
      data-shape={shape}
      data-expression={expression}
    >
      <div className={styles.box}>
        {label && (
          <label htmlFor={inputId} className={styles.floatingLabel}>
            {label}
          </label>
        )}
        <BaseInput
          {...rest}
          id={inputId}
          ref={mergedRef}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          placeholder={label && !focused ? '' : placeholder}
          aria-invalid={status === 'error' || undefined}
          data-invalid={status === 'error' ? '' : undefined}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          onChange={(e) => {
            if (!isControlled) setInnerLen(e.currentTarget.value.length);
            onChange?.(e);
          }}
          className={cx(styles.bareInput, label && styles.bareWithLabel)}
        />
        {clearable && (
          <button
            type="button"
            aria-label="Clear input"
            tabIndex={hasValue ? 0 : -1}
            data-visible={hasValue ? '' : undefined}
            onClick={handleClear}
            className={styles.clearBtn}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
              <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
            </svg>
          </button>
        )}
      </div>

      {(hint || showCount) && (
        <div className={styles.metaRow}>
          <span className={styles.hint} data-status={status}>
            {hint}
          </span>
          {showCount && (
            <span
              key={charCount}
              className={styles.counter}
              data-near={nearLimit ? '' : undefined}
              data-at={atLimit ? '' : undefined}
              aria-live="polite"
            >
              {maxLength ? `${charCount}/${maxLength}` : charCount}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

export const Field = {
  Root({ className, ...rest }: Omit<BaseField.Root.Props, 'className'> & { className?: string }) {
    return <BaseField.Root {...rest} className={cx(styles.field, className)} />;
  },
  Label({ className, ...rest }: Omit<BaseField.Label.Props, 'className'> & { className?: string }) {
    return <BaseField.Label {...rest} className={cx(styles.label, className)} />;
  },
  Description({
    className,
    ...rest
  }: Omit<BaseField.Description.Props, 'className'> & { className?: string }) {
    return <BaseField.Description {...rest} className={cx(styles.description, className)} />;
  },
  Error({ className, ...rest }: Omit<BaseField.Error.Props, 'className'> & { className?: string }) {
    return <BaseField.Error {...rest} className={cx(styles.error, className)} />;
  },
  Control: Input,
};
