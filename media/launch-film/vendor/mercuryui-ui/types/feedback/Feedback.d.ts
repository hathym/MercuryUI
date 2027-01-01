import * as React from 'react';
export interface AlertProps extends Omit<React.ComponentProps<'div'>, 'title'> {
    tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
    title?: React.ReactNode;
    description?: React.ReactNode;
    action?: React.ReactNode;
    onDismiss?: () => void;
}
export declare function Alert({ tone, title, description, action, onDismiss, className, children, ...rest }: AlertProps): React.JSX.Element;
export interface BannerProps extends React.ComponentProps<'div'> {
    tone?: 'neutral' | 'accent' | 'warning';
    action?: React.ReactNode;
    onDismiss?: () => void;
}
export declare function Banner({ tone, action, onDismiss, className, children, ...rest }: BannerProps): React.JSX.Element;
export interface InlineMessageProps extends React.ComponentProps<'span'> {
    tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
}
export declare function InlineMessage({ tone, className, children, ...rest }: InlineMessageProps): React.JSX.Element;
export interface SnackbarProps {
    open: boolean;
    message: React.ReactNode;
    actionLabel?: string;
    onAction?: () => void;
    onClose?: () => void;
    className?: string;
}
export declare function Snackbar({ open, message, actionLabel, onAction, onClose, className, }: SnackbarProps): React.JSX.Element | null;
export declare function UndoToast(props: Omit<SnackbarProps, 'actionLabel'> & {
    onUndo: () => void;
}): React.JSX.Element;
export interface LoadingOverlayProps {
    loading: boolean;
    label?: string;
    children: React.ReactNode;
    className?: string;
}
export declare function LoadingOverlay({ loading, label, children, className, }: LoadingOverlayProps): React.JSX.Element;
export interface StatusStateProps {
    title: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}
export declare function ErrorState({ title, description, action, className }: StatusStateProps): React.JSX.Element;
export declare function SuccessState({ title, description, action, className }: StatusStateProps): React.JSX.Element;
export interface ConfirmationPopoverProps {
    trigger: React.ReactElement;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    tone?: 'danger' | 'primary';
    onConfirm: () => void;
}
export declare function ConfirmationPopover({ trigger, title, description, confirmLabel, cancelLabel, tone, onConfirm, }: ConfirmationPopoverProps): React.JSX.Element;
export interface CopyButtonProps {
    value: string;
    label?: string;
    copiedLabel?: string;
    size?: 'sm' | 'md';
    variant?: 'neutral' | 'outline' | 'ghost';
    className?: string;
}
export declare function CopyButton({ value, label, copiedLabel, size, variant, className, }: CopyButtonProps): React.JSX.Element;
export declare function useOnlineStatus(): boolean;
export declare function ConnectionStatus({ status, className, }: {
    status?: 'online' | 'reconnecting' | 'offline';
    className?: string;
}): React.JSX.Element;
export declare function OfflineIndicator({ forceShow, className }: {
    forceShow?: boolean;
    className?: string;
}): React.JSX.Element | null;
export interface NotificationItem {
    id: string;
    title: string;
    description?: string;
    time: string;
    read?: boolean;
    tone?: 'accent' | 'success' | 'warning' | 'danger';
}
export interface NotificationCenterProps {
    items: NotificationItem[];
    onMarkAllRead?: () => void;
    onItemClick?: (id: string) => void;
    className?: string;
}
export declare function NotificationCenter({ items, onMarkAllRead, onItemClick, className, }: NotificationCenterProps): React.JSX.Element;
export interface PullToRefreshProps {
    onRefresh: () => Promise<void> | void;
    children: React.ReactNode;
    className?: string;
}
export declare function PullToRefresh({ onRefresh, children, className }: PullToRefreshProps): React.JSX.Element;
