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
  return (
    <BaseTabs.List {...rest} className={cx(styles.list, className)}>
      <BaseTabs.Indicator className={styles.indicator} />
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
