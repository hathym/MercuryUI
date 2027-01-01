import * as React from 'react';
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
import { GlidingHighlight } from '../highlight/GlidingHighlight';
import { cx } from '../utils/refs';
import styles from './ContextMenu.module.css';

const Trigger = React.forwardRef<
  HTMLDivElement,
  Omit<BaseContextMenu.Trigger.Props, 'className'> & { className?: string }
>(function Trigger({ className, ...rest }, ref) {
  return <BaseContextMenu.Trigger {...rest} ref={ref} className={cx(className)} />;
});

const Popup = React.forwardRef<
  HTMLDivElement,
  Omit<BaseContextMenu.Popup.Props, 'className'> & { className?: string }
>(function Popup({ className, children, ...rest }, ref) {
  const listRef = React.useRef<HTMLDivElement>(null);
  return (
    <BaseContextMenu.Popup {...rest} ref={ref} className={cx(styles.popup, className)}>
      <div ref={listRef} className={styles.list}>
        <GlidingHighlight containerRef={listRef} />
        {children}
      </div>
    </BaseContextMenu.Popup>
  );
});

function Item({
  tone = 'default',
  className,
  ...rest
}: Omit<BaseContextMenu.Item.Props, 'className'> & {
  tone?: 'default' | 'danger';
  className?: string;
}) {
  return (
    <BaseContextMenu.Item
      {...rest}
      data-tone={tone}
      className={cx(styles.item, className)}
    />
  );
}

function Positioner({
  className,
  ...rest
}: Omit<BaseContextMenu.Positioner.Props, 'className'> & { className?: string }) {
  return <BaseContextMenu.Positioner {...rest} className={cx(styles.positioner, className)} />;
}

function Separator({
  className,
  ...rest
}: Omit<BaseContextMenu.Separator.Props, 'className'> & { className?: string }) {
  return <BaseContextMenu.Separator {...rest} className={cx(styles.separator, className)} />;
}

export const ContextMenu = {
  Root: BaseContextMenu.Root,
  Trigger,
  Portal: BaseContextMenu.Portal,
  Positioner,
  Popup,
  Item,
  Separator,
};

export type ContextMenuRootProps = React.ComponentProps<typeof BaseContextMenu.Root>;
