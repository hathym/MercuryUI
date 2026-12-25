import * as React from 'react';

const marker = '__mercurySheet';

/** A Back traversal consumes the marker before asking Base UI to close. If the
 * request is canceled (or a controlled parent keeps the sheet open), re-arm it. */
export function useSheetHistory(
  active: boolean,
  actions: React.RefObject<{ close(): void } | null>,
) {
  const entry = React.useRef<{ id: string; parent: unknown } | null>(null);
  const subscribed = React.useRef(false);
  const [revision, reconcile] = React.useReducer((n: number) => n + 1, 0);

  React.useEffect(() => {
    if (!active) return;
    subscribed.current = true;
    let rearmTimer = 0;

    if (!entry.current) {
      const state = window.history.state;
      const id = Math.random().toString(36).slice(2);
      window.history.pushState({ ...state, [marker]: id }, '');
      entry.current = { id, parent: state?.[marker] };
    }

    const onPop = (event: PopStateEvent) => {
      // A child sheet can pop back onto our entry. Only dismiss the owner
      // whose entry was consumed, not every mounted sheet.
      if (!entry.current || event.state?.[marker] !== entry.current.parent) return;
      entry.current = null;
      actions.current?.close();
      // Defer re-arm by a tick so normal/synchronous closes clean up before re-pushing.
      window.clearTimeout(rearmTimer);
      rearmTimer = window.setTimeout(() => {
        if (subscribed.current && !entry.current) reconcile();
      }, 0);
    };
    window.addEventListener('popstate', onPop);
    return () => {
      subscribed.current = false;
      window.clearTimeout(rearmTimer);
      window.removeEventListener('popstate', onPop);
      // StrictMode replays effects; let a new subscription reclaim the entry.
      queueMicrotask(() => {
        if (subscribed.current || !entry.current) return;
        if (window.history.state?.[marker] === entry.current.id) window.history.back();
        entry.current = null;
      });
    };
  }, [active, actions, revision]);
}
