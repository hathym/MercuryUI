# Overlays & Popups

Popovers, dialogs, drawers, bottom sheets, tooltips, and command palettes.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Popover`](#popover) (compound)
- [`Dialog`](#dialog) (compound)
- [`AlertDialog`](#alertdialog) (compound)
- [`Menu`](#menu) (compound)
- [`ContextMenu`](#contextmenu) (compound)
- [`TooltipBar`](#tooltipbar) (component)
- [`Tooltip`](#tooltip) (component)
- [`HoverCard`](#hovercard) (component)
- [`CommandPalette`](#commandpalette) (component)
- [`SpotlightSearch`](#spotlightsearch) (alias)
- [`Drawer`](#drawer) (component)
- [`BottomSheet`](#bottomsheet) (component)
- [`Sheet`](#sheet) (alias)
- [`ActionSheet`](#actionsheet) (component)
- [`FullscreenDialog`](#fullscreendialog) (component)
- [`SpeedDial`](#speeddial) (component)

---

## Popover

Compound component composed of Popover.Root, Popover.Trigger, Popover.Portal, Popover.Positioner, Popover.Popup, Popover.Title, Popover.Description, Popover.Close.

- **Kind**: `compound`
- **Source**: `packages/ui/src/popover/Popover.tsx`
- **Parts**: `Popover.Root`, `Popover.Trigger`, `Popover.Portal`, `Popover.Positioner`, `Popover.Popup`, `Popover.Title`, `Popover.Description`, `Popover.Close`
- **Extends**: `BasePopover.Root.Props`

```tsx
import { Button, Popover } from '@mercuryui/ui';

export function Example() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="neutral">Open Popover</Button>} />
      <Popover.Portal>
        <Popover.Positioner sideOffset={12}>
          <Popover.Popup>
            <Popover.Title>Quick Settings</Popover.Title>
            <Popover.Description>Adjust options right from the trigger.</Popover.Description>
            <Popover.Close>Done</Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
```

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## Dialog

Compound component composed of Dialog.Root, Dialog.Trigger, Dialog.Portal, Dialog.Backdrop, Dialog.Popup, Dialog.Title, Dialog.Description, Dialog.Close, Dialog.Actions.

- **Kind**: `compound`
- **Source**: `packages/ui/src/dialog/Dialog.tsx`
- **Parts**: `Dialog.Root`, `Dialog.Trigger`, `Dialog.Portal`, `Dialog.Backdrop`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Description`, `Dialog.Close`, `Dialog.Actions`
- **Extends**: `BaseDialog.Root.Props`

```tsx
import { Button, Dialog } from '@mercuryui/ui';

export function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="accent">Open</Button>} />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Confirm action</Dialog.Title>
          <Dialog.Description>Review details before continuing.</Dialog.Description>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'auto' \| 'sheet' \| 'dialog'` | - | Force bottom-sheet presentation even on desktop, or 'auto' (default) for mobile sheets. |
| `closeOnBack` | `boolean` | - | Push a lightweight history entry on mobile sheets so Android Back dismisses the sheet. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## AlertDialog

Compound component composed of AlertDialog.Root, AlertDialog.Trigger, AlertDialog.Portal, AlertDialog.Backdrop, AlertDialog.Popup, AlertDialog.Title, AlertDialog.Description, AlertDialog.Actions, AlertDialog.Close.

- **Kind**: `compound`
- **Source**: `packages/ui/src/alert-dialog/AlertDialog.tsx`
- **Parts**: `AlertDialog.Root`, `AlertDialog.Trigger`, `AlertDialog.Portal`, `AlertDialog.Backdrop`, `AlertDialog.Popup`, `AlertDialog.Title`, `AlertDialog.Description`, `AlertDialog.Actions`, `AlertDialog.Close`

```tsx
import { Button, AlertDialog } from '@mercuryui/ui';

export function Example() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger render={<Button variant="accent">Open</Button>} />
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>
          <AlertDialog.Title>Confirm action</AlertDialog.Title>
          <AlertDialog.Description>Review details before continuing.</AlertDialog.Description>
          <AlertDialog.Close>Close</AlertDialog.Close>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
```

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## Menu

Compound component composed of Menu.Root, Menu.Trigger, Menu.Portal, Menu.Positioner, Menu.Popup, Menu.Header, Menu.Item, Menu.Separator, Menu.Group, Menu.GroupLabel, Menu.SubmenuRoot, Menu.SubmenuTrigger, Menu.CheckboxItem, Menu.RadioGroup, Menu.RadioItem.

- **Kind**: `compound`
- **Source**: `packages/ui/src/menu/Menu.tsx`
- **Parts**: `Menu.Root`, `Menu.Trigger`, `Menu.Portal`, `Menu.Positioner`, `Menu.Popup`, `Menu.Header`, `Menu.Item`, `Menu.Separator`, `Menu.Group`, `Menu.GroupLabel`, `Menu.SubmenuRoot`, `Menu.SubmenuTrigger`, `Menu.CheckboxItem`, `Menu.RadioGroup`, `Menu.RadioItem`
- **Extends**: `BaseMenu.Root.Props`

```tsx
import { Button, Menu } from '@mercuryui/ui';

export function Example() {
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="neutral">Actions</Button>} />
      <Menu.Portal>
        <Menu.Positioner sideOffset={10}>
          <Menu.Popup>
            <Menu.Item>Duplicate</Menu.Item>
            <Menu.Item>Share link</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Delete</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
```

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## ContextMenu

Compound component composed of ContextMenu.Root, ContextMenu.Trigger, ContextMenu.Portal, ContextMenu.Positioner, ContextMenu.Popup, ContextMenu.Item, ContextMenu.Separator.

- **Kind**: `compound`
- **Source**: `packages/ui/src/context-menu/ContextMenu.tsx`
- **Parts**: `ContextMenu.Root`, `ContextMenu.Trigger`, `ContextMenu.Portal`, `ContextMenu.Positioner`, `ContextMenu.Popup`, `ContextMenu.Item`, `ContextMenu.Separator`

```tsx
import { ContextMenu } from '@mercuryui/ui';

export function Example() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger>Right-click this area</ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner>
          <ContextMenu.Popup>
            <ContextMenu.Item>Inspect</ContextMenu.Item>
            <ContextMenu.Item>Copy link</ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}
```

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## TooltipBar

Icon action bar backed by ONE shared Base UI Tooltip handle. Moving across items smoothly glides and resizes the single tooltip pill. Never hover-only: every button exposes `aria-label`, works via keyboard focus, and activates immediately on touch tap.

- **Kind**: `component`
- **Source**: `packages/ui/src/tooltip/TooltipBar.tsx`

```tsx
import { TooltipBar } from '@mercuryui/ui';

export function Example() {
  return <TooltipBar items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `TooltipBarItem[]` | - | Array of items rendered by the component. |
| `side` | `'top' \| 'bottom'` | `'top'` | Preferred placement side relative to the trigger. |
| `sideOffset` | `number` | `10` | - |
| `aria-label` | `string` | `'Actions'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## Tooltip

Interactive MercuryUI Tooltip component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { Tooltip } from '@mercuryui/ui';

export function Example() {
  return <Tooltip content="Example">Example</Tooltip>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` * | `React.ReactNode` | - | - |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Preferred placement side relative to the trigger. |
| `delay` | `number` | `300` | - |
| `children` * | `React.ReactElement` | - | Component content. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## HoverCard

Interactive MercuryUI HoverCard component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { HoverCard } from '@mercuryui/ui';

export function Example() {
  return <HoverCard trigger={<button type="button">Open</button>}>Example</HoverCard>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` * | `React.ReactElement` | - | Trigger element that opens the overlay. |
| `children` * | `React.ReactNode` | - | Component content. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | Preferred placement side relative to the trigger. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## CommandPalette

Interactive MercuryUI CommandPalette component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { CommandPalette } from '@mercuryui/ui';

export function Example() {
  return <CommandPalette open={true} onOpenChange={() => {}} items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `onOpenChange` * | `(open: boolean) => void` | - | Callback fired when open state changes. |
| `items` * | `CommandItem[]` | - | Array of items rendered by the component. |
| `placeholder` | `string` | `'Search commands` | Placeholder text shown when empty. |
| `emptyText` | `string` | `'No matching commands.'` | Fallback copy rendered when no items match. |
| `title` | `string` | `'Command palette'` | Primary heading or title content. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## SpotlightSearch

Interactive MercuryUI SpotlightSearch component in the Overlays & Popups category.

- **Kind**: `alias`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { SpotlightSearch } from '@mercuryui/ui';

export function Example() {
  return <SpotlightSearch />;
}
```

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## Drawer

Interactive MercuryUI Drawer component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { Drawer } from '@mercuryui/ui';

export function Example() {
  return <Drawer open={true} onOpenChange={() => {}}>Example</Drawer>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `onOpenChange` * | `(open: boolean) => void` | - | Callback fired when open state changes. |
| `side` | `'left' \| 'right' \| 'bottom'` | `'right'` | Preferred placement side relative to the trigger. |
| `title` | `React.ReactNode` | - | Primary heading or title content. |
| `children` * | `React.ReactNode` | - | Component content. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## BottomSheet

Interactive MercuryUI BottomSheet component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { BottomSheet } from '@mercuryui/ui';

export function Example() {
  return <BottomSheet open={true} onOpenChange={() => {}}>Example</BottomSheet>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `onOpenChange` * | `(open: boolean) => void` | - | Callback fired when open state changes. |
| `title` | `React.ReactNode` | - | Primary heading or title content. |
| `description` | `React.ReactNode` | - | Supporting secondary text. |
| `snapPoints` | `number[]` | - | Optional multi-snap heights as viewport fractions (e.g. [0.42, 0.86]) with rubber-band drag. |
| `initialSnap` | `number` | `0` | - |
| `children` * | `React.ReactNode` | - | Component content. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## Sheet

Interactive MercuryUI Sheet component in the Overlays & Popups category.

- **Kind**: `alias`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { Sheet } from '@mercuryui/ui';

export function Example() {
  return <Sheet />;
}
```

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## ActionSheet

Interactive MercuryUI ActionSheet component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { ActionSheet } from '@mercuryui/ui';

export function Example() {
  return <ActionSheet open={true} onOpenChange={() => {}} actions={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `onOpenChange` * | `(open: boolean) => void` | - | Callback fired when open state changes. |
| `title` | `string` | - | Primary heading or title content. |
| `actions` * | `ActionSheetAction[]` | - | - |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## FullscreenDialog

Interactive MercuryUI FullscreenDialog component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { FullscreenDialog } from '@mercuryui/ui';

export function Example() {
  return <FullscreenDialog open={true} onOpenChange={() => {}} title="Example">Example</FullscreenDialog>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `onOpenChange` * | `(open: boolean) => void` | - | Callback fired when open state changes. |
| `title` * | `React.ReactNode` | - | Primary heading or title content. |
| `actions` | `React.ReactNode` | - | - |
| `children` * | `React.ReactNode` | - | Component content. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.

---

## SpeedDial

Interactive MercuryUI SpeedDial component in the Overlays & Popups category.

- **Kind**: `component`
- **Source**: `packages/ui/src/overlays/Overlays.tsx`

```tsx
import { SpeedDial } from '@mercuryui/ui';

export function Example() {
  return <SpeedDial actions={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` * | `SpeedDialAction[]` | - | - |
| `ariaLabel` | `string` | `'Quick actions'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.
