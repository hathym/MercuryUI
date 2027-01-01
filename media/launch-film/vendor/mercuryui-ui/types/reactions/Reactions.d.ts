import * as React from 'react';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
export interface ReactionsRootProps extends Omit<ToggleGroup.Props, 'className'> {
    className?: string;
}
declare function Root({ className, ...rest }: ReactionsRootProps): React.JSX.Element;
export interface ReactionItemProps extends Omit<Toggle.Props, 'className'> {
    /** Custom decorative icon; uses currentColor to follow the pressed state. */
    icon?: React.ReactNode;
    /** Built-in Mercury glyph ID (e.g. "thumbs-up", "heart", "flame", "star") or custom symbol. */
    emoji?: React.ReactNode;
    count?: number;
    className?: string;
}
/**
 * Tactile pill bar of reaction toggles built on Base UI ToggleGroup + Toggle.
 */
export declare const Reactions: {
    Root: typeof Root;
    Item: React.ForwardRefExoticComponent<Omit<ReactionItemProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export {};
