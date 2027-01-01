import * as React from 'react';
import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import { GooeyLayer } from '../goo/GooeyLayer';
import { GlidingHighlight } from '../highlight/GlidingHighlight';
import {
  useLiquidMorphController,
  useLiquidMorphPopup,
  type LiquidMorphController,
  type MorphActions,
} from '../morph/useLiquidMorph';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Combobox.module.css';

const MorphContext = React.createContext<LiquidMorphController | null>(null);
const AnchorContext = React.createContext<React.RefObject<HTMLDivElement | null> | null>(null);
const PositionerContext = React.createContext<React.RefObject<HTMLDivElement | null> | null>(null);

function useMorphContext(part: string): LiquidMorphController {
  const ctx = React.useContext(MorphContext);
  if (!ctx) throw new Error(`Combobox.${part} must be rendered inside Combobox.Root.`);
  return ctx;
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-6.5" />
    </svg>
  );
}

function Root<Value, Multiple extends boolean | undefined = false>(
  props: BaseCombobox.Root.Props<Value, Multiple>,
) {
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

  const anchorRef = React.useRef<HTMLDivElement | null>(null);
  const handleOpenChange = React.useCallback<
    NonNullable<BaseCombobox.Root.Props<Value, Multiple>['onOpenChange']>
  >(
    (nextOpen, details) => {
      controller.beginOpenChange(nextOpen, {
        ...details,
        trigger: anchorRef.current ?? details.trigger,
      });
      onOpenChange?.(nextOpen, details);
      commitOpenChange(nextOpen, details.isCanceled);
    },
    [controller, onOpenChange, commitOpenChange],
  );

  return (
    <AnchorContext.Provider value={anchorRef}>
      <MorphContext.Provider value={controller}>
        <BaseCombobox.Root<Value, Multiple>
          {...rest}
          open={controller.open}
          onOpenChange={handleOpenChange}
          actionsRef={controller.actionsRef as BaseCombobox.Root.Props<Value, Multiple>['actionsRef']}
        >
          {children}
        </BaseCombobox.Root>
      </MorphContext.Provider>
    </AnchorContext.Provider>
  );
}

function InputControl({
  placeholder = 'Search…',
  className,
  'aria-label': ariaLabel,
  ...rest
}: {
  placeholder?: string;
  className?: string;
  'aria-label'?: string;
} & Omit<React.ComponentProps<typeof BaseCombobox.Input>, 'placeholder' | 'className'>) {
  const ctx = useMorphContext('InputControl');
  const anchorRef = React.useContext(AnchorContext);
  const merged = useMergedRefs<HTMLElement>(
    ctx.triggerRef,
    anchorRef as React.RefObject<HTMLElement | null> | undefined,
  );
  return (
    <div ref={merged as React.Ref<HTMLDivElement>} className={cx(styles.inputWrap, className)}>
      <BaseCombobox.Input
        {...rest}
        placeholder={placeholder}
        aria-label={ariaLabel ?? (rest['aria-labelledby'] || rest.id ? undefined : placeholder)}
        className={styles.input}
      />
      <BaseCombobox.Trigger aria-label="Toggle options" className={styles.triggerBtn}>
        <ChevronIcon />
      </BaseCombobox.Trigger>
    </div>
  );
}

function Portal({ children, ...props }: BaseCombobox.Portal.Props) {
  const ctx = useMorphContext('Portal');
  return (
    <BaseCombobox.Portal {...props}>
      {ctx.resolvedMotion === 'liquid' && <GooeyLayer ref={ctx.gooRef} id={ctx.gooId} />}
      {children}
    </BaseCombobox.Portal>
  );
}

const Positioner = React.forwardRef<
  HTMLDivElement,
  Omit<BaseCombobox.Positioner.Props, 'className'> & { className?: string }
>(function Positioner({ sideOffset = 12, collisionPadding = 16, className, children, ...rest }, ref) {
  const anchorRef = React.useContext(AnchorContext);
  const localRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, localRef);
  return (
    <PositionerContext.Provider value={localRef}>
      <BaseCombobox.Positioner
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        anchor={anchorRef ?? undefined}
        {...rest}
        ref={merged}
        className={cx(styles.positioner, className)}
      >
        {children}
      </BaseCombobox.Positioner>
    </PositionerContext.Provider>
  );
});

const Popup = React.forwardRef<
  HTMLDivElement,
  Omit<BaseCombobox.Popup.Props, 'className'> & { className?: string }
>(function Popup({ className, children, ...rest }, ref) {
  const ctx = useMorphContext('Popup');
  const positionerRef = React.useContext(PositionerContext);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const surfaceRef = React.useRef<HTMLDivElement>(null);
  const clipRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, popupRef);

  useLiquidMorphPopup(ctx, positionerRef, { popupRef, surfaceRef, clipRef, contentRef });

  return (
    <BaseCombobox.Popup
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
    </BaseCombobox.Popup>
  );
});

function List({
  className,
  children,
  ...rest
}: Omit<BaseCombobox.List.Props, 'className'> & { className?: string }) {
  const listRef = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={listRef} className={styles.list}>
      <GlidingHighlight containerRef={listRef} />
      <BaseCombobox.List {...rest} className={cx(styles.list, className)}>
        {children}
      </BaseCombobox.List>
    </div>
  );
}

function Item({
  className,
  children,
  ...rest
}: Omit<BaseCombobox.Item.Props, 'className'> & { className?: string }) {
  return (
    <BaseCombobox.Item {...rest} className={cx(styles.item, className)}>
      <span>{children as React.ReactNode}</span>
      <BaseCombobox.ItemIndicator className={styles.indicator}>
        <CheckIcon />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}

function Empty({
  className,
  ...rest
}: Omit<BaseCombobox.Empty.Props, 'className'> & { className?: string }) {
  return <BaseCombobox.Empty {...rest} className={cx(styles.empty, className)} />;
}

export const Combobox = {
  Root,
  InputControl,
  Portal,
  Positioner,
  Popup,
  List,
  Item,
  Empty,
};

export type ComboboxInputControlProps = React.ComponentProps<typeof InputControl>;
