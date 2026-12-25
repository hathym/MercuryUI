import * as React from 'react';
import styles from './GlidingHighlight.module.css';

/**
 * Observes Base UI's `[data-highlighted]` (plus keyboard focus & pointerdown) inside
 * `containerRef` and smoothly glides a soft pill highlight between items.
 * Zero React re-renders per highlight move; works with keyboard, touch, and mouse.
 */
export function GlidingHighlight({
  containerRef,
  selector = '[data-highlighted]',
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  selector?: string;
}) {
  const pillRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    const pill = pillRef.current;
    if (!container || !pill) return;

    let lastVisible = false;

    const sync = (target: HTMLElement | null) => {
      if (!target || !container.contains(target)) {
        pill.style.opacity = '0';
        lastVisible = false;
        return;
      }
      // Compute offset relative to the container's *untransformed* layout box
      // so the highlight glides accurately even if a parent popup is scaling.
      const x = target.offsetLeft;
      const y = target.offsetTop;
      const w = target.offsetWidth;
      const h = target.offsetHeight;

      if (!lastVisible) {
        // Snap into place before fading in on the very first highlighted row.
        const prev = pill.style.transition;
        pill.style.transition = 'none';
        pill.style.width = `${w}px`;
        pill.style.height = `${h}px`;
        pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        pill.getBoundingClientRect();
        pill.style.transition = prev;
      } else {
        pill.style.width = `${w}px`;
        pill.style.height = `${h}px`;
        pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      pill.style.opacity = '1';
      lastVisible = true;
    };

    const update = () => {
      const el = container.querySelector<HTMLElement>(selector);
      sync(el);
    };

    const mo = new MutationObserver(update);
    mo.observe(container, {
      subtree: true,
      attributes: true,
      attributeFilter: ['data-highlighted'],
    });

    // Re-measure when Floating UI updates --anchor-width, a scrollbar appears, or viewport resizes.
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    ro?.observe(container);

    const onLeave = () => sync(null);
    const onPointerDown = (e: PointerEvent) => {
      const item = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[role="menuitem"], [role="option"], [data-row]',
      );
      if (item) sync(item);
    };

    container.addEventListener('pointerleave', onLeave);
    container.addEventListener('pointerdown', onPointerDown);
    update();

    return () => {
      mo.disconnect();
      ro?.disconnect();
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('pointerdown', onPointerDown);
    };
  }, [containerRef, selector]);

  return <div ref={pillRef} className={styles.pill} aria-hidden="true" />;
}
