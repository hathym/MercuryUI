import * as React from 'react';
import { cx } from '../utils/refs';
import { CHART_PALETTE, formatCompact, valueScale, useContainerWidth } from './math';
import styles from './Charts.module.css';

export interface BarChartDatum {
  label: string;
  value: number;
  color?: string;
}

export interface BarChartProps {
  data: BarChartDatum[];
  height?: number;
  color?: string;
  radius?: number;
  showGrid?: boolean;
  showAxes?: boolean;
  formatValue?: (value: number) => string;
  'aria-label'?: string;
  className?: string;
}

export function BarChart({
  data,
  height = 200,
  color = CHART_PALETTE[0],
  radius = 8,
  showGrid = true,
  showAxes = true,
  formatValue = formatCompact,
  'aria-label': ariaLabel = 'Bar chart',
  className,
}: BarChartProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const width = useContainerWidth(wrapRef, 320);
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  const count = data.length;
  const padL = showAxes ? 36 : 8;
  const padR = 8;
  const padT = 14;
  const padB = showAxes ? 26 : 8;
  const plotW = Math.max(40, width - padL - padR);
  const plotH = Math.max(40, height - padT - padB);
  const { yAt, zeroY, ticks } = valueScale(data.map((d) => d.value), padT, plotH);

  const slotW = count > 0 ? plotW / count : plotW;
  const barW = Math.max(12, Math.min(44, slotW * 0.68));
  const xFor = (i: number) => padL + i * slotW + (slotW - barW) / 2;
  const centerFor = (i: number) => padL + i * slotW + slotW / 2;
  const scrubbingRef = React.useRef(false);

  const pickAtClientX = (clientX: number) => {
    const wrap = wrapRef.current;
    if (!wrap || count === 0) return;
    const r = wrap.getBoundingClientRect();
    const localX = clientX - r.left - padL;
    const idx = Math.max(0, Math.min(count - 1, Math.floor(localX / Math.max(1, slotW))));
    setActiveIdx(idx);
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

  const estTipW = 104;
  const activeX = activeIdx !== null ? centerFor(activeIdx) : 0;
  const tipX = Math.max(4, Math.min(width - estTipW - 4, activeX - estTipW / 2));

  return (
    <div
      ref={wrapRef}
      className={cx(styles.wrap, className)}
      tabIndex={0}
      role="group"
      aria-label={`${ariaLabel}, use left and right arrow keys to inspect values`}
      onKeyDown={handleKeyDown}
      onBlur={() => setActiveIdx(null)}
      onPointerLeave={() => {
        if (!scrubbingRef.current) setActiveIdx(null);
      }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        scrubbingRef.current = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        pickAtClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (scrubbingRef.current) pickAtClientX(e.clientX);
      }}
      onPointerUp={() => {
        scrubbingRef.current = false;
      }}
      onPointerCancel={() => {
        scrubbingRef.current = false;
      }}
    >
      <svg
        className={styles.svg}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={ariaLabel}
      >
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

        {data.map((d, i) => {
          const isActive = activeIdx === i;
          const isDim = activeIdx !== null && !isActive;
          const endY = yAt(d.value);
          const barH = Math.abs(endY - zeroY);
          const barR = Math.min(Math.max(radius, barW / 2), barW / 2, barH / 2);
          const fill = d.color ?? color;
          return (
            <g
              key={`${d.label}-${i}`}
              onPointerEnter={() => setActiveIdx(i)}
              style={{ cursor: 'pointer' }}
            >
              {/* Full-column hit target for mobile scrubbing */}
              <rect
                x={padL + i * slotW}
                y={padT}
                width={slotW}
                height={plotH}
                fill="transparent"
              />
              <rect
                x={xFor(i)}
                y={Math.min(endY, zeroY)}
                width={barW}
                height={barH}
                rx={barR}
                ry={barR}
                opacity={isDim ? 0.34 : 1}
                data-active={isActive ? '' : undefined}
                style={{ fill, transformOrigin: d.value < 0 ? 'center top' : undefined, animationDelay: `${Math.min(i * 38, 280)}ms` }}
                className={styles.barRect}
              />
              {showAxes && (
                <text
                  x={centerFor(i)}
                  y={height - 6}
                  textAnchor="middle"
                  className={styles.axisLabel}
                  style={{ fill: isActive ? 'var(--mx-color-text)' : undefined }}
                >
                  {d.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <div
        className={styles.tooltip}
        data-visible={activeIdx !== null ? '' : undefined}
        style={{ transform: `translate3d(${tipX.toFixed(1)}px, 2px, 0)` }}
        aria-live="polite"
        role="status"
      >
        {activeIdx !== null && data[activeIdx] && (
          <>
            <span className={styles.tooltipLabel}>{data[activeIdx].label}</span>
            <span className={styles.tooltipValue}>
              <span
                className={styles.tooltipDot}
                style={{ backgroundColor: data[activeIdx].color ?? color }}
              />
              {formatValue(data[activeIdx].value)}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
