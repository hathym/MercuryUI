import * as React from 'react';
import { cx } from '../utils/refs';
import styles from './Interactive.module.css';

export interface ImageZoomProps {
  src: string;
  alt: string;
  scale?: number;
  className?: string;
}

export function ImageZoom({ src, alt, scale = 2.1, className }: ImageZoomProps) {
  const [zoomed, setZoomed] = React.useState(false);
  const [origin, setOrigin] = React.useState('50% 50%');

  const updateOrigin = (clientX: number, clientY: number, rect: DOMRect) => {
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={zoomed ? `Zoom out ${alt}` : `Zoom in ${alt}`}
      aria-pressed={zoomed}
      data-zoomed={zoomed ? '' : undefined}
      className={cx(styles.zoomStage, className)}
      onClick={(e) => {
        if (e.detail > 0) {
          updateOrigin(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
        } else if (!zoomed) {
          setOrigin('50% 50%');
        }
        setZoomed((z) => !z);
      }}
      onPointerMove={(e) => {
        if (zoomed) updateOrigin(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setZoomed((z) => {
            if (!z) setOrigin('50% 50%');
            return !z;
          });
        }
        if (e.key === 'Escape') {
          e.stopPropagation();
          setZoomed(false);
          setOrigin('50% 50%');
        }
      }}
    >
      <img
        src={src}
        alt=""
        className={styles.zoomImg}
        style={{ transformOrigin: origin, transform: zoomed ? `scale(${scale})` : 'scale(1)' }}
      />
    </div>
  );
}
