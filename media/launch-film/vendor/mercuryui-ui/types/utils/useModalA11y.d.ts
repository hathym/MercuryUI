import * as React from 'react';
export interface UseModalA11yOptions {
    open: boolean;
    containerRef: React.RefObject<HTMLElement | null>;
    /** Optional portal root element containing both backdrop and dialog (kept non-inert). */
    layerRef?: React.RefObject<HTMLElement | null>;
    /** Optional preferred element to focus when opened. */
    initialFocusRef?: React.RefObject<HTMLElement | null>;
    /** Optional fallback element to restore focus to if activeElement was lost. */
    returnFocusRef?: React.RefObject<HTMLElement | null>;
    onClose: () => void;
}
/**
 * Complete accessible modal controller for custom portal overlays:
 * - LIFO focus trapping (Tab / Shift+Tab + focusin guard)
 * - Background inertness on all non-active document.body siblings
 * - Scroll locking with scrollbar-width compensation (zero layout shift)
 * - Topmost-only Escape dismissal
 * - Reliable focus restoration after lifting inertness
 */
export declare function useModalA11y({ open, containerRef, layerRef, initialFocusRef, returnFocusRef, onClose, }: UseModalA11yOptions): void;
