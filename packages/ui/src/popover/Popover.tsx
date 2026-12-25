import * as React from 'react';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { GooeyLayer } from '../goo/GooeyLayer';
import {
  useLiquidMorphController,
  useLiquidMorphPopup,
  type LiquidMorphController,
  type MorphActions,
} from '../morph/useLiquidMorph';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Popover.module.css';

const MorphContext = React.createContext<LiquidMorphController | null>(null);
const PositionerContext = React.createContext<React.RefObject<HTMLDivElement | null> | null>(null);

function useMorphContext(part: string): LiquidMorphController {
  const ctx = React.useContext(MorphContext);
  if (!ctx) {
    throw new Error(`Popover.${part} must be rendered inside Popover.Root.`);
  }
  return ctx;
}

export interface PopoverRootProps extends BasePopover.Root.Props {}

function Root(props: PopoverRootProps) {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    actionsRef: externalActionsRef,
    children,
    ...rest
  } = props;

  const { controller, commitOpenChange } = useLiquidMorphController(
    openProp,
    defaultOpen,
    externalActionsRef as React.RefObject<MorphActions | null> | undefined,
  );

  const handleOpenChange = React.useCallback<NonNullable<BasePopover.Root.Props['onOpenChange']>>(
    (nextOpen, details) => {
      controller.beginOpenChange(nextOpen, details);
      onOpenChange?.(nextOpen, details);
      commitOpenChange(nextOpen, details.isCanceled);
    },
    [controller, onOpenChange, commitOpenChange],
  );

  return (
    <MorphContext.Provider value={controller}>
      <BasePopover.Root
        {...rest}
        open={controller.open}
        onOpenChange={handleOpenChange}
        actionsRef={controller.actionsRef}
      >
        {children}
      </BasePopover.Root>
    </MorphContext.Provider>
  );
}

export interface PopoverTriggerProps extends BasePopover.Trigger.Props {}

const Trigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(function Trigger(
  props,
  ref,
) {
  const ctx = useMorphContext('Trigger');
  const merged = useMergedRefs<HTMLElement>(ref as React.Ref<HTMLElement>, ctx.triggerRef);
  return <BasePopover.Trigger {...props} ref={merged as React.Ref<HTMLButtonElement>} />;
});

export interface PopoverPortalProps extends BasePopover.Portal.Props {}

function Portal({ children, ...props }: PopoverPortalProps) {
  const ctx = useMorphContext('Portal');
  return (
    <BasePopover.Portal {...props}>
      {ctx.resolvedMotion === 'liquid' && <GooeyLayer ref={ctx.gooRef} id={ctx.gooId} />}
      {children}
    </BasePopover.Portal>
  );
}

export interface PopoverPositionerProps extends Omit<BasePopover.Positioner.Props, 'className'> {
  className?: string;
}

const Positioner = React.forwardRef<HTMLDivElement, PopoverPositionerProps>(function Positioner(
  props,
  ref,
) {
  const { sideOffset = 12, collisionPadding = 16, align = 'start', className, children, ...rest } = props;
  const localRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, localRef);

  return (
    <PositionerContext.Provider value={localRef}>
      <BasePopover.Positioner
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        align={align}
        {...rest}
        ref={merged}
        className={cx(styles.positioner, className)}
      >
        {children}
      </BasePopover.Positioner>
    </PositionerContext.Provider>
  );
});

export interface PopoverPopupProps extends Omit<BasePopover.Popup.Props, 'className'> {
  className?: string;
}

const Popup = React.forwardRef<HTMLDivElement, PopoverPopupProps>(function Popup(props, ref) {
  const { className, children, ...rest } = props;
  const ctx = useMorphContext('Popup');
  const positionerRef = React.useContext(PositionerContext);

  const popupRef = React.useRef<HTMLDivElement>(null);
  const surfaceRef = React.useRef<HTMLDivElement>(null);
  const clipRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, popupRef);

  useLiquidMorphPopup(ctx, positionerRef, { popupRef, surfaceRef, clipRef, contentRef });

  return (
    <BasePopover.Popup
      {...rest}
      ref={merged}
      data-motion={ctx.resolvedMotion}
      className={cx(styles.popup, className)}
    >
      <div ref={surfaceRef} className={styles.surface} aria-hidden="true" />
      <div ref={clipRef} className={styles.clip}>
        <div ref={contentRef} className={styles.content}>
          {children}
        </div>
      </div>
    </BasePopover.Popup>
  );
});

export interface PopoverTitleProps extends Omit<BasePopover.Title.Props, 'className'> {
  className?: string;
}

const Title = React.forwardRef<HTMLHeadingElement, PopoverTitleProps>(function Title(
  { className, ...rest },
  ref,
) {
  return <BasePopover.Title {...rest} ref={ref} className={cx(styles.title, className)} />;
});

export interface PopoverDescriptionProps extends Omit<BasePopover.Description.Props, 'className'> {
  className?: string;
}

const Description = React.forwardRef<HTMLParagraphElement, PopoverDescriptionProps>(
  function Description({ className, ...rest }, ref) {
    return (
      <BasePopover.Description {...rest} ref={ref} className={cx(styles.description, className)} />
    );
  },
);

export interface PopoverCloseProps extends Omit<BasePopover.Close.Props, 'className'> {
  className?: string;
}

const Close = React.forwardRef<HTMLButtonElement, PopoverCloseProps>(function Close(
  { className, ...rest },
  ref,
) {
  return <BasePopover.Close {...rest} ref={ref} className={cx(styles.close, className)} />;
});

export const Popover = {
  Root,
  Trigger,
  Portal,
  Positioner,
  Popup,
  Title,
  Description,
  Close,
};
