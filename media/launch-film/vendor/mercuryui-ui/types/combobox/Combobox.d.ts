import * as React from 'react';
import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
declare function Root<Value, Multiple extends boolean | undefined = false>(props: BaseCombobox.Root.Props<Value, Multiple>): React.JSX.Element;
declare function InputControl({ placeholder, className, }: {
    placeholder?: string;
    className?: string;
}): React.JSX.Element;
declare function Portal({ children, ...props }: BaseCombobox.Portal.Props): React.JSX.Element;
declare function List({ className, children, ...rest }: Omit<BaseCombobox.List.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Item({ className, children, ...rest }: Omit<BaseCombobox.Item.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Empty({ className, ...rest }: Omit<BaseCombobox.Empty.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
export declare const Combobox: {
    Root: typeof Root;
    InputControl: typeof InputControl;
    Portal: typeof Portal;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ComboboxPositionerProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ComboboxPopupProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    List: typeof List;
    Item: typeof Item;
    Empty: typeof Empty;
};
export {};
