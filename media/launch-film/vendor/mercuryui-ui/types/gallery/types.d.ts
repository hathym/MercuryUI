export interface GalleryImage {
    id: string;
    src: string;
    alt: string;
    title?: string;
    caption?: string;
    /** Optional aspect ratio hint for MasonryGallery (e.g. '4 / 5', '16 / 10', '1 / 1'). */
    aspect?: string;
}
