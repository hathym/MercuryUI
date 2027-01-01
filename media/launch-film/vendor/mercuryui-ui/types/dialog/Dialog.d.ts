import * as React from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
export interface DialogRootProps extends BaseDialog.Root.Props {
    /** Force bottom-sheet presentation even on desktop, or 'auto' (default) for mobile sheets. */
    variant?: 'auto' | 'sheet' | 'dialog';
    /** Push a lightweight history entry on mobile sheets so Android Back dismisses the sheet. */
    closeOnBack?: boolean;
}
/**
 * Responsive dialog: renders Base UI's swipeable bottom-sheet `Drawer` on mobile
 * (with VirtualKeyboardProvider + safe-area insets + optional Android back-button dismiss)
 * and a calm centered `Dialog` on wider screens.
 */
declare function Root(props: DialogRootProps): React.JSX.Element;
declare function Portal(props: BaseDialog.Portal.Props): React.JSX.Element;
declare function Actions({ className, ...rest }: React.ComponentProps<'div'>): React.JSX.Element;
export declare const Dialog: {
    Root: typeof Root;
    Trigger: React.ForwardRefExoticComponent<Omit<BaseDialog.Trigger.Props<unknown>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Portal: typeof Portal;
    Backdrop: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").DialogBackdropProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Popup: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").DialogPopupProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLDivElement>>;
    Title: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").DialogTitleProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
    Description: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").DialogDescriptionProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLParagraphElement>>;
    Close: React.ForwardRefExoticComponent<Omit<Omit<import("@base-ui/react").DialogCloseProps, "className"> & {
        className?: string;
    }, "ref"> & React.RefAttributes<HTMLButtonElement>>;
    Actions: typeof Actions;
};
export {};
