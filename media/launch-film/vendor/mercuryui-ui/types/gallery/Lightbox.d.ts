import * as React from 'react';
import type { GalleryImage } from './types.js';
export interface LightboxProps {
    images: GalleryImage[];
    index: number | null;
    /** Infinite wrap-around vs rubber-band edge resistance. */
    loop?: boolean;
    onIndexChange: (index: number) => void;
    onClose: () => void;
    /** Stable opener to focus even if navigating the lightbox changes the active slide. */
    finalFocus?: React.RefObject<HTMLElement | null>;
}
/**
 * Fullscreen Swiper-powered Lightbox:
 * - Fluid horizontal swipe with optional infinite loop or rubber-band resistance
 * - Pinch / double-tap zoom via Swiper Zoom module
 * - Zero-rerender vertical swipe-down-to-dismiss when not zoomed
 * - ArrowLeft / ArrowRight / Escape keyboard support + Base UI modal focus trap
 */
export declare function Lightbox({ images, index, loop, onIndexChange, onClose, finalFocus, }: LightboxProps): React.JSX.Element;
