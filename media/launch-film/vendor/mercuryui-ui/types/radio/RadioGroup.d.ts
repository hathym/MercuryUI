import * as React from 'react';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
declare function Root({ className, ...rest }: Omit<BaseRadioGroup.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
export interface RadioItemProps extends Omit<BaseRadio.Root.Props, 'className'> {
    children?: React.ReactNode;
    className?: string;
}
export declare const RadioGroup: {
    Root: typeof Root;
    Item: React.ForwardRefExoticComponent<Omit<RadioItemProps, "ref"> & React.RefAttributes<HTMLElement>>;
};
export {};
