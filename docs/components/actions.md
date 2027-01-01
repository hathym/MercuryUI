# Actions

Buttons, icon buttons, split actions, and pressable triggers.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Button`](#button) (component)
- [`IconButton`](#iconbutton) (component)
- [`ButtonGroup`](#buttongroup) (component)
- [`SplitButton`](#splitbutton) (component)

---

## Button

Button is a MercuryUI actions component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/button/Button.tsx`
- **Extends**: `Omit<BaseButton.Props, 'className'>`

```tsx
import { Button } from '@mercuryui/ui';

export function Example() {
  return <Button variant="accent">Save changes</Button>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `ButtonVariant` | - | Visual style variant. |
| `shape` | `ButtonShape` | - | Surface silhouette or corner geometry. |
| `size` | `ButtonSize` | - | Visual size scale. |
| `radius` | `ButtonRadius` | - | Border radius token override. |
| `loading` | `boolean` | - | Displays a loading indicator and disables activation. |
| `status` | `ButtonState` | - | Fluid interactive state machine: idle -> loading -> success. |
| `loadingLabel` | `React.ReactNode` | - | Accessible or visible label shown while loading. |
| `successLabel` | `React.ReactNode` | - | Label shown when status is "success". |
| `material` | `ExpressiveMaterial` | - | Full-surface Mercury material override (butter, pistachio, peach, bubblegum, periwinkle, tangerine, sky, sage, ink). |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential \| expressive \| experimental). |
| `leftIcon` | `React.ReactNode` | - | Leading icon rendered before the label. |
| `rightIcon` | `React.ReactNode` | - | Trailing icon rendered after the label. |
| `fullWidth` | `boolean` | - | Stretches the control to fill its container width. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |
| `ref` | `React.Ref<HTMLButtonElement>` | - | Forwarded DOM ref. |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.

---

## IconButton

IconButton is a MercuryUI actions component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/button/ButtonExtras.tsx`
- **Extends**: `Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'fullWidth'>`

```tsx
import { IconButton } from '@mercuryui/ui';

export function Example() {
  return <IconButton aria-label="Icon Button" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` * | `string` | - | Accessible name for screen readers. |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.

---

## ButtonGroup

ButtonGroup is a MercuryUI actions component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/button/ButtonExtras.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { ButtonGroup } from '@mercuryui/ui';

export function Example() {
  return <ButtonGroup />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `attached` | `boolean` | `true` | Joins child controls into a single connected bar. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout axis ("horizontal" or "vertical"). |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.

---

## SplitButton

SplitButton is a MercuryUI actions component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/button/ButtonExtras.tsx`

```tsx
import { SplitButton } from '@mercuryui/ui';

export function Example() {
  return <SplitButton label="Split Button" onClick={() => {}} options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` * | `React.ReactNode` | - | Visible or accessible label. |
| `onClick` * | `() => void` | - | Click event handler. |
| `options` * | `SplitButtonOption[]` | - | List of selectable option items. |
| `variant` | `ButtonProps['variant']` | `'primary'` | Visual style variant. |
| `size` | `ButtonProps['size']` | `'md'` | Visual size scale. |
| `loading` | `boolean` | `false` | Displays a loading indicator and disables activation. |
| `disabled` | `boolean` | `false` | Disables interaction and applies disabled styling. |
| `menuLabel` | `string` | `'More options'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.
