import { Progress as BaseProgress } from '@base-ui/react/progress';
export interface ProgressProps extends Omit<BaseProgress.Root.Props, 'className'> {
    label?: string;
    showValue?: boolean;
    className?: string;
}
export declare function Progress({ label, showValue, className, ...rest }: ProgressProps): import("react").JSX.Element;
