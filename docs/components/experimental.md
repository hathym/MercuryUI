# Experimental

Fourteen experimental tactile controls including wallets, mixers, pads, and dials.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`StretchableButton`](#stretchablebutton) (component)
- [`MorphingCheckbox`](#morphingcheckbox) (component)
- [`LiquidProgress`](#liquidprogress) (component)
- [`StickerReactions`](#stickerreactions) (component)
- [`MagneticSegmentedControl`](#magneticsegmentedcontrol) (component)
- [`ElasticBottomNavigation`](#elasticbottomnavigation) (component)
- [`MorphingNotification`](#morphingnotification) (component)
- [`ElasticNumberPad`](#elasticnumberpad) (component)
- [`RollingTimePicker`](#rollingtimepicker) (component)
- [`KineticCalendar`](#kineticcalendar) (component)
- [`InteractiveRadialDial`](#interactiveradialdial) (component)
- [`SwipeableCardWallet`](#swipeablecardwallet) (component)
- [`PullToReveal`](#pulltoreveal) (component)
- [`DraggableColorMixer`](#draggablecolormixer) (component)

---

## StretchableButton

Pointer-following rubber-band button that physically stretches toward your finger and snaps back with elastic recoil on release.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalControls.tsx`
- **Extends**: `React.ButtonHTMLAttributes<HTMLButtonElement>`

```tsx
import { StretchableButton } from '@mercuryui/ui';

export function Example() {
  return <StretchableButton>Stretchable Button</StretchableButton>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `material` | `ExpressiveMaterial` | `'tangerine'` | Full-surface Mercury color material. |
| `maxStretch` | `number` | `22` | - |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential, expressive, or experimental). |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MorphingCheckbox

MorphingCheckbox is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalControls.tsx`

```tsx
import { MorphingCheckbox } from '@mercuryui/ui';

export function Example() {
  return <MorphingCheckbox />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | - | Controlled checked state. |
| `defaultChecked` | `boolean` | `false` | Initial uncontrolled checked state. |
| `onCheckedChange` | `(checked: boolean) => void` | - | Callback fired when checked state changes. |
| `label` | `React.ReactNode` | - | Visible or accessible label. |
| `material` | `ExpressiveMaterial` | `'pistachio'` | Full-surface Mercury color material. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## LiquidProgress

LiquidProgress is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalControls.tsx`

```tsx
import { LiquidProgress } from '@mercuryui/ui';

export function Example() {
  return <LiquidProgress value={50} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `max` | `number` | `100` | Maximum numeric value. |
| `label` | `string` | - | Visible or accessible label. |
| `material` | `ExpressiveMaterial` | `'tangerine'` | Full-surface Mercury color material. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## StickerReactions

StickerReactions is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalControls.tsx`

```tsx
import { StickerReactions } from '@mercuryui/ui';

export function Example() {
  return <StickerReactions items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `StickerReactionItem[]` | - | Array of items rendered by the component. |
| `onToggle` | `(id: string) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MagneticSegmentedControl

MagneticSegmentedControl is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalControls.tsx`

```tsx
import { MagneticSegmentedControl } from '@mercuryui/ui';

export function Example() {
  return <MagneticSegmentedControl options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` * | `MagneticSegmentOption[]` | - | List of selectable option items. |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | - | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `aria-label` | `string` | `'Options'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ElasticBottomNavigation

ElasticBottomNavigation is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalControls.tsx`

```tsx
import { ElasticBottomNavigation } from '@mercuryui/ui';

export function Example() {
  return <ElasticBottomNavigation items={[]} value="Elastic Bottom Navigation" onValueChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `ElasticBottomNavItem[]` | - | Array of items rendered by the component. |
| `value` * | `string` | - | Controlled value. |
| `onValueChange` * | `(id: string) => void` | - | Callback fired when the value changes. |
| `aria-label` | `string` | `'Bottom navigation'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MorphingNotification

MorphingNotification is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalControls.tsx`

```tsx
import { MorphingNotification } from '@mercuryui/ui';

export function Example() {
  return <MorphingNotification title="Morphing Notification">Morphing Notification</MorphingNotification>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `React.ReactNode` | - | Primary heading or title content. |
| `summary` | `React.ReactNode` | - | - |
| `icon` | `React.ReactNode` | - | Icon element displayed alongside content. |
| `tone` | `'tangerine' \| 'butter' \| 'pistachio' \| 'periwinkle' \| 'bubblegum'` | `'tangerine'` | Semantic or material surface tone. |
| `children` | `React.ReactNode` | - | Component content. |
| `defaultExpanded` | `boolean` | `false` | Initially expanded node IDs. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ElasticNumberPad

ElasticNumberPad is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalPickers.tsx`

```tsx
import { ElasticNumberPad } from '@mercuryui/ui';

export function Example() {
  return <ElasticNumberPad value="Elastic Number Pad" onValueChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | - | Controlled value. |
| `onValueChange` * | `(next: string) => void` | - | Callback fired when the value changes. |
| `onConfirm` | `(value: string) => void` | - | - |
| `prefix` | `string` | `'$'` | - |
| `maxLength` | `number` | `7` | Maximum allowed character count. |
| `allowDecimal` | `boolean` | `true` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## RollingTimePicker

RollingTimePicker is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalPickers.tsx`

```tsx
import { RollingTimePicker } from '@mercuryui/ui';

export function Example() {
  return <RollingTimePicker hour={50} minute={50} onChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hour` * | `number` | - | - |
| `minute` * | `number` | - | - |
| `onChange` * | `(next: { hour: number; minute: number }) => void` | - | - |
| `minuteStep` | `number` | `5` | - |
| `perspective` | `boolean \| number` | `false` | Enable 3D cylindrical drum perspective on both hour and minute drums. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## KineticCalendar

KineticCalendar is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalPickers.tsx`

```tsx
import { KineticCalendar } from '@mercuryui/ui';

export function Example() {
  return <KineticCalendar />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` | - | Controlled value. |
| `onValueChange` | `(date: Date) => void` | - | Callback fired when the value changes. |
| `markedDays` | `number[]` | `[4` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## InteractiveRadialDial

Rotary dial built on SegmentedGauge with discrete detents and central readout.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/InteractiveRadialDial.tsx`

```tsx
import { InteractiveRadialDial } from '@mercuryui/ui';

export function Example() {
  return <InteractiveRadialDial value={50} onValueChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `onValueChange` * | `(value: number) => void` | - | Callback fired when the value changes. |
| `min` | `number` | `5` | Minimum numeric value. |
| `max` | `number` | `90` | Maximum numeric value. |
| `unit` | `string` | `'m'` | - |
| `label` | `string` | `'Focus'` | Visible or accessible label. |
| `color` | `string` | - | - |
| `size` | `number` | `244` | Visual size scale. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## SwipeableCardWallet

SwipeableCardWallet is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalPickers.tsx`

```tsx
import { SwipeableCardWallet } from '@mercuryui/ui';

export function Example() {
  return <SwipeableCardWallet cards={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cards` * | `WalletCardItem[]` | - | - |
| `activeId` | `string` | - | - |
| `onActiveChange` | `(id: string) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## PullToReveal

PullToReveal is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalPickers.tsx`

```tsx
import { PullToReveal } from '@mercuryui/ui';

export function Example() {
  return <PullToReveal revealContent="Pull To Reveal">Pull To Reveal</PullToReveal>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `revealContent` * | `React.ReactNode` | - | - |
| `children` * | `React.ReactNode` | - | Component content. |
| `threshold` | `number` | `58` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## DraggableColorMixer

DraggableColorMixer is a MercuryUI experimental component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/experimental/ExperimentalPickers.tsx`

```tsx
import { DraggableColorMixer } from '@mercuryui/ui';

export function Example() {
  return <DraggableColorMixer />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onApplyColor` | `(hex: string) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.
