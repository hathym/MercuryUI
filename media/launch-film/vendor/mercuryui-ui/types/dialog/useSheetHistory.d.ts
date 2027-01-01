import * as React from 'react';
/** A Back traversal consumes the marker before asking Base UI to close. If the
 * request is canceled (or a controlled parent keeps the sheet open), re-arm it. */
export declare function useSheetHistory(active: boolean, actions: React.RefObject<{
    close(): void;
} | null>): void;
