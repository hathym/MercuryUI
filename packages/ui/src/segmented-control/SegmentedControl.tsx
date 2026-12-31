import { useSelectionPill } from '../highlight/useSelectionPill';
import * as React from 'react';
import { cx } from '../utils/refs';
import { handleRovingRadioKeyDown } from '../utils/radiogroup';
import styles from './SegmentedControl.module.css';

export interface SegmentedOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  'aria-label'?: string;
  className?: string;
}

/**
 * Compact inline sliding-pill single-select switcher with drag-to-select support.
 */
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  size = 'md',
  'aria-label': ariaLabel,
  className,
}: SegmentedControlProps) {
  const pill = useSelectionPill();
  const isControlled = value !== undefined;
  const firstEnabled = options.find((opt) => !opt.disabled)?.value;
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? firstEnabled ?? options[0]?.value ?? '',
  );
  const current = isControlled ? value : internalValue;
  const hasEnabledSelection = options.some((opt) => opt.value === current && !opt.disabled);
  const listRef = React.useRef<HTMLDivElement>(null);
  const draggingRef = React.useRef(false);

  const select = React.useCallback(
    (next: string) => {
      if (next === current || options.find((opt) => opt.value === next)?.disabled) return;
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    },
    [current, isControlled, onValueChange, options],
  );

  const selectAtClientX = (clientX: number) => {
    const list = listRef.current;
    if (!list) return;
    const buttons = list.querySelectorAll<HTMLButtonElement>('button[role="radio"]');
    for (let i = 0; i < buttons.length; i++) {
      const r = buttons[i].getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right) {
        const opt = options[i];
        if (opt && !opt.disabled) select(opt.value);
        break;
      }
    }
  };

  return (
    <div
      ref={listRef}
      role="radiogroup"
      aria-label={ariaLabel}
      data-size={size}
      className={cx(styles.list, className)}
      onKeyDown={handleRovingRadioKeyDown}
      onPointerDown={(e) => {
        if (e.button === 0) draggingRef.current = true;
      }}
      onPointerMove={(e) => {
        if (draggingRef.current && e.buttons > 0) selectAtClientX(e.clientX);
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
    >
      <span aria-hidden="true" ref={pill} className={styles.indicator} />
      {options.map((opt) => {
        const checked = current === opt.value;
        const tabbable =
          !opt.disabled &&
          (checked || (!hasEnabledSelection && opt.value === firstEnabled));
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={checked}
            disabled={opt.disabled}
            tabIndex={tabbable ? 0 : -1}
            data-active={checked ? '' : undefined}
            data-disabled={opt.disabled ? '' : undefined}
            onClick={() => select(opt.value)}
            className={styles.tab}
          >
            {opt.icon}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
