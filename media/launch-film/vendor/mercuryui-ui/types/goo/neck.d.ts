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
/**
 * Computes a continuous, tangent-matched liquid bridge across ALL three morph phases
 * so there is never an abrupt pop or flat cutoff edge on open OR close:
 *   1. Overlap (popup emerging from / absorbing into trigger): concave side fillets
 *      flare smoothly from the trigger's curved boundary into the popup's flanks.
 *   2. Gap (droplet stretched past trigger): hourglass concave neck pinching smoothly.
 *   3. Separation (`snapAt → meniscusEnd`): two retracting tangent-matched menisci.
 */
export declare function computeNeckGeometry(trigger: Rect, triggerCorners: CornerRadii, popup: Rect, popupRx: number, popupRy: number, side: Side, progress: number): NeckGeometry;
