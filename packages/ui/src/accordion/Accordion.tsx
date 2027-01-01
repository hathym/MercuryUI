import type * as React from 'react';
import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { cx } from '../utils/refs';
import styles from './Accordion.module.css';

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
}: Omit<BaseAccordion.Root.Props, 'className'> & { className?: string }) {
  return <BaseAccordion.Root {...rest} className={cx(styles.root, className)} />;
}

function Item({
  className,
  ...rest
}: Omit<BaseAccordion.Item.Props, 'className'> & { className?: string }) {
  return <BaseAccordion.Item {...rest} className={cx(styles.item, className)} />;
}

function Trigger({
  className,
  children,
  ...rest
}: Omit<BaseAccordion.Trigger.Props, 'className'> & { className?: string }) {
  return (
    <BaseAccordion.Header className={styles.header}>
      <BaseAccordion.Trigger {...rest} className={cx(styles.trigger, className)}>
        <span>{children}</span>
        <span className={styles.chevron}>
          <ChevronIcon />
        </span>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

function Panel({
  className,
  children,
  ...rest
}: Omit<BaseAccordion.Panel.Props, 'className'> & { className?: string }) {
  return (
    <BaseAccordion.Panel {...rest} className={cx(styles.panel, className)}>
      <div className={styles.panelInner}>{children}</div>
    </BaseAccordion.Panel>
  );
}

export const Accordion = {
  Root,
  Item,
  Trigger,
  Panel,
};

export type AccordionRootProps = React.ComponentProps<typeof Root>;
