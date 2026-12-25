import * as React from 'react';
import { cx } from '../utils/refs';
import { CHART_PALETTE, formatCompact } from './math';
import styles from './Charts.module.css';

export interface DonutDatum {
  id: string;
  label: string;
  value: number;
  color?: string;
}

export interface DonutChartProps {
  data: DonutDatum[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  showLegend?: boolean;
  formatValue?: (value: number) => string;
  className?: string;
}

export function DonutChart({
  data,
  size = 168,
  thickness = 18,
  centerLabel = 'Total',
  showLegend = true,
  formatValue = formatCompact,
  className,
}: DonutChartProps) {
  const [hoverId, setHoverId] = React.useState<string | null>(null);
  const [pinnedId, setPinnedId] = React.useState<string | null>(null);
  const activeId = hoverId ?? pinnedId;
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const total = data.reduce((sum, d) => sum + Math.max(0, d.value), 0);
  const radius = (size - thickness - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  // Round caps protrude thickness/2 on each end, so reserve thickness + visible gap.
  const gapPx = data.length > 1 ? thickness + 10 : 0;

  let accum = 0;
  const segments = data.map((d, i) => {
    const frac = total > 0 ? Math.max(0, d.value) / total : 0;
    const rawLen = frac * circumference;
    // Never draw a minimum-length arc for zero-value/zero-total slices.
    const drawLen = rawLen <= 0 ? 0 : Math.max(0.5, rawLen - gapPx);
    const offset = -(accum + gapPx / 2);
    accum += rawLen;
    return {
      ...d,
      color: d.color ?? CHART_PALETTE[i % CHART_PALETTE.length],
      drawLen,
      offset,
      pct: Math.round(frac * 100),
    };
  });

  const active = segments.find((s) => s.id === activeId) ?? null;

  return (
    <div className={cx(styles.donutLayout, className)}>
      <div
        className={styles.donutStage}
        style={{ width: size, height: size }}
        onPointerLeave={() => setHoverId(null)}
      >
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={thickness}
            className={styles.donutTrack}
          />
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {segments.map((seg) => {
              if (seg.drawLen <= 0) return null;
              const isActive = activeId === seg.id;
              const isDim = activeId !== null && !isActive;
              return (
                <circle
                  key={seg.id}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  style={{ stroke: seg.color }}
                  strokeWidth={isActive ? thickness + 4 : thickness}
                  strokeDasharray={`${mounted ? seg.drawLen : 0} ${circumference}`}
                  strokeDashoffset={seg.offset}
                  opacity={isDim ? 0.32 : 1}
                  className={styles.donutSeg}
                  tabIndex={0}
                  role="button"
                  aria-label={`${seg.label}: ${formatValue(seg.value)} (${seg.pct}%)`}
                  aria-pressed={pinnedId === seg.id}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHoverId(seg.id); }}
                  onFocus={() => setHoverId(seg.id)}
                  onBlur={() => setHoverId((prev) => (prev === seg.id ? null : prev))}
                  onClick={() => setPinnedId((prev) => (prev === seg.id ? null : seg.id))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPinnedId((prev) => (prev === seg.id ? null : seg.id));
                    }
                  }}
                />
              );
            })}
          </g>
        </svg>

        <div className={styles.donutCenter} aria-live="polite">
          <span className={styles.donutValue}>
            {active ? formatValue(active.value) : formatValue(total)}
          </span>
          <span className={styles.donutLabel}>
            {active ? `${active.label} · ${active.pct}%` : centerLabel}
          </span>
        </div>
      </div>

      {showLegend && (
        <div className={styles.legend} role="group" aria-label="Chart legend">
          {segments.map((seg) => {
            const isActive = activeId === seg.id;
            const isDim = activeId !== null && !isActive;
            return (
              <button
                key={seg.id}
                type="button"
                aria-pressed={pinnedId === seg.id}
                data-active={isActive ? '' : undefined}
                data-dim={isDim ? '' : undefined}
                className={styles.legendItem}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHoverId(seg.id); }}
                onPointerLeave={() => setHoverId(null)}
                onFocus={() => setHoverId(seg.id)}
                onBlur={() => setHoverId(null)}
                onClick={() => setPinnedId((prev) => (prev === seg.id ? null : seg.id))}
              >
                <span className={styles.legendSwatch} style={{ backgroundColor: seg.color }} />
                <span className={styles.legendName}>{seg.label}</span>
                <span className={styles.legendVal}>{seg.pct}%</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
