import * as React from 'react';
import type { GalleryImage } from './types.js';
export interface FilmstripGalleryProps {
    images: GalleryImage[];
    lightbox?: boolean;
    /** Infinite loop vs rubber-band edge resistance (default: false / rubber-band). */
    loop?: boolean;
    'aria-label'?: string;
    className?: string;
}
/**
 * Linked Swiper stage + momentum FreeMode thumbnail strip with full keyboard
 * navigation, optional loop or rubber-band resistance, and fullscreen Lightbox.
 */
export declare function FilmstripGallery({ images, lightbox, loop, 'aria-label': ariaLabel, className, }: FilmstripGalleryProps): React.JSX.Element;
