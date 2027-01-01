import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset';
import { Form as BaseForm } from '@base-ui/react/form';
export declare function Form({ className, ...rest }: Omit<BaseForm.Props, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
export declare const Fieldset: {
    Root({ className, ...rest }: Omit<BaseFieldset.Root.Props, 'className'> & {
        className?: string;
    }): import("react").JSX.Element;
    Legend({ className, ...rest }: Omit<BaseFieldset.Legend.Props, 'className'> & {
        className?: string;
    }): import("react").JSX.Element;
};
