import * as React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { cx } from '../utils/refs';
import { OpenImageButton } from './OpenImageButton';
import { Lightbox } from './Lightbox';
import { EmptyState } from '../empty-state/EmptyState';
import { useReducedMotion } from './useReducedMotion';
import type { GalleryImage } from './types';
import './swiper.css';
import styles from './Gallery.module.css';

function PrevIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.5 4.5L7 10l5.5 5.5" />
    </svg>
  );
}
function NextIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.5 4.5L13 10l-5.5 5.5" />
    </svg>
  );
}

export interface CarouselGalleryProps {
  images: GalleryImage[];
  lightbox?: boolean;
  /** Infinite loop vs rubber-band edge resistance (default: false / rubber-band). */
  loop?: boolean;
  'aria-label'?: string;
  className?: string;
}

type ProgressSlide = HTMLElement & { progress?: number };

/**
 * Physics-based Swiper hero carousel with finger-linked depth scaling,
 * stretching pill dots, keyboard navigation, and fullscreen Lightbox.
 */
export function CarouselGallery({
  images,
  lightbox = true,
  loop = false,
  'aria-label': ariaLabel = 'Image carousel',
  className,
}: CarouselGalleryProps) {
  const reduced = useReducedMotion();
  const openerRef = React.useRef<HTMLButtonElement>(null);
  const swiperRef = React.useRef<SwiperInstance | null>(null);
  const [active, setActive] = React.useState(0);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const count = images.length;
  // Keep looping consistent with Lightbox/Filmstrip/SwipeDeck: 3+ items may loop.
  const canLoop = loop && count >= 3;

  const applyDepth = React.useCallback(
    (sw: SwiperInstance) => {
      for (const slide of sw.slides as ProgressSlide[]) {
        if (reduced) {
          slide.style.transform = '';
          slide.style.opacity = '';
          continue;
        }
        const p = Math.min(1, Math.abs(slide.progress ?? 0));
        const scale = 1 - p * 0.065;
        const opacity = 1 - p * 0.34;
        slide.style.transform = `scale(${scale.toFixed(3)})`;
        slide.style.opacity = opacity.toFixed(3);
      }
    },
    [reduced],
  );

  React.useEffect(() => {
    const sw = swiperRef.current;
    if (sw && !sw.destroyed) applyDepth(sw);
  }, [applyDepth]);

  const goTo = React.useCallback(
    (idx: number) => {
      if (count === 0) return;
      const target = canLoop
        ? ((idx % count) + count) % count
        : Math.max(0, Math.min(count - 1, idx));
      setActive(target);
      const sw = swiperRef.current;
      if (sw && !sw.destroyed) {
        const speed = reduced ? 0 : 380;
        if (canLoop) sw.slideToLoop(target, speed);
        else sw.slideTo(target, speed);
      }
    },
    [count, canLoop, reduced],
  );

  if (count === 0) {
    return (
      <div className={cx(styles.carouselRoot, className)}>
        <EmptyState title="No images" description="Add images to start the carousel." />
      </div>
    );
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <div className={cx(styles.carouselRoot, className)}>
      <div
        className={styles.carouselViewport}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
      >
        <Swiper
          key={`${canLoop}-${count}`}
          slidesPerView="auto"
          centeredSlides
          spaceBetween={12}
          loop={canLoop}
          resistanceRatio={0.85}
          speed={reduced ? 0 : 380}
          watchSlidesProgress
          grabCursor
          className={styles.carouselSwiper}
          onSwiper={(sw) => {
            swiperRef.current = sw;
            if (active > 0 && active < count) {
              if (canLoop) sw.slideToLoop(active, 0);
              else sw.slideTo(active, 0);
            }
            applyDepth(sw);
          }}
          onProgress={applyDepth}
          onSetTransition={(sw, duration) => {
            const transition = reduced || duration === 0 ? 'none' : `transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${duration}ms ease-out`;
            for (const slide of sw.slides as ProgressSlide[]) {
              slide.style.transition = transition;
            }
          }}
          onRealIndexChange={(sw) => setActive(sw.realIndex)}
        >
          {images.map((img, i) => {
            const isActive = active === i;
            return (
              <SwiperSlide key={img.id} className={styles.carouselSlide}>
                <div
                  role="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`${isActive && lightbox ? 'View image' : 'Select slide'}: ${img.title ?? img.alt}`}
                  style={{ width: '100%', height: '100%', position: 'relative' }}
                  onClick={() => {
                    if (!isActive) goTo(i);
                    else if (lightbox) setLightboxIdx(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter' && e.key !== ' ') return;
                    e.preventDefault();
                    if (!isActive) goTo(i);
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
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        {lightbox && (
          <OpenImageButton
            image={images[active]}
            ref={openerRef}
            onClick={() => setLightboxIdx(active)}
          />
        )}
      </div>

      <div className={styles.carouselFooter}>
        <button
          type="button"
          aria-label="Previous slide"
          disabled={!canLoop && active === 0}
          onClick={() => goTo(active - 1)}
          className={styles.navBtn}
        >
          <PrevIcon />
        </button>

        <div className={styles.dots} role="group" aria-label="Slides">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              aria-current={active === i ? 'true' : undefined}
              aria-label={`Slide ${i + 1}: ${img.title ?? img.alt}`}
              data-active={active === i ? '' : undefined}
              onClick={() => goTo(i)}
              className={styles.dot}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next slide"
          disabled={!canLoop && active === count - 1}
          onClick={() => goTo(active + 1)}
          className={styles.navBtn}
        >
          <NextIcon />
        </button>
      </div>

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
