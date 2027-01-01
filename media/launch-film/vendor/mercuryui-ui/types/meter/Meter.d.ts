import { Meter as BaseMeter } from '@base-ui/react/meter';
export interface MeterProps extends Omit<BaseMeter.Root.Props, 'className'> {
    label?: string;
    showValue?: boolean;
    tone?: 'auto' | 'neutral' | 'accent' | 'danger';
    className?: string;
}
export declare function Meter({ label, showValue, tone, value, max, className, ...rest }: MeterProps): import("react").JSX.Element;
