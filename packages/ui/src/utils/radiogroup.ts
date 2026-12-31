import * as React from 'react';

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
