import * as React from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
export interface MenuRootProps extends BaseMenu.Root.Props {
}
declare function Root(props: MenuRootProps): React.JSX.Element;
declare function Portal({ children, ...props }: BaseMenu.Portal.Props): React.JSX.Element;
declare function Header({ title, subtitle, className, }: {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
export interface MenuItemProps extends Omit<BaseMenu.Item.Props, 'className'> {
    tone?: 'default' | 'danger';
    shortcut?: string;
    className?: string;
}
declare function Separator({ className, ...rest }: Omit<BaseMenu.Separator.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function SubmenuTrigger({ className, children, ...rest }: Omit<BaseMenu.SubmenuTrigger.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
export declare const Menu: {
    Root: typeof Root;
    Trigger: React.ForwardRefExoticComponent<Omit<BaseMenu.Trigger.Props<unknown>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof Portal;
    Positioner: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").MenuPositionerProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").MenuPopupProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Header: typeof Header;
    Item: React.ForwardRefExoticComponent<Omit<MenuItemProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Separator: typeof Separator;
    Group: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuGroupProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    GroupLabel: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuGroupLabelProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    SubmenuRoot: typeof BaseMenu.SubmenuRoot;
    SubmenuTrigger: typeof SubmenuTrigger;
    CheckboxItem: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuCheckboxItemProps, "ref"> & React.RefAttributes<HTMLElement>>;
    RadioGroup: <Value = any>(props: BaseMenu.RadioGroup.Props<Value>) => React.JSX.Element;
    RadioItem: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuRadioItemProps, "ref"> & React.RefAttributes<HTMLElement>>;
};
export {};
