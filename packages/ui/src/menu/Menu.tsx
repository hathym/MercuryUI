import * as React from 'react';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { GooeyLayer } from '../goo/GooeyLayer';
import { GlidingHighlight } from '../highlight/GlidingHighlight';
import {
  useLiquidMorphController,
  useLiquidMorphPopup,
  type LiquidMorphController,
  type MorphActions,
} from '../morph/useLiquidMorph';
import { cx, useMergedRefs } from '../utils/refs';
import styles from './Menu.module.css';

const MorphContext = React.createContext<LiquidMorphController | null>(null);
const PositionerContext = React.createContext<React.RefObject<HTMLDivElement | null> | null>(null);

function useMorphContext(part: string): LiquidMorphController {
  const ctx = React.useContext(MorphContext);
  if (!ctx) throw new Error(`Menu.${part} must be rendered inside Menu.Root.`);
  return ctx;
}

export interface MenuRootProps extends BaseMenu.Root.Props {}

function Root(props: MenuRootProps) {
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

  const handleOpenChange = React.useCallback<NonNullable<BaseMenu.Root.Props['onOpenChange']>>(
    (nextOpen, details) => {
      controller.beginOpenChange(nextOpen, details);
      onOpenChange?.(nextOpen, details);
      commitOpenChange(nextOpen, details.isCanceled);
    },
    [controller, onOpenChange, commitOpenChange],
  );

  return (
    <MorphContext.Provider value={controller}>
      <BaseMenu.Root
        {...rest}
        open={controller.open}
        onOpenChange={handleOpenChange}
        actionsRef={controller.actionsRef}
      >
        {children}
      </BaseMenu.Root>
    </MorphContext.Provider>
  );
}

const Trigger = React.forwardRef<HTMLButtonElement, BaseMenu.Trigger.Props>(function Trigger(
  props,
  ref,
) {
  const ctx = useMorphContext('Trigger');
  const merged = useMergedRefs<HTMLElement>(ref as React.Ref<HTMLElement>, ctx.triggerRef);
  return <BaseMenu.Trigger {...props} ref={merged as React.Ref<HTMLButtonElement>} />;
});

function Portal({ children, ...props }: BaseMenu.Portal.Props) {
  const ctx = useMorphContext('Portal');
  return (
    <BaseMenu.Portal {...props}>
      {ctx.resolvedMotion === 'liquid' && <GooeyLayer ref={ctx.gooRef} id={ctx.gooId} />}
      {children}
    </BaseMenu.Portal>
  );
}

const Positioner = React.forwardRef<
  HTMLDivElement,
  Omit<BaseMenu.Positioner.Props, 'className'> & { className?: string }
>(function Positioner(
  { sideOffset = 12, collisionPadding = 16, align = 'start', className, children, ...rest },
  ref,
) {
  const localRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, localRef);
  return (
    <PositionerContext.Provider value={localRef}>
      <BaseMenu.Positioner
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        align={align}
        {...rest}
        ref={merged}
        className={cx(styles.positioner, className)}
      >
        {children}
      </BaseMenu.Positioner>
    </PositionerContext.Provider>
  );
});

const Popup = React.forwardRef<
  HTMLDivElement,
  Omit<BaseMenu.Popup.Props, 'className'> & { className?: string }
>(function Popup({ className, children, ...rest }, ref) {
  const ctx = useMorphContext('Popup');
  const positionerRef = React.useContext(PositionerContext);

  const popupRef = React.useRef<HTMLDivElement>(null);
  const surfaceRef = React.useRef<HTMLDivElement>(null);
  const clipRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLDivElement>(null);
  const merged = useMergedRefs(ref, popupRef);

  useLiquidMorphPopup(ctx, positionerRef, { popupRef, surfaceRef, clipRef, contentRef });

  return (
    <BaseMenu.Popup
      {...rest}
      ref={merged}
      data-motion={ctx.resolvedMotion}
      className={cx(styles.popup, className)}
    >
      <div ref={surfaceRef} className={styles.surface} aria-hidden="true" />
      <div ref={clipRef} className={styles.clip}>
        <div ref={contentRef} className={styles.content}>
          <div ref={listRef} className={styles.list}>
            <GlidingHighlight containerRef={listRef} />
            {children}
          </div>
        </div>
      </div>
    </BaseMenu.Popup>
  );
});

function Header({
  title,
  subtitle,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cx(styles.header, className)}>
      <p className={styles.headerTitle}>{title}</p>
      {subtitle && <p className={styles.headerSubtitle}>{subtitle}</p>}
    </div>
  );
}

export interface MenuItemProps extends Omit<BaseMenu.Item.Props, 'className'> {
  tone?: 'default' | 'danger';
  shortcut?: string;
  className?: string;
}

const Item = React.forwardRef<HTMLDivElement, MenuItemProps>(function Item(
  { tone = 'default', shortcut, className, children, ...rest },
  ref,
) {
  return (
    <BaseMenu.Item
      {...rest}
      ref={ref}
      data-tone={tone}
      className={cx(styles.item, className)}
    >
      <span className={styles.itemBody}>{children}</span>
      {shortcut && <kbd className={styles.shortcut}>{shortcut}</kbd>}
    </BaseMenu.Item>
  );
});

function Separator({ className, ...rest }: Omit<BaseMenu.Separator.Props, 'className'> & { className?: string }) {
  return <BaseMenu.Separator {...rest} className={cx(styles.separator, className)} />;
}

function SubmenuTrigger({
  className,
  children,
  ...rest
}: Omit<BaseMenu.SubmenuTrigger.Props, 'className'> & { className?: string }) {
  return (
    <BaseMenu.SubmenuTrigger {...rest} className={cx(styles.item, className)}>
      <span className={styles.itemBody}>{children}</span>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: 14, height: 14, marginInlineStart: 'auto' }}
        aria-hidden="true"
      >
        <path d="M6 4l4 4-4 4" />
      </svg>
    </BaseMenu.SubmenuTrigger>
  );
}

export const Menu = {
  Root,
  Trigger,
  Portal,
  Positioner,
  Popup,
  Header,
  Item,
  Separator,
  Group: BaseMenu.Group,
  GroupLabel: BaseMenu.GroupLabel,
  SubmenuRoot: BaseMenu.SubmenuRoot,
  SubmenuTrigger,
  CheckboxItem: BaseMenu.CheckboxItem,
  RadioGroup: BaseMenu.RadioGroup,
  RadioItem: BaseMenu.RadioItem,
};

export const DropdownMenu = Menu;
