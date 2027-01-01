export interface AvatarProps {
    src?: string;
    alt?: string;
    name?: string;
    fallback?: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}
export declare function Avatar({ src, alt, name, fallback, size, className }: AvatarProps): import("react").JSX.Element;
