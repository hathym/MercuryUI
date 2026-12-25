import * as React from 'react';
import { cx } from '../utils/refs';
import { Lightbox } from './Lightbox';
import { EmptyState } from '../empty-state/EmptyState';
import type { GalleryImage } from './types';
import styles from './Gallery.module.css';

export interface MasonryGalleryProps {
  images: GalleryImage[];
  lightbox?: boolean;
  loop?: boolean;
  'aria-label'?: string;
  className?: string;
}

const DEFAULT_ASPECTS = ['4 / 5', '1 / 1', '3 / 4', '4 / 3', '5 / 6', '1 / 1'];

/**
 * Editorial rounded masonry grid that opens the fullscreen Swiper-powered Lightbox.
 */
export function MasonryGallery({
  images,
  lightbox = true,
  loop = false,
  'aria-label': ariaLabel = 'Photo grid',
  className,
}: MasonryGalleryProps) {
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const openerRef = React.useRef<HTMLButtonElement>(null);

  if (images.length === 0) {
    return <EmptyState title="No images" description="Add images to fill the gallery." className={className} />;
  }

  return (
    <>
      <div className={cx(styles.masonry, className)} role="group" aria-label={ariaLabel}>
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            className={styles.masonryTile}
            style={{ aspectRatio: img.aspect ?? DEFAULT_ASPECTS[i % DEFAULT_ASPECTS.length] }}
            aria-label={`Open ${img.title ?? img.alt}`}
            onClick={(event) => {
              if (!lightbox) return;
              openerRef.current = event.currentTarget;
              setLightboxIdx(i);
            }}
          >
            <img src={img.src} alt={img.alt} draggable={false} />
          </button>
        ))}
      </div>

      {lightbox && (
        <Lightbox
          images={images}
          index={lightboxIdx}
          loop={loop}
          finalFocus={openerRef}
          onIndexChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </>
  );
}
