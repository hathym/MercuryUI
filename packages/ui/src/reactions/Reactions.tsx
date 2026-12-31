import * as React from 'react';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { cx } from '../utils/refs';
import { GLYPH_MAP, GlyphSvg } from '../utils/reactionGlyphs';
import styles from './Reactions.module.css';

export interface ReactionsRootProps extends Omit<ToggleGroup.Props, 'className'> {
  className?: string;
}

function Root({ className, ...rest }: ReactionsRootProps) {
  return <ToggleGroup {...rest} className={cx(styles.group, className)} />;
}

export interface ReactionItemProps extends Omit<Toggle.Props, 'className'> {
  /** Custom decorative icon; uses currentColor to follow the pressed state. */
  icon?: React.ReactNode;
  /** Built-in Mercury glyph ID (e.g. "thumbs-up", "heart", "flame", "star") or custom symbol. */
  emoji?: React.ReactNode;
  count?: number;
  className?: string;
}

const Item = React.forwardRef<HTMLButtonElement, ReactionItemProps>(function Item(
  { icon, emoji, count, children, className, 'aria-label': ariaLabel, ...rest },
  ref,
) {
  const glyph = typeof emoji === 'string' ? GLYPH_MAP.get(emoji) : undefined;
  const resolvedLabel = ariaLabel ?? (!children && glyph ? glyph.label : undefined);

  return (
    <Toggle {...rest} ref={ref} aria-label={resolvedLabel} className={cx(styles.item, className)}>
      {icon != null ? (
        <span className={styles.icon} aria-hidden="true">{icon}</span>
      ) : glyph ? (
        <span className={styles.icon} aria-hidden="true">
          <GlyphSvg def={glyph} size={17} />
        </span>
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
