import * as React from 'react';
import { cx } from '../utils/refs';
import { areaFillPath, CHART_PALETTE, smoothCurvePath, type Point } from './math';
import styles from './Charts.module.css';

export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  showFill?: boolean;
  showEndDot?: boolean;
  'aria-label'?: string;
  className?: string;
}

export function Sparkline({
  data,
  width = 88,
  height = 28,
  color = CHART_PALETTE[0],
  showFill = true,
  showEndDot = true,
  'aria-label': ariaLabel = 'Trend',
  className,
}: SparklineProps) {
  const gradId = React.useId().replace(/:/g, '');

  const pad = 4;
  const min = data.length > 0 ? Math.min(...data) : 0;
  const max = data.length > 0 ? Math.max(...data) : 0;
  const span = Math.max(1e-6, max - min);
  const w = width - pad * 2;
  const h = height - pad * 2;

  const pts: Point[] = data.map((v, i) => ({
    x: data.length <= 1 ? width / 2 : pad + (i / (data.length - 1)) * w,
    y: pad + h - ((v - min) / span) * h,
  }));

  const last = pts[pts.length - 1];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className={cx(styles.svg, className)}
      style={{ width, height, flex: 'none' }}
    >
      {showFill && (
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: color }} stopOpacity="0.28" />
            <stop offset="100%" style={{ stopColor: color }} stopOpacity="0" />
          </linearGradient>
        </defs>
      )}
      {showFill && (
        <path d={areaFillPath(pts, height - 1)} fill={`url(#${gradId})`} className={styles.areaPath} />
      )}
      <path
        d={smoothCurvePath(pts)}
        pathLength={100}
        style={{ stroke: color }}
        strokeWidth="2"
        className={styles.linePath}
      />
      {showEndDot && last && (
        <circle cx={last.x} cy={last.y} r="3" style={{ fill: color }} className={styles.sparkDot} />
      )}
    </svg>
  );
}
