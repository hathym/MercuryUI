import * as React from 'react';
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
export declare const GooeyLayer: React.ForwardRefExoticComponent<{
    id: string;
} & React.RefAttributes<GooeyLayerRefs>>;
