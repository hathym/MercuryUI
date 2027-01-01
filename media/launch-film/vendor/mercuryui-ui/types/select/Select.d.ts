import * as React from 'react';
import { Select as BaseSelect } from '@base-ui/react/select';
export type SelectRootProps<Value, Multiple extends boolean | undefined = false> = BaseSelect.Root.Props<Value, Multiple>;
declare function Root<Value, Multiple extends boolean | undefined = false>(props: SelectRootProps<Value, Multiple>): React.JSX.Element;
declare function Value({ className, ...rest }: Omit<BaseSelect.Value.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Icon({ className, children, ...rest }: Omit<BaseSelect.Icon.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Portal({ children, ...props }: BaseSelect.Portal.Props): React.JSX.Element;
export interface SelectListProps extends Omit<BaseSelect.List.Props, 'className'> {
    layout?: 'list' | 'grid';
    className?: string;
}
declare function ItemText({ className, ...rest }: Omit<BaseSelect.ItemText.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function ItemIndicator({ className, children, ...rest }: Omit<BaseSelect.ItemIndicator.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Swatch({ color, size }: {
    color: string;
    size?: 'sm' | 'md';
}): React.JSX.Element;
export declare const Select: {
    Root: typeof Root;
    Trigger: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").SelectTriggerProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Value: typeof Value;
    Icon: typeof Icon;
    Portal: typeof Portal;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").SelectPositionerProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").SelectPopupProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    List: React.ForwardRefExoticComponent<Omit<SelectListProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Item: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").SelectItemProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    ItemText: typeof ItemText;
    ItemIndicator: typeof ItemIndicator;
    Swatch: typeof Swatch;
};
export {};
