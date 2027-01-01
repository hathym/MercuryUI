import * as React from 'react';
import { Slider as BaseSlider } from '@base-ui/react/slider';
import { rubberBand } from '../motion/spring';
import { useResolvedMotion } from '../motion/MotionProvider';
import { useExpression, type ExpressionLevel } from '../theme/Theme';
import { cx } from '../utils/refs';
import styles from './Slider.module.css';

export interface SliderProps extends Omit<BaseSlider.Root.Props, 'className'> {
  'aria-label'?: string;
  /** Optional visible label paired with integrated value pill. */
  label?: string;
  /** Show integrated numeric readout badge. Defaults to true when `label` is set. */
  showValue?: boolean;
  formatValue?: (value: number) => string;
  /** Render discrete tick marks along the track. */
  ticks?: number | boolean;
  /** Component-level expression override (essential | expressive | experimental). */
  expression?: ExpressionLevel;
  className?: string;
}

function thumbLabel(count: number, index: number, ariaLabel?: string): string | undefined {
  if (count <= 1) return ariaLabel;
  if (index === 0) return 'Minimum';
  if (index === count - 1) return 'Maximum';
  return `Value ${index + 1}`;
}

export const Slider = React.forwardRef<HTMLDivElement, SliderProps>(function Slider(
  {
    'aria-label': ariaLabel,
    label,
    showValue,
    formatValue = (v) => String(v),
    ticks,
    expression,
    className,
    value,
    defaultValue,
    onValueChange,
    min = 0,
    max = 100,
    ...rest
  },
  ref,
) {
  const resolvedMotion = useResolvedMotion();
  const expr = useExpression(expression);
  const trackWrapRef = React.useRef<HTMLDivElement>(null);
  const trackBoundsRef = React.useRef<{ left: number; right: number; width: number } | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [innerVal, setInnerVal] = React.useState<number | readonly number[]>(
    defaultValue ?? min,
  );
  const current = value !== undefined ? value : innerVal;
  const thumbCount = Array.isArray(current) ? Math.max(1, current.length) : 1;

  const displayText = Array.isArray(current)
    ? current.map((v) => formatValue(v)).join(' – ')
    : formatValue(current as number);

  const shouldShowHeader = Boolean(label || showValue);

  const tickCount =
    ticks === true ? 9 : typeof ticks === 'number' && ticks >= 2 ? Math.min(25, ticks) : 0;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || resolvedMotion === 'reduced' || expr === 'essential') return;
    const el = trackWrapRef.current;
    const r = trackBoundsRef.current;
    if (!el || !r) return;
    let over = 0;
    if (e.clientX < r.left) over = rubberBand(e.clientX - r.left, 24, 0.45);
    else if (e.clientX > r.right) over = rubberBand(e.clientX - r.right, 24, 0.45);

    const amp = expr === 'experimental' ? 1.4 : 1;
    const stretchX = 1 + (Math.abs(over) / Math.max(120, r.width)) * 0.5 * amp;
    const squashY = Math.max(0.88, 1 - (Math.abs(over) / 140) * amp);
    el.style.setProperty('--mx-sl-over-x', `${(over * 0.42 * amp).toFixed(2)}px`);
    el.style.setProperty('--mx-sl-sx', stretchX.toFixed(4));
    el.style.setProperty('--mx-sl-sy', squashY.toFixed(4));
  };

  const resetElastic = () => {
    trackBoundsRef.current = null;
    setDragging(false);
    const el = trackWrapRef.current;
    if (!el) return;
    el.style.removeProperty('--mx-sl-over-x');
    el.style.removeProperty('--mx-sl-sx');
    el.style.removeProperty('--mx-sl-sy');
  };

  return (
    <BaseSlider.Root
      {...rest}
      min={min}
      max={max}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next, details) => {
        if (value === undefined) setInnerVal(next);
        onValueChange?.(next, details);
      }}
      data-expression={expression}
      data-dragging={dragging ? '' : undefined}
      ref={ref}
      className={cx(styles.root, className)}
    >
      {shouldShowHeader && (
        <div className={styles.header}>
          {label && <span className={styles.label}>{label}</span>}
          <span className={styles.valuePill}>{displayText}</span>
        </div>
      )}
      <div
        ref={trackWrapRef}
        className={styles.elasticWrap}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          const r = trackWrapRef.current?.getBoundingClientRect();
          if (r) trackBoundsRef.current = { left: r.left, right: r.right, width: r.width };
          setDragging(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerUp={resetElastic}
        onPointerCancel={resetElastic}
        onLostPointerCapture={resetElastic}
      >
        <BaseSlider.Control className={styles.control}>
          <BaseSlider.Track className={styles.track}>
            <BaseSlider.Indicator className={styles.indicator} />
            {tickCount > 0 && (
              <div className={styles.ticks} aria-hidden="true">
                {Array.from({ length: tickCount }, (_, i) => (
                  <span key={i} className={styles.tick} />
                ))}
              </div>
            )}
            {Array.from({ length: thumbCount }, (_, index) => (
              <BaseSlider.Thumb
                key={index}
                index={index}
                aria-label={thumbLabel(thumbCount, index, ariaLabel ?? label)}
                className={styles.thumb}
              >
                <span className={styles.thumbGrip} aria-hidden="true" />
              </BaseSlider.Thumb>
            ))}
          </BaseSlider.Track>
        </BaseSlider.Control>
      </div>
    </BaseSlider.Root>
  );
});
