import * as React from 'react';
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
declare function Item({ tone, className, ...rest }: Omit<BaseContextMenu.Item.Props, 'className'> & {
    tone?: 'default' | 'danger';
    className?: string;
}): React.JSX.Element;
declare function Positioner({ className, ...rest }: Omit<BaseContextMenu.Positioner.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Separator({ className, ...rest }: Omit<BaseContextMenu.Separator.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
export declare const ContextMenu: {
    Root: typeof BaseContextMenu.Root;
    Trigger: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").ContextMenuTriggerProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Portal: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").MenuPortalProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Positioner: typeof Positioner;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").MenuPopupProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Item: typeof Item;
    Separator: typeof Separator;
};
export {};
