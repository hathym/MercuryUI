import * as React from 'react';
/**
 * Observes Base UI's `[data-highlighted]` (plus keyboard focus & pointerdown) inside
 * `containerRef` and smoothly glides a soft pill highlight between items.
 * Zero React re-renders per highlight move; works with keyboard, touch, and mouse.
 */
export declare function GlidingHighlight({ containerRef, selector, }: {
    containerRef: React.RefObject<HTMLElement | null>;
    selector?: string;
}): React.JSX.Element;
