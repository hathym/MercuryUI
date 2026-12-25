import * as React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import { cx } from '../utils/refs';
import { OpenImageButton } from './OpenImageButton';
import { Lightbox } from './Lightbox';
import { EmptyState } from '../empty-state/EmptyState';
import { useReducedMotion } from './useReducedMotion';
import type { GalleryImage } from './types';
import './swiper.css';
import styles from './Gallery.module.css';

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
export function FilmstripGallery({
  images,
  lightbox = true,
  loop = false,
  'aria-label': ariaLabel = 'Filmstrip gallery',
  className,
}: FilmstripGalleryProps) {
  const reduced = useReducedMotion();
  const stageRef = React.useRef<SwiperInstance | null>(null);
  const [thumbsSwiper, setThumbsSwiper] = React.useState<SwiperInstance | null>(null);
  const openerRef = React.useRef<HTMLButtonElement>(null);
  const [active, setActive] = React.useState(0);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const count = images.length;
  const canLoop = loop && count >= 3;

  const goTo = React.useCallback(
    (idx: number) => {
      if (count === 0) return;
      const target = canLoop
        ? ((idx % count) + count) % count
        : Math.max(0, Math.min(count - 1, idx));
      setActive(target);
      const speed = reduced ? 0 : 320;
      const stage = stageRef.current;
      if (stage && !stage.destroyed) {
        if (canLoop) stage.slideToLoop(target, speed);
        else stage.slideTo(target, speed);
      }
      if (thumbsSwiper && !thumbsSwiper.destroyed) {
        thumbsSwiper.slideTo(target, speed);
      }
    },
    [count, canLoop, reduced, thumbsSwiper],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  if (count === 0) {
    return (
      <div className={cx(styles.filmRoot, className)}>
        <EmptyState title="No images" description="Add images to start the gallery." />
      </div>
    );
  }

  return (
    <div className={cx(styles.filmRoot, className)}>
      <div
        className={styles.filmStage}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
      >
        <Swiper
          key={`${canLoop}-${count}`}
          modules={[Thumbs]}
          thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          loop={canLoop}
          resistanceRatio={0.85}
          speed={reduced ? 0 : 340}
          grabCursor
          style={{ width: '100%', height: '100%' }}
          onSwiper={(sw) => {
            stageRef.current = sw;
            if (active > 0 && active < count) {
              if (canLoop) sw.slideToLoop(active, 0);
              else sw.slideTo(active, 0);
            }
          }}
          onRealIndexChange={(sw) => {
            setActive(sw.realIndex);
            if (thumbsSwiper && !thumbsSwiper.destroyed) {
              thumbsSwiper.slideTo(sw.realIndex, reduced ? 0 : 280);
            }
          }}
        >
          {images.map((img, i) => (
            <SwiperSlide
              key={img.id}
              className={styles.filmSlide}
              onClick={() => {
                if (active !== i) goTo(i);
                else if (lightbox) setLightboxIdx(i);
              }}
            >
              <img src={img.src} alt={img.alt} draggable={false} />
              {(img.title || img.caption) && (
                <div className={styles.slideScrim}>
                  {img.title && <p className={styles.slideTitle}>{img.title}</p>}
                  {img.caption && <p className={styles.slideCaption}>{img.caption}</p>}
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {lightbox && (
        <OpenImageButton
          image={images[active]}
          ref={openerRef}
          onClick={() => setLightboxIdx(active)}
        />
      )}

      <Swiper
        modules={[FreeMode, Thumbs]}
        slidesPerView="auto"
        spaceBetween={8}
        freeMode={{ enabled: true, momentumRatio: 0.7 }}
        watchSlidesProgress
        speed={reduced ? 0 : 280}
        className={styles.filmStrip}
        role="group"
        aria-label="Thumbnails"
        onSwiper={setThumbsSwiper}
      >
        {images.map((img, i) => (
          <SwiperSlide key={img.id} className={styles.filmThumbSlide}>
            <button
              type="button"
              aria-current={active === i ? 'true' : undefined}
              aria-label={img.title ?? img.alt}
              data-active={active === i ? '' : undefined}
              onClick={() => goTo(i)}
              className={styles.filmThumb}
            >
              <img src={img.src} alt="" draggable={false} />
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {lightbox && (
        <Lightbox
          images={images}
          index={lightboxIdx}
          loop={loop}
          finalFocus={openerRef}
          onIndexChange={(next) => {
            setLightboxIdx(next);
            goTo(next);
          }}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </div>
  );
}
