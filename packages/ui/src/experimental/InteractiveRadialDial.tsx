import { SegmentedGauge } from '../expressive/TactileControls';

export interface InteractiveRadialDialProps {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  unit?: string;
  label?: string;
  color?: string;
  size?: number;
  className?: string;
}

/**
 * Rotary dial built on SegmentedGauge with discrete detents and central readout.
 */
export function InteractiveRadialDial({
  value,
  onValueChange,
  min = 5,
  max = 90,
  unit = 'm',
  label = 'Focus',
  color = 'var(--mx-palette-tangerine)',
  size = 244,
  className,
}: InteractiveRadialDialProps) {
  return (
    <SegmentedGauge
      value={value}
      onValueChange={onValueChange}
      min={min}
      max={max}
      segments={28}
      unit={unit}
      label={label}
      activeColor={color}
      size={size}
      className={className}
    />
  );
}
