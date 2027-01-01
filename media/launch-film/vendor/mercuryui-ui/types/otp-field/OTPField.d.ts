import { OTPField as BaseOTP } from '@base-ui/react/otp-field';
export interface OTPFieldProps extends Omit<BaseOTP.Root.Props, 'className' | 'length'> {
    length?: number;
    className?: string;
}
export declare function OTPField({ length, className, ...rest }: OTPFieldProps): import("react").JSX.Element;
