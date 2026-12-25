import * as React from 'react';
import { useResolvedMotion } from '../motion/MotionProvider';
import { cx } from '../utils/refs';
import { handleRovingRadioKeyDown, indicatorStyle, useActiveIndicator } from '../utils/radiogroup';
import styles from './Dock.module.css';

interface DockContextValue {
  value: string;
  select: (value: string) => void;
}

const DockContext = React.createContext<DockContextValue | null>(null);

function useDockContext(component: string): DockContextValue {
  const ctx = React.useContext(DockContext);
  if (!ctx) throw new Error(`${component} must be used within <Dock.Root>`);
  return ctx;
}

export interface DockProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  'aria-label'?: string;
  className?: string;
  children?: React.ReactNode;
}

function Root({
  value,
  defaultValue,
  onValueChange,
  className,
  children,
  ...rest
}: DockProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? '');
  const current = isControlled ? value : internalValue;

  const select = React.useCallback(
    (next: string) => {
      if (next === current) return;
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    },
    [current, isControlled, onValueChange],
  );

  const ctx = React.useMemo(() => ({ value: current, select }), [current, select]);

  return (
    <DockContext.Provider value={ctx}>
      <div {...rest} className={cx(styles.root, className)}>
        {children}
      </div>
    </DockContext.Provider>
  );
}

interface DockListContextValue {
  firstEnabledValue?: string;
  hasEnabledSelection: boolean;
}

const DockListContext = React.createContext<DockListContextValue>({
  hasEnabledSelection: false,
});

function collectDockItems(
  children: React.ReactNode,
  out: Array<{ value: string; disabled: boolean }> = [],
) {
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === React.Fragment) {
      collectDockItems((child.props as { children?: React.ReactNode }).children, out);
      return;
    }
    if (child.type === Item) {
      const props = child.props as DockItemProps;
      out.push({ value: props.value, disabled: Boolean(props.disabled) });
    }
  });
  return out;
}

function List({
  className,
  children,
  onKeyDown,
  ...rest
}: Omit<React.ComponentProps<'div'>, 'role'>) {
  const ctx = useDockContext('Dock.List');
  const resolvedMotion = useResolvedMotion();
  const items = collectDockItems(children);
  const firstEnabledValue = items.find((item) => !item.disabled)?.value;
  const hasEnabledSelection = items.some((item) => item.value === ctx.value && !item.disabled);
  const listCtx = React.useMemo(
    () => ({ firstEnabledValue, hasEnabledSelection }),
    [firstEnabledValue, hasEnabledSelection],
  );
  const { listRef, indicator } = useActiveIndicator(ctx.value, items.length);

  return (
    <DockListContext.Provider value={listCtx}>
      <div
        {...rest}
        ref={listRef}
        role="radiogroup"
        className={cx(styles.list, className)}
        style={{ ...rest.style, ...indicatorStyle(indicator) }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (!e.defaultPrevented) handleRovingRadioKeyDown(e);
        }}
      >
        <span
          aria-hidden="true"
          data-motion={resolvedMotion}
          className={styles.indicator}
        />
        {children}
      </div>
    </DockListContext.Provider>
  );
}

export interface DockItemProps
  extends Omit<
    React.ComponentProps<'button'>,
    'value' | 'type' | 'role' | 'aria-checked' | 'tabIndex'
  > {
  value: string;
}

function Item({ value, className, disabled, onClick, children, ...rest }: DockItemProps) {
  const ctx = useDockContext('Dock.Item');
  const listCtx = React.useContext(DockListContext);
  const checked = ctx.value === value;
  const tabbable =
    !disabled &&
    (checked || (!listCtx.hasEnabledSelection && value === listCtx.firstEnabledValue));

  return (
    <button
      {...rest}
      type="button"
      role="radio"
      aria-checked={checked}
      disabled={disabled}
      tabIndex={tabbable ? 0 : -1}
      data-active={checked ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      className={cx(styles.tab, className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx.select(value);
      }}
    >
      {children}
    </button>
  );
}

/**
 * Segmented bottom pill single-select dock using the radiogroup pattern.
 * The active indicator slides smoothly between items via measured
 * `--active-tab-left` and `--active-tab-width` CSS variables.
 */
export const Dock = {
  Root,
  List,
  Item,
};
