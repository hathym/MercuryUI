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

Interactive MercuryUI Button component in the Actions category.

- **Kind**: `component`
- **Source**: `packages/ui/src/button/Button.tsx`
- **Extends**: `Omit<BaseButton.Props, 'className'>`

```tsx
import { Button } from '@mercuryui/ui';

export function Example() {
  return <Button>Example</Button>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `ButtonVariant` | - | Visual style variant. |
| `shape` | `ButtonShape` | - | - |
| `size` | `ButtonSize` | - | Visual size scale. |
| `radius` | `ButtonRadius` | - | - |
| `loading` | `boolean` | - | - |
| `status` | `ButtonState` | - | Fluid interactive state machine: idle -> loading -> success. |
| `loadingLabel` | `React.ReactNode` | - | - |
| `successLabel` | `React.ReactNode` | - | - |
| `material` | `ExpressiveMaterial` | - | Full-surface Mercury material override (butter, pistachio, peach, bubblegum, periwinkle, tangerine, sky, sage, ink). |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential \| expressive \| experimental). |
| `leftIcon` | `React.ReactNode` | - | - |
| `rightIcon` | `React.ReactNode` | - | - |
| `fullWidth` | `boolean` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |
| `ref` | `React.Ref<HTMLButtonElement>` | - | Forwarded DOM ref. |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.

---

## IconButton

Interactive MercuryUI IconButton component in the Actions category.

- **Kind**: `component`
- **Source**: `packages/ui/src/button/ButtonExtras.tsx`
- **Extends**: `Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'fullWidth'>`

```tsx
import { IconButton } from '@mercuryui/ui';

export function Example() {
  return <IconButton aria-label="Example" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` * | `string` | - | Accessible name for screen readers. |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.

---

## ButtonGroup

Interactive MercuryUI ButtonGroup component in the Actions category.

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
| `attached` | `boolean` | `true` | - |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | - |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.

---

## SplitButton

Interactive MercuryUI SplitButton component in the Actions category.

- **Kind**: `component`
- **Source**: `packages/ui/src/button/ButtonExtras.tsx`

```tsx
import { SplitButton } from '@mercuryui/ui';

export function Example() {
  return <SplitButton label="Example" onClick={() => {}} options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` * | `React.ReactNode` | - | Visible or accessible label. |
| `onClick` * | `() => void` | - | - |
| `options` * | `SplitButtonOption[]` | - | List of selectable option items. |
| `variant` | `ButtonProps['variant']` | `'primary'` | Visual style variant. |
| `size` | `ButtonProps['size']` | `'md'` | Visual size scale. |
| `loading` | `boolean` | `false` | - |
| `disabled` | `boolean` | `false` | Disables interaction and applies disabled styling. |
| `menuLabel` | `string` | `'More options'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.
