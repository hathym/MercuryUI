import { useLayoutEffect, useRef } from 'react';
import { useResolvedMotion } from '../motion/MotionProvider';
import { useSpringAnimation } from '../motion/useSpring';

const PILL_FOLLOW = { response: 0.375, dampingRatio: 0.853 };
const PILL_LEAD = { response: 0.335, dampingRatio: 0.831 };

// Give each edge its own velocity. The leading edge moves sooner so the
// selection stretches in the direction of travel and contracts as it settles.
export function useSelectionPill() {
  const mode = useResolvedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const left = useSpringAnimation(value => {
    ref.current?.style.setProperty('--mx-pill-left', value + 'px');
  });
  const right = useSpringAnimation(value => {
    ref.current?.style.setProperty('--mx-pill-right', value + 'px');
  });

  useLayoutEffect(() => {
    if (ref.current) ref.current.dataset.motion = mode;
  }, [mode]);

  useLayoutEffect(() => {
    const pill = ref.current;
    const list = pill?.parentElement;
    if (!list || !pill) return;
    let initialized = false;
    const sync = () => {
      const item = list.querySelector<HTMLElement>(':scope > [aria-selected="true"], :scope > [data-active]:not([data-active="false"])');
      if (!item || !item.offsetWidth) {
        initialized = false;
        list.style.setProperty('--active-tab-width', '0px');
        list.style.setProperty('--active-tab-left', '0px');
        pill.style.visibility = 'hidden';
        return;
      }
      pill.style.visibility = '';
      const x = item.offsetLeft;
      const end = x + item.offsetWidth;
      list.style.setProperty('--active-tab-width', item.offsetWidth + 'px');
      list.style.setProperty('--active-tab-left', x + 'px');
      if (!initialized) {
        left.setImmediate(x);
        right.setImmediate(end);
        initialized = true;
        return;
      }
      const forward = x > left.stateRef.current.value;
      if (x !== left.stateRef.current.target)
        left.animateTo(x, { config: forward ? PILL_FOLLOW : PILL_LEAD });
      if (end !== right.stateRef.current.target)
        right.animateTo(end, { config: forward ? PILL_LEAD : PILL_FOLLOW });
    };
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(sync);
    if (!resize) window.addEventListener('resize', sync);
    const observe = () => {
      if (resize) {
        resize.disconnect();
        resize.observe(list);
        for (const child of list.children) if (child !== pill) resize.observe(child);
      }
      sync();
    };
    const changes = new MutationObserver(records => {
      if (records.some(record => record.type === 'childList' && record.target === list)) observe();
      else if (records.some(record => record.type === 'attributes' && record.target.parentElement === list)) sync();
    });
    changes.observe(list, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['aria-selected', 'data-active'] });
    observe();
    return () => {
      if (resize) resize.disconnect();
      else window.removeEventListener('resize', sync);
      changes.disconnect();
    };
  }, [left, right]);
  return ref;
}
