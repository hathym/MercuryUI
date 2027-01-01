import * as React from 'react';
import type { ExpressionLevel } from '../theme/Theme.js';
export type RadiusToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'pill';
export type ElevationLevel = 0 | 1 | 2 | 3 | 4 | 5;
export type CardSilhouette = 'soft' | 'editorial' | 'ticket' | 'asymmetric';
export type SurfaceTone = 'canvas' | 'subtle' | 'surface' | 'raised' | 'float' | 'butter' | 'pistachio' | 'peach' | 'bubblegum' | 'periwinkle' | 'tangerine' | 'sky' | 'sage' | 'ink' | 'milk';
export interface SurfaceProps extends React.HTMLAttributes<HTMLElement> {
    as?: 'div' | 'section' | 'article' | 'aside' | 'main' | 'header' | 'footer';
    tone?: SurfaceTone;
    elevation?: ElevationLevel;
    radius?: RadiusToken;
    padding?: number | string;
    interactive?: boolean;
    expression?: ExpressionLevel;
}
export declare function Surface({ as: Tag, tone, elevation, radius, padding, interactive, expression, className, style, ...rest }: SurfaceProps): React.JSX.Element;
export interface CardProps extends Omit<SurfaceProps, 'padding'> {
    /** Distinctive Mercury card silhouette. */
    silhouette?: CardSilhouette;
    /** Enable horizontal grab & swipe-to-dismiss physics. */
    dismissible?: boolean;
    onDismiss?: () => void;
    /** Visual stacked offset cue for overlapping deck compositions. */
    stackable?: boolean;
    ref?: React.Ref<HTMLDivElement>;
}
declare function CardRoot({ tone, elevation, radius, silhouette, interactive, dismissible, onDismiss, stackable, expression, className, style, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, ref, ...rest }: CardProps): React.JSX.Element;
declare function CardHeader({ className, ...rest }: React.ComponentProps<'div'>): React.JSX.Element;
declare function CardTitle({ className, ...rest }: React.ComponentProps<'h3'>): React.JSX.Element;
declare function CardDescription({ className, ...rest }: React.ComponentProps<'p'>): React.JSX.Element;
declare function CardBody({ className, ...rest }: React.ComponentProps<'div'>): React.JSX.Element;
declare function CardFooter({ className, ...rest }: React.ComponentProps<'div'>): React.JSX.Element;
export declare const Card: typeof CardRoot & {
    Root: typeof CardRoot;
    Header: typeof CardHeader;
    Title: typeof CardTitle;
    Description: typeof CardDescription;
    Body: typeof CardBody;
    Footer: typeof CardFooter;
};
export interface StackProps extends React.ComponentProps<'div'> {
    direction?: 'row' | 'column';
    gap?: number | string;
    align?: React.CSSProperties['alignItems'];
    justify?: React.CSSProperties['justifyContent'];
    wrap?: React.CSSProperties['flexWrap'];
}
export declare function Stack({ direction, gap, align, justify, wrap, className, style, ...rest }: StackProps): React.JSX.Element;
export interface GridProps extends React.ComponentProps<'div'> {
    columns?: number | string;
    minColumnWidth?: string;
    gap?: number | string;
    align?: React.CSSProperties['alignItems'];
}
export declare function Grid({ columns, minColumnWidth, gap, align, className, style, ...rest }: GridProps): React.JSX.Element;
export interface ContainerProps extends React.ComponentProps<'div'> {
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
    padding?: number | string;
}
export declare function Container({ size, padding, className, style, ...rest }: ContainerProps): React.JSX.Element;
export interface AspectRatioProps extends React.ComponentProps<'div'> {
    ratio?: number;
    radius?: RadiusToken;
}
export declare function AspectRatio({ ratio, radius, className, style, children, ...rest }: AspectRatioProps): React.JSX.Element;
export {};
