import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { cx } from '../utils/refs';
import styles from './Avatar.module.css';

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  fallback?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function initials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}

export function Avatar({ src, alt, name, fallback, size = 'md', className }: AvatarProps) {
  const resolvedAlt = alt ?? name ?? '';
  const resolvedFallback = fallback ?? initials(name);
  return (
    <BaseAvatar.Root data-size={size} className={cx(styles.root, className)}>
      {src && <BaseAvatar.Image src={src} alt={resolvedAlt} className={styles.image} />}
      <BaseAvatar.Fallback className={styles.fallback}>{resolvedFallback}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}
