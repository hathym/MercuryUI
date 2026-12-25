import * as React from 'react';
import type { GooeyLayerRefs } from '../goo/GooeyLayer';
import { computeNeckGeometry, type Rect, type Side } from '../goo/neck';
import {
  useMotionSettings,
  useReportMorphPerformance,
  useResolvedMotion,
  type ResolvedMotion,
} from '../motion/MotionProvider';
import { stepSpring, type SpringState } from '../motion/spring';

export interface MorphActions {
  unmount: () => void;
  close: () => void;
}

export interface LiquidMorphController {
  open: boolean;
  triggerRef: React.RefObject<HTMLElement | null>;
  actionsRef: React.RefObject<MorphActions | null>;
  gooRef: React.RefObject<GooeyLayerRefs | null>;
  gooId: string;
  resolvedMotion: ResolvedMotion;
  springRef: React.RefObject<SpringState>;
  closingRef: React.RefObject<boolean>;
  startVersion: number;
  beginOpenChange: (
    nextOpen: boolean,
    details: { trigger: Element | undefined; preventUnmountOnClose: () => void; isCanceled: boolean },
  ) => void;
}

interface MorphGeometryCache {
  tRect: Rect;
  pRect: Rect;
  side: Side;
  posTransform: string;
  posTop: string;
  posLeft: string;
  tRadius: number;
  pRadius: number;
  triggerBg: string;
  surfaceBg: string;
  opaquePair: boolean;
  sameSurface: boolean;
}

function isTransparent(color: string): boolean {
  if (!color || color === 'transparent') return true;
  if (/rgba\([^,]+,[^,]+,[^,]+,\s*0(\.0+)?\s*\)/i.test(color)) return true;
  if (/\/\s*0(\.0+)?\s*\)/.test(color)) return true;
  return false;
}

function parseRgb(color: string): [number, number, number, number] | null {
  const m = color.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/i);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] !== undefined ? Number(m[4]) : 1];
}

function colorsMatch(a: string, b: string): boolean {
  if (isTransparent(a) || isTransparent(b)) return false;
  if (a === b) return true;
  const ra = parseRgb(a);
  const rb = parseRgb(b);
  if (!ra || !rb) return false;
  if (ra[3] < 0.92 || rb[3] < 0.92) return false;
  return Math.max(Math.abs(ra[0] - rb[0]), Math.abs(ra[1] - rb[1]), Math.abs(ra[2] - rb[2])) <= 22;
}

function readSide(el: HTMLElement): Side {
  const attr = el.getAttribute('data-side');
  if (attr === 'top' || attr === 'bottom' || attr === 'left' || attr === 'right') return attr;
  if (attr === 'inline-start') return 'left';
  if (attr === 'inline-end') return 'right';
  return 'bottom';
}

function parseRadius(el: HTMLElement, rect: Rect): number {
  const raw = parseFloat(getComputedStyle(el).borderTopLeftRadius);
  const maxR = Math.min(rect.width, rect.height) / 2;
  return Number.isFinite(raw) ? Math.min(raw, maxR) : 0;
}

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Shared state controller for any Base UI popup component (Popover, Select, Menu, Combobox)
 * that uses the Mercury liquid droplet morph with velocity-preserving interruption.
 */
export function useLiquidMorphController(
  openProp: boolean | undefined,
  defaultOpen: boolean,
  externalActionsRef: React.RefObject<MorphActions | null> | undefined,
) {
  const resolvedMotion = useResolvedMotion();
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = isControlled ? openProp : internalOpen;

  const triggerRef = React.useRef<HTMLElement | null>(null);
  const localActionsRef = React.useRef<MorphActions | null>(null);
  const gooRef = React.useRef<GooeyLayerRefs | null>(null);
  const gooId = React.useId().replace(/:/g, '');
  const springRef = React.useRef<SpringState>({
    value: open ? 1 : 0,
    velocity: 0,
    target: open ? 1 : 0,
  });
  const closingRef = React.useRef(false);
  const [startVersion, setStartVersion] = React.useState(0);

  const actionsRef = React.useMemo<React.RefObject<MorphActions | null>>(
    () => ({
      get current() {
        return localActionsRef.current;
      },
      set current(value) {
        localActionsRef.current = value;
        if (externalActionsRef) {
          (externalActionsRef as React.MutableRefObject<MorphActions | null>).current = value;
        }
      },
    }),
    [externalActionsRef],
  );

  const beginOpenChange = React.useCallback<LiquidMorphController['beginOpenChange']>(
    (nextOpen, details) => {
      if (details.trigger instanceof HTMLElement) {
        triggerRef.current = details.trigger;
      }
      if (!nextOpen && resolvedMotion !== 'reduced') {
        details.preventUnmountOnClose();
        closingRef.current = true;
      } else if (nextOpen) {
        closingRef.current = false;
      }
    },
    [resolvedMotion],
  );

  const commitOpenChange = React.useCallback(
    (nextOpen: boolean, isCanceled: boolean) => {
      if (!isCanceled) {
        if (!isControlled) setInternalOpen(nextOpen);
        setStartVersion((v) => v + 1);
      } else if (!nextOpen) {
        closingRef.current = false;
      }
    },
    [isControlled],
  );

  const controller = React.useMemo<LiquidMorphController>(
    () => ({
      open,
      triggerRef,
      actionsRef,
      gooRef,
      gooId,
      resolvedMotion,
      springRef,
      closingRef,
      startVersion,
      beginOpenChange,
    }),
    [open, actionsRef, gooId, resolvedMotion, startVersion, beginOpenChange],
  );

  return { controller, commitOpenChange };
}

/**
 * Runs the rAF spring morph loop on a popup element, its opaque surface, its clip wrapper,
 * its content container (blurred -> sharp), and its sibling GooeyLayer SVG bridge.
 *
 * Geometry and computed colors are measured once per morph cycle (and invalidated on
 * viewport resize/scroll) so every animation frame performs zero synchronous layout reads.
 */
export function useLiquidMorphPopup(
  ctx: LiquidMorphController,
  positionerRef: React.RefObject<HTMLDivElement | null> | null,
  refs: {
    popupRef: React.RefObject<HTMLDivElement | null>;
    surfaceRef: React.RefObject<HTMLDivElement | null>;
    clipRef: React.RefObject<HTMLDivElement | null>;
    contentRef: React.RefObject<HTMLDivElement | null>;
  },
) {
  const settings = useMotionSettings();
  const reportPerformance = useReportMorphPerformance();
  const rafRef = React.useRef(0);
  const cacheRef = React.useRef<MorphGeometryCache | null>(null);
  const morphingAttrRef = React.useRef(false);
  const lastRadiusRef = React.useRef<string>('');
  const openRef = React.useRef(ctx.open);
  openRef.current = ctx.open;
  const modeRef = React.useRef(ctx.resolvedMotion);
  modeRef.current = ctx.resolvedMotion;
  const settingsRef = React.useRef(settings);
  settingsRef.current = settings;

  const { popupRef, surfaceRef, clipRef, contentRef } = refs;

  const clearNeck = React.useCallback(() => {
    const goo = ctx.gooRef.current;
    if (!goo?.svg || !goo.path) return;
    goo.svg.style.opacity = '0';
    goo.path.removeAttribute('d');
  }, [ctx.gooRef]);

  const setMorphingAttr = React.useCallback(
    (active: boolean) => {
      if (morphingAttrRef.current === active) return;
      morphingAttrRef.current = active;
      const trigger = ctx.triggerRef.current;
      const popup = popupRef.current;
      if (active) {
        trigger?.setAttribute('data-morphing', '');
        popup?.setAttribute('data-morphing', '');
      } else {
        trigger?.removeAttribute('data-morphing');
        popup?.removeAttribute('data-morphing');
      }
    },
    [ctx.triggerRef, popupRef],
  );

  const measureGeometry = React.useCallback((): MorphGeometryCache | null => {
    const popup = popupRef.current;
    const surface = surfaceRef.current;
    const positioner = positionerRef?.current ?? popup?.parentElement ?? null;
    const trigger = ctx.triggerRef.current;
    if (!popup || !surface || !positioner || !trigger) return null;

    const posTransform = positioner.style.transform;
    const posTop = positioner.style.top;
    const posLeft = positioner.style.left;

    // Wait for Floating UI to finish initial placement before locking geometry:
    // on the first layout effect of a freshly mounted portal, Positioner sits at (0, 0)
    // with no transform until Floating UI resolves computePosition().
    const isUnpositioned =
      !posTransform ||
      posTransform === 'translate(0px, 0px)' ||
      posTransform === 'translate3d(0px, 0px, 0px)';

    const tRect = trigger.getBoundingClientRect();
    const pRect = positioner.getBoundingClientRect();
    if (pRect.width < 1 || pRect.height < 1) return null;

    if (isUnpositioned && pRect.left === 0 && pRect.top === 0 && (tRect.left > 40 || tRect.top > 40)) {
      return null;
    }

    const side = readSide(positioner);
    const tRadius = parseRadius(trigger, tRect);
    const pRadius = parseRadius(popup, pRect);
    const triggerBg = getComputedStyle(trigger).backgroundColor;
    const surfaceBg = getComputedStyle(surface).backgroundColor;
    const opaquePair = !isTransparent(triggerBg) && !isTransparent(surfaceBg);
    const sameSurface = opaquePair && colorsMatch(triggerBg, surfaceBg);

    const cache: MorphGeometryCache = {
      tRect,
      pRect,
      side,
      posTransform,
      posTop,
      posLeft,
      tRadius,
      pRadius,
      triggerBg,
      surfaceBg,
      opaquePair,
      sameSurface,
    };
    cacheRef.current = cache;
    return cache;
  }, [ctx.triggerRef, popupRef, positionerRef, surfaceRef]);

  const applyFrame = React.useCallback(
    (progress: number, mode: ResolvedMotion) => {
      const popup = popupRef.current;
      const surface = surfaceRef.current;
      const clip = clipRef.current;
      const content = contentRef.current;
      const positioner = positionerRef?.current ?? popup?.parentElement ?? null;
      if (!popup || !surface || !content || !positioner) return;

      const clamped = clamp(progress, 0, 1);

      if (!ctx.triggerRef.current || mode === 'reduced') {
        popup.style.transform = '';
        popup.style.opacity = '';
        surface.style.borderRadius = '';
        if (clip) clip.style.borderRadius = '';
        lastRadiusRef.current = '';
        content.style.opacity = '';
        content.style.transform = '';
        content.style.filter = '';
        clearNeck();
        setMorphingAttr(false);
        return;
      }

      // Cheap inline-style string check (zero reflow) to detect when Floating UI
      // updates Positioner coordinates asynchronously after mount.
      const existing = cacheRef.current;
      const stale =
        !existing ||
        existing.posTransform !== positioner.style.transform ||
        existing.posTop !== positioner.style.top ||
        existing.posLeft !== positioner.style.left ||
        existing.side !== readSide(positioner);

      const geo = stale ? measureGeometry() : existing;
      if (!geo) {
        popup.style.opacity = '0';
        clearNeck();
        return;
      }

      const { tRect, pRect, side, tRadius, pRadius, triggerBg, surfaceBg, sameSurface } = geo;

      // When the trigger has a distinct color or transparent fill (e.g. primary accent button,
      // destructive button, outline/ghost trigger), a gooey neck or starting buried inside the
      // trigger causes jarring color blending. Use a clean, origin-aware spring drop instead.
      if (!sameSurface) {
        const overshoot = progress > 1 ? progress - 1 : 0;
        const dropEase = 1 - Math.pow(1 - clamped, 1.8);
        const scale = lerp(0.92, 1, dropEase) + overshoot * 0.25;
        const offsetPx = (1 - dropEase) * 10;
        const ox = side === 'right' ? -offsetPx : side === 'left' ? offsetPx : 0;
        const oy = side === 'bottom' ? -offsetPx : side === 'top' ? offsetPx : 0;

        popup.style.transform = `translate3d(${ox.toFixed(2)}px, ${oy.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        popup.style.opacity = clamped >= 0.995 ? '' : clamp(clamped / 0.35, 0, 1).toFixed(3);
        if (lastRadiusRef.current !== '') {
          lastRadiusRef.current = '';
          surface.style.borderRadius = '';
          if (clip) clip.style.borderRadius = '';
        }
        content.style.opacity = '';
        content.style.transform = '';
        content.style.filter = '';
        clearNeck();
        setMorphingAttr(false);
        return;
      }

      const isHoriz = side === 'left' || side === 'right';
      const tcx = tRect.left + tRect.width / 2;
      const tcy = tRect.top + tRect.height / 2;
      const pcx = pRect.left + pRect.width / 2;
      const pcy = pRect.top + pRect.height / 2;

      const s0 = clamp(
        Math.min((tRect.width * 0.84) / pRect.width, (tRect.height * 0.84) / pRect.height),
        0.1,
        0.8,
      );
      const scaleEase = Math.pow(clamped, 1.15);
      const overshoot = progress > 1 ? progress - 1 : 0;
      const baseScale = lerp(s0, 1, scaleEase) + overshoot * 0.85;

      const stretchWave = Math.sin(clamped * Math.PI);
      const stretch = mode === 'liquid' ? stretchWave * 0.06 : stretchWave * 0.022;
      const sx = Math.max(0.1, baseScale * (isHoriz ? 1 + stretch : 1 - stretch * 0.65));
      const sy = Math.max(0.1, baseScale * (isHoriz ? 1 - stretch * 0.65 : 1 + stretch));

      const travelEase = 1 - Math.pow(1 - clamped, 1.45);
      const tx = lerp(tcx - pcx, 0, travelEase) + (pcx - tcx) * overshoot * 0.3;
      const ty = lerp(tcy - pcy, 0, travelEase) + (pcy - tcy) * overshoot * 0.3;

      popup.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      popup.style.opacity =
        mode === 'liquid' ? '1' : String(clamp(clamped / 0.14, 0, 1));

      const maxR = Math.min(pRect.width, pRect.height) / 2;
      const morphRadius = Math.min(
        maxR,
        lerp(maxR * 0.88, pRadius, clamp(scaleEase * 1.15, 0, 1)),
      );
      const radiusCss = clamped >= 0.995 ? '' : `${morphRadius.toFixed(1)}px`;
      if (radiusCss !== lastRadiusRef.current) {
        lastRadiusRef.current = radiusCss;
        surface.style.borderRadius = radiusCss;
        if (clip) clip.style.borderRadius = radiusCss;
      }

      // Content sharpens after the surface clears the trigger.
      const cp = clamp((clamped - 0.3) / 0.64, 0, 1);
      const cEased = cp * cp * (3 - 2 * cp);
      const shiftAmt = (1 - cEased) * 7;
      const cdx = side === 'right' ? -shiftAmt : side === 'left' ? shiftAmt : 0;
      const cdy = side === 'bottom' ? -shiftAmt : side === 'top' ? shiftAmt : 0;
      content.style.opacity = cEased >= 0.999 ? '' : cEased.toFixed(3);
      content.style.transform =
        cEased >= 0.999
          ? ''
          : `translate3d(${cdx.toFixed(1)}px, ${cdy.toFixed(1)}px, 0) scale(${(0.96 + 0.04 * cEased).toFixed(4)})`;

      if (mode === 'liquid') {
        const bp = clamp((clamped - 0.42) / 0.52, 0, 1);
        const blurPx = (1 - bp) * (1 - bp) * 4.5;
        content.style.filter = blurPx > 0.12 ? `blur(${blurPx.toFixed(2)}px)` : '';
      } else {
        content.style.filter = '';
      }

      const animW = pRect.width * sx;
      const animH = pRect.height * sy;
      const animCx = pcx + tx;
      const animCy = pcy + ty;
      const animRect: Rect = {
        left: animCx - animW / 2,
        top: animCy - animH / 2,
        right: animCx + animW / 2,
        bottom: animCy + animH / 2,
        width: animW,
        height: animH,
      };
      const animRx = Math.min(morphRadius * sx, animW / 2);
      const animRy = Math.min(morphRadius * sy, animH / 2);
      const drawNeck = mode === 'liquid' && sameSurface;

      if (drawNeck) {
        const neck = computeNeckGeometry(
          tRect,
          tRadius,
          tRadius,
          animRect,
          animRx,
          animRy,
          side,
          clamped,
        );
        setMorphingAttr(neck.connected || clamped < 0.84);
        const goo = ctx.gooRef.current;
        if (goo?.svg && goo.path && goo.grad && goo.stop0 && goo.stop1 && neck.path && neck.bounds) {
          const b = neck.bounds;
          const bw = Math.ceil(b.width);
          const bh = Math.ceil(b.height);
          goo.svg.setAttribute('width', String(bw));
          goo.svg.setAttribute('height', String(bh));
          goo.svg.setAttribute(
            'viewBox',
            `${b.left.toFixed(1)} ${b.top.toFixed(1)} ${b.width.toFixed(1)} ${b.height.toFixed(1)}`,
          );
          goo.svg.style.width = `${bw}px`;
          goo.svg.style.height = `${bh}px`;
          goo.svg.style.transform = `translate3d(${b.left.toFixed(1)}px, ${b.top.toFixed(1)}px, 0)`;
          goo.svg.style.opacity = neck.opacity.toFixed(3);

          goo.grad.setAttribute('x1', tcx.toFixed(1));
          goo.grad.setAttribute('y1', tcy.toFixed(1));
          goo.grad.setAttribute('x2', animCx.toFixed(1));
          goo.grad.setAttribute('y2', animCy.toFixed(1));
          goo.stop0.setAttribute('stop-color', triggerBg);
          goo.stop1.setAttribute('stop-color', surfaceBg);
          goo.path.setAttribute('d', neck.path);
        } else {
          clearNeck();
        }
      } else {
        clearNeck();
        setMorphingAttr(clamped < 0.84);
      }
    },
    [clearNeck, clipRef, contentRef, ctx.gooRef, ctx.triggerRef, measureGeometry, popupRef, positionerRef, setMorphingAttr, surfaceRef],
  );

  const settleAtOpen = React.useCallback(() => {
    const popup = popupRef.current;
    const surface = surfaceRef.current;
    const clip = clipRef.current;
    const content = contentRef.current;
    if (popup) {
      popup.style.transform = '';
      popup.style.opacity = '';
    }
    if (surface) surface.style.borderRadius = '';
    if (clip) clip.style.borderRadius = '';
    lastRadiusRef.current = '';
    if (content) {
      content.style.opacity = '';
      content.style.transform = '';
      content.style.filter = '';
    }
    cacheRef.current = null;
    clearNeck();
    setMorphingAttr(false);
  }, [clearNeck, clipRef, contentRef, popupRef, setMorphingAttr, surfaceRef]);

  React.useLayoutEffect(() => {
    const mode = modeRef.current;
    const spring = ctx.springRef.current;
    const target = ctx.open ? 1 : 0;
    spring.target = target;

    const finish = () => {
      cacheRef.current = null;
      if (target === 1 && openRef.current) {
        settleAtOpen();
      } else if (target === 0 && !openRef.current) {
        spring.value = 0;
        spring.velocity = 0;
        clearNeck();
        setMorphingAttr(false);
        if (ctx.closingRef.current) {
          ctx.closingRef.current = false;
          ctx.actionsRef.current?.unmount();
        }
      }
    };

    if (mode === 'reduced') {
      cancelAnimationFrame(rafRef.current);
      spring.value = target;
      spring.velocity = 0;
      settleAtOpen();
      return;
    }

    // Measure once before the rAF loop starts (zero layout reads per frame).
    cacheRef.current = null;
    measureGeometry();

    const invalidateCache = () => {
      cacheRef.current = null;
    };
    window.addEventListener('resize', invalidateCache, { passive: true });
    window.addEventListener('scroll', invalidateCache, { passive: true, capture: true });

    applyFrame(spring.value, mode);

    if (spring.value === target && spring.velocity === 0) {
      window.removeEventListener('resize', invalidateCache);
      window.removeEventListener('scroll', invalidateCache, true);
      finish();
      return;
    }

    cancelAnimationFrame(rafRef.current);
    const direction: 'open' | 'close' = target === 1 ? 'open' : 'close';
    const startTs = performance.now();
    let prevTs = startTs;
    let frames = 0;
    let worstFrameMs = 0;

    const tick = (now: number) => {
      const rawDt = Math.max(0.001, Math.min(0.05, (now - prevTs) / 1000));
      const frameMs = now - prevTs;
      if (frames > 0 && frameMs > worstFrameMs) worstFrameMs = frameMs;
      prevTs = now;
      frames++;

      const currentSettings = settingsRef.current;
      const scale = Math.max(0.05, currentSettings.timeScale || 1);
      const dt = rawDt * scale;
      const cfg = direction === 'open' ? currentSettings.open : currentSettings.close;
      const done = stepSpring(spring, cfg, dt);

      applyFrame(spring.value, modeRef.current);

      if (!done) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      const durationMs = now - startTs;
      const stats = {
        direction,
        mode: modeRef.current,
        frames,
        durationMs: Math.round(durationMs),
        avgFrameMs: frames > 1 ? +(durationMs / frames).toFixed(1) : 16.7,
        worstFrameMs: +worstFrameMs.toFixed(1),
      };
      if (scale === 1) reportPerformance(stats);
      currentSettings.onStats?.(stats);

      window.removeEventListener('resize', invalidateCache);
      window.removeEventListener('scroll', invalidateCache, true);
      finish();
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', invalidateCache);
      window.removeEventListener('scroll', invalidateCache, true);
    };
  }, [
    ctx.open,
    ctx.startVersion,
    ctx.resolvedMotion,
    ctx.springRef,
    ctx.closingRef,
    ctx.actionsRef,
    applyFrame,
    clearNeck,
    measureGeometry,
    settleAtOpen,
    setMorphingAttr,
    reportPerformance,
  ]);

  React.useEffect(() => {
    return () => {
      cancelAnimationFrame(rafRef.current);
      ctx.triggerRef.current?.removeAttribute('data-morphing');
    };
  }, [ctx.triggerRef]);
}
