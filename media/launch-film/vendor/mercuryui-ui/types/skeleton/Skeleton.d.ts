export interface SkeletonProps extends React.ComponentProps<'span'> {
    width?: number | string;
    height?: number | string;
    shape?: 'rounded' | 'pill' | 'circle';
}
export declare function Skeleton({ width, height, shape, style, className, ...rest }: SkeletonProps): import("react").JSX.Element;
