# Signature Components

Motion-first Mercury signature surfaces, islands, tabs, and expanding cards.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`DynamicIsland`](#dynamicisland) (component)
- [`LiquidButton`](#liquidbutton) (component)
- [`MorphingPopover`](#morphingpopover) (component)
- [`LiquidTabs`](#liquidtabs) (component)
- [`ExpandableCard`](#expandablecard) (component)
- [`FluidBottomSheet`](#fluidbottomsheet) (component)
- [`MercuryDock`](#mercurydock) (component)
- [`FloatingDock`](#floatingdock) (alias)
- [`ElasticSwitch`](#elasticswitch) (component)
- [`SmartToastStack`](#smarttoaststack) (component)
- [`StackedToasts`](#stackedtoasts) (alias)
- [`LiquidSlider`](#liquidslider) (component)
- [`MorphingSearch`](#morphingsearch) (component)
- [`AnimatedNumber`](#animatednumber) (component)
- [`AnimatedCounter`](#animatedcounter) (alias)
- [`NumberTicker`](#numberticker) (alias)

---

## DynamicIsland

Interactive MercuryUI DynamicIsland component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/DynamicIsland.tsx`

```tsx
import { DynamicIsland } from '@mercuryui/ui';

export function Example() {
  return (
    <DynamicIsland
      state="idle"
      title="Night Swim"
      subtitle="1:24"
      secondary={{ label: 'Timer', icon: '5m' }}
      actions={<button type="button">Pause</button>}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state` * | `DynamicIslandState` | - | - |
| `title` * | `React.ReactNode` | - | Primary heading or title content. |
| `subtitle` | `React.ReactNode` | - | - |
| `actions` | `React.ReactNode` | - | - |
| `onClick` | `() => void` | - | Click event handler. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |
| `onExpandedChange` | `(expanded: boolean) => void` | - | When provided, set state to expanded in response to opening. |
| `secondary` | `{ label: string; icon: React.ReactNode; onClick?: () => void }` | - | A second activity that joins the main surface when it opens. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## LiquidButton

Interactive MercuryUI LiquidButton component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`
- **Extends**: `Omit<ButtonProps, 'loading'>`

```tsx
import { LiquidButton } from '@mercuryui/ui';

export function Example() {
  return <LiquidButton />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `LiquidButtonState` | `'idle'` | Visual/interactive state indicator. |
| `loadingLabel` | `React.ReactNode` | `'Working…'` | Accessible or visible label shown while loading. |
| `successLabel` | `React.ReactNode` | `'Done'` | Label shown when status is "success". |
| `errorLabel` | `React.ReactNode` | `'Retry'` | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MorphingPopover

Interactive MercuryUI MorphingPopover component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { MorphingPopover } from '@mercuryui/ui';

export function Example() {
  return <MorphingPopover trigger={<button type="button">Open</button>}>Example</MorphingPopover>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` * | `React.ReactElement` | - | Trigger element that opens the overlay. |
| `title` | `React.ReactNode` | - | Primary heading or title content. |
| `description` | `React.ReactNode` | - | Supporting secondary text. |
| `children` * | `React.ReactNode` | - | Component content. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | Preferred placement side relative to the trigger. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## LiquidTabs

Interactive MercuryUI LiquidTabs component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { LiquidTabs } from '@mercuryui/ui';

export function Example() {
  return <LiquidTabs options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` * | `LiquidTabOption[]` | - | List of selectable option items. |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | - | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `aria-label` | `string` | `'Tabs'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ExpandableCard

Interactive MercuryUI ExpandableCard component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { ExpandableCard } from '@mercuryui/ui';

export function Example() {
  return <ExpandableCard title="Example">Example</ExpandableCard>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `React.ReactNode` | - | Primary heading or title content. |
| `subtitle` | `React.ReactNode` | - | - |
| `preview` | `React.ReactNode` | - | - |
| `children` * | `React.ReactNode` | - | Component content. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## FluidBottomSheet

Interactive MercuryUI FluidBottomSheet component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { FluidBottomSheet } from '@mercuryui/ui';

export function Example() {
  return <FluidBottomSheet open={true} onOpenChange={() => {}}>Example</FluidBottomSheet>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `onOpenChange` * | `(open: boolean) => void` | - | Callback fired when open state changes. |
| `title` | `React.ReactNode` | - | Primary heading or title content. |
| `snapPoints` | `number[]` | `[0.42` | Snap points as fractions of viewport height (0.2 to 0.94). |
| `initialSnap` | `number` | `0` | - |
| `children` * | `React.ReactNode` | - | Component content. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MercuryDock

Interactive MercuryUI MercuryDock component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { MercuryDock } from '@mercuryui/ui';

export function Example() {
  return <MercuryDock items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `MercuryDockItem[]` | - | Array of items rendered by the component. |
| `activeId` | `string` | - | - |
| `defaultActiveId` | `string` | - | - |
| `onSelect` | `(id: string) => void` | - | Callback fired when an item or date is selected. |
| `magnify` | `boolean` | `true` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## FloatingDock

Alias of MercuryDock.

- **Kind**: `alias`
- **Source**: `packages/ui/src/signature/Signature.tsx`
- **Alias of**: `MercuryDock`

```tsx
import { FloatingDock } from '@mercuryui/ui';

export function Example() {
  return <FloatingDock items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `MercuryDockItem[]` | - | Array of items rendered by the component. |
| `activeId` | `string` | - | - |
| `defaultActiveId` | `string` | - | - |
| `onSelect` | `(id: string) => void` | - | Callback fired when an item or date is selected. |
| `magnify` | `boolean` | `true` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ElasticSwitch

Interactive MercuryUI ElasticSwitch component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { ElasticSwitch } from '@mercuryui/ui';

export function Example() {
  return <ElasticSwitch />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | - | Controlled checked state. |
| `defaultChecked` | `boolean` | `false` | Initial uncontrolled checked state. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when checked state changes. |
| `aria-label` | `string` | `'Toggle switch'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## SmartToastStack

Interactive MercuryUI SmartToastStack component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { SmartToastStack } from '@mercuryui/ui';

export function Example() {
  return <SmartToastStack items={[]} onDismiss={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `SmartToastItem[]` | - | Array of items rendered by the component. |
| `onDismiss` * | `(id: string) => void` | - | Callback fired when dismissed. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## StackedToasts

Interactive MercuryUI StackedToasts component in the Signature Components category.

- **Kind**: `alias`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { StackedToasts } from '@mercuryui/ui';

export function Example() {
  return <StackedToasts />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## LiquidSlider

Interactive MercuryUI LiquidSlider component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { LiquidSlider } from '@mercuryui/ui';

export function Example() {
  return <LiquidSlider />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | - | Controlled value. |
| `defaultValue` | `number` | `50` | Initial uncontrolled value. |
| `onValueChange` | `(value: number) => void` | - | Callback fired when the value changes. |
| `min` | `number` | `0` | Minimum numeric value. |
| `max` | `number` | `100` | Maximum numeric value. |
| `step` | `number` | `1` | Numeric increment step. |
| `formatValue` | `(v: number) => string` | - | - |
| `aria-label` | `string` | `'Slider'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MorphingSearch

Interactive MercuryUI MorphingSearch component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { MorphingSearch } from '@mercuryui/ui';

export function Example() {
  return <MorphingSearch suggestions={[]} onSelect={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suggestions` * | `string[]` | - | - |
| `recents` | `string[]` | `[]` | - |
| `onSelect` * | `(value: string) => void` | - | Callback fired when an item or date is selected. |
| `placeholder` | `string` | `'Search Mercury…'` | Placeholder text shown when empty. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## AnimatedNumber

Interactive MercuryUI AnimatedNumber component in the Signature Components category.

- **Kind**: `component`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { AnimatedNumber } from '@mercuryui/ui';

export function Example() {
  return <AnimatedNumber value={50} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `format` | `Intl.NumberFormatOptions` | - | - |
| `locale` | `string` | - | - |
| `prefix` | `string` | `''` | - |
| `suffix` | `string` | `''` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## AnimatedCounter

Interactive MercuryUI AnimatedCounter component in the Signature Components category.

- **Kind**: `alias`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { AnimatedCounter } from '@mercuryui/ui';

export function Example() {
  return <AnimatedCounter />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## NumberTicker

Interactive MercuryUI NumberTicker component in the Signature Components category.

- **Kind**: `alias`
- **Source**: `packages/ui/src/signature/Signature.tsx`

```tsx
import { NumberTicker } from '@mercuryui/ui';

export function Example() {
  return <NumberTicker />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.
