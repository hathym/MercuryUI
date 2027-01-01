import type { Ref } from 'react';
import type { GalleryImage } from './types.js';
export declare function OpenImageButton({ image, onClick, hidden, ref, }: {
    image: GalleryImage | undefined;
    onClick: () => void;
    hidden?: boolean;
    ref: Ref<HTMLButtonElement>;
}): import("react").JSX.Element | null;
