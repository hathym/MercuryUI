import type * as React from 'react';
import { useSelectionPill } from '../highlight/useSelectionPill';
import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import { cx } from '../utils/refs';
import styles from './Tabs.module.css';

function Root({
  className,
  ...rest
}: Omit<BaseTabs.Root.Props, 'className'> & { className?: string }) {
  return <BaseTabs.Root {...rest} className={cx(styles.root, className)} />;
}

function List({
  className,
  children,
  ...rest
}: Omit<BaseTabs.List.Props, 'className'> & { className?: string }) {
  const pill = useSelectionPill();
  return (
    <BaseTabs.List {...rest} className={cx(styles.list, className)}>
      <span aria-hidden="true" ref={pill} className={styles.indicator} />
      {children}
    </BaseTabs.List>
  );
}

function Tab({
  className,
  ...rest
}: Omit<BaseTabs.Tab.Props, 'className'> & { className?: string }) {
  return <BaseTabs.Tab {...rest} className={cx(styles.tab, className)} />;
}

function Panel({
  className,
  ...rest
}: Omit<BaseTabs.Panel.Props, 'className'> & { className?: string }) {
  return <BaseTabs.Panel {...rest} className={cx(styles.panel, className)} />;
}

export const Tabs = {
  Root,
  List,
  Tab,
  Panel,
};

export type TabsRootProps = React.ComponentProps<typeof Root>;
