import * as React from 'react';
import { Checkbox } from '../checkbox/Checkbox';
import { Slider } from '../slider/Slider';
import { cx } from '../utils/refs';
import styles from './FormControls.module.css';

/* ── ValidationMessage ── */
export interface ValidationMessageProps extends React.ComponentProps<'p'> {
  tone?: 'danger' | 'warning' | 'success' | 'info';
}

export function ValidationMessage({
  tone = 'danger',
  className,
  children,
  ...rest
}: ValidationMessageProps) {
  if (!children) return null;
  return (
    <p
      {...rest}
      role={tone === 'danger' ? 'alert' : 'status'}
      data-tone={tone}
      className={cx(styles.validation, className)}
    >
      {children}
    </p>
  );
}

/* ── FormField ── */
export interface FormFieldProps extends React.ComponentProps<'div'> {
  label?: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  action?: React.ReactNode;
}

export function FormField({
  label,
  htmlFor,
  required,
  helperText,
  error,
  action,
  className,
  children,
  ...rest
}: FormFieldProps) {
  return (
    <div {...rest} className={cx(styles.formField, className)}>
      {(label || action) && (
        <div className={styles.fieldHeader}>
          {label && (
            <label htmlFor={htmlFor} className={styles.fieldLabel}>
              {label}
              {required && <span className={styles.required} aria-hidden="true">*</span>}
            </label>
          )}
          {action}
        </div>
      )}
      {children}
      {error ? (
        <ValidationMessage tone="danger">{error}</ValidationMessage>
      ) : helperText ? (
        <p className={styles.fieldHelper}>{helperText}</p>
      ) : null}
    </div>
  );
}

/* ── TextField ── */
export interface TextFieldProps extends Omit<React.ComponentProps<'input'>, 'size' | 'prefix'> {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  error?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  size?: 'sm' | 'md';
  pill?: boolean;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    id,
    label,
    helperText,
    error,
    prefix,
    suffix,
    clearable,
    onClear,
    size = 'md',
    pill = false,
    disabled,
    required,
    value,
    defaultValue,
    onChange,
    className,
    ...rest
  },
  ref,
) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(String(defaultValue ?? ''));
  const current = isControlled ? String(value ?? '') : inner;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInner(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (!isControlled) setInner('');
    onClear?.();
  };

  const control = (
    <div
      className={cx(styles.inputShell, className)}
      data-invalid={error ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-size={size}
      data-pill={pill ? '' : undefined}
    >
      {prefix && <span className={styles.addon}>{prefix}</span>}
      <input
        ref={ref}
        id={inputId}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : undefined}
        value={isControlled ? value : inner}
        onChange={handleChange}
        {...rest}
        className={styles.rawInput}
      />
      {clearable && current.length > 0 && !disabled && (
        <button type="button" onClick={handleClear} aria-label="Clear input" className={styles.clearBtn}>
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l6 6M9 3l-6 6" />
          </svg>
        </button>
      )}
      {suffix && <span className={styles.addon}>{suffix}</span>}
    </div>
  );

  if (!label && !helperText && !error) return control;
  return (
    <FormField label={label} htmlFor={inputId} required={required} helperText={helperText} error={error}>
      {control}
    </FormField>
  );
});

/* ── SearchField ── */
export interface SearchFieldProps extends Omit<TextFieldProps, 'type' | 'prefix'> {
  shortcut?: string;
  onSearch?: (value: string) => void;
}

export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { shortcut, onSearch, value, defaultValue, onChange, onClear, onKeyDown, pill = true, ...rest },
  ref,
) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(String(defaultValue ?? ''));
  const current = isControlled ? String(value ?? '') : inner;

  const handleClear = () => {
    if (!isControlled) setInner('');
    onClear?.();
    onSearch?.('');
  };

  return (
    <TextField
      ref={ref}
      type="search"
      pill={pill}
      clearable
      value={isControlled ? value : inner}
      onChange={(e) => {
        if (!isControlled) setInner(e.target.value);
        onChange?.(e);
        onSearch?.(e.target.value);
      }}
      onClear={handleClear}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === 'Escape' && current) {
          e.preventDefault();
          handleClear();
        }
      }}
      prefix={
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
          <circle cx="9" cy="9" r="5.5" />
          <path d="M13.5 13.5L17 17" />
        </svg>
      }
      suffix={shortcut && !current ? <kbd className={styles.kbdHint}>{shortcut}</kbd> : undefined}
      {...rest}
    />
  );
});

/* ── InputGroup ── */
export interface InputGroupProps extends Omit<React.ComponentProps<'input'>, 'prefix'> {
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  wrapperClassName?: string;
}

export const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(function InputGroup(
  { leading, trailing, wrapperClassName, className, ...rest },
  ref,
) {
  return (
    <div className={cx(styles.inputGroup, wrapperClassName)}>
      {leading && <span className={styles.inputGroupAddon}>{leading}</span>}
      <input ref={ref} {...rest} className={cx(styles.inputGroupField, className)} />
      {trailing && <span className={styles.inputGroupAddon}>{trailing}</span>}
    </div>
  );
});

/* ── PINInput ── */
export interface PINInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  mask?: boolean;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

export function PINInput({
  length = 4,
  value,
  defaultValue = '',
  onValueChange,
  onComplete,
  mask = true,
  disabled = false,
  'aria-label': ariaLabel = 'PIN code',
  className,
}: PINInputProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue.slice(0, length));
  const current = (isControlled ? value : inner).slice(0, length);
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);

  const update = (next: string) => {
    const clean = next.replace(/\D/g, '').slice(0, length);
    if (!isControlled) setInner(clean);
    onValueChange?.(clean);
    if (clean.length === length) onComplete?.(clean);
  };

  return (
    <div role="group" aria-label={ariaLabel} className={cx(styles.pinRow, className)}>
      {Array.from({ length }, (_, idx) => (
        <input
          key={idx}
          ref={(el) => { refs.current[idx] = el; }}
          type={mask ? 'password' : 'text'}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          disabled={disabled}
          aria-label={`Digit ${idx + 1} of ${length}`}
          value={current[idx] ?? ''}
          className={styles.pinCell}
          onChange={(e) => {
            const digit = e.target.value.replace(/\D/g, '').slice(-1);
            const chars = Array.from({ length }, (__, i) => current[i] ?? '');
            chars[idx] = digit;
            update(chars.join(''));
            if (digit && idx < length - 1) refs.current[idx + 1]?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Backspace' && !current[idx] && idx > 0) {
              refs.current[idx - 1]?.focus();
            } else if (e.key === 'ArrowLeft' && idx > 0) {
              refs.current[idx - 1]?.focus();
            } else if (e.key === 'ArrowRight' && idx < length - 1) {
              refs.current[idx + 1]?.focus();
            }
          }}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
            if (pasted) {
              e.preventDefault();
              update(pasted);
              refs.current[Math.min(pasted.length, length - 1)]?.focus();
            }
          }}
        />
      ))}
    </div>
  );
}

/* ── CheckboxGroup ── */
export interface CheckboxGroupOption {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  options: CheckboxGroupOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  orientation?: 'vertical' | 'horizontal';
  'aria-label'?: string;
  className?: string;
}

export function CheckboxGroup({
  options,
  value,
  defaultValue = [],
  onValueChange,
  orientation = 'vertical',
  'aria-label': ariaLabel,
  className,
}: CheckboxGroupProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const current = isControlled ? value : inner;

  const toggle = (val: string, checked: boolean) => {
    const next = checked ? [...current, val] : current.filter((v) => v !== val);
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-orientation={orientation}
      className={cx(styles.checkGroup, className)}
    >
      {options.map((opt) => (
        <label key={opt.value} className={styles.checkOption}>
          <Checkbox
            checked={current.includes(opt.value)}
            disabled={opt.disabled}
            onCheckedChange={(checked) => toggle(opt.value, Boolean(checked))}
          />
          <span>{opt.label}</span>
        </label>
      ))}
    </div>
  );
}

/* ── Toggle & ToggleGroup ── */
export interface ToggleProps extends Omit<React.ComponentProps<'button'>, 'onChange'> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { pressed, defaultPressed = false, onPressedChange, onClick, className, ...rest },
  ref,
) {
  const isControlled = pressed !== undefined;
  const [inner, setInner] = React.useState(defaultPressed);
  const isPressed = isControlled ? pressed : inner;

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={isPressed}
      {...rest}
      className={cx(styles.toggle, className)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        const next = !isPressed;
        if (!isControlled) setInner(next);
        onPressedChange?.(next);
      }}
    />
  );
});

export interface ToggleGroupItem {
  value: string;
  label: React.ReactNode;
  'aria-label'?: string;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  items: ToggleGroupItem[];
  multiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  'aria-label'?: string;
  className?: string;
}

export function ToggleGroup({
  items,
  multiple = false,
  value,
  defaultValue = [],
  onValueChange,
  'aria-label': ariaLabel,
  className,
}: ToggleGroupProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState<string[]>(defaultValue);
  const current = isControlled ? value : inner;

  const handleToggle = (val: string) => {
    const exists = current.includes(val);
    const next = multiple
      ? exists
        ? current.filter((v) => v !== val)
        : [...current, val]
      : exists
        ? []
        : [val];
    if (!isControlled) setInner(next);
    onValueChange?.(next);
  };

  return (
    <div role="group" aria-label={ariaLabel} className={cx(styles.toggleGroup, className)}>
      {items.map((item) => (
        <Toggle
          key={item.value}
          pressed={current.includes(item.value)}
          disabled={item.disabled}
          aria-label={item['aria-label']}
          onPressedChange={() => handleToggle(item.value)}
        >
          {item.label}
        </Toggle>
      ))}
    </div>
  );
}

/* ── RangeSlider ── */
export interface RangeSliderProps {
  value?: [number, number];
  defaultValue?: [number, number];
  onValueChange?: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
  formatValue?: (v: number) => string;
  label?: string;
  className?: string;
}

export function RangeSlider({
  value,
  defaultValue = [20, 80],
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  formatValue = (v) => String(v),
  label,
  className,
}: RangeSliderProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState<[number, number]>(defaultValue);
  const current = isControlled ? value : inner;

  return (
    <div className={cx(styles.rangeWrap, className)}>
      <div className={styles.rangeReadout}>
        <span>{label ?? 'Range'}</span>
        <span>
          {formatValue(current[0])} – {formatValue(current[1])}
        </span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={current}
        onValueChange={(next) => {
          const pair = Array.isArray(next) ? ([next[0], next[1]] as [number, number]) : current;
          if (!isControlled) setInner(pair);
          onValueChange?.(pair);
        }}
      />
    </div>
  );
}

/* ── EditableText ── */
export interface EditableTextProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  'aria-label'?: string;
  className?: string;
}

export function EditableText({
  value,
  defaultValue = '',
  onValueChange,
  placeholder = 'Click to edit…',
  'aria-label': ariaLabel = 'Editable text',
  className,
}: EditableTextProps) {
  const isControlled = value !== undefined;
  const [inner, setInner] = React.useState(defaultValue);
  const current = isControlled ? value : inner;
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(current);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (editing) {
      setDraft(current);
      requestAnimationFrame(() => inputRef.current?.select());
    }
  }, [editing, current]);

  const commit = () => {
    setEditing(false);
    const trimmed = draft.trim();
    if (!isControlled) setInner(trimmed);
    onValueChange?.(trimmed);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        aria-label={ariaLabel}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') {
            setDraft(current);
            setEditing(false);
          }
        }}
        className={cx(styles.editableInput, className)}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      className={cx(styles.editableBtn, className)}
      aria-label={`${ariaLabel}: ${current || placeholder}. Click to edit.`}
    >
      <span>{current || placeholder}</span>
      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.45 }} aria-hidden="true">
        <path d="M11.3 2.7a1.5 1.5 0 0 1 2.1 2.1L5.8 12.4 2.5 13.5l1.1-3.3 7.7-7.5z" />
      </svg>
    </button>
  );
}
