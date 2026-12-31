# Expressive Controls

Tactile rolling pickers, card stacks, radial gauges, orbit menus, and stickers.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`RollingPicker`](#rollingpicker) (component)
- [`LiquidRange`](#liquidrange) (component)
- [`CardStack`](#cardstack) (component)
- [`StickerBadge`](#stickerbadge) (component)
- [`KineticType`](#kinetictype) (component)
- [`OrbitMenu`](#orbitmenu) (component)
- [`MorphingFab`](#morphingfab) (component)
- [`SegmentedGauge`](#segmentedgauge) (component)
- [`ElasticAccordion`](#elasticaccordion) (component)
- [`PeelCard`](#peelcard) (component)
- [`MagneticDock`](#magneticdock) (component)

---

## RollingPicker

Enable 3D cylindrical drum perspective (`true` for default 520px depth, or a custom perspective distance in px). */ perspective?: boolean | number; 'aria-label'?: string; className?: string; } const ITEM_HEIGHT = 44; const CYLINDER_STEP_DEG = 28; const CYLINDER_RADIUS = Math.round(ITEM_HEIGHT / ((CYLINDER_STEP_DEG * Math.PI) / 180)); /** Physically weighted rolling drum picker. Supports pointer drag with velocity inertia, rubber-band boundaries, wheel scrubbing, step buttons, optional 3D cylindrical perspective, and full keyboard navigation (ArrowUp/Down, Home, End).

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/RollingPicker.tsx`

```tsx
import { RollingPicker } from '@mercuryui/ui';

export function Example() {
  return <RollingPicker items={[]} value="Example" onValueChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `RollingPickerItem[]` | - | Array of items rendered by the component. |
| `value` * | `string \| number` | - | Controlled value. |
| `onValueChange` * | `(value: string \| number) => void` | - | Callback fired when the value changes. |
| `label` | `string` | - | Visible or accessible label. |
| `material` | `ExpressiveMaterial` | - | Full-surface Mercury color material. |
| `loop` | `boolean` | `false` | - |
| `perspective` | `boolean \| number` | `false` | Enable 3D cylindrical drum perspective (`true` for default 520px depth, or a custom perspective distance in px). |
| `aria-label` | `string` | - | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## LiquidRange

Finger-first plump tactile slider with physical rubber-band overdrag elongation. Pulling past 0% or 100% stretches the whole capsule horizontally and springs back on release.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/LiquidRange.tsx`

```tsx
import { LiquidRange } from '@mercuryui/ui';

export function Example() {
  return <LiquidRange value={50} onValueChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `onValueChange` * | `(value: number) => void` | - | Callback fired when the value changes. |
| `min` | `number` | `0` | Minimum numeric value. |
| `max` | `number` | `100` | Maximum numeric value. |
| `step` | `number` | `1` | Numeric increment step. |
| `label` | `React.ReactNode` | - | Visible or accessible label. |
| `formatValue` | `(value: number) => string` | - | - |
| `formatThumb` | `(value: number) => string` | - | - |
| `fillColor` | `string` | - | - |
| `trackColor` | `string` | - | - |
| `ticks` | `number` | `11` | - |
| `aria-label` | `string` | - | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## CardStack

Tactile swipeable illustrated card stack with 2D grab physics, angular torque, velocity-based fling dismissal, depth cascade, and full button/keyboard alternatives.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/CardStack.tsx`

```tsx
import { CardStack } from '@mercuryui/ui';

export function Example() {
  return <CardStack cards={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cards` * | `CardStackItem[]` | - | - |
| `onSwipe` | `(card: CardStackItem, direction: 'left' \| 'right') => void` | - | - |
| `onReset` | `() => void` | - | - |
| `keepLabel` | `string` | `'Keep'` | - |
| `passLabel` | `string` | `'Next'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## StickerBadge

Interactive MercuryUI StickerBadge component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { StickerBadge } from '@mercuryui/ui';

export function Example() {
  return <StickerBadge>Example</StickerBadge>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` * | `React.ReactNode` | - | Component content. |
| `material` | `ExpressiveMaterial` | `'butter'` | Full-surface Mercury color material. |
| `shape` | `'pill' \| 'ticket' \| 'blob'` | `'pill'` | - |
| `rotate` | `number` | `0` | - |
| `onClick` | `() => void` | - | - |
| `pressed` | `boolean` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## KineticType

Interactive MercuryUI KineticType component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { KineticType } from '@mercuryui/ui';

export function Example() {
  return <KineticType text="Example" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` * | `string` | - | - |
| `size` | `string` | - | Visual size scale. |
| `baseWeight` | `number` | `620` | - |
| `peakWeight` | `number` | `800` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## OrbitMenu

Interactive MercuryUI OrbitMenu component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { OrbitMenu } from '@mercuryui/ui';

export function Example() {
  return <OrbitMenu items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `OrbitMenuItem[]` | - | Array of items rendered by the component. |
| `radius` | `number` | `84` | - |
| `label` | `string` | `'Toggle orbit menu'` | Visible or accessible label. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MorphingFab

Interactive MercuryUI MorphingFab component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { MorphingFab } from '@mercuryui/ui';

export function Example() {
  return <MorphingFab label="Example">Example</MorphingFab>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` * | `string` | - | Visible or accessible label. |
| `material` | `ExpressiveMaterial` | `'ink'` | Full-surface Mercury color material. |
| `icon` | `React.ReactNode` | - | - |
| `open` | `boolean` | - | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback fired when open state changes. |
| `placement` | `MorphingFabPlacement` | `'auto'` | - |
| `align` | `MorphingFabAlign` | `'center'` | Alignment along the trigger edge. |
| `children` * | `(close: () => void) => React.ReactNode` | - | Component content. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## SegmentedGauge

Interactive MercuryUI SegmentedGauge component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { SegmentedGauge } from '@mercuryui/ui';

export function Example() {
  return <SegmentedGauge value={50} onValueChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `onValueChange` * | `(value: number) => void` | - | Callback fired when the value changes. |
| `min` | `number` | `0` | Minimum numeric value. |
| `max` | `number` | `100` | Maximum numeric value. |
| `segments` | `number` | `24` | - |
| `unit` | `string` | `''` | - |
| `label` | `string` | `'Dial'` | Visible or accessible label. |
| `activeColor` | `string` | - | - |
| `size` | `number` | `224` | Visual size scale. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ElasticAccordion

Interactive MercuryUI ElasticAccordion component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { ElasticAccordion } from '@mercuryui/ui';

export function Example() {
  return <ElasticAccordion items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `ElasticAccordionItem[]` | - | Array of items rendered by the component. |
| `defaultOpenId` | `string` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## PeelCard

Interactive MercuryUI PeelCard component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { PeelCard } from '@mercuryui/ui';

export function Example() {
  return <PeelCard front="Example" back="Example" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `front` * | `React.ReactNode` | - | - |
| `back` * | `React.ReactNode` | - | - |
| `frontMaterial` | `ExpressiveMaterial` | `'peach'` | - |
| `backMaterial` | `ExpressiveMaterial` | `'ink'` | - |
| `peelLabel` | `string` | `'Peel ↗'` | - |
| `closeLabel` | `string` | `'Close ↙'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MagneticDock

Interactive MercuryUI MagneticDock component in the Expressive Controls category.

- **Kind**: `component`
- **Source**: `packages/ui/src/expressive/TactileControls.tsx`

```tsx
import { MagneticDock } from '@mercuryui/ui';

export function Example() {
  return <MagneticDock items={[]} value="Example" onValueChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `MagneticDockItem[]` | - | Array of items rendered by the component. |
| `value` * | `string` | - | Controlled value. |
| `onValueChange` * | `(id: string) => void` | - | Callback fired when the value changes. |
| `aria-label` | `string` | `'Navigation'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.
