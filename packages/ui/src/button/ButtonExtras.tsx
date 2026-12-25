import * as React from 'react';
import { Button, type ButtonProps } from './Button';
import { Menu } from '../menu/Menu';
import { cx } from '../utils/refs';
import styles from './ButtonExtras.module.css';

/* ── IconButton ── */
export interface IconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'fullWidth'> {
  'aria-label': string;
}

export function IconButton({
  shape = 'circle',
  variant = 'neutral',
  ...rest
}: IconButtonProps) {
  return <Button {...rest} shape={shape} variant={variant} />;
}

/* ── ButtonGroup ── */
export interface ButtonGroupProps extends React.ComponentProps<'div'> {
  attached?: boolean;
  orientation?: 'horizontal' | 'vertical';
}

export function ButtonGroup({
  attached = true,
  orientation = 'horizontal',
  className,
  ...rest
}: ButtonGroupProps) {
  return (
    <div
      {...rest}
      role="group"
      data-attached={attached ? '' : undefined}
      data-orientation={orientation}
      className={cx(styles.buttonGroup, className)}
    />
  );
}

/* ── SplitButton ── */
export interface SplitButtonOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  tone?: 'default' | 'danger';
  disabled?: boolean;
  onSelect: () => void;
}

export interface SplitButtonProps {
  label: React.ReactNode;
  onClick: () => void;
  options: SplitButtonOption[];
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  loading?: boolean;
  disabled?: boolean;
  menuLabel?: string;
  className?: string;
}

export function SplitButton({
  label,
  onClick,
  options,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  menuLabel = 'More options',
  className,
}: SplitButtonProps) {
  return (
    <div className={cx(styles.splitWrap, className)} role="group">
      <Button
        variant={variant}
        size={size}
        loading={loading}
        disabled={disabled}
        onClick={onClick}
        className={styles.splitMain}
      >
        {label}
      </Button>
      <Menu.Root>
        <Menu.Trigger
          render={
            <Button
              variant={variant}
              size={size}
              disabled={disabled || loading}
              aria-label={menuLabel}
              className={styles.splitCaret}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </Button>
          }
        />
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={10}>
            <Menu.Popup>
              {options.map((opt) => (
                <Menu.Item
                  key={opt.id}
                  tone={opt.tone}
                  shortcut={opt.shortcut}
                  disabled={opt.disabled}
                  onClick={opt.onSelect}
                >
                  {opt.icon}
                  {opt.label}
                </Menu.Item>
              ))}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
}
