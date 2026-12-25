import * as React from 'react';
import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog';
import { useResolvedMotion } from '../motion/MotionProvider';
import { cx } from '../utils/refs';
import styles from './AlertDialog.module.css';

const Backdrop = React.forwardRef<
  HTMLDivElement,
  Omit<BaseAlertDialog.Backdrop.Props, 'className'> & { className?: string }
>(function Backdrop({ className, ...rest }, ref) {
  const resolvedMotion = useResolvedMotion();
  return (
    <BaseAlertDialog.Backdrop
      {...rest}
      ref={ref}
      data-motion={resolvedMotion}
      className={cx(styles.backdrop, className)}
    />
  );
});

const Popup = React.forwardRef<
  HTMLDivElement,
  Omit<BaseAlertDialog.Popup.Props, 'className'> & { className?: string }
>(function Popup({ className, ...rest }, ref) {
  const resolvedMotion = useResolvedMotion();
  return (
    <BaseAlertDialog.Popup
      {...rest}
      ref={ref}
      data-motion={resolvedMotion}
      className={cx(styles.popup, className)}
    />
  );
});

const Trigger = React.forwardRef<
  HTMLButtonElement,
  Omit<BaseAlertDialog.Trigger.Props, 'className'> & { className?: string }
>(function Trigger({ className, ...rest }, ref) {
  return <BaseAlertDialog.Trigger {...rest} ref={ref} className={cx(className)} />;
});

function Title({
  className,
  ...rest
}: Omit<BaseAlertDialog.Title.Props, 'className'> & { className?: string }) {
  return <BaseAlertDialog.Title {...rest} className={cx(styles.title, className)} />;
}

function Description({
  className,
  ...rest
}: Omit<BaseAlertDialog.Description.Props, 'className'> & { className?: string }) {
  return <BaseAlertDialog.Description {...rest} className={cx(styles.description, className)} />;
}

function Actions({ className, ...rest }: React.ComponentProps<'div'>) {
  return <div {...rest} className={cx(styles.actions, className)} />;
}

export interface AlertDialogActionProps extends Omit<BaseAlertDialog.Close.Props, 'className'> {
  tone?: 'neutral' | 'accent' | 'danger';
  className?: string;
}

const Close = React.forwardRef<HTMLButtonElement, AlertDialogActionProps>(function Close(
  { tone = 'neutral', className, ...rest },
  ref,
) {
  return (
    <BaseAlertDialog.Close
      {...rest}
      ref={ref}
      data-tone={tone}
      className={cx(styles.action, className)}
    />
  );
});

export const AlertDialog = {
  Root: BaseAlertDialog.Root,
  Trigger,
  Portal: BaseAlertDialog.Portal,
  Backdrop,
  Popup,
  Title,
  Description,
  Actions,
  Close,
};
