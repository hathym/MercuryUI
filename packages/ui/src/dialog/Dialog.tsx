import * as React from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { useResolvedMotion, type ResolvedMotion } from '../motion/MotionProvider';
import { cx } from '../utils/refs';
import styles from './Dialog.module.css';
import { useSheetHistory } from './useSheetHistory';

interface DialogContextValue {
  sheet: boolean;
  resolvedMotion: ResolvedMotion;
}

const DialogContext = React.createContext<DialogContextValue>({
  sheet: false,
  resolvedMotion: 'liquid',
});

function useIsMobile(query = '(max-width: 639px)') {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      if (typeof matchMedia === 'undefined') return () => {};
      const mq = matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    [query],
  );
  const getSnapshot = React.useCallback(
    () => typeof matchMedia !== 'undefined' && matchMedia(query).matches,
    [query],
  );
  return React.useSyncExternalStore(subscribe, getSnapshot, () => false);
}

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
function Root(props: DialogRootProps) {
  const {
    variant = 'auto',
    closeOnBack = true,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    actionsRef: externalActions,
    children,
    ...rest
  } = props;

  const isMobile = useIsMobile();
  const desiredSheet = variant === 'sheet' || (variant === 'auto' && isMobile);
  const resolvedMotion = useResolvedMotion();
  const isControlled = openProp !== undefined;
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const open = isControlled ? openProp : internalOpen;

  // Latch desiredSheet on the closed -> open edge so simultaneous open + variant/breakpoint
  // changes mount the right primitive immediately while staying stable while open.
  const [sheetMode, setSheetMode] = React.useState(desiredSheet);
  const [wasOpen, setWasOpen] = React.useState(open);
  const sheet = open ? (wasOpen ? sheetMode : desiredSheet) : desiredSheet;
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open && sheetMode !== desiredSheet) setSheetMode(desiredSheet);
  } else if (!open && sheetMode !== desiredSheet) {
    setSheetMode(desiredSheet);
  }

  const localActions = React.useRef<BaseDialog.Root.Actions | null>(null);
  const actionsRef = externalActions ?? localActions;
  useSheetHistory(open && sheet && closeOnBack, actionsRef);

  const setOpen = React.useCallback(
    (
      next: boolean,
      details: Parameters<NonNullable<BaseDialog.Root.Props['onOpenChange']>>[1],
    ) => {
      onOpenChange?.(next, details);
      if (!details.isCanceled && !isControlled) setInternalOpen(next);
    },
    [isControlled, onOpenChange],
  );

  const ctx = React.useMemo(() => ({ sheet, resolvedMotion }), [sheet, resolvedMotion]);

  if (sheet) {
    return (
      <DialogContext.Provider value={ctx}>
        <BaseDrawer.Root
          {...(rest as BaseDrawer.Root.Props)}
          actionsRef={actionsRef}
          swipeDirection="down"
          open={open}
          onOpenChange={(next, details) =>
            setOpen(
              next,
              details as unknown as Parameters<
                NonNullable<BaseDialog.Root.Props['onOpenChange']>
              >[1],
            )
          }
        >
          {children}
        </BaseDrawer.Root>
      </DialogContext.Provider>
    );
  }

  return (
    <DialogContext.Provider value={ctx}>
      <BaseDialog.Root
        {...rest}
        actionsRef={actionsRef}
        open={open}
        onOpenChange={(next, details) => setOpen(next, details)}
      >
        {children}
      </BaseDialog.Root>
    </DialogContext.Provider>
  );
}

const Trigger = React.forwardRef<HTMLButtonElement, BaseDialog.Trigger.Props>(function Trigger(
  props,
  ref,
) {
  const { sheet } = React.useContext(DialogContext);
  if (sheet) return <BaseDrawer.Trigger {...(props as BaseDrawer.Trigger.Props)} ref={ref} />;
  return <BaseDialog.Trigger {...props} ref={ref} />;
});

function Portal(props: BaseDialog.Portal.Props) {
  const { sheet } = React.useContext(DialogContext);
  if (sheet) return <BaseDrawer.Portal {...(props as BaseDrawer.Portal.Props)} />;
  return <BaseDialog.Portal {...props} />;
}

const Backdrop = React.forwardRef<HTMLDivElement, Omit<BaseDialog.Backdrop.Props, 'className'> & { className?: string }>(
  function Backdrop({ className, ...rest }, ref) {
    const { sheet, resolvedMotion } = React.useContext(DialogContext);
    if (sheet) {
      return (
        <BaseDrawer.Backdrop
          {...(rest as BaseDrawer.Backdrop.Props)}
          ref={ref}
          data-motion={resolvedMotion}
          className={cx(styles.backdrop, className)}
        />
      );
    }
    return (
      <BaseDialog.Backdrop
        {...rest}
        ref={ref}
        data-motion={resolvedMotion}
        className={cx(styles.backdrop, className)}
      />
    );
  },
);

const Popup = React.forwardRef<
  HTMLDivElement,
  Omit<BaseDialog.Popup.Props, 'className'> & { className?: string }
>(function Popup({ className, children, ...rest }, ref) {
  const { sheet, resolvedMotion } = React.useContext(DialogContext);
  if (sheet) {
    return (
      <BaseDrawer.Viewport className={styles.sheetViewport}>
        <BaseDrawer.Popup
          {...(rest as BaseDrawer.Popup.Props)}
          ref={ref}
          data-motion={resolvedMotion}
          className={cx(styles.sheetPopup, className)}
        >
          <div className={styles.handle} aria-hidden="true" />
          <BaseDrawer.Content className={styles.sheetContent}>{children}</BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    );
  }
  return (
    <BaseDialog.Popup
      {...rest}
      ref={ref}
      data-motion={resolvedMotion}
      className={cx(styles.dialogPopup, className)}
    >
      {children}
    </BaseDialog.Popup>
  );
});

const Title = React.forwardRef<
  HTMLHeadingElement,
  Omit<BaseDialog.Title.Props, 'className'> & { className?: string }
>(function Title({ className, ...rest }, ref) {
  const { sheet } = React.useContext(DialogContext);
  if (sheet) {
    return (
      <BaseDrawer.Title
        {...(rest as BaseDrawer.Title.Props)}
        ref={ref}
        className={cx(styles.title, className)}
      />
    );
  }
  return <BaseDialog.Title {...rest} ref={ref} className={cx(styles.title, className)} />;
});

const Description = React.forwardRef<
  HTMLParagraphElement,
  Omit<BaseDialog.Description.Props, 'className'> & { className?: string }
>(function Description({ className, ...rest }, ref) {
  const { sheet } = React.useContext(DialogContext);
  if (sheet) {
    return (
      <BaseDrawer.Description
        {...(rest as BaseDrawer.Description.Props)}
        ref={ref}
        className={cx(styles.description, className)}
      />
    );
  }
  return (
    <BaseDialog.Description {...rest} ref={ref} className={cx(styles.description, className)} />
  );
});

const Close = React.forwardRef<
  HTMLButtonElement,
  Omit<BaseDialog.Close.Props, 'className'> & { className?: string }
>(function Close({ className, ...rest }, ref) {
  const { sheet } = React.useContext(DialogContext);
  if (sheet) {
    return (
      <BaseDrawer.Close
        {...(rest as BaseDrawer.Close.Props)}
        ref={ref}
        className={cx(styles.close, className)}
      />
    );
  }
  return <BaseDialog.Close {...rest} ref={ref} className={cx(styles.close, className)} />;
});

function Actions({ className, ...rest }: React.ComponentProps<'div'>) {
  return <div {...rest} className={cx(styles.actions, className)} />;
}

export const Dialog = {
  Root,
  Trigger,
  Portal,
  Backdrop,
  Popup,
  Title,
  Description,
  Close,
  Actions,
};
