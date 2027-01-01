import * as React from 'react';
import type { GalleryImage } from './types.js';
export interface MasonryGalleryProps {
    images: GalleryImage[];
    lightbox?: boolean;
    loop?: boolean;
    'aria-label'?: string;
    className?: string;
}
/**
 * Editorial rounded masonry grid that opens the fullscreen Swiper-powered Lightbox.
 */
export declare function MasonryGallery({ images, lightbox, loop, 'aria-label': ariaLabel, className, }: MasonryGalleryProps): React.JSX.Element;
