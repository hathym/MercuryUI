import * as React from 'react';

const MIN_PRESS_MS = 110;

/**
 * Tactile press state as a `data-pressing` attribute, managed with native listeners so it
 * never re-renders React and composes with any handlers Base UI injects.
 * A quick tap still shows the press for at least MIN_PRESS_MS, so it is visible on touch.
 */
export function usePressFeedback(ref: React.RefObject<HTMLElement | null>) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let downAt = 0;
    let timer = 0;

    const disabled = () => el.matches(':disabled, [data-disabled]');
    const press = () => {
      window.clearTimeout(timer);
      downAt = performance.now();
      el.setAttribute('data-pressing', '');
    };
    const release = () => {
      if (!el.hasAttribute('data-pressing')) return;
      window.clearTimeout(timer);
      const wait = Math.max(0, MIN_PRESS_MS - (performance.now() - downAt));
      timer = window.setTimeout(() => el.removeAttribute('data-pressing'), wait);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.button === 0 && !disabled()) press();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || disabled()) return;
      if (e.key === ' ') press();
      if (e.key === 'Enter') {
        press();
        release();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') release();
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('pointerleave', release);
    el.addEventListener('keydown', onKeyDown);
    el.addEventListener('keyup', onKeyUp);
    el.addEventListener('blur', release);
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointerup', release);
      el.removeEventListener('pointercancel', release);
      el.removeEventListener('pointerleave', release);
      el.removeEventListener('keydown', onKeyDown);
      el.removeEventListener('keyup', onKeyUp);
      el.removeEventListener('blur', release);
    };
  }, [ref]);
}
