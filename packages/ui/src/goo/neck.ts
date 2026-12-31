export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface CornerRadii {
  tl: number;
  tr: number;
  br: number;
  bl: number;
}

export type Side = 'top' | 'bottom' | 'left' | 'right';

export interface NeckGeometry {
  /** Closed SVG path in viewport coordinates, or null when no neck/meniscus should show. */
  path: string | null;
  /** Bounding box enclosing the path (for tight SVG sizing). */
  bounds: Rect | null;
  /** Opacity multiplier 0..1 for subtle soften-out at the very end of separation. */
  opacity: number;
  /** Whether the neck is actively connecting trigger & popup (used to fade rims). */
  connected: boolean;
}

const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

interface EdgeSample {
  x: number;
  y: number;
  /** Unit tangent along boundary pointing toward the shape center (`ax`). */
  tx: number;
  ty: number;
  /** Unit outward normal pointing away from the shape into the gap. */
  nx: number;
  ny: number;
}

/**
 * Samples the exact facing boundary point on a rounded rectangle (including stadium pills,
 * circles, and stretched corner ellipses with radii `rx`, `ry`) at horizontal offset `x`,
 * returning both position and true analytical tangent / outward-normal vectors.
 */
function sampleFacingEdge(
  rect: Rect,
  rxLRaw: number,
  ryLRaw: number,
  rxRRaw: number,
  ryRRaw: number,
  xRaw: number,
  edge: 'top' | 'bottom',
): EdgeSample {
  const halfW = rect.width / 2;
  const halfH = rect.height / 2;
  const rxL = clamp(rxLRaw, 0, halfW);
  const ryL = clamp(ryLRaw, 0, halfH);
  const rxR = clamp(rxRRaw, 0, halfW);
  const ryR = clamp(ryRRaw, 0, halfH);
  const cx = (rect.left + rect.right) / 2;
  const flatL = Math.max(0, halfW - rxL);
  const flatR = Math.max(0, halfW - rxR);

  const minX = cx - (flatL + rxL * 0.88);
  const maxX = cx + (flatR + rxR * 0.88);
  const x = clamp(xRaw, minX, maxX);
  const relX = x - cx;
  const absX = Math.abs(relX);
  const sgn = relX >= 0 ? 1 : -1;
  const rx = sgn < 0 ? rxL : rxR;
  const ry = sgn < 0 ? ryL : ryR;
  const flatHalf = sgn < 0 ? flatL : flatR;

  const yEdge = edge === 'bottom' ? rect.bottom : rect.top;
  const dirY = edge === 'bottom' ? 1 : -1;

  if (absX <= flatHalf || rx < 0.5 || ry < 0.5) {
    return { x, y: yEdge, tx: -sgn, ty: 0, nx: 0, ny: dirY };
  }

  const u = clamp(absX - flatHalf, 0, rx * 0.96);
  const uNorm = u / rx;
  const vNorm = Math.sqrt(Math.max(0.0001, 1 - uNorm * uNorm));
  const v = vNorm * ry;

  const yCornerCenter = edge === 'bottom' ? rect.bottom - ry : rect.top + ry;
  const y = yCornerCenter + dirY * v;

  const gx = (sgn * u) / (rx * rx);
  const gy = (dirY * v) / (ry * ry);
  const gLen = Math.hypot(gx, gy) || 1;
  const nx = gx / gLen;
  const ny = gy / gLen;

  let tx = -sgn * ny * dirY;
  let ty = sgn * nx * dirY;
  if (tx * sgn > 0) {
    tx = -tx;
    ty = -ty;
  }

  return { x, y, tx, ty, nx, ny };
}

/**
 * Computes a continuous, tangent-matched liquid bridge across ALL three morph phases
 * so there is never an abrupt pop or flat cutoff edge on open OR close:
 *   1. Overlap (popup emerging from / absorbing into trigger): concave side fillets
 *      flare smoothly from the trigger's curved boundary into the popup's flanks.
 *   2. Gap (droplet stretched past trigger): hourglass concave neck pinching smoothly.
 *   3. Separation (`snapAt → meniscusEnd`): two retracting tangent-matched menisci.
 */
export function computeNeckGeometry(
  trigger: Rect,
  triggerCorners: CornerRadii,
  popup: Rect,
  popupRx: number,
  popupRy: number,
  side: Side,
  progress: number,
): NeckGeometry {
  const p = clamp(progress, 0, 1);
  const isHorizontal = side === 'left' || side === 'right';
  const isFlipped = side === 'top' || side === 'left';

  const toNorm = (r: Rect): Rect => {
    if (!isHorizontal && !isFlipped) return r;
    if (!isHorizontal && isFlipped) {
      return { left: r.left, top: -r.bottom, right: r.right, bottom: -r.top, width: r.width, height: r.height };
    }
    if (isHorizontal && !isFlipped) {
      return { left: r.top, top: r.left, right: r.bottom, bottom: r.right, width: r.height, height: r.width };
    }
    return { left: r.top, top: -r.right, right: r.bottom, bottom: -r.left, width: r.height, height: r.width };
  };

  const fromNormPt = (x: number, y: number): [number, number] => {
    if (!isHorizontal && !isFlipped) return [x, y];
    if (!isHorizontal && isFlipped) return [x, -y];
    if (isHorizontal && !isFlipped) return [y, x];
    return [-y, x];
  };

  const T = toNorm(trigger);
  const P = toNorm(popup);
  const [tRL, tRR] =
    side === 'bottom'
      ? [triggerCorners.bl, triggerCorners.br]
      : side === 'top'
        ? [triggerCorners.tl, triggerCorners.tr]
        : side === 'right'
          ? [triggerCorners.tr, triggerCorners.br]
          : [triggerCorners.tl, triggerCorners.bl];
  const tRxL = clamp(tRL, 0, T.width / 2);
  const tRyL = clamp(tRL, 0, T.height / 2);
  const tRxR = clamp(tRR, 0, T.width / 2);
  const tRyR = clamp(tRR, 0, T.height / 2);
  const tRxMax = Math.max(tRxL, tRxR);
  const tRyMax = Math.max(tRyL, tRyR);
  const pRx = isHorizontal ? popupRy : popupRx;
  const pRy = isHorizontal ? popupRx : popupRy;

  // Snap cleanly mid-flight so the droplet detaches decisively while still gliding into rest.
  const snapAt = 0.62;
  const meniscusEnd = 0.78;

  if (p <= 0.005) {
    return { path: null, bounds: null, opacity: 0, connected: true };
  }

  const gap = P.top - T.bottom;
  const ovL = Math.max(T.left, P.left);
  const ovR = Math.min(T.right, P.right);
  const ax = ovR > ovL ? (ovL + ovR) / 2 : (T.left + T.right) / 2;

  const tMaxHalfL = Math.max(4, Math.min(T.width / 2 - 1.5, Math.max(T.width / 2 - tRxL, 0) + tRxL * 0.84));
  const tMaxHalfR = Math.max(4, Math.min(T.width / 2 - 1.5, Math.max(T.width / 2 - tRxR, 0) + tRxR * 0.84));
  const tMaxHalf = Math.min(tMaxHalfL, tMaxHalfR);
  const pMaxHalf = Math.max(4, Math.min(P.width / 2 - 1.5, Math.max(P.width / 2 - pRx, 0) + pRx * 0.84));
  const baseHalf = Math.min(tMaxHalf, pMaxHalf);

  const pt = (x: number, y: number) => {
    const [vx, vy] = fromNormPt(x, y);
    return `${vx.toFixed(1)} ${vy.toFixed(1)}`;
  };

  const makeBounds = (xs: number[], ys: number[]): Rect => {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < xs.length; i++) {
      const [vx, vy] = fromNormPt(xs[i], ys[i]);
      if (vx < minX) minX = vx;
      if (vy < minY) minY = vy;
      if (vx > maxX) maxX = vx;
      if (vy > maxY) maxY = vy;
    }
    const pad = 4;
    return {
      left: minX - pad,
      top: minY - pad,
      right: maxX + pad,
      bottom: maxY + pad,
      width: maxX - minX + pad * 2,
      height: maxY - minY + pad * 2,
    };
  };

  const tInX = clamp(ax, T.left + Math.min(tRxMax, T.width / 2), T.right - Math.min(tRxMax, T.width / 2));
  const tInY = T.bottom - Math.min(T.height / 2, Math.max(tRyMax, 8));
  const pInX = clamp(ax, P.left + Math.min(pRx, P.width / 2), P.right - Math.min(pRx, P.width / 2));
  const pInY = P.top + Math.min(P.height / 2, Math.max(pRy, 10));

  // Phase 1: continuous connected bridge (overlap fillets -> hourglass neck).
  if (p < snapAt) {
    const t = clamp(p / snapAt, 0, 1);
    const u = 1 - t;
    const tuck = 0.6;

    // Sample the nominal facing roots first to check whether the popup has cleared T.bottom.
    const rootSpread = Math.pow(u, 0.52);
    const tHalfGap = clamp(baseHalf * lerp(0.32, 0.88, rootSpread), 5, tMaxHalf);
    const pHalfGap = clamp(baseHalf * lerp(0.28, 0.92, rootSpread), 5, pMaxHalf);

    const tLCheck = sampleFacingEdge(T, tRxL, tRyL, tRxR, tRyR, ax - tHalfGap, 'bottom');
    const tRCheck = sampleFacingEdge(T, tRxL, tRyL, tRxR, tRyR, ax + tHalfGap, 'bottom');
    const pLCheck = sampleFacingEdge(P, pRx, pRy, pRx, pRy, ax - pHalfGap, 'top');
    const pRCheck = sampleFacingEdge(P, pRx, pRy, pRx, pRy, ax + pHalfGap, 'top');
    const effSpan = Math.min(pLCheck.y - tLCheck.y, pRCheck.y - tRCheck.y);

    // Sub-phase 1a: OVERLAP (popup is peeking out from behind the trigger).
    // Draw smooth concave corner fillets connecting the trigger's curved edge into the
    // emerging droplet's left/right flanks so there is NEVER a hard horizontal cutoff!
    if (effSpan <= 2.5) {
      const emerge = P.bottom - T.bottom;
      if (emerge <= 1) {
        return { path: null, bounds: null, opacity: 0, connected: true };
      }

      // Vertical depth available below the trigger edge for each concave fillet.
      const filletDrop = clamp(emerge * 0.62, 3, Math.min(20, P.height * 0.45));
      const pAttachY = clamp(T.bottom + filletDrop, P.top + 1, P.bottom - Math.min(pRy * 0.45, 8));

      // Exact x coordinates on the popup's rounded flank at `y = pAttachY`.
      const pSideX = (sideSign: -1 | 1): { x: number; y: number; tx: number; ty: number } => {
        const halfW = P.width / 2;
        const halfH = P.height / 2;
        const pcx = (P.left + P.right) / 2;
        const rx = clamp(pRx, 0, halfW);
        const ry = clamp(pRy, 0, halfH);
        const topArcEnd = P.top + ry;
        const botArcStart = P.bottom - ry;

        if (pAttachY < topArcEnd && ry > 0.5 && rx > 0.5) {
          const dyNorm = clamp((topArcEnd - pAttachY) / ry, 0, 0.96);
          const dxNorm = Math.sqrt(Math.max(0.0001, 1 - dyNorm * dyNorm));
          const x = pcx + sideSign * (Math.max(0, halfW - rx) + rx * dxNorm);
          // Outward downward tangent along top corner ellipse
          const gx = (sideSign * dxNorm) / rx;
          const gy = -dyNorm / ry;
          let tx = -sideSign * gy;
          let ty = sideSign * gx;
          if (ty < 0) {
            tx = -tx;
            ty = -ty;
          }
          const len = Math.hypot(tx, ty) || 1;
          return { x, y: pAttachY, tx: tx / len, ty: ty / len };
        }
        if (pAttachY > botArcStart && ry > 0.5 && rx > 0.5) {
          const dyNorm = clamp((pAttachY - botArcStart) / ry, 0, 0.96);
          const dxNorm = Math.sqrt(Math.max(0.0001, 1 - dyNorm * dyNorm));
          const x = pcx + sideSign * (Math.max(0, halfW - rx) + rx * dxNorm);
          const gx = (sideSign * dxNorm) / rx;
          const gy = dyNorm / ry;
          let tx = -sideSign * gy;
          let ty = sideSign * gx;
          if (ty < 0) {
            tx = -tx;
            ty = -ty;
          }
          const len = Math.hypot(tx, ty) || 1;
          return { x, y: pAttachY, tx: tx / len, ty: ty / len };
        }
        return { x: pcx + sideSign * halfW, y: pAttachY, tx: 0, ty: 1 };
      };

      const pSideL = pSideX(-1);
      const pSideR = pSideX(1);

      // Flare the trigger attach point generously outward past the popup's flank (clamped
      // cleanly onto the trigger's own curved boundary so no corners ever poke out!).
      const flare = clamp(emerge * 0.85, 8, 22);
      const tL0 = sampleFacingEdge(T, tRxL, tRyL, tRxR, tRyR, pSideL.x - flare, 'bottom');
      const tR0 = sampleFacingEdge(T, tRxL, tRyL, tRxR, tRyR, pSideR.x + flare, 'bottom');

      // Only draw a smooth fillet when the popup flank actually falls within trigger bounds.
      const tLx = tL0.x - tL0.nx * tuck;
      const tLy = tL0.y - tL0.ny * tuck;
      const tRxPt = tR0.x - tR0.nx * tuck;
      const tRyPt = tR0.y - tR0.ny * tuck;

      // Orient the boundary tangent toward each popup flank so wider droplets flare smoothly
      // outward from circular triggers without ever hooking backward.
      const hLen = Math.min(flare * 0.55, 8);
      const dirL = (pSideL.x - tLx) * tL0.tx + (pSideL.y - tLy) * tL0.ty >= 0 ? 1 : -1;
      const dirR = (pSideR.x - tRxPt) * tR0.tx + (pSideR.y - tRyPt) * tR0.ty >= 0 ? 1 : -1;

      // Control points pull tangentially from trigger into the concave fillet
      // and meet the popup flank smoothly downward.
      const cLx = lerp(pSideL.x, tLx, 0.34);
      const cLy = Math.min(pSideL.y - 1, lerp(tLy, pSideL.y, 0.62));
      const cRx = lerp(pSideR.x, tRxPt, 0.34);
      const cRy = Math.min(pSideR.y - 1, lerp(tRyPt, pSideR.y, 0.62));

      // Anchor midpoint slightly inside the popup so the closed fill never leaks outside.
      const midInY = Math.max(tInY + 2, pSideL.y - 2);
      const d = [
        `M ${pt(tInX, tInY)}`,
        `L ${pt(tLx, tLy)}`,
        `C ${pt(tLx + tL0.tx * dirL * hLen, tLy + tL0.ty * dirL * hLen)}, ${pt(cLx, cLy)}, ${pt(pSideL.x, pSideL.y)}`,
        `L ${pt(pInX, midInY)}`,
        `L ${pt(pSideR.x, pSideR.y)}`,
        `C ${pt(cRx, cRy)}, ${pt(tRxPt + tR0.tx * dirR * hLen, tRyPt + tR0.ty * dirR * hLen)}, ${pt(tRxPt, tRyPt)}`,
        'Z',
      ].join(' ');

      const bounds = makeBounds(
        [tLx, tRxPt, pSideL.x, pSideR.x],
        [tInY, tLy, tRyPt, pSideL.y, pSideR.y, midInY],
      );
      return { path: d, bounds, opacity: 1, connected: true };
    }

    // Sub-phase 1b: GAP (tangent-matched concave hourglass neck).
    const tL = { x: tLCheck.x - tLCheck.nx * tuck, y: tLCheck.y - tLCheck.ny * tuck, tx: tLCheck.tx, ty: tLCheck.ty };
    const tR = { x: tRCheck.x - tRCheck.nx * tuck, y: tRCheck.y - tRCheck.ny * tuck, tx: tRCheck.tx, ty: tRCheck.ty };
    const pL = { x: pLCheck.x - pLCheck.nx * tuck, y: pLCheck.y - pLCheck.ny * tuck, tx: pLCheck.tx, ty: pLCheck.ty };
    const pR = { x: pRCheck.x - pRCheck.nx * tuck, y: pRCheck.y - pRCheck.ny * tuck, tx: pRCheck.tx, ty: pRCheck.ty };

    const topY = Math.max(tL.y, tR.y);
    const botY = Math.min(pL.y, pR.y);
    const midY = (topY + botY) * 0.5;
    const minHalf = Math.min(Math.abs(tR.x - tL.x) / 2, Math.abs(pR.x - pL.x) / 2);
    const waistRatio = gap <= 2 ? clamp(0.68 + 0.24 * u, 0.45, 0.92) : clamp(0.14 + 0.72 * Math.pow(u, 1.5), 0.1, 0.88);
    const wHalf = Math.max(1.5, minHalf * waistRatio);
    const wL = ax - wHalf;
    const wR = ax + wHalf;

    const tDistL = Math.max(1, midY - tL.y);
    const tDistR = Math.max(1, midY - tR.y);
    const pDistL = Math.max(1, pL.y - midY);
    const pDistR = Math.max(1, pR.y - midY);

    const clampHandle = (distX: number, distY: number, ty: number, sign: number) => {
      const base = Math.min(Math.hypot(distX, distY) * 0.56, distY * 1.12);
      const tAbs = ty * sign;
      return tAbs > 0.01 ? Math.min(base, distY / tAbs) : base;
    };

    const hTL = clampHandle(wL - tL.x, tDistL, tL.ty, 1);
    const hTR = clampHandle(tR.x - wR, tDistR, tR.ty, 1);
    const hPL = clampHandle(wL - pL.x, pDistL, pL.ty, -1);
    const hPR = clampHandle(pR.x - wR, pDistR, pR.ty, -1);

    const cp1TLx = tL.x + tL.tx * hTL;
    const cp1TLy = tL.y + tL.ty * hTL;
    const cp2TLx = wL;
    const cp2TLy = midY - tDistL * 0.48;

    const cp1PLx = wL;
    const cp1PLy = midY + pDistL * 0.48;
    const cp2PLx = pL.x + pL.tx * hPL;
    const cp2PLy = pL.y + pL.ty * hPL;

    const cp1PRx = pR.x + pR.tx * hPR;
    const cp1PRy = pR.y + pR.ty * hPR;
    const cp2PRx = wR;
    const cp2PRy = midY + pDistR * 0.48;

    const cp1TRx = wR;
    const cp1TRy = midY - tDistR * 0.48;
    const cp2TRx = tR.x + tR.tx * hTR;
    const cp2TRy = tR.y + tR.ty * hTR;

    const d = [
      `M ${pt(tInX, tInY)}`,
      `L ${pt(tL.x, tL.y)}`,
      `C ${pt(cp1TLx, cp1TLy)}, ${pt(cp2TLx, cp2TLy)}, ${pt(wL, midY)}`,
      `C ${pt(cp1PLx, cp1PLy)}, ${pt(cp2PLx, cp2PLy)}, ${pt(pL.x, pL.y)}`,
      `L ${pt(pInX, pInY)}`,
      `L ${pt(pR.x, pR.y)}`,
      `C ${pt(cp1PRx, cp1PRy)}, ${pt(cp2PRx, cp2PRy)}, ${pt(wR, midY)}`,
      `C ${pt(cp1TRx, cp1TRy)}, ${pt(cp2TRx, cp2TRy)}, ${pt(tR.x, tR.y)}`,
      'Z',
    ].join(' ');

    const bounds = makeBounds(
      [tL.x, tR.x, pL.x, pR.x, wL, wR, cp1TLx, cp2TRx, cp2PLx, cp1PRx],
      [tInY, pInY, tL.y, tR.y, pL.y, pR.y, midY],
    );

    return { path: d, bounds, opacity: 1, connected: true };
  }

  // Phase 2: post-separation retracting menisci (brief surface-tension snap-back).
  if (p < meniscusEnd && gap > 2) {
    const m = 1 - (p - snapAt) / (meniscusEnd - snapAt);
    const bump = m * m;
    const maxBump = Math.min(gap * 0.36, 5);
    const hT = maxBump * bump;
    const hP = maxBump * 0.9 * bump;
    const wHalf = clamp(baseHalf * 0.32 * lerp(0.55, 1, m), 5, Math.min(tMaxHalf, pMaxHalf));

    const tL0 = sampleFacingEdge(T, tRxL, tRyL, tRxR, tRyR, ax - wHalf, 'bottom');
    const tR0 = sampleFacingEdge(T, tRxL, tRyL, tRxR, tRyR, ax + wHalf, 'bottom');
    const pL0 = sampleFacingEdge(P, pRx, pRy, pRx, pRy, ax - wHalf, 'top');
    const pR0 = sampleFacingEdge(P, pRx, pRy, pRx, pRy, ax + wHalf, 'top');

    const tTipY = Math.max(tL0.y, tR0.y) + hT;
    const pTipY = Math.min(pL0.y, pR0.y) - hP;

    const d = [
      `M ${pt(tInX, tInY)}`,
      `L ${pt(tL0.x, tL0.y)}`,
      `C ${pt(tL0.x + tL0.tx * wHalf * 0.42, tL0.y + tL0.ty * wHalf * 0.42)}, ${pt(ax - wHalf * 0.3, tTipY)}, ${pt(ax, tTipY)}`,
      `C ${pt(ax + wHalf * 0.3, tTipY)}, ${pt(tR0.x + tR0.tx * wHalf * 0.42, tR0.y + tR0.ty * wHalf * 0.42)}, ${pt(tR0.x, tR0.y)}`,
      'Z',
      `M ${pt(pInX, pInY)}`,
      `L ${pt(pL0.x, pL0.y)}`,
      `C ${pt(pL0.x + pL0.tx * wHalf * 0.42, pL0.y + pL0.ty * wHalf * 0.42)}, ${pt(ax - wHalf * 0.3, pTipY)}, ${pt(ax, pTipY)}`,
      `C ${pt(ax + wHalf * 0.3, pTipY)}, ${pt(pR0.x + pR0.tx * wHalf * 0.42, pR0.y + pR0.ty * wHalf * 0.42)}, ${pt(pR0.x, pR0.y)}`,
      'Z',
    ].join(' ');

    const bounds = makeBounds(
      [tL0.x, tR0.x, pL0.x, pR0.x],
      [tInY, pInY, tTipY, pTipY],
    );

    return { path: d, bounds, opacity: clamp(m * 1.4, 0, 1), connected: false };
  }

  return { path: null, bounds: null, opacity: 0, connected: false };
}
