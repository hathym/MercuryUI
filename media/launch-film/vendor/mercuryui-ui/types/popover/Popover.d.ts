import * as React from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';
export interface PopoverRootProps extends BasePopover.Root.Props {
}
declare function Root(props: PopoverRootProps): React.JSX.Element;
export interface PopoverTriggerProps extends BasePopover.Trigger.Props {
}
export interface PopoverPortalProps extends BasePopover.Portal.Props {
}
declare function Portal({ children, ...props }: PopoverPortalProps): React.JSX.Element;
export interface PopoverPositionerProps extends Omit<BasePopover.Positioner.Props, 'className'> {
    className?: string;
}
export interface PopoverPopupProps extends Omit<BasePopover.Popup.Props, 'className'> {
    className?: string;
}
export interface PopoverTitleProps extends Omit<BasePopover.Title.Props, 'className'> {
    className?: string;
}
export interface PopoverDescriptionProps extends Omit<BasePopover.Description.Props, 'className'> {
    className?: string;
}
export interface PopoverCloseProps extends Omit<BasePopover.Close.Props, 'className'> {
    className?: string;
}
export declare const Popover: {
    Root: typeof Root;
    Trigger: React.ForwardRefExoticComponent<Omit<PopoverTriggerProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof Portal;
    Positioner: React.ForwardRefExoticComponent<Omit<PopoverPositionerProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<PopoverPopupProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<PopoverTitleProps, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
    Description: React.ForwardRefExoticComponent<Omit<PopoverDescriptionProps, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Close: React.ForwardRefExoticComponent<Omit<PopoverCloseProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export {};
