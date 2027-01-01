import * as React from 'react';
import { cx } from '../utils/refs';
import {
  areaFillPath,
  CHART_PALETTE,
  formatCompact,
  valueScale,
  smoothCurvePath,
  useContainerWidth,
  type Point,
} from './math';
import styles from './Charts.module.css';

export interface LineChartDatum {
  label: string;
  value: number;
}

export interface LineChartSeries {
  id: string;
  label: string;
  color?: string;
  data: LineChartDatum[];
}

export interface LineChartProps {
  /** Single series shorthand. */
  data?: LineChartDatum[];
  /** Multi-series mode (overrides `data`). Series are aligned by datum label. */
  series?: LineChartSeries[];
  variant?: 'area' | 'line';
  height?: number;
  color?: string;
  showGrid?: boolean;
  showAxes?: boolean;
  formatValue?: (value: number) => string;
  'aria-label'?: string;
  className?: string;
}

export function LineChart({
  data,
  series: seriesProp,
  variant = 'area',
  height = 200,
  color = CHART_PALETTE[0],
  showGrid = true,
  showAxes = true,
  formatValue = formatCompact,
  'aria-label': ariaLabel = 'Line chart',
  className,
}: LineChartProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const width = useContainerWidth(wrapRef, 320);
  const [ready, setReady] = React.useState(false);
  const gradId = React.useId().replace(/:/g, '');
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  const series = React.useMemo<LineChartSeries[]>(() => {
    if (seriesProp?.length) return seriesProp;
    if (data?.length) return [{ id: 'primary', label: 'Value', color, data }];
    return [];
  }, [seriesProp, data, color]);

  // Union labels across all series, preserving first-seen order, so uneven or
  // differently-ordered series still align on the same x positions.
  const labels = React.useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const s of series) {
      for (const d of s.data) {
        if (!seen.has(d.label)) {
          seen.add(d.label);
          out.push(d.label);
        }
      }
    }
    return out;
  }, [series]);

  const valueMaps = React.useMemo(
    () => series.map((s) => new Map(s.data.map((d) => [d.label, d.value] as const))),
    [series],
  );

  const count = labels.length;

  const padL = showAxes ? 36 : 8;
  const padR = 10;
  const padT = 14;
  const padB = showAxes ? 26 : 8;
  const plotW = Math.max(40, width - padL - padR);
  const plotH = Math.max(40, height - padT - padB);
  const allVals = series.flatMap((s) => s.data.map((d) => d.value));
  const { yAt, zeroY, ticks } = valueScale(allVals, padT, plotH);

  const xAt = (i: number) => (count <= 1 ? padL + plotW / 2 : padL + (i / (count - 1)) * plotW);

  // Defer path morph transitions until after initial width measurement paints,
  // so the mount from fallback width -> container width never stretches `d`.
  React.useEffect(() => {
    setReady(true);
  }, []);

  React.useEffect(() => {
    setActiveIdx((prev) => (prev !== null && prev >= count ? count - 1 : prev));
  }, [count]);

  const pickNearest = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect || count === 0) return;
    const relX = clientX - rect.left - padL;
    const ratio = Math.max(0, Math.min(1, relX / plotW));
    setActiveIdx(Math.round(ratio * (count - 1)));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (count === 0) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIdx((prev) => (prev === null ? 0 : Math.min(count - 1, prev + 1)));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIdx((prev) => (prev === null ? count - 1 : Math.max(0, prev - 1)));
    } else if (e.key === 'Escape') {
      setActiveIdx(null);
    }
  };

  const activeX = activeIdx !== null ? xAt(activeIdx) : 0;
  const estTipW = 112;
  const tipX = Math.max(4, Math.min(width - estTipW - 4, activeX - estTipW / 2));
  const tipY = -12;

  const xTickIndices = React.useMemo(() => {
    if (count <= 5) return labels.map((_, i) => i);
    const step = Math.ceil((count - 1) / 4);
    const out: number[] = [];
    for (let i = 0; i < count; i += step) out.push(i);
    if (out[out.length - 1] !== count - 1) out.push(count - 1);
    return out;
  }, [count, labels]);

  return (
    <div
      ref={wrapRef}
      className={cx(styles.wrap, className)}
      tabIndex={0}
      role="group"
      aria-label={`${ariaLabel}, use left and right arrow keys to inspect values`}
      onKeyDown={handleKeyDown}
      onBlur={() => setActiveIdx(null)}
      onPointerDown={(e) => pickNearest(e.clientX)}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' || e.buttons > 0) pickNearest(e.clientX);
      }}
      onPointerLeave={() => setActiveIdx(null)}
    >
      <svg
        className={styles.svg}
        data-measuring={!ready ? '' : undefined}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
      >
        <defs>
          {series.map((s, si) => {
            const c = s.color ?? CHART_PALETTE[si % CHART_PALETTE.length];
            return (
              <linearGradient key={s.id} id={`${gradId}-${si}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" style={{ stopColor: c }} stopOpacity="0.28" />
                <stop offset="100%" style={{ stopColor: c }} stopOpacity="0.01" />
              </linearGradient>
            );
          })}
        </defs>

        {showGrid &&
          ticks.map((tick) => {
            const y = yAt(tick);
            return (
              <g key={tick}>
                <line x1={padL} y1={y} x2={padL + plotW} y2={y} className={styles.gridLine} />
                {showAxes && (
                  <text x={padL - 8} y={y + 4} textAnchor="end" className={styles.axisLabel}>
                    {formatValue(tick)}
                  </text>
                )}
              </g>
            );
          })}

        {showAxes &&
          xTickIndices.map((idx) => (
            <text
              key={`${idx}-${labels[idx]}`}
              x={xAt(idx)}
              y={height - 6}
              textAnchor={idx === 0 ? 'start' : idx === count - 1 ? 'end' : 'middle'}
              className={styles.axisLabel}
            >
              {labels[idx]}
            </text>
          ))}

        {series.map((s, si) => {
          const valueMap = valueMaps[si];
          const pts: Point[] = [];
          labels.forEach((label, i) => {
            const v = valueMap.get(label);
            if (v !== undefined) pts.push({ x: xAt(i), y: yAt(v) });
          });
          const stroke = s.color ?? CHART_PALETTE[si % CHART_PALETTE.length];
          return (
            <g key={s.id}>
              {variant === 'area' && (
                <path
                  d={areaFillPath(pts, zeroY)}
                  fill={`url(#${gradId}-${si})`}
                  className={styles.areaPath}
                />
              )}
              <path
                d={smoothCurvePath(pts)}
                pathLength={100}
                style={{ stroke }}
                className={styles.linePath}
              />
            </g>
          );
        })}

        {activeIdx !== null && (
          <line
            x1={0}
            y1={padT}
            x2={0}
            y2={padT + plotH}
            className={styles.crosshair}
            style={{ transform: `translateX(${activeX.toFixed(1)}px)` }}
          />
        )}

        {activeIdx !== null &&
          series.map((s, si) => {
            const value = valueMaps[si].get(labels[activeIdx]);
            if (value === undefined) return null;
            const c = s.color ?? CHART_PALETTE[si % CHART_PALETTE.length];
            const cx = xAt(activeIdx);
            const cy = yAt(value);
            return (
              <g key={s.id}>
                <circle cx={cx} cy={cy} r={10} style={{ fill: c }} className={styles.dotHalo} />
                <circle cx={cx} cy={cy} r={4.5} style={{ fill: c }} className={styles.dot} />
              </g>
            );
          })}
      </svg>

      <div
        className={styles.tooltip}
        data-visible={activeIdx !== null ? '' : undefined}
        style={{ transform: `translate3d(${tipX.toFixed(1)}px, ${tipY}px, 0)` }}
        aria-live="polite"
        role="status"
      >
        {activeIdx !== null && (
          <>
            <span className={styles.tooltipLabel}>{labels[activeIdx]}</span>
            {series.map((s, si) => {
              const value = valueMaps[si].get(labels[activeIdx]);
              if (value === undefined) return null;
              const c = s.color ?? CHART_PALETTE[si % CHART_PALETTE.length];
              return (
                <span key={s.id} className={styles.tooltipValue}>
                  <span className={styles.tooltipDot} style={{ backgroundColor: c }} />
                  {series.length > 1 ? `${s.label}: ` : ''}
                  {formatValue(value)}
                </span>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

/** Area-filled alias of `LineChart`. */
export function AreaChart(props: Omit<LineChartProps, 'variant'>) {
  return <LineChart {...props} variant="area" />;
}
