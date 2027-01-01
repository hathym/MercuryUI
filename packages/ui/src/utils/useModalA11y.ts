import * as React from 'react';

interface ModalEntry {
  id: number;
  container: HTMLElement;
  layer: HTMLElement | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

let nextModalId = 1;
const modalStack: ModalEntry[] = [];
const savedInert = new WeakMap<Element, boolean>();
let savedScroll: {
  overflow: string;
  paddingInlineEnd: string;
  overscrollBehavior: string;
} | null = null;

function isFocusableVisible(el: HTMLElement): boolean {
  if (el.hidden || el.getAttribute('aria-hidden') === 'true') return false;
  if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') return false;
  if (el.tabIndex < 0) return false;
  if (el.closest('[inert]')) return false;
  return el.getClientRects().length > 0;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    isFocusableVisible,
  );
}

function isBodyOverlayExempt(el: Element): boolean {
  const tag = el.tagName;
  return tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE';
}

function syncBodyInert() {
  if (typeof document === 'undefined') return;
  const top = modalStack[modalStack.length - 1];
  const children = Array.from(document.body.children);

  if (!top) {
    for (const child of children) {
      if (savedInert.has(child)) {
        const prev = savedInert.get(child)!;
        (child as HTMLElement).inert = prev;
        savedInert.delete(child);
      }
    }
    return;
  }

  const keepInteractive = top.layer ?? top.container;
  for (const child of children) {
    if (isBodyOverlayExempt(child)) continue;
    const isTopBranch = child === keepInteractive || child.contains(keepInteractive);
    if (!savedInert.has(child)) {
      savedInert.set(child, Boolean((child as HTMLElement).inert));
    }
    (child as HTMLElement).inert = !isTopBranch;
  }
}

function acquireScrollLock() {
  if (typeof document === 'undefined' || savedScroll) return;
  const html = document.documentElement;
  const scrollbarW = Math.max(0, window.innerWidth - html.clientWidth);
  savedScroll = {
    overflow: html.style.overflow,
    paddingInlineEnd: html.style.paddingInlineEnd,
    overscrollBehavior: html.style.overscrollBehavior,
  };
  html.style.overflow = 'hidden';
  html.style.overscrollBehavior = 'contain';
  if (scrollbarW > 0) {
    const existing = parseFloat(getComputedStyle(html).paddingInlineEnd) || 0;
    html.style.paddingInlineEnd = `${existing + scrollbarW}px`;
  }
}

function releaseScrollLock() {
  if (typeof document === 'undefined' || !savedScroll) return;
  const html = document.documentElement;
  html.style.overflow = savedScroll.overflow;
  html.style.paddingInlineEnd = savedScroll.paddingInlineEnd;
  html.style.overscrollBehavior = savedScroll.overscrollBehavior;
  savedScroll = null;
}

export interface UseModalA11yOptions {
  open: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  /** Optional portal root element containing both backdrop and dialog (kept non-inert). */
  layerRef?: React.RefObject<HTMLElement | null>;
  /** Optional preferred element to focus when opened. */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  /** Optional fallback element to restore focus to if activeElement was lost. */
  returnFocusRef?: React.RefObject<HTMLElement | null>;
  onClose: () => void;
}

/**
 * Complete accessible modal controller for custom portal overlays:
 * - LIFO focus trapping (Tab / Shift+Tab + focusin guard)
 * - Background inertness on all non-active document.body siblings
 * - Scroll locking with scrollbar-width compensation (zero layout shift)
 * - Topmost-only Escape dismissal
 * - Reliable focus restoration after lifting inertness
 */
export function useModalA11y({
  open,
  containerRef,
  layerRef,
  initialFocusRef,
  returnFocusRef,
  onClose,
}: UseModalA11yOptions) {
  const onCloseRef = React.useRef(onClose);
  onCloseRef.current = onClose;

  React.useLayoutEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const container = containerRef.current;
    if (!container) return;

    const prevActive =
      document.activeElement instanceof HTMLElement && document.activeElement !== document.body
        ? document.activeElement
        : null;
    const fallbackReturn = returnFocusRef?.current ?? null;

    const id = nextModalId++;
    const entry: ModalEntry = {
      id,
      container,
      layer: layerRef?.current ?? container,
      onClose: () => onCloseRef.current(),
    };

    const wasEmpty = modalStack.length === 0;
    modalStack.push(entry);
    if (wasEmpty) acquireScrollLock();
    syncBodyInert();

    const isTop = () => modalStack[modalStack.length - 1]?.id === id;

    // Move focus inside the modal cleanly.
    const moveInitialFocus = () => {
      if (!isTop()) return;
      const preferred = initialFocusRef?.current;
      if (preferred && container.contains(preferred) && isFocusableVisible(preferred)) {
        preferred.focus({ preventScroll: true });
        return;
      }
      if (container.contains(document.activeElement)) return;
      const focusables = getFocusableElements(container);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        if (!container.hasAttribute('tabindex')) container.setAttribute('tabindex', '-1');
        container.focus({ preventScroll: true });
      }
    };
    moveInitialFocus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isTop()) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusables = getFocusableElements(container);
      if (focusables.length === 0) {
        e.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !container.contains(active) || active === container) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus({ preventScroll: true });
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      if (!isTop()) return;
      const target = e.target;
      if (!(target instanceof Node) || container.contains(target)) return;
      const focusables = getFocusableElements(container);
      (focusables[0] ?? container).focus({ preventScroll: true });
    };

    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('focusin', onFocusIn, true);

    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('focusin', onFocusIn, true);

      const idx = modalStack.findIndex((m) => m.id === id);
      if (idx !== -1) modalStack.splice(idx, 1);

      syncBodyInert();
      if (modalStack.length === 0) releaseScrollLock();

      // Restore focus AFTER lifting inertness so focus is accepted immediately.
      const restoreTarget =
        (prevActive && prevActive.isConnected && !prevActive.closest('[inert]') && prevActive) ||
        (fallbackReturn && fallbackReturn.isConnected && !fallbackReturn.closest('[inert]')
          ? fallbackReturn
          : null);

      const topAfter = modalStack[modalStack.length - 1];
      if (restoreTarget && (!topAfter || topAfter.container.contains(restoreTarget))) {
        restoreTarget.focus({ preventScroll: true });
      }
    };
  }, [open, containerRef, layerRef, initialFocusRef, returnFocusRef]);
}
