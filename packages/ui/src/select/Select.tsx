import * as React from 'react';
import { Select as BaseSelect } from '@base-ui/react/select';
import { GooeyLayer } from '../goo/GooeyLayer';
import { GlidingHighlight } from '../highlight/GlidingHighlight';
import {
  useLiquidMorphController,
  useLiquidMorphPopup,
  type LiquidMorphController,
  type MorphActions,
} from '../morph/useLiquidMorph';
import { useTactilePress } from '../motion/physics';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Select.module.css';

const MorphContext = React.createContext<LiquidMorphController | null>(null);
const PositionerContext = React.createContext<React.RefObject<HTMLDivElement | null> | null>(null);

function useMorphContext(part: string): LiquidMorphController {
  const ctx = React.useContext(MorphContext);
  if (!ctx) throw new Error(`Select.${part} must be rendered inside Select.Root.`);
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

export type SelectRootProps<Value, Multiple extends boolean | undefined = false> =
  BaseSelect.Root.Props<Value, Multiple>;

function Root<Value, Multiple extends boolean | undefined = false>(
  props: SelectRootProps<Value, Multiple>,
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

  const handleOpenChange = React.useCallback<
    NonNullable<BaseSelect.Root.Props<Value, Multiple>['onOpenChange']>
  >(
    (nextOpen, details) => {
      controller.beginOpenChange(nextOpen, details);
      onOpenChange?.(nextOpen, details);
      commitOpenChange(nextOpen, details.isCanceled);
    },
    [controller, onOpenChange, commitOpenChange],
  );

  return (
    <MorphContext.Provider value={controller}>
      <BaseSelect.Root<Value, Multiple>
        {...rest}
        open={controller.open}
        onOpenChange={handleOpenChange}
        actionsRef={controller.actionsRef as BaseSelect.Root.Props<Value, Multiple>['actionsRef']}
      >
        {children}
      </BaseSelect.Root>
    </MorphContext.Provider>
  );
}

const Trigger = React.forwardRef<
  HTMLButtonElement,
  Omit<BaseSelect.Trigger.Props, 'className'> & { className?: string }
>(function Trigger({ className, ...rest }, ref) {
  const ctx = useMorphContext('Trigger');
  const localRef = React.useRef<HTMLButtonElement>(null);
  const merged = useMergedRefs<HTMLElement>(
    ref as React.Ref<HTMLElement>,
    ctx.triggerRef,
    localRef as React.Ref<HTMLElement>,
  );
  useTactilePress(localRef, { maxTilt: 4, maxShift: 2 });
  return (
    <BaseSelect.Trigger
      {...rest}
      ref={merged as React.Ref<HTMLButtonElement>}
      className={cx(styles.trigger, className)}
    />
  );
});

function Value({ className, ...rest }: Omit<BaseSelect.Value.Props, 'className'> & { className?: string }) {
  return <BaseSelect.Value {...rest} className={cx(styles.value, className)} />;
}

function Icon({ className, children, ...rest }: Omit<BaseSelect.Icon.Props, 'className'> & { className?: string }) {
  return (
    <BaseSelect.Icon {...rest} className={cx(styles.icon, className)}>
      {children ?? <ChevronIcon />}
    </BaseSelect.Icon>
  );
}

function Portal({ children, ...props }: BaseSelect.Portal.Props) {
  const ctx = useMorphContext('Portal');
  return (
    <BaseSelect.Portal {...props}>
      {ctx.resolvedMotion === 'liquid' && <GooeyLayer ref={ctx.gooRef} id={ctx.gooId} />}
      {children}
    </BaseSelect.Portal>
  );
}

const Positioner = React.forwardRef<
  HTMLDivElement,
  Omit<BaseSelect.Positioner.Props, 'className'> & { className?: string }
>(function Positioner(
  {
    sideOffset = 12,
    collisionPadding = 16,
    align = 'start',
    alignItemWithTrigger = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const localRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, localRef);
  return (
    <PositionerContext.Provider value={localRef}>
      <BaseSelect.Positioner
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        align={align}
        alignItemWithTrigger={alignItemWithTrigger}
        {...rest}
        ref={merged}
        className={cx(styles.positioner, className)}
      >
        {children}
      </BaseSelect.Positioner>
    </PositionerContext.Provider>
  );
});

const Popup = React.forwardRef<
  HTMLDivElement,
  Omit<BaseSelect.Popup.Props, 'className'> & { className?: string }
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
    <BaseSelect.Popup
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
    </BaseSelect.Popup>
  );
});

export interface SelectListProps extends Omit<BaseSelect.List.Props, 'className'> {
  layout?: 'list' | 'grid';
  className?: string;
}

const List = React.forwardRef<HTMLDivElement, SelectListProps>(function List(
  { layout = 'list', className, children, ...rest },
  ref,
) {
  const localRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, localRef);
  return (
    <BaseSelect.List
      {...rest}
      ref={merged}
      data-layout={layout}
      className={cx(styles.list, className)}
    >
      {layout === 'list' && <GlidingHighlight containerRef={localRef} />}
      {children}
    </BaseSelect.List>
  );
});

const Item = React.forwardRef<
  HTMLDivElement,
  Omit<BaseSelect.Item.Props, 'className'> & { className?: string }
>(function Item({ className, ...rest }, ref) {
  return <BaseSelect.Item {...rest} ref={ref} className={cx(styles.item, className)} />;
});

function ItemText({ className, ...rest }: Omit<BaseSelect.ItemText.Props, 'className'> & { className?: string }) {
  return <BaseSelect.ItemText {...rest} className={cx(styles.itemText, className)} />;
}

function ItemIndicator({
  className,
  children,
  ...rest
}: Omit<BaseSelect.ItemIndicator.Props, 'className'> & { className?: string }) {
  return (
    <BaseSelect.ItemIndicator {...rest} className={cx(styles.indicator, className)}>
      {children ?? <CheckIcon />}
    </BaseSelect.ItemIndicator>
  );
}

function Swatch({ color, size = 'md' }: { color: string; size?: 'sm' | 'md' }) {
  return (
    <span
      className={size === 'sm' ? styles.swatchDot : styles.swatch}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    />
  );
}

export const Select = {
  Root,
  Trigger,
  Value,
  Icon,
  Portal,
  Positioner,
  Popup,
  List,
  Item,
  ItemText,
  ItemIndicator,
  Swatch,
};
