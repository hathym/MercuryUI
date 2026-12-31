import { isMercurySoundEnabled } from '../motion/sound';
import { DEFAULT_TOAST_ICONS, mergeToastIcons } from './icons';
import { DEFAULT_TOAST_SPRINGS, mergeToastSprings } from './physics';
import { playToastChime } from './sound';
import type {
  LegacyToastAddOptions,
  ToastHeldMode,
  ToastItem,
  ToastLabels,
  ToastOptions,
  ToastPatch,
  ToastPromiseMessages,
  ToastSoundOption,
  ToastType,
  ToasterConfig,
  ToasterState,
} from './types';

export const TOAST_TIMING = {
  /** Delay while circular badge arrives before expanding into the pill. */
  openDelay: 450,
  /** Copy clears and pill shrinks back to the circular badge. */
  closing: 340,
  /** Badge exits the viewport. */
  exit: 220,
  /** Default auto-close duration for quick toasts. */
  duration: 5000,
};

/** Errors, loading indicators, and toasts with action buttons stay until dismissed (WCAG 2.2.2). */
const autoDuration = (type: ToastType, hasAction: boolean) =>
  type === 'loading' || type === 'error' || hasAction ? 0 : TOAST_TIMING.duration;

interface Entry {
  phaseTimer?: ReturnType<typeof setTimeout>;
  lifeTimer?: ReturnType<typeof setTimeout>;
  startedAt: number;
  remaining: number;
  /** Full duration restored when bumped; 0 = held until dismissed. */
  base: number;
  paused: boolean;
  countdownSubs?: Set<() => void>;
}

export const toastCountdown = Symbol('mx.toast.countdown');

const remainingLife = (e: Entry) =>
  e.lifeTimer === undefined ? e.remaining : Math.max(0, e.remaining - (Date.now() - e.startedAt));

const DEFAULT_LABELS: ToastLabels = {
  region: 'Notifications',
  dismiss: 'Dismiss notification',
};

const definedOnly = <T extends object>(o: T): Partial<T> =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

function mapLegacyType(raw?: string): ToastType {
  if (raw === 'success' || raw === 'error' || raw === 'warning' || raw === 'info' || raw === 'loading') {
    return raw;
  }
  if (raw === 'danger' || raw === 'destructive') return 'error';
  if (raw === 'accent') return 'success';
  return 'info';
}

type DocumentWithAriaNotify = Document & {
  ariaNotify?: (message: string, options?: { priority?: 'high' | 'normal' }) => void;
};

/**
 * Creates an isolated morphing toast store.
 * Most applications use the shared `toast` singleton; use `createToaster()` for
 * isolated regions or deterministic tests.
 */
export function createToaster(initialConfig?: ToasterConfig) {
  let state: ToasterState = {
    toasts: [],
    position: initialConfig?.position ?? 'top-center',
    theme: initialConfig?.theme ?? 'system',
    labels: initialConfig?.labels ? { ...DEFAULT_LABELS, ...definedOnly(initialConfig.labels) } : DEFAULT_LABELS,
    filled: initialConfig?.filled ?? false,
    springs: mergeToastSprings(DEFAULT_TOAST_SPRINGS, initialConfig?.springs),
    icons: mergeToastIcons(DEFAULT_TOAST_ICONS, initialConfig?.icons),
    status: '',
    alert: '',
  };

  let flip = false;
  const subs = new Set<() => void>();
  const entries = new Map<string, Entry>();
  let counter = 0;

  let sound: ToastSoundOption = initialConfig?.sound ?? false;
  let volume = initialConfig?.volume ?? 0.5;
  let held: ToastHeldMode = initialConfig?.held ?? 'list';
  let releasing = false;

  const pending: { id: string; type: ToastType; title: string; opts: ToastOptions; holds: boolean }[] = [];
  const live = new Map<string, string>(); // caller id -> toast item id
  const owner = new Map<string, string>(); // toast item id -> active caller id

  const doc = typeof document === 'undefined' ? undefined : document;
  let hidden = !!doc?.hidden;

  const emit = () => {
    for (const fn of subs) fn();
  };

  const setToasts = (toasts: ToastItem[]) => {
    state = { ...state, toasts };
    emit();
  };

  const find = (id: string) => state.toasts.find((t) => t.id === id);

  const patch = (id: string, p: Partial<ToastItem>) =>
    setToasts(state.toasts.map((t) => (t.id === id ? { ...t, ...p } : t)));

  /** Announces via `document.ariaNotify()` when available and always updates persistent live regions. */
  const announce = (type: ToastType, title: string, description?: string, hasAction?: boolean) => {
    try {
      if (typeof sound === 'function') sound(type);
      else if (sound === true || (sound === 'mercury' && isMercurySoundEnabled())) {
        playToastChime(type, volume);
      }
    } catch {
      // Optional sound must never prevent toast updates.
    }

    const baseMessage = description ? `${title}. ${description}` : title;
    const accessibleMessage = hasAction ? `${baseMessage}. Actions available.` : baseMessage;

    try {
      const ariaDoc = doc as DocumentWithAriaNotify | undefined;
      if (ariaDoc && typeof ariaDoc.ariaNotify === 'function') {
        ariaDoc.ariaNotify(accessibleMessage, {
          priority: type === 'error' ? 'high' : 'normal',
        });
      }
    } catch {
      // Fall back silently to live regions below.
    }

    flip = !flip;
    const text = accessibleMessage + (flip ? '\u00a0' : '');
    state = { ...state, [type === 'error' ? 'alert' : 'status']: text };
    emit();
  };

  function startLife(id: string) {
    const e = entries.get(id);
    if (!e) return;
    clearTimeout(e.lifeTimer);
    e.lifeTimer = undefined;
    if (find(id)?.phase === 'open' && !e.paused && !hidden && e.base > 0) {
      e.startedAt = Date.now();
      e.lifeTimer = setTimeout(() => close(id), e.remaining);
    }
    e.countdownSubs?.forEach((fn) => fn());
  }

  function show(type: ToastType, title: string, opts: ToastOptions = {}): string {
    const hasExtra = Boolean(
      opts.action || opts.secondary || opts.image || opts.meta || opts.className || opts.material !== undefined || opts.filled !== undefined,
    );
    if (opts.id === undefined && !hasExtra) {
      const dup = state.toasts.at(-1);
      if (
        dup &&
        dup.type === type &&
        dup.title === title &&
        dup.description === opts.description &&
        dup.duration === (opts.duration ?? autoDuration(type, false)) &&
        dup.progress === opts.progress &&
        !dup.action &&
        !dup.secondary &&
        !dup.image &&
        !dup.meta &&
        !dup.className &&
        dup.material === undefined &&
        dup.filled === undefined &&
        (dup.phase === 'enter' || dup.phase === 'open')
      ) {
        bump(dup.id);
        return owner.get(dup.id) ?? dup.id;
      }
    }

    let id = opts.id ?? `mx-toast-${++counter}`;
    if (opts.id === undefined) {
      while (entries.has(id) || live.has(id) || pending.some((x) => x.id === id)) {
        id = `mx-toast-${++counter}`;
      }
    }

    const open = state.toasts.filter((t) => t.phase === 'enter' || t.phase === 'open');
    const holds = (opts.duration ?? autoDuration(type, !!(opts.action || opts.secondary))) === 0;
    const isHeld = (t: ToastItem) => entries.get(t.id)?.base === 0 && t.type !== 'loading';

    const waiting = opts.id !== undefined ? pending.find((x) => x.id === id) : undefined;
    if (waiting) {
      Object.assign(waiting, { type, title, opts, holds });
      return id;
    }

    const same = opts.id !== undefined ? find(live.get(id) ?? id) : undefined;
    if (held === 'queue' && !releasing && !same && (open.some(isHeld) || pending.length)) {
      pending.push({ id, type, title, opts, holds });
      return id;
    }

    let cur = same ?? open.at(-1);
    if (held === 'list' && !same) {
      if (!holds) cur = open.filter((t) => !isHeld(t)).at(-1);
      else if (cur && isHeld(cur)) cur = undefined;
    }

    if (cur) {
      if (same && (same.phase === 'closing' || same.phase === 'exit')) {
        clearTimeout(entries.get(same.id)?.phaseTimer);
        patch(same.id, { phase: 'open' });
      }
      live.set(id, cur.id);
      owner.set(cur.id, id);
      patch(cur.id, { count: 1 });
      apply(cur.id, {
        type,
        title,
        description: opts.description ?? '',
        action: opts.action ?? null,
        secondary: opts.secondary ?? null,
        meta: opts.meta ?? null,
        image: opts.image ?? null,
        className: opts.className ?? null,
        filled: opts.filled ?? null,
        material: opts.material ?? null,
        progress: opts.progress ?? null,
        ...(opts.duration !== undefined && { duration: opts.duration }),
      });
      return id;
    }

    owner.set(id, id);
    const first = opts.duration ?? autoDuration(type, !!(opts.action || opts.secondary));
    const entry: Entry = { startedAt: 0, remaining: first, base: first, paused: false };
    entries.set(id, entry);

    setToasts([
      ...state.toasts,
      {
        id,
        type,
        title,
        description: opts.description,
        phase: 'enter',
        duration: entry.remaining,
        action: opts.action,
        secondary: opts.secondary,
        meta: opts.meta,
        image: opts.image,
        progress: opts.progress,
        count: 1,
        className: opts.className,
        filled: opts.filled,
        material: opts.material,
      },
    ]);

    announce(type, title, opts.description, !!(opts.action || opts.secondary));

    entry.phaseTimer = setTimeout(() => {
      if (find(id)?.phase !== 'enter') return;
      patch(id, { phase: 'open' });
      startLife(id);
    }, TOAST_TIMING.openDelay);

    return id;
  }

  function flush() {
    if (pending.length && !state.toasts.some((t) => t.phase === 'enter' || t.phase === 'open')) {
      const next = pending.shift()!;
      releasing = true;
      show(next.type, next.title, { ...next.opts, id: next.id });
      releasing = false;
    }
  }

  function update(callerId: string, p: ToastPatch) {
    const wait = pending.find((x) => x.id === callerId);
    if (wait) {
      const o = wait.opts as Record<string, unknown>;
      for (const [k, v] of Object.entries(p)) {
        if (v === undefined) continue;
        if (k === 'type') wait.type = v as ToastType;
        else if (k === 'title') wait.title = v as string;
        else o[k] = v ?? undefined;
      }
      wait.holds =
        (wait.opts.duration ?? autoDuration(wait.type, !!(wait.opts.action || wait.opts.secondary))) === 0;
      return;
    }

    const id = live.get(callerId) ?? callerId;
    if (owner.get(id) === callerId) apply(id, p);
  }

  function apply(id: string, p: ToastPatch) {
    const t = find(id);
    const e = entries.get(id);
    if (!t || !e) return;

    patch(id, {
      ...(p.title !== undefined && { title: p.title }),
      ...(p.description !== undefined && { description: p.description || undefined }),
      ...(p.progress !== undefined && { progress: p.progress ?? undefined }),
      ...(p.action !== undefined && { action: p.action ?? undefined }),
      ...(p.secondary !== undefined && { secondary: p.secondary ?? undefined }),
      ...(p.meta !== undefined && { meta: p.meta ?? undefined }),
      ...(p.image !== undefined && { image: p.image ?? undefined }),
      ...(p.className !== undefined && { className: p.className ?? undefined }),
      ...(p.filled !== undefined && { filled: p.filled ?? undefined }),
      ...(p.material !== undefined && { material: p.material ?? undefined }),
      ...(p.type !== undefined && { type: p.type }),
    });

    if (p.duration !== undefined) {
      e.remaining = p.duration;
    } else if (p.type !== undefined || p.action !== undefined || p.secondary !== undefined) {
      const n = find(id)!;
      e.remaining = autoDuration(n.type, !!(n.action || n.secondary));
    }

    if (p.duration !== undefined || p.type !== undefined || p.action !== undefined || p.secondary !== undefined) {
      e.base = e.remaining;
      patch(id, { duration: e.remaining });
    }

    startLife(id);

    const quiet =
      p.progress !== undefined &&
      p.type === undefined &&
      !(
        p.progress === 1 &&
        ((p.title !== undefined && p.title !== t.title) ||
          (p.description !== undefined && p.description !== t.description))
      );

    if (!quiet && (p.title !== undefined || p.description !== undefined || p.type !== undefined)) {
      const next = find(id);
      announce(
        p.type ?? t.type,
        p.title ?? t.title,
        p.description !== undefined ? p.description || undefined : t.description,
        !!(next?.action || next?.secondary),
      );
    }
  }

  function act(id: string, which: 'action' | 'secondary' = 'action') {
    const current = find(id);
    if (!current || current.phase === 'closing' || current.phase === 'exit') return;
    const caller = owner.get(id);
    const result = current[which]?.onClick();
    if (owner.get(id) !== caller || find(id) !== current) return;
    if (result && typeof result === 'object' && !('then' in result)) {
      apply(id, { action: null, secondary: null, ...result });
    } else {
      close(id);
    }
  }

  function bump(id: string) {
    const e = entries.get(id);
    const t = find(id);
    if (!e || !t) return;
    patch(id, { count: t.count + 1 });
    e.remaining = e.base;
    startLife(id);
  }

  function dismiss(id?: string, opts: { immediate?: boolean } = {}) {
    if (id === undefined) {
      pending.length = 0;
      state.toasts.forEach((t) => close(t.id, opts));
      return;
    }
    const waiting = pending.findIndex((x) => x.id === id);
    if (waiting >= 0) {
      pending.splice(waiting, 1);
      return;
    }
    const callerId = id;
    const resolvedId = live.get(callerId) ?? callerId;
    if (owner.get(resolvedId) !== callerId) {
      live.delete(callerId);
      return;
    }
    close(resolvedId, opts);
  }

  function close(id: string, opts: { immediate?: boolean } = {}) {
    const t = find(id);
    const e = entries.get(id);
    if (!t || !e || t.phase === 'exit' || (t.phase === 'closing' && !opts.immediate)) return;
    clearTimeout(e.phaseTimer);
    stopLife(e);
    const leave = () => {
      patch(id, { phase: 'exit' });
      e.phaseTimer = setTimeout(() => {
        entries.delete(id);
        owner.delete(id);
        live.forEach((v, k) => {
          if (v === id) live.delete(k);
        });
        setToasts(state.toasts.filter((x) => x.id !== id));
        flush();
      }, TOAST_TIMING.exit);
    };
    if (opts.immediate) return leave();
    patch(id, { phase: 'closing' });
    e.phaseTimer = setTimeout(leave, TOAST_TIMING.closing);
  }

  function stopLife(e: Entry) {
    if (e.lifeTimer === undefined) return;
    e.remaining = remainingLife(e);
    clearTimeout(e.lifeTimer);
    e.lifeTimer = undefined;
    e.countdownSubs?.forEach((fn) => fn());
  }

  function pause(id?: string) {
    if (id === undefined) {
      for (const key of entries.keys()) pause(key);
      return;
    }
    const e = entries.get(id);
    if (!e || e.paused) return;
    e.paused = true;
    stopLife(e);
  }

  function resume(id?: string) {
    if (id === undefined) {
      for (const key of entries.keys()) resume(key);
      return;
    }
    const e = entries.get(id);
    if (!e) return;
    e.paused = false;
    startLife(id);
  }

  doc?.addEventListener('visibilitychange', () => {
    if (hidden === doc.hidden) return;
    hidden = doc.hidden;
    if (hidden) entries.forEach(stopLife);
    else entries.forEach((_, id) => startLife(id));
  });

  function promise<T>(p: Promise<T> | (() => Promise<T>), m: ToastPromiseMessages<T>): Promise<T> {
    const id = show('loading', m.loading);
    let pr: Promise<T>;
    try {
      pr = typeof p === 'function' ? p() : p;
    } catch (err) {
      pr = Promise.reject(err);
    }
    pr.then(
      (v) =>
        update(id, {
          type: 'success',
          title: typeof m.success === 'function' ? m.success(v) : m.success,
        }),
      (err) =>
        update(id, {
          type: 'error',
          title: typeof m.error === 'function' ? m.error(err) : m.error,
        }),
    );
    return pr;
  }

  function add(opts: LegacyToastAddOptions): string {
    const type = mapLegacyType(opts.type);
    const title = opts.title ?? opts.description ?? 'Notification';
    const description = opts.title ? opts.description : undefined;
    return show(type, title, {
      id: opts.id,
      description,
      duration: opts.duration ?? opts.timeout,
      action: opts.action,
      secondary: opts.secondary,
      meta: opts.meta,
      image: opts.image,
      progress: opts.progress,
      className: opts.className,
      filled: opts.filled,
      material: opts.material,
    });
  }

  function configure(c: ToasterConfig) {
    if (c.held) held = c.held;
    if (c.sound !== undefined) sound = c.sound;
    if (c.volume !== undefined) volume = c.volume;

    const nextLabels = c.labels ? { ...state.labels, ...definedOnly(c.labels) } : state.labels;
    const nextSprings = c.springs ? mergeToastSprings(state.springs, c.springs) : state.springs;
    const nextIcons = c.icons ? mergeToastIcons(state.icons, c.icons) : state.icons;
    const nextPosition = c.position ?? state.position;
    const nextTheme = c.theme ?? state.theme;
    const nextFilled = c.filled ?? state.filled;

    if (
      nextPosition !== state.position ||
      nextTheme !== state.theme ||
      nextFilled !== state.filled ||
      nextLabels.region !== state.labels.region ||
      nextLabels.dismiss !== state.labels.dismiss ||
      c.springs !== undefined ||
      c.icons !== undefined
    ) {
      state = {
        ...state,
        position: nextPosition,
        theme: nextTheme,
        filled: nextFilled,
        labels: nextLabels,
        springs: nextSprings,
        icons: nextIcons,
      };
      emit();
    }
  }

  return {
    [toastCountdown](id: string, onChange: () => void) {
      const e = entries.get(id);
      if (!e) return;
      const listeners = (e.countdownSubs ??= new Set());
      listeners.add(onChange);
      return {
        remaining: () => (e.base > 0 ? Math.min(1, remainingLife(e) / e.base) : 1),
        running: () => e.lifeTimer !== undefined,
        unsubscribe: () => {
          listeners.delete(onChange);
        },
      };
    },
    show,
    add,
    success: (title: string, o?: ToastOptions) => show('success', title, o),
    error: (title: string, o?: ToastOptions) => show('error', title, o),
    warning: (title: string, o?: ToastOptions) => show('warning', title, o),
    info: (title: string, o?: ToastOptions) => show('info', title, o),
    loading: (title: string, o?: ToastOptions) => show('loading', title, o),
    promise,
    update,
    act,
    dismiss,
    close,
    pause,
    resume,
    configure,
    subscribe(fn: () => void) {
      subs.add(fn);
      return () => {
        subs.delete(fn);
      };
    },
    getState: () => state,
  };
}

export type ToasterStore = ReturnType<typeof createToaster>;

/** Global MercuryUI morphing toast controller. Render `<Toaster />` once at your app root. */
export const toast: ToasterStore = createToaster();
