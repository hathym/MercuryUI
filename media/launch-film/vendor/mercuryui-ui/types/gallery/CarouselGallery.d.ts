import * as React from 'react';
import type { GalleryImage } from './types.js';
export interface CarouselGalleryProps {
    images: GalleryImage[];
    lightbox?: boolean;
    /** Infinite loop vs rubber-band edge resistance (default: false / rubber-band). */
    loop?: boolean;
    'aria-label'?: string;
    className?: string;
}
/**
 * Physics-based Swiper hero carousel with finger-linked depth scaling,
 * stretching pill dots, keyboard navigation, and fullscreen Lightbox.
 */
export declare function CarouselGallery({ images, lightbox, loop, 'aria-label': ariaLabel, className, }: CarouselGalleryProps): React.JSX.Element;
