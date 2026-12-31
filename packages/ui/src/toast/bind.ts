import { runToastFrame, stopToastFrame, ToastSpring, toastSpringEasing } from './physics';
import { toast, toastCountdown, type ToasterStore } from './store';

export interface ToastBindOptions {
  reducedMotion?: () => boolean;
  timeScale?: () => number;
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const osReduced = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Column layout scheduler when multiple toasts coexist (held list mode) ── */
const layoutPending = new Set<Element>();
let layoutQueued = false;

function scheduleLayout(vp: Element | null) {
  if (!vp) return;
  layoutPending.add(vp);
  if (layoutQueued) return;
  layoutQueued = true;
  requestAnimationFrame(() => {
    layoutQueued = false;
    for (const container of layoutPending) {
      if (!container.isConnected) continue;
      const gap = parseFloat(getComputedStyle(container).getPropertyValue('--mx-toast-gap')) || 8;
      const slots = [...container.querySelectorAll<HTMLElement>('[data-toast-slot]')]
        .map((s) => [Number(s.style.getPropertyValue('--mx-toast-i')) || 0, s] as const)
        .sort((a, b) => a[0] - b[0]);

      const phaseOf = (s: HTMLElement) => s.firstElementChild?.getAttribute('data-phase');
      const openCount = slots.filter(([, s]) => phaseOf(s) === 'enter' || phaseOf(s) === 'open').length;
      if (openCount > 1) container.setAttribute('data-list', '');
      else if (slots.length <= 1) container.removeAttribute('data-list');

      let acc = 0;
      for (const [, s] of slots) {
        const v = `${acc}px`;
        if (!s.style.getPropertyValue('--mx-toast-ey')) {
          s.setAttribute('data-new', '');
          requestAnimationFrame(() => requestAnimationFrame(() => s.removeAttribute('data-new')));
        }
        if (s.style.getPropertyValue('--mx-toast-ey') !== v) {
          s.style.setProperty('--mx-toast-ey', v);
        }
        if (phaseOf(s) !== 'closing' && phaseOf(s) !== 'exit') {
          acc += s.offsetHeight + gap;
        }
      }
    }
    layoutPending.clear();
  });
}

/* ── Spring-driven pill geometry, rolling copy morph & spinner catch-up ── */
function watchMotion(
  slot: HTMLElement,
  id: string,
  store: ToasterStore,
  opts: ToastBindOptions,
): () => void {
  const pill = slot.firstElementChild;
  if (!(pill instanceof HTMLElement)) return () => {};

  const body = pill.querySelector<HTMLElement>('[data-toast-body]');
  const cs = getComputedStyle(pill);
  const SIZE = parseFloat(cs.getPropertyValue('--mx-toast-size')) || 44;
  const dir = Number(cs.getPropertyValue('--mx-toast-dir')) || -1;
  const pad = parseFloat(cs.getPropertyValue('--mx-toast-pad')) || 16;
  const Y0 = dir * (SIZE + pad + 24);

  const readRadius = () => {
    const v = parseFloat(cs.getPropertyValue('--mx-toast-radius'));
    return Number.isNaN(v) ? 24 : v;
  };
  const readNum = (name: string, fallback: number) => {
    const v = parseFloat(cs.getPropertyValue(name));
    return Number.isNaN(v) ? fallback : v;
  };
  const isReduced = () => Boolean(opts.reducedMotion?.() || osReduced());

  const s0 = readNum('--mx-toast-enter-scale', 0.5);
  const stretchOn = readNum('--mx-toast-stretch', 1);
  const initialSprings = store.getState().springs;

  const w = new ToastSpring(SIZE, initialSprings.morph);
  const h = new ToastSpring(SIZE, initialSprings.morph);
  const y = new ToastSpring(Y0, initialSprings.enter);
  y.to = 0;
  const x = new ToastSpring(0, { stiffness: 520, damping: 13, mass: 1 }); // lateral error head-shake

  let phase = store.getState().toasts.find((item) => item.id === id)?.phase ?? 'enter';
  let copyEnd = SIZE;
  let actionW = 0;
  let fullW = SIZE;
  let fullH = SIZE;

  const apply = () => {
    const tp = clamp((w.x - SIZE) / Math.max(1, copyEnd - SIZE));
    const ap = actionW > 2 ? clamp((w.x - copyEnd) / actionW) : clamp((tp - 0.45) / 0.55);
    const e = (y.x - Y0) / -Y0;
    const stretch = clamp(Math.abs(y.v) / 6000, 0, 0.18) * stretchOn;
    const squash = clamp(Math.abs(w.v) / 20000, 0, 0.05);
    const k = s0 + (1 - s0) * e;

    pill.style.width = `${w.x}px`;
    pill.style.height = `${h.x}px`;
    pill.style.setProperty('--mx-toast-r', `${Math.min(h.x / 2, readRadius())}px`);
    pill.style.translate = `${x.x}px ${y.x}px`;
    pill.style.scale = `${k * (1 - stretch * 0.7) * (1 + squash * 0.5)} ${k * (1 + stretch) * (1 - squash)}`;
    pill.style.opacity = String(clamp(e * 2));
    pill.style.setProperty('--mx-toast-tp', tp.toFixed(3));
    pill.style.setProperty('--mx-toast-ap', ap.toFixed(3));
    pill.toggleAttribute('data-settled', tp >= 1);
  };

  const task = (rawDt: number) => {
    const scale = opts.timeScale?.() ?? 1;
    const dt = rawDt * Math.max(0.05, scale);
    const moving = [w.step(dt), h.step(dt), y.step(dt), x.step(dt)].some(Boolean);
    apply();
    if (!moving && phase !== 'exit') {
      pill.style.translate = 'none';
      pill.style.scale = 'none';
    }
    return moving;
  };

  const kick = () => {
    if (isReduced()) {
      [w, h, y, x].forEach((s) => {
        s.x = s.to;
        s.v = 0;
      });
      apply();
      pill.style.translate = 'none';
      pill.style.scale = 'none';
    } else {
      runToastFrame(task);
    }
  };

  let reactTimer: ReturnType<typeof setTimeout> | undefined;
  const aim = () => {
    const isOpen = phase === 'open';
    w.to = isOpen ? fullW : SIZE;
    h.to = isOpen ? fullH : SIZE;
  };

  const measure = () => {
    if (!body) return;
    const copy = body.querySelector<HTMLElement>('[data-toast-copy]');
    const action = body.querySelector<HTMLElement>('[data-toast-action], [data-toast-close]');
    const buttons = [...body.querySelectorAll<HTMLElement>('[data-toast-action], [data-toast-close]')];
    const wrapped = Boolean(copy && buttons.some((b) => b.offsetTop >= copy.offsetTop + copy.offsetHeight));
    body.toggleAttribute('data-wrapped', wrapped);

    fullW = Math.ceil((SIZE + body.offsetWidth) / 2) * 2;
    fullH = Math.max(SIZE, body.offsetHeight);
    const stacked = Boolean(action && copy && action.offsetTop >= copy.offsetTop + copy.offsetHeight);
    copyEnd = action && copy && !stacked ? SIZE + copy.offsetWidth + 6 : fullW;
    actionW = fullW - copyEnd;

    if (phase === 'open') {
      aim();
      kick();
    }
  };

  const lro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => scheduleLayout(slot.parentElement)) : null;
  lro?.observe(slot);
  scheduleLayout(slot.parentElement);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
  if (body) ro?.observe(body);
  measure();
  if (phase === 'open') {
    w.x = fullW;
    h.x = fullH;
  }
  kick();

  const react = (type: string) => {
    if (isReduced()) return;
    if (type === 'error') x.v = 380;
    else if (type === 'warning') y.v = -dir * 200;
    else return;
    kick();
  };

  let lastType = store.getState().toasts.find((item) => item.id === id)?.type;
  let count = store.getState().toasts.find((item) => item.id === id)?.count ?? 1;

  const unsub = store.subscribe(() => {
    scheduleLayout(slot.parentElement);
    const state = store.getState();
    const it = state.toasts.find((item) => item.id === id);
    if (!it) return;

    if (it.count > count && phase === 'open') {
      y.v = -dir * 240;
      kick();
    }
    count = it.count;

    if (it.type !== lastType) {
      lastType = it.type;
      if (phase === 'open') react(it.type);
    }

    if (it.phase === phase) return;
    phase = it.phase;
    if (phase === 'closing') {
      w.tune({ stiffness: 380, damping: 36 });
      h.tune({ stiffness: 380, damping: 36 });
      w.v = 320;
    } else {
      w.tune(state.springs.morph);
      h.tune(state.springs.morph);
      if (phase === 'open') {
        w.v = -260;
        clearTimeout(reactTimer);
        reactTimer = setTimeout(() => {
          if (lastType) react(lastType);
        }, 200);
      }
    }
    if (phase !== 'exit') {
      aim();
      kick();
    }
  });

  /* Rolling copy morph on in-place content swap */
  const copy = body?.querySelector<HTMLElement>('[data-toast-copy]');
  const snapshot = (el: HTMLElement) => ({
    html: el.innerHTML,
    node: el.cloneNode(true),
    w: el.offsetWidth,
    title: el.querySelector('[data-toast-title]')?.innerHTML,
    kind: `${pill.dataset.type}|${Boolean(pill.querySelector('[data-toast-progress]'))}`,
  });

  let snap = copy ? snapshot(copy) : undefined;
  let ghost: HTMLElement | undefined;
  let lastRoll = 0;

  const mo =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => {
          if (!copy || !body) return;
          const prev = snap;
          snap = snapshot(copy);
          if (
            !prev ||
            prev.html === snap.html ||
            prev.title === snap.title ||
            (prev.kind === snap.kind && snap.kind.endsWith('true')) ||
            phase !== 'open' ||
            isReduced()
          ) {
            return;
          }
          if (performance.now() - lastRoll < 450) return;
          lastRoll = performance.now();

          ghost?.remove();
          ghost = document.createElement('div');
          ghost.className = copy.className;
          ghost.setAttribute('data-toast-ghost', '');
          ghost.setAttribute('aria-hidden', 'true');
          ghost.style.width = `${prev.w}px`;
          ghost.append(...prev.node.childNodes);
          body.append(ghost);

          const g = ghost;
          const easing = 'cubic-bezier(.2,.8,.2,1)';
          if (typeof g.animate === 'function') {
            g.animate(
              [
                { opacity: 1, transform: 'none', filter: 'blur(0)' },
                { opacity: 0, transform: 'translateY(-12px)', filter: 'blur(4px)' },
              ],
              { duration: 280, easing, fill: 'forwards' },
            ).onfinish = () => g.remove();
            copy.animate(
              [
                { opacity: 0, transform: 'translateY(12px)', filter: 'blur(4px)' },
                { opacity: 1, transform: 'none', filter: 'blur(0)' },
              ],
              { duration: 380, easing },
            );
          } else {
            g.remove();
          }
        })
      : null;

  if (copy) mo?.observe(copy, { childList: true, characterData: true, subtree: true });

  /* Spinner: WAAPI rotation that catches exact mid-spin angle and eases smoothly into the full ring */
  const getSvg = () => pill.querySelector<SVGElement>('[data-toast-svg]');
  let spin: Animation | undefined;
  let spinOn: SVGElement | null = null;
  const startSpin = () => {
    spin?.cancel();
    spin = undefined;
    spinOn = getSvg();
    if (spinOn && !isReduced() && typeof spinOn.animate === 'function') {
      spin = spinOn.animate([{ rotate: '0deg' }, { rotate: '360deg' }], {
        duration: 800,
        iterations: Infinity,
      });
    }
  };

  let curType = pill.dataset.type;
  if (curType === 'loading') startSpin();
  const ready = setTimeout(() => pill.setAttribute('data-ready', ''), 900);

  const tmo =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => {
          const next = pill.dataset.type;
          if (next === curType) return;
          const was = curType;
          curType = next;
          if (next === 'loading') {
            startSpin();
            return;
          }
          const nowSvg = getSvg();
          if (nowSvg && was !== 'loading' && !isReduced() && typeof nowSvg.animate === 'function') {
            const { easing, duration } = toastSpringEasing(store.getState().springs.stack);
            nowSvg.animate(
              [
                { scale: '0.6', opacity: 0.3 },
                { scale: '1', opacity: 1 },
              ],
              { duration, easing },
            );
          }
          const svg = spinOn;
          if (was === 'loading' && spin && svg?.isConnected && typeof svg.animate === 'function') {
            const deg = ((Number(spin.currentTime ?? 0) % 800) / 800) * 360;
            spin.cancel();
            spin = undefined;
            svg.animate([{ rotate: `${deg}deg` }, { rotate: '360deg' }], {
              duration: 650,
              easing: 'cubic-bezier(.2,.7,.2,1)',
            });
          }
        })
      : null;

  const imo =
    typeof MutationObserver !== 'undefined'
      ? new MutationObserver(() => {
          if (curType === 'loading' && (!spinOn?.isConnected || spinOn !== getSvg())) {
            startSpin();
          }
        })
      : null;

  imo?.observe(pill, { childList: true, subtree: true });
  tmo?.observe(pill, { attributes: true, attributeFilter: ['data-type'] });

  return () => {
    stopToastFrame(task);
    clearTimeout(reactTimer);
    clearTimeout(ready);
    imo?.disconnect();
    tmo?.disconnect();
    spin?.cancel();
    ro?.disconnect();
    lro?.disconnect();
    mo?.disconnect();
    unsub();
    ghost?.remove();
  };
}

/* ── Pointer drag & fling dismissal ── */
function watchDrag(slot: HTMLElement, id: string, store: ToasterStore): () => void {
  let sx = 0;
  let sy = 0;
  let t0 = 0;
  let active = false;

  const edge = () =>
    slot.closest<HTMLElement>('[data-toast-viewport]')?.dataset.position?.startsWith('top') ? -1 : 1;

  const down = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as Element).closest('button')) return;
    sx = e.clientX;
    sy = e.clientY;
    t0 = e.timeStamp;
    active = true;
    slot.setPointerCapture(e.pointerId);
    slot.setAttribute('data-dragging', '');
  };

  const move = (e: PointerEvent) => {
    if (!active) return;
    const dx = e.clientX - sx;
    let dy = e.clientY - sy;
    if (dy * edge() < 0) dy *= 0.2;
    slot.style.setProperty('--mx-toast-dx', `${dx}px`);
    slot.style.setProperty('--mx-toast-dy', `${dy}px`);
  };

  const up = (e: PointerEvent) => {
    if (!active) return;
    active = false;
    const dx = e.clientX - sx;
    const rawDy = e.clientY - sy;
    const dy = rawDy * edge();
    const speed = Math.hypot(dx, dy) / Math.max(1, e.timeStamp - t0);
    const away = dy > 40 || Math.abs(dx) > 80 || (speed > 0.5 && (dy > 15 || Math.abs(dx) > 15));

    slot.removeAttribute('data-dragging');
    if (away) {
      const len = Math.hypot(dx, rawDy) || 1;
      const reach = Math.max(160, speed * 320);
      slot.setAttribute('data-flung', '');
      slot.style.setProperty('--mx-toast-dx', `${(dx / len) * reach}px`);
      slot.style.setProperty('--mx-toast-dy', `${(rawDy / len) * reach}px`);
      store.close(id, { immediate: true });
    } else {
      slot.style.removeProperty('--mx-toast-dx');
      slot.style.removeProperty('--mx-toast-dy');
    }
  };

  const cancel = () => {
    if (!active) return;
    active = false;
    slot.removeAttribute('data-dragging');
    slot.style.removeProperty('--mx-toast-dx');
    slot.style.removeProperty('--mx-toast-dy');
  };

  slot.addEventListener('pointerdown', down);
  slot.addEventListener('pointermove', move);
  slot.addEventListener('pointerup', up);
  slot.addEventListener('pointercancel', cancel);

  return () => {
    slot.removeEventListener('pointerdown', down);
    slot.removeEventListener('pointermove', move);
    slot.removeEventListener('pointerup', up);
    slot.removeEventListener('pointercancel', cancel);
  };
}

/* ── Live countdown bar for timed action toasts ── */
function watchTimerBar(
  slot: HTMLElement,
  id: string,
  store: ToasterStore,
  opts: ToastBindOptions,
): () => void {
  const clock = store[toastCountdown](id, sync);
  if (!clock) return () => {};

  const isReduced = () => Boolean(opts.reducedMotion?.() || osReduced());

  const draw = () => {
    const remaining = clock.remaining();
    slot.style.setProperty('--mx-toast-time-left', String(remaining));
    return clock.running() && remaining > 0;
  };

  function sync() {
    const item = store.getState().toasts.find((x) => x.id === id);
    if ((item?.action || item?.secondary) && item.duration > 0 && draw() && !isReduced()) {
      runToastFrame(draw);
    } else {
      stopToastFrame(draw);
    }
  }

  sync();
  return () => {
    clock.unsubscribe();
    stopToastFrame(draw);
    slot.style.removeProperty('--mx-toast-time-left');
  };
}

/** Binds spring motion, drag-to-dismiss, and countdown bar to a toast slot element. */
export function bindToast(
  slot: HTMLElement,
  id: string,
  store: ToasterStore = toast,
  opts: ToastBindOptions = {},
): () => void {
  const stopDrag = watchDrag(slot, id, store);
  const stopMotion = watchMotion(slot, id, store, opts);
  const stopTimerBar = watchTimerBar(slot, id, store, opts);
  return () => {
    stopDrag();
    stopMotion();
    stopTimerBar();
  };
}

/* ── Shared document keyboard shortcuts (Esc dismisses, Alt+T focuses newest toast) ── */
const BUSY_SELECTOR =
  'dialog,[role="dialog"],[aria-modal="true"],[role="menu"],[role="listbox"],input,textarea,select,[contenteditable]';

let keyboardMounts = 0;
const viewportStores = new Map<HTMLElement, ToasterStore>();
let priorFocus: HTMLElement | null = null;

export function registerToastViewport(el: HTMLElement, store: ToasterStore): () => void {
  viewportStores.set(el, store);
  return () => {
    viewportStores.delete(el);
  };
}

export function restoreFocusAfterToastDismiss(closingSlot: HTMLElement | null): void {
  if (!closingSlot || !closingSlot.contains(document.activeElement)) return;
  const vp = closingSlot.closest<HTMLElement>('[data-toast-viewport]');
  const remaining = vp
    ? [...vp.querySelectorAll<HTMLElement>('[data-toast-slot]')].filter(
        (s) => s !== closingSlot && s.firstElementChild?.getAttribute('data-phase') === 'open',
      )
    : [];
  const nextSlot = remaining.at(-1);
  if (nextSlot) {
    const btn = nextSlot.querySelector<HTMLElement>('button:not([tabindex="-1"])') ?? nextSlot;
    btn.focus();
    return;
  }
  if (priorFocus && priorFocus.isConnected) {
    priorFocus.focus();
    priorFocus = null;
  }
}

export function onToastKey(e: KeyboardEvent): void {
  if (e.defaultPrevented) return;
  if (e.key === 'Escape') {
    const active = document.activeElement;
    if (active?.closest(BUSY_SELECTOR)) return;

    const slot = active?.closest<HTMLElement>('[data-toast-viewport] [data-toast-slot]');
    const viewport = slot?.closest<HTMLElement>('[data-toast-viewport]');
    const store = (viewport && viewportStores.get(viewport)) ?? toast;
    const slots = viewport?.querySelectorAll<HTMLElement>('[data-toast-slot]');
    const focused = slot && slots ? store.getState().toasts[[...slots].indexOf(slot)] : undefined;
    const id = focused && (focused.phase === 'enter' || focused.phase === 'open') ? focused.id : undefined;

    if (slot && !id) return;
    const activeStores = [...new Set([toast, ...viewportStores.values()])].filter(
      (s) => s.getState().toasts.length > 0,
    );
    if (!activeStores.length) return;

    e.preventDefault();
    if (slot) restoreFocusAfterToastDismiss(slot);
    if (id) store.close(id);
    else activeStores.forEach((s) => s.dismiss());
  } else if (e.altKey && (e.code === 'KeyT' || e.key.toLowerCase() === 't')) {
    const slots = document.querySelectorAll<HTMLElement>('[data-toast-viewport] [data-toast-slot]');
    const newest = slots[slots.length - 1];
    const target = newest?.querySelector<HTMLElement>('button:not([tabindex="-1"])') ?? newest;
    if (target) {
      e.preventDefault();
      if (document.activeElement instanceof HTMLElement && !document.activeElement.closest('[data-toast-viewport]')) {
        priorFocus = document.activeElement;
      }
      const slot = target.closest<HTMLElement>('[data-toast-slot]');
      if (slot && !slot.hasAttribute('data-shortcut-focus')) {
        slot.setAttribute('data-shortcut-focus', '');
        const clear = (event: FocusEvent) => {
          if (slot.contains(event.relatedTarget as Node | null)) return;
          slot.removeAttribute('data-shortcut-focus');
          slot.removeEventListener('focusout', clear);
        };
        slot.addEventListener('focusout', clear);
      }
      target.focus();
      const viewport = target.closest<HTMLElement>('[data-toast-viewport]');
      const store = (viewport && viewportStores.get(viewport)) ?? toast;
      store.pause();
    }
  }
}

export function retainToastKeys(): () => void {
  if (typeof document === 'undefined') return () => {};
  if (keyboardMounts++ === 0) document.addEventListener('keydown', onToastKey);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--keyboardMounts === 0) document.removeEventListener('keydown', onToastKey);
  };
}
