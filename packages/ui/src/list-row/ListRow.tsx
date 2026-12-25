import * as React from 'react';
import { cx } from '../utils/refs';
import styles from './ListRow.module.css';

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 4l4 4-4 4" />
    </svg>
  );
}

export function ListGroup({ className, ...rest }: React.ComponentProps<'div'>) {
  return <div {...rest} className={cx(styles.group, className)} />;
}

interface ListRowContentProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  chevron?: boolean;
  className?: string;
}

type ListRowButtonAttributes = Omit<
  React.ComponentProps<'button'>,
  'title' | 'onClick' | 'className' | 'children'
>;
type ListRowDivAttributes = Omit<
  React.ComponentProps<'div'>,
  'title' | 'onClick' | 'className' | 'children'
>;

export type ListRowProps = ListRowContentProps &
  (
    | ({ onClick: React.MouseEventHandler<HTMLButtonElement> } & ListRowButtonAttributes)
    | ({ onClick?: undefined } & ListRowDivAttributes)
  );

export function ListRow(props: ListRowProps) {
  const { title, subtitle, leading, trailing, chevron, className, onClick } = props;
  const rest = { ...props };
  delete (rest as { onClick?: unknown }).onClick;
  delete (rest as { title?: unknown }).title;
  delete (rest as { subtitle?: unknown }).subtitle;
  delete (rest as { leading?: unknown }).leading;
  delete (rest as { trailing?: unknown }).trailing;
  delete (rest as { chevron?: unknown }).chevron;
  delete (rest as { className?: unknown }).className;

  const inner = (
    <>
      {leading && <span className={styles.leading}>{leading}</span>}
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </span>
      {(trailing || chevron) && (
        <span className={styles.trailing}>
          {trailing}
          {chevron && <ChevronRightIcon />}
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        {...(rest as ListRowButtonAttributes)}
        onClick={onClick}
        className={cx(styles.row, styles.rowButton, className)}
      >
        {inner}
      </button>
    );
  }
  return (
    <div {...(rest as ListRowDivAttributes)} className={cx(styles.row, className)}>
      {inner}
    </div>
  );
}
