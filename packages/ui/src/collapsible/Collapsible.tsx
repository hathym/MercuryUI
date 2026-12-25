import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { cx } from '../utils/refs';
import styles from './Collapsible.module.css';

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

function Root({
  className,
  ...rest
}: Omit<BaseCollapsible.Root.Props, 'className'> & { className?: string }) {
  return <BaseCollapsible.Root {...rest} className={cx(styles.root, className)} />;
}

function Trigger({
  className,
  children,
  ...rest
}: Omit<BaseCollapsible.Trigger.Props, 'className'> & { className?: string }) {
  return (
    <BaseCollapsible.Trigger {...rest} className={cx(styles.trigger, className)}>
      <span>{children}</span>
      <ChevronIcon />
    </BaseCollapsible.Trigger>
  );
}

function Panel({
  className,
  children,
  ...rest
}: Omit<BaseCollapsible.Panel.Props, 'className'> & { className?: string }) {
  return (
    <BaseCollapsible.Panel {...rest} className={cx(styles.panel, className)}>
      <div className={styles.panelInner}>{children}</div>
    </BaseCollapsible.Panel>
  );
}

export const Collapsible = {
  Root,
  Trigger,
  Panel,
};
