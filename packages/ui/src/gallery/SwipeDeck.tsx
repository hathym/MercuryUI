import * as React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards } from 'swiper/modules';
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
export function SwipeDeck({
  images,
  lightbox = true,
  loop = true,
  'aria-label': ariaLabel = 'Swipeable photo deck',
  className,
}: SwipeDeckProps) {
  const reduced = useReducedMotion();
  const swiperRef = React.useRef<SwiperInstance | null>(null);
  const openerRef = React.useRef<HTMLButtonElement>(null);
  const [active, setActive] = React.useState(0);
  const [moving, setMoving] = React.useState(false);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const count = images.length;
  // Match Lightbox/Filmstrip/Carousel: 3+ items may loop.
  const canLoop = loop && count >= 3;
  // Swiper EffectCards (rotate: true) requires >= 9 slides for glitch-free bidirectional loop.
  const copies = canLoop && count < 9 ? Math.ceil(9 / count) : 1;
  const deckSlides = React.useMemo(
    () =>
      copies === 1
        ? images.map((img, i) => ({ img, logicalIndex: i, key: img.id }))
        : Array.from({ length: copies }, (_, c) =>
            images.map((img, i) => ({
              img,
              logicalIndex: i,
              key: `${c}-${img.id}`,
            })),
          ).flat(),
    [images, copies],
  );

  // Swiper's loop mode reorders slides and this deck renders extra copies so EffectCards
  // has enough slides. Expose only the active slide to assistive tech at any moment so
  // duplicate copies never repeat image alt text or captions, and the active copy stays
  // clickable even after wrapping past the first copy.
  const syncDeckA11y = React.useCallback(
    (sw: SwiperInstance | null) => {
      if (!sw || sw.destroyed || count === 0) return;
      const activeSlide =
        sw.slides[sw.activeIndex] ??
        sw.slides.find((slide) => slide.classList.contains('swiper-slide-active'));
      sw.slides.forEach((slide, domIndex) => {
        const isActive = slide === activeSlide;
        const raw = Number(slide.getAttribute('data-swiper-slide-index'));
        const logical = Number.isFinite(raw)
          ? ((raw % count) + count) % count
          : domIndex % count;
        if (isActive) {
          slide.removeAttribute('aria-hidden');
        } else {
          slide.setAttribute('aria-hidden', 'true');
        }
        const img = slide.querySelector('img');
        if (img) img.alt = isActive ? (images[logical]?.alt ?? '') : '';
      });
    },
    [count, images],
  );

  React.useEffect(() => {
    syncDeckA11y(swiperRef.current);
  }, [syncDeckA11y]);

  const movingTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearMovingTimer = React.useCallback(() => {
    if (movingTimerRef.current !== null) {
      clearTimeout(movingTimerRef.current);
      movingTimerRef.current = null;
    }
  }, []);
  const endMoving = React.useCallback(() => {
    clearMovingTimer();
    setMoving(false);
  }, [clearMovingTimer]);
  const beginMoving = React.useCallback(() => {
    setMoving(true);
    clearMovingTimer();
    // Fallback in case a cancelled gesture never emits touchEnd/transitionEnd.
    movingTimerRef.current = setTimeout(
      () => {
        movingTimerRef.current = null;
        setMoving(false);
      },
      (reduced ? 0 : 340) + 700,
    );
  }, [clearMovingTimer, reduced]);
  React.useEffect(() => clearMovingTimer, [clearMovingTimer]);

  const step = React.useCallback(
    (delta: -1 | 1) => {
      if (count <= 1) return;
      const speed = reduced ? 0 : 340;
      const sw = swiperRef.current;
      if (canLoop) {
        if (sw && !sw.destroyed) {
          if (delta === 1) sw.slideNext(speed);
          else sw.slidePrev(speed);
        } else {
          setActive((prev) => (prev + delta + count) % count);
        }
        return;
      }
      const target = Math.max(0, Math.min(count - 1, active + delta));
      setActive(target);
      if (sw && !sw.destroyed) sw.slideTo(target, speed);
    },
    [count, canLoop, active, reduced],
  );

  const goTo = React.useCallback(
    (idx: number) => {
      if (count === 0) return;
      const target = canLoop
        ? ((idx % count) + count) % count
        : Math.max(0, Math.min(count - 1, idx));
      setActive(target);
      const sw = swiperRef.current;
      if (sw && !sw.destroyed) {
        const speed = reduced ? 0 : 340;
        if (canLoop) sw.slideToLoop(target, speed);
        else sw.slideTo(target, speed);
      }
    },
    [count, canLoop, reduced],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  if (count === 0) {
    return (
      <div className={cx(styles.deckRoot, className)}>
        <EmptyState title="No images" description="Add images to start the deck." />
      </div>
    );
  }

  return (
    <div className={cx(styles.deckRoot, className)}>
      <div
        className={styles.deckStage}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
      >
        <Swiper
          key={`${canLoop}-${count}-${reduced}`}
          modules={[EffectCards]}
          effect={reduced ? 'slide' : 'cards'}
          cardsEffect={{
            slideShadows: false,
            perSlideOffset: 8,
            perSlideRotate: 2.5,
          }}
          loop={canLoop}
          loopPreventsSliding={false}
          resistanceRatio={0.78}
          speed={reduced ? 0 : 340}
          grabCursor
          className={styles.deckSwiper}
          onSwiper={(sw) => {
            swiperRef.current = sw;
            if (active > 0 && active < count) {
              if (canLoop) sw.slideToLoop(active, 0);
              else sw.slideTo(active, 0);
            }
            syncDeckA11y(sw);
          }}
          onLoopFix={(sw) => syncDeckA11y(sw)}
          onActiveIndexChange={(sw) => syncDeckA11y(sw)}
          onSliderFirstMove={beginMoving}
          onTouchEnd={endMoving}
          onTransitionEnd={(sw) => {
            endMoving();
            syncDeckA11y(sw);
          }}
          onRealIndexChange={(sw) => {
            setActive(((sw.realIndex % count) + count) % count);
            syncDeckA11y(sw);
          }}
        >
          {deckSlides.map(({ img, logicalIndex, key }) => (
            <SwiperSlide
              key={key}
              className={styles.deckCard}
              onClick={() => {
                if (lightbox && active === logicalIndex && !moving) setLightboxIdx(logicalIndex);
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
        {lightbox && (
          <OpenImageButton
            image={images[active]}
            ref={openerRef}
            hidden={moving}
            onClick={() => setLightboxIdx(active)}
          />
        )}
      </div>

      <div className={styles.deckControls}>
        <button
          type="button"
          aria-label="Previous card"
          disabled={!canLoop && active === 0}
          onClick={() => step(-1)}
          className={styles.navBtn}
        >
          <PrevIcon />
        </button>
        <span className={styles.counter} aria-live="polite">
          {active + 1} / {count}
        </span>
        <button
          type="button"
          aria-label="Next card"
          disabled={!canLoop && active === count - 1}
          onClick={() => step(1)}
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
