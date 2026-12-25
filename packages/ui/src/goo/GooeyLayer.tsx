import * as React from 'react';
import styles from './GooeyLayer.module.css';

export interface GooeyLayerRefs {
  svg: SVGSVGElement | null;
  path: SVGPathElement | null;
  grad: SVGLinearGradientElement | null;
  stop0: SVGStopElement | null;
  stop1: SVGStopElement | null;
}

/**
 * Renders the lightweight vector silhouette bridge connecting a trigger and its popup.
 * Updated imperatively from the morph rAF loop (zero React re-renders per frame).
 */
export const GooeyLayer = React.forwardRef<GooeyLayerRefs, { id: string }>(function GooeyLayer(
  { id },
  ref,
) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  const pathRef = React.useRef<SVGPathElement>(null);
  const gradRef = React.useRef<SVGLinearGradientElement>(null);
  const stop0Ref = React.useRef<SVGStopElement>(null);
  const stop1Ref = React.useRef<SVGStopElement>(null);

  React.useImperativeHandle(ref, () => ({
    get svg() {
      return svgRef.current;
    },
    get path() {
      return pathRef.current;
    },
    get grad() {
      return gradRef.current;
    },
    get stop0() {
      return stop0Ref.current;
    },
    get stop1() {
      return stop1Ref.current;
    },
  }));

  const gradId = `mx-neck-${id}`;

  return (
    <svg ref={svgRef} className={styles.layer} aria-hidden="true" width="1" height="1">
      <defs>
        <linearGradient ref={gradRef} id={gradId} gradientUnits="userSpaceOnUse">
          <stop ref={stop0Ref} offset="0%" stopColor="var(--mx-color-surface)" />
          <stop ref={stop1Ref} offset="100%" stopColor="var(--mx-color-surface)" />
        </linearGradient>
      </defs>
      <path ref={pathRef} fill={`url(#${gradId})`} />
    </svg>
  );
});
