import { cx } from '../utils/refs';
import styles from './EmptyState.module.css';

function DefaultPebbleIllustration() {
  return (
    <svg viewBox="0 0 140 100" width="128" height="92" aria-hidden="true" className={styles.illustration}>
      <ellipse cx="70" cy="86" rx="46" ry="7" fill="currentColor" fillOpacity="0.09" />
      <rect x="36" y="60" width="68" height="22" rx="11" fill="var(--mx-palette-pistachio)" stroke="var(--mx-palette-ink)" strokeWidth="2.5" />
      <rect x="48" y="37" width="44" height="21" rx="10.5" fill="var(--mx-palette-butter)" stroke="var(--mx-palette-ink)" strokeWidth="2.5" />
      <circle cx="70" cy="23" r="12" fill="var(--mx-palette-tangerine)" stroke="var(--mx-palette-ink)" strokeWidth="2.5" />
      <path d="M108 26l2.4 5.2 5.2 2.4-5.2 2.4-2.4 5.2-2.4-5.2-5.2-2.4 5.2-2.4z" fill="var(--mx-palette-periwinkle)" />
      <circle cx="28" cy="40" r="4.5" fill="var(--mx-palette-bubblegum)" />
    </svg>
  );
}

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  /** Heading level for the title so empty states fit the surrounding document outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  headingLevel = 3,
  className,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  return (
    <div className={cx(styles.root, className)}>
      {icon ? (
        <div className={styles.icon} aria-hidden="true">{icon}</div>
      ) : (
        <DefaultPebbleIllustration />
      )}
      <Heading className={styles.title}>{title}</Heading>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
