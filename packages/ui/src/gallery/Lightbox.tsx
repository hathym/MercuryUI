import * as React from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Zoom } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import { useReducedMotion } from './useReducedMotion';
import type { GalleryImage } from './types';
import './swiper.css';
import styles from './Gallery.module.css';

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
    </svg>
  );
}
function PrevIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12.5 4.5L7 10l5.5 5.5" />
    </svg>
  );
}
function NextIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7.5 4.5L13 10l-5.5 5.5" />
    </svg>
  );
}

export interface LightboxProps {
  images: GalleryImage[];
  index: number | null;
  /** Infinite wrap-around vs rubber-band edge resistance. */
  loop?: boolean;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  /** Stable opener to focus even if navigating the lightbox changes the active slide. */
  finalFocus?: React.RefObject<HTMLElement | null>;
}

/**
 * Fullscreen Swiper-powered Lightbox:
 * - Fluid horizontal swipe with optional infinite loop or rubber-band resistance
 * - Pinch / double-tap zoom via Swiper Zoom module
 * - Zero-rerender vertical swipe-down-to-dismiss when not zoomed
 * - ArrowLeft / ArrowRight / Escape keyboard support + Base UI modal focus trap
 */
export function Lightbox({
  images,
  index,
  loop = false,
  onIndexChange,
  onClose,
  finalFocus,
}: LightboxProps) {
  const reduced = useReducedMotion();
  const count = images.length;
  const open = index !== null && images[index] !== undefined;
  const current = open ? images[index] : null;
  const canLoop = loop && count >= 3;

  const closeRef = React.useRef<HTMLButtonElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const swiperRef = React.useRef<SwiperInstance | null>(null);
  const zoomScaleRef = React.useRef(1);
  const dismissRef = React.useRef<{
    id: number;
    x: number;
    y: number;
    engaged: boolean;
  } | null>(null);

  // Remove inline drag overrides so the stylesheet (dialog open/close transitions) applies again.
  const clearDismissStyles = React.useCallback(
    (animate: boolean) => {
      const stage = stageRef.current;
      const popup = popupRef.current;
      if (stage) {
        if (animate && !reduced) {
          stage.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)';
          stage.style.transform = '';
        } else {
          stage.style.removeProperty('transition');
          stage.style.removeProperty('transform');
        }
      }
      if (popup) {
        popup.style.removeProperty('transition');
        popup.style.removeProperty('opacity');
      }
    },
    [reduced],
  );

  const disableDismissTransitions = React.useCallback(() => {
    const stage = stageRef.current;
    const popup = popupRef.current;
    if (stage) stage.style.transition = 'none';
    if (popup) popup.style.transition = 'none';
  }, []);

  // Keep Swiper aligned when index changes externally (e.g. keyboard arrows or buttons).
  React.useEffect(() => {
    if (!open || index === null) {
      zoomScaleRef.current = 1;
      return;
    }
    const sw = swiperRef.current;
    if (!sw || sw.destroyed) return;
    if (sw.realIndex !== index) {
      const speed = reduced ? 0 : 280;
      if (canLoop) sw.slideToLoop(index, speed);
      else sw.slideTo(index, speed);
    }
  }, [open, index, canLoop, reduced]);

  const step = React.useCallback(
    (delta: -1 | 1) => {
      if (index === null || count === 0) return;
      const next = canLoop
        ? (index + delta + count) % count
        : Math.max(0, Math.min(count - 1, index + delta));
      if (next === index) return;
      onIndexChange(next);
      const sw = swiperRef.current;
      if (sw && !sw.destroyed) {
        const speed = reduced ? 0 : 280;
        if (canLoop) sw.slideToLoop(next, speed);
        else sw.slideTo(next, speed);
      }
    },
    [index, count, canLoop, onIndexChange, reduced],
  );

  const onStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomScaleRef.current > 1.02) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // Don't touch transitions yet: a plain tap or horizontal swipe must leave the
    // dialog's open/close transitions intact. Overrides are applied only on engagement.
    dismissRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, engaged: false };
  };

  const onStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dismissRef.current;
    if (!d || d.id !== e.pointerId) return;
    if (zoomScaleRef.current > 1.02) {
      dismissRef.current = null;
      clearDismissStyles(false);
      return;
    }
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.engaged) {
      if (dy > 12 && dy > Math.abs(dx) * 1.35) {
        d.engaged = true;
        disableDismissTransitions();
        e.currentTarget.setPointerCapture(e.pointerId);
      } else if (Math.abs(dx) > 12) {
        // Horizontal Swiper swipe: abandon the dismiss gesture cleanly.
        dismissRef.current = null;
        clearDismissStyles(false);
        return;
      } else {
        return;
      }
    }
    const clampedY = Math.max(0, dy);
    const stage = stageRef.current;
    const popup = popupRef.current;
    if (stage && !reduced) {
      stage.style.transform = `translate3d(0, ${clampedY}px, 0) scale(${Math.max(0.88, 1 - clampedY / 1400).toFixed(3)})`;
    }
    if (popup) {
      popup.style.opacity = String(Math.max(0.25, 1 - clampedY / 360));
    }
  };

  const onStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dismissRef.current;
    if (!d || d.id !== e.pointerId) return;
    dismissRef.current = null;
    if (!d.engaged) return;
    const dy = e.clientY - d.y;
    if (dy > 95) {
      clearDismissStyles(false);
      onClose();
    } else {
      clearDismissStyles(true);
    }
  };

  const onStagePointerCancel = () => {
    const d = dismissRef.current;
    if (!d) return;
    dismissRef.current = null;
    clearDismissStyles(d.engaged);
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Popup
          ref={popupRef}
          className={styles.lightbox}
          aria-label={current?.title || current?.alt || 'Image gallery'}
          initialFocus={closeRef}
          finalFocus={finalFocus}
          onKeyDown={(e) => {
            if (index === null || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
            e.preventDefault();
            step(e.key === 'ArrowRight' ? 1 : -1);
          }}
        >
          {current && index !== null && (
            <>
              <div className={styles.lightboxTop}>
                <span className={styles.lightboxCounter} aria-live="polite">
                  {index + 1} / {count}
                </span>
                <Dialog.Close ref={closeRef} aria-label="Close gallery" className={styles.navBtn}>
                  <CloseIcon />
                </Dialog.Close>
              </div>

              <div
                ref={stageRef}
                className={styles.lightboxStage}
                onPointerDown={onStagePointerDown}
                onPointerMove={onStagePointerMove}
                onPointerUp={onStagePointerUp}
                onPointerCancel={onStagePointerCancel}
              >
                <Swiper
                  key={`${canLoop}-${count}`}
                  modules={[Zoom]}
                  initialSlide={index}
                  loop={canLoop}
                  speed={reduced ? 0 : 320}
                  resistanceRatio={0.85}
                  zoom={{ maxRatio: 2.5, minRatio: 1, toggle: true }}
                  className={styles.lightboxSwiper}
                  onSwiper={(sw) => {
                    swiperRef.current = sw;
                    zoomScaleRef.current = 1;
                  }}
                  onZoomChange={(_sw, scale) => {
                    zoomScaleRef.current = scale;
                  }}
                  onRealIndexChange={(sw) => {
                    if (sw.realIndex !== index) onIndexChange(sw.realIndex);
                  }}
                >
                  {images.map((img) => (
                    <SwiperSlide key={img.id} className={styles.lightboxSlide}>
                      <div className="swiper-zoom-container">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className={styles.lightboxImg}
                          draggable={false}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <div className={styles.lightboxBottom}>
                <button
                  type="button"
                  aria-label="Previous image"
                  disabled={!canLoop && index === 0}
                  onClick={() => step(-1)}
                  className={styles.navBtn}
                >
                  <PrevIcon />
                </button>
                <div className={styles.lightboxMeta}>
                  {current.title && <p className={styles.slideTitle}>{current.title}</p>}
                  {current.caption && <p className={styles.slideCaption}>{current.caption}</p>}
                </div>
                <button
                  type="button"
                  aria-label="Next image"
                  disabled={!canLoop && index === count - 1}
                  onClick={() => step(1)}
                  className={styles.navBtn}
                >
                  <NextIcon />
                </button>
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
