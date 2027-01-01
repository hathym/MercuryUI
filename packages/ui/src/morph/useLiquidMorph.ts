import * as React from 'react';
import type { GooeyLayerRefs } from '../goo/GooeyLayer';
import { computeNeckGeometry, type CornerRadii, type Rect, type Side } from '../goo/neck';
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
  tCorners: CornerRadii;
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
  const maxDiff = Math.max(Math.abs(ra[0] - rb[0]), Math.abs(ra[1] - rb[1]), Math.abs(ra[2] - rb[2]));
  if (maxDiff > 38) return false;
  const chromaA = Math.max(ra[0], ra[1], ra[2]) - Math.min(ra[0], ra[1], ra[2]);
  const chromaB = Math.max(rb[0], rb[1], rb[2]) - Math.min(rb[0], rb[1], rb[2]);
  return Math.abs(chromaA - chromaB) <= 20;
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

function parseCorners(el: HTMLElement, rect: Rect): CornerRadii {
  const cs = getComputedStyle(el);
  const maxR = Math.min(rect.width, rect.height) / 2;
  const clampR = (val: string) => {
    const n = parseFloat(val);
    return Number.isFinite(n) ? Math.min(n, maxR) : 0;
  };
  return {
    tl: clampR(cs.borderTopLeftRadius),
    tr: clampR(cs.borderTopRightRadius),
    br: clampR(cs.borderBottomRightRadius),
    bl: clampR(cs.borderBottomLeftRadius),
  };
}

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
};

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
  const popupMorphingRef = React.useRef(false);
  const triggerMorphingRef = React.useRef(false);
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
    (popupActive: boolean, triggerActive = popupActive) => {
      const popup = popupRef.current;
      const trigger = ctx.triggerRef.current;
      if (popupMorphingRef.current !== popupActive) {
        popupMorphingRef.current = popupActive;
        if (popupActive) popup?.setAttribute('data-morphing', '');
        else popup?.removeAttribute('data-morphing');
      }
      if (triggerMorphingRef.current !== triggerActive) {
        triggerMorphingRef.current = triggerActive;
        if (triggerActive) trigger?.setAttribute('data-morphing', '');
        else trigger?.removeAttribute('data-morphing');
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
    const tCorners = parseCorners(trigger, tRect);
    const tRadius = Math.max(tCorners.tl, tCorners.tr, tCorners.br, tCorners.bl);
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
      tCorners,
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
        popup.style.transformOrigin = '';
        popup.style.opacity = '';
        surface.style.borderRadius = '';
        if (clip) clip.style.borderRadius = '';
        lastRadiusRef.current = '';
        content.style.opacity = '';
        content.style.transform = '';
        content.style.transformOrigin = '';
        content.style.filter = '';
        clearNeck();
        setMorphingAttr(false, false);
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

      const { tRect, pRect, side, tCorners, tRadius, pRadius, triggerBg, surfaceBg, sameSurface } = geo;

      const isHoriz = side === 'left' || side === 'right';
      const isClosing = !openRef.current;
      const tcx = tRect.left + tRect.width / 2;
      const tcy = tRect.top + tRect.height / 2;
      const pcx = pRect.left + pRect.width / 2;
      const pcy = pRect.top + pRect.height / 2;

      // Anchor point on the popup's facing edge closest to the trigger center.
      const clampEdgeX = Math.min(pRadius, pRect.width * 0.35);
      const clampEdgeY = Math.min(pRadius, pRect.height * 0.35);
      const ox =
        side === 'right'
          ? 0
          : side === 'left'
            ? pRect.width
            : clamp(tcx - pRect.left, clampEdgeX, pRect.width - clampEdgeX);
      const oy =
        side === 'bottom'
          ? 0
          : side === 'top'
            ? pRect.height
            : clamp(tcy - pRect.top, clampEdgeY, pRect.height - clampEdgeY);

      const overshoot = Math.max(0, progress - 1);
      const wave = clamped * (1 - clamped);

      let sx: number;
      let sy: number;
      let tx: number;
      let ty: number;

      if (sameSurface) {
        // True liquid droplet detachment from a matching-surface trigger (e.g. ink avatar -> ink menu).
        popup.style.transformOrigin = '';
        const lead = mode === 'liquid' ? wave * 0.16 : 0;
        const startSx = clamp(tRect.width / pRect.width, 0.14, 1.35);
        const startSy = clamp(tRect.height / pRect.height, 0.14, 1.35);
        sx =
          lerp(startSx, 1, clamp(clamped + (isHoriz ? lead : -lead * 0.5), 0, 1.12)) +
          overshoot * (isHoriz ? 0.26 : 0.2);
        sy =
          lerp(startSy, 1, clamp(clamped + (!isHoriz ? lead : -lead * 0.5), 0, 1.12)) +
          overshoot * (!isHoriz ? 0.26 : 0.2);

        const travelEase = clamped + wave * 0.22;
        tx = lerp(tcx - pcx, 0, travelEase) + (pcx - tcx) * overshoot * 0.22;
        ty = lerp(tcy - pcy, 0, travelEase) + (pcy - tcy) * overshoot * 0.22;

        popup.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        popup.style.opacity = '1';
      } else {
        // Crisp liquid-anchored bloom from a contrasting trigger (e.g. accent SplitButton -> ink menu):
        // unfolds directly from the trigger's facing edge without overlapping it or drawing a color-clashing neck.
        popup.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
        const lead = mode === 'liquid' ? wave * 0.14 : 0;
        const startSx = isHoriz ? 0.24 : 0.34;
        const startSy = isHoriz ? 0.34 : 0.24;
        sx =
          lerp(startSx, 1, clamp(clamped + (isHoriz ? lead : -lead * 0.35), 0, 1.08)) +
          overshoot * (isHoriz ? 0.22 : 0.16);
        sy =
          lerp(startSy, 1, clamp(clamped + (!isHoriz ? lead : -lead * 0.35), 0, 1.08)) +
          overshoot * (!isHoriz ? 0.22 : 0.16);

        const gap =
          side === 'bottom'
            ? Math.max(0, pRect.top - tRect.bottom)
            : side === 'top'
              ? Math.max(0, tRect.top - pRect.bottom)
              : side === 'right'
                ? Math.max(0, pRect.left - tRect.right)
                : Math.max(0, tRect.left - pRect.right);
        const shift = Math.min(gap, 10);
        const travelEase = clamped + wave * 0.16;
        const travelOffset = lerp(-shift, 0, travelEase) + shift * overshoot * 0.22;
        tx = side === 'right' ? travelOffset : side === 'left' ? -travelOffset : 0;
        ty = side === 'bottom' ? travelOffset : side === 'top' ? -travelOffset : 0;

        popup.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        const popOp = isClosing ? smoothstep(0.02, 0.3, clamped) : smoothstep(0, 0.2, clamped);
        popup.style.opacity = popOp >= 0.999 ? '1' : popOp.toFixed(3);
      }

      // Aspect-ratio compensated circular border-radius so corners never stretch into ovals.
      const animW = pRect.width * sx;
      const animH = pRect.height * sy;
      const minAnim = Math.min(animW, animH);
      const dropletR = sameSurface
        ? Math.min(minAnim / 2, Math.max(tRadius, minAnim * 0.46))
        : Math.min(minAnim / 2, Math.max(pRadius, minAnim * 0.44));
      const visualR = Math.min(minAnim / 2, lerp(dropletR, pRadius, smoothstep(0.16, 0.92, clamped)));
      const localRx = Math.min(pRect.width / 2, visualR / Math.max(sx, 0.08));
      const localRy = Math.min(pRect.height / 2, visualR / Math.max(sy, 0.08));
      const radiusCss = clamped >= 0.995 ? '' : `${localRx.toFixed(1)}px / ${localRy.toFixed(1)}px`;
      if (radiusCss !== lastRadiusRef.current) {
        lastRadiusRef.current = radiusCss;
        surface.style.borderRadius = radiusCss;
        if (clip) clip.style.borderRadius = radiusCss;
      }

      // Undistorted content clip-reveal with optical unblur (rapid dissolve on close so text never cramps).
      const cEased = isClosing ? smoothstep(0.46, 0.94, clamped) : smoothstep(0.2, 0.84, clamped);
      const cScale = lerp(0.93, 1, cEased);
      const invSx = cScale / Math.max(sx, 0.35);
      const invSy = cScale / Math.max(sy, 0.35);
      const shiftAmt = (1 - cEased) * (isClosing ? 4 : 6);
      const cdx = side === 'right' ? -shiftAmt : side === 'left' ? shiftAmt : 0;
      const cdy = side === 'bottom' ? -shiftAmt : side === 'top' ? shiftAmt : 0;
      content.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
      content.style.opacity = cEased >= 0.999 ? '' : cEased.toFixed(3);
      content.style.transform =
        clamped >= 0.999
          ? ''
          : `scale(${invSx.toFixed(4)}, ${invSy.toFixed(4)}) translate3d(${cdx.toFixed(1)}px, ${cdy.toFixed(1)}px, 0)`;

      if (mode === 'liquid') {
        const bp = isClosing ? smoothstep(0.42, 0.95, clamped) : smoothstep(0.28, 0.92, clamped);
        const blurPx = (1 - bp) * (1 - bp) * (isClosing ? 7.0 : 8.5);
        content.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : '';
      } else {
        content.style.filter = '';
      }

      const drawNeck = mode === 'liquid' && sameSurface;
      if (drawNeck) {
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
        const neck = computeNeckGeometry(
          tRect,
          tCorners,
          animRect,
          visualR,
          visualR,
          side,
          clamped,
        );
        const morphing = neck.connected || clamped < 0.62;
        setMorphingAttr(morphing, morphing);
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
        setMorphingAttr(clamped < 0.7, false);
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
      popup.style.transformOrigin = '';
      popup.style.opacity = '';
    }
    if (surface) surface.style.borderRadius = '';
    if (clip) clip.style.borderRadius = '';
    lastRadiusRef.current = '';
    if (content) {
      content.style.opacity = '';
      content.style.transform = '';
      content.style.transformOrigin = '';
      content.style.filter = '';
    }
    cacheRef.current = null;
    clearNeck();
    setMorphingAttr(false, false);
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
      if (target === 0 && !openRef.current && ctx.closingRef.current) {
        ctx.closingRef.current = false;
        ctx.actionsRef.current?.unmount();
      }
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
      let done = stepSpring(spring, cfg, dt);
      if (!done && direction === 'close' && spring.value <= 0.01 && spring.velocity <= 0) {
        spring.value = 0;
        spring.velocity = 0;
        done = true;
      }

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
