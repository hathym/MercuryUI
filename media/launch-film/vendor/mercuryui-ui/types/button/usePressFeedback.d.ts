import * as React from 'react';
/**
 * Tactile press state as a `data-pressing` attribute, managed with native listeners so it
 * never re-renders React and composes with any handlers Base UI injects.
 * A quick tap still shows the press for at least MIN_PRESS_MS, so it is visible on touch.
 */
export declare function usePressFeedback(ref: React.RefObject<HTMLElement | null>): void;
