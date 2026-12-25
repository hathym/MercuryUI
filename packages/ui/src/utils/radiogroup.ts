import * as React from 'react';

export interface ActiveIndicatorRect {
  left: number;
  width: number;
}

/**
 * Measures the currently active `[data-active]` option inside a relative-positioned
 * radiogroup container and exposes the geometry as Base UI-compatible CSS variables.
 */
export function useActiveIndicator(value: string, optionCount: number) {
  const listRef = React.useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = React.useState<ActiveIndicatorRect>({ left: 0, width: 0 });

  const measure = React.useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>('[data-active]');
    if (!active) {
      setIndicator((prev) => (prev.left === 0 && prev.width === 0 ? prev : { left: 0, width: 0 }));
      return;
    }
    const listRect = list.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const left = activeRect.left - listRect.left + list.scrollLeft;
    const width = activeRect.width;
    setIndicator((prev) => (prev.left === left && prev.width === width ? prev : { left, width }));
  }, []);

  React.useLayoutEffect(() => {
    measure();
  }, [measure, value, optionCount]);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    measure();
    let active = true;
    const rafId = requestAnimationFrame(() => {
      if (active) measure();
    });
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) measure();
      });
    }
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => measure()) : null;
    observer?.observe(list);
    for (const child of Array.from(list.children)) observer?.observe(child);
    if (typeof window !== 'undefined') window.addEventListener('resize', measure);
    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      if (typeof window !== 'undefined') window.removeEventListener('resize', measure);
    };
  }, [measure, value, optionCount]);

  return { listRef, indicator };
}

export function indicatorStyle(indicator: ActiveIndicatorRect): React.CSSProperties {
  return {
    '--active-tab-left': `${indicator.left}px`,
    '--active-tab-width': `${indicator.width}px`,
  } as React.CSSProperties;
}

const RADIO_KEYS = new Set(['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End']);

/**
 * Standard single-select radiogroup keyboard navigation: roving focus, arrow keys wrap,
 * Home/End jump, and selection follows focus. Expects buttons with `role="radio"`.
 */
export function handleRovingRadioKeyDown(e: React.KeyboardEvent<HTMLElement>) {
  if (!RADIO_KEYS.has(e.key)) return;
  const group = e.currentTarget;
  const buttons = Array.from(
    group.querySelectorAll<HTMLButtonElement>('button[role="radio"]:not(:disabled)'),
  );
  if (buttons.length === 0) return;
  const target =
    e.target instanceof Element ? e.target.closest<HTMLButtonElement>('button[role="radio"]') : null;
  const currentIndex = target ? buttons.indexOf(target) : -1;

  let nextIndex: number;
  if (e.key === 'Home') {
    nextIndex = 0;
  } else if (e.key === 'End') {
    nextIndex = buttons.length - 1;
  } else {
    const direction = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    nextIndex =
      currentIndex < 0
        ? direction === 1
          ? 0
          : buttons.length - 1
        : (currentIndex + direction + buttons.length) % buttons.length;
  }

  const next = buttons[nextIndex];
  if (!next) return;
  e.preventDefault();
  next.focus();
  next.click();
}
