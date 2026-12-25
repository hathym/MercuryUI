import * as React from 'react';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { cx } from '../utils/refs';
import styles from './Reactions.module.css';

export interface ReactionsRootProps extends Omit<ToggleGroup.Props, 'className'> {
  className?: string;
}

function Root({ className, ...rest }: ReactionsRootProps) {
  return <ToggleGroup {...rest} className={cx(styles.group, className)} />;
}

export interface ReactionItemProps extends Omit<Toggle.Props, 'className'> {
  /** Decorative icon; use currentColor to follow the pressed state. */
  icon?: React.ReactNode;
  emoji?: React.ReactNode;
  count?: number;
  className?: string;
}

const Item = React.forwardRef<HTMLButtonElement, ReactionItemProps>(function Item(
  { icon, emoji, count, children, className, ...rest },
  ref,
) {
  return (
    <Toggle {...rest} ref={ref} className={cx(styles.item, className)}>
      {icon != null ? (
        <span className={styles.icon} aria-hidden="true">{icon}</span>
      ) : emoji && (
        <span className={styles.emoji} aria-hidden="true">
          {emoji}
        </span>
      )}
      {children}
      {typeof count === 'number' && <span className={styles.count}>{count}</span>}
    </Toggle>
  );
});

/**
 * Tactile pill bar of reaction toggles built on Base UI ToggleGroup + Toggle.
 */
export const Reactions = {
  Root,
  Item,
};
