import * as React from 'react';
import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
declare function Title({ className, ...rest }: Omit<BaseAlertDialog.Title.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Description({ className, ...rest }: Omit<BaseAlertDialog.Description.Props, 'className'> & {
    className?: string;
}): React.JSX.Element;
declare function Actions({ className, ...rest }: React.ComponentProps<'div'>): React.JSX.Element;
export interface AlertDialogActionProps extends Omit<BaseAlertDialog.Close.Props, 'className'> {
    tone?: 'neutral' | 'accent' | 'danger';
    className?: string;
}
export declare const AlertDialog: {
    Root: typeof BaseAlertDialog.Root;
    Trigger: React.ForwardRefExoticComponent<Omit<Omit<BaseAlertDialog.Trigger.Props<unknown>, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: React.ForwardRefExoticComponent<Omit<import("@base-ui/react").DialogPortalProps, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Backdrop: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").DialogBackdropProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").DialogPopupProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: typeof Title;
    Description: typeof Description;
    Actions: typeof Actions;
    Close: React.ForwardRefExoticComponent<Omit<AlertDialogActionProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;
};
export {};
