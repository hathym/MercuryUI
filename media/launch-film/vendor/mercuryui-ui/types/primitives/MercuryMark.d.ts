import * as React from 'react';
/**
 * Tangent-continuous merging-droplets mark on a 24×24 viewBox.
 * Flat, single-color, optically centered mark legible down to 14px.
 */
export declare const MERCURY_MARK_PATH = "M 15.35 14.45 C 15.24 11.35 16.16 10.66 17.92 10.26 A 3.50 3.50 0 1 0 13.74 6.08 C 13.34 7.84 12.65 8.76 9.55 8.65 A 6.00 6.00 0 1 0 15.35 14.45 Z";
export interface MercuryMarkProps extends React.SVGProps<SVGSVGElement> {
    size?: number;
    /** Enables a gentle fluid pulse/coalesce animation (respects reduced motion). */
    animated?: boolean;
    label?: string;
}
export declare function MercuryMark({ size, animated, label, className, ...rest }: MercuryMarkProps): React.JSX.Element;
