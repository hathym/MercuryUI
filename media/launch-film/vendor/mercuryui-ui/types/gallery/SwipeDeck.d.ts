import * as React from 'react';
import type { GalleryImage } from './types.js';
export interface SwipeDeckProps {
    images: GalleryImage[];
    lightbox?: boolean;
    /** Infinite loop vs rubber-band edge resistance (default: true / loop). */
    loop?: boolean;
    'aria-label'?: string;
    className?: string;
}
/**
 * Physical stacked photo deck powered by Swiper EffectCards with velocity-aware
 * drag/fling physics, optional infinite loop or rubber-band edges, and Lightbox.
 */
export declare function SwipeDeck({ images, lightbox, loop, 'aria-label': ariaLabel, className, }: SwipeDeckProps): React.JSX.Element;
