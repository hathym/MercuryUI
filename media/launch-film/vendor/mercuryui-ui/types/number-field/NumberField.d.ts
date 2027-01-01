import { NumberField as BaseNumber } from '@base-ui/react/number-field';
export interface NumberFieldProps extends Omit<BaseNumber.Root.Props, 'className'> {
    'aria-label'?: string;
    className?: string;
}
export declare function NumberField({ 'aria-label': ariaLabel, className, ...rest }: NumberFieldProps): import("react").JSX.Element;
