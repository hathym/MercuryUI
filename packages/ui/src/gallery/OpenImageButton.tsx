import type { Ref } from 'react';
import type { GalleryImage } from './types';
import styles from './Gallery.module.css';

function ExpandIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12.5 3.5h4v4M16.5 3.5l-5 5M7.5 16.5h-4v-4M3.5 16.5l5-5" />
    </svg>
  );
}

export function OpenImageButton({
  image,
  onClick,
  hidden,
  ref,
}: {
  image: GalleryImage | undefined;
  onClick: () => void;
  hidden?: boolean;
  ref: Ref<HTMLButtonElement>;
}) {
  if (!image) return null;
  return (
    <button
      type="button"
      className={styles.openImage}
      data-hidden={hidden ? '' : undefined}
      ref={ref}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      onClick={onClick}
      aria-haspopup="dialog"
      aria-label={`Open image: ${image.title || image.alt}`}
    >
      <ExpandIcon />
    </button>
  );
}
