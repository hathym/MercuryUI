# Layout & Typography

Surfaces, cards, stacks, grids, containers, headings, text, and icons.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Avatar`](#avatar) (component)
- [`Badge`](#badge) (component)
- [`Chip`](#chip) (component)
- [`Text`](#text) (component)
- [`Heading`](#heading) (component)
- [`Link`](#link) (component)
- [`Icon`](#icon) (component)
- [`VisuallyHidden`](#visuallyhidden) (component)
- [`Divider`](#divider) (component)
- [`StatusDot`](#statusdot) (component)
- [`Tag`](#tag) (component)
- [`Spinner`](#spinner) (component)
- [`CircularProgress`](#circularprogress) (component)
- [`AvatarGroup`](#avatargroup) (component)
- [`MercuryMark`](#mercurymark) (component)
- [`MERCURY_MARK_PATH`](#mercury_mark_path) (constant)
- [`Surface`](#surface) (component)
- [`Card`](#card) (compound)
- [`Stack`](#stack) (component)
- [`Grid`](#grid) (component)
- [`Container`](#container) (component)
- [`AspectRatio`](#aspectratio) (component)

---

## Avatar

Interactive MercuryUI Avatar component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/avatar/Avatar.tsx`

```tsx
import { Avatar } from '@mercuryui/ui';

export function Example() {
  return <Avatar />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | - | Source URL of the media asset. |
| `alt` | `string` | - | Alternative text describing the image. |
| `name` | `string` | - | Form field name attribute. |
| `fallback` | `string` | - | - |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Visual size scale. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Badge

Interactive MercuryUI Badge component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/chip/Chip.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { Badge } from '@mercuryui/ui';

export function Example() {
  return <Badge>Example</Badge>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'neutral'` | Semantic or material surface tone. |
| `variant` | `'soft' \| 'solid' \| 'outline'` | `'soft'` | Visual style variant. |
| `size` | `'sm' \| 'md'` | `'md'` | Visual size scale. |
| `dot` | `boolean` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Chip

Interactive MercuryUI Chip component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/chip/Chip.tsx`
- **Extends**: `Omit<React.ComponentProps<'button'>, 'onClick'>`

```tsx
import { Chip } from '@mercuryui/ui';

export function Example() {
  return <Chip>Example</Chip>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected` | `boolean` | - | - |
| `onClick` | `() => void` | - | Click event handler. |
| `onRemove` | `() => void` | - | - |
| `removeLabel` | `string` | - | Accessible label for the remove button when the chip is also selectable via `onClick`. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Text

Interactive MercuryUI Text component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.HTMLAttributes<HTMLElement>`

```tsx
import { Text } from '@mercuryui/ui';

export function Example() {
  return <Text />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `'p' \| 'span' \| 'div' \| 'label' \| 'code' \| 'small'` | `'p'` | - |
| `variant` | `'body' \| 'label' \| 'caption' \| 'mono' \| 'numeric'` | `'body'` | Visual style variant. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | - | Visual size scale. |
| `weight` | `'regular' \| 'medium' \| 'semibold' \| 'bold'` | - | - |
| `tone` | `'primary' \| 'secondary' \| 'muted' \| 'subtle' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` | - | Semantic or material surface tone. |
| `truncate` | `boolean` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Heading

Interactive MercuryUI Heading component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.HTMLAttributes<HTMLHeadingElement>`

```tsx
import { Heading } from '@mercuryui/ui';

export function Example() {
  return <Heading />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | - |
| `size` | `'display' \| 'heading' \| 'title' \| 'md' \| 'sm'` | - | Visual size scale. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Link

Interactive MercuryUI Link component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'a'>`

```tsx
import { Link } from '@mercuryui/ui';

export function Example() {
  return <Link />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'subtle'` | `'default'` | Visual style variant. |
| `underline` | `'hover' \| 'always'` | `'hover'` | - |
| `external` | `boolean` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Icon

Interactive MercuryUI Icon component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { Icon } from '@mercuryui/ui';

export function Example() {
  return <Icon />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Visual size scale. |
| `label` | `string` | - | Visible or accessible label. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## VisuallyHidden

Interactive MercuryUI VisuallyHidden component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`

```tsx
import { VisuallyHidden } from '@mercuryui/ui';

export function Example() {
  return <VisuallyHidden />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Divider

Interactive MercuryUI Divider component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { Divider } from '@mercuryui/ui';

export function Example() {
  return <Divider />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout axis ("horizontal" or "vertical"). |
| `label` | `React.ReactNode` | - | Visible or accessible label. |
| `inset` | `boolean` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## StatusDot

Interactive MercuryUI StatusDot component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { StatusDot } from '@mercuryui/ui';

export function Example() {
  return <StatusDot />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'success'` | Semantic or material surface tone. |
| `label` | `React.ReactNode` | - | Visible or accessible label. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Tag

Interactive MercuryUI Tag component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { Tag } from '@mercuryui/ui';

export function Example() {
  return <Tag />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'neutral'` | Semantic or material surface tone. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Visual size scale. |
| `icon` | `React.ReactNode` | - | Icon element displayed alongside content. |
| `onRemove` | `() => void` | - | - |
| `removeLabel` | `string` | `'Remove tag'` | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Spinner

Interactive MercuryUI Spinner component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { Spinner } from '@mercuryui/ui';

export function Example() {
  return <Spinner />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Visual size scale. |
| `tone` | `'default' \| 'accent' \| 'muted'` | `'default'` | Semantic or material surface tone. |
| `label` | `string` | `'Loading'` | Visible or accessible label. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## CircularProgress

Interactive MercuryUI CircularProgress component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { CircularProgress } from '@mercuryui/ui';

export function Example() {
  return <CircularProgress />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | - | 0 to 100. Omit for indeterminate mode. |
| `size` | `number` | `44` | Visual size scale. |
| `thickness` | `number` | `4` | - |
| `tone` | `'accent' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'accent'` | Semantic or material surface tone. |
| `showValue` | `boolean` | `false` | - |
| `label` | `string` | `'Progress'` | Visible or accessible label. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## AvatarGroup

Interactive MercuryUI AvatarGroup component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { AvatarGroup } from '@mercuryui/ui';

export function Example() {
  return <AvatarGroup />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `max` | `number` | - | Maximum numeric value. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MercuryMark

Interactive MercuryUI MercuryMark component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/primitives/MercuryMark.tsx`
- **Extends**: `React.SVGProps<SVGSVGElement>`

```tsx
import { MercuryMark } from '@mercuryui/ui';

export function Example() {
  return <MercuryMark />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number` | `20` | Visual size scale. |
| `animated` | `boolean` | `false` | Enables a gentle fluid pulse/coalesce animation (respects reduced motion). |
| `label` | `string` | - | Visible or accessible label. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MERCURY_MARK_PATH

Tangent-continuous merging-droplets mark on a 24×24 viewBox. Flat, single-color, optically centered mark legible down to 14px.

- **Kind**: `constant`
- **Source**: `packages/ui/src/primitives/MercuryMark.tsx`

```tsx
import { MERCURY_MARK_PATH } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## Surface

Interactive MercuryUI Surface component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/layout/Layout.tsx`
- **Extends**: `React.HTMLAttributes<HTMLElement>`

```tsx
import { Surface } from '@mercuryui/ui';

export function Example() {
  return <Surface>Example</Surface>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `'div' \| 'section' \| 'article' \| 'aside' \| 'main' \| 'header' \| 'footer'` | `'div'` | - |
| `tone` | `SurfaceTone` | `'surface'` | Semantic or material surface tone. |
| `elevation` | `ElevationLevel` | `1` | - |
| `radius` | `RadiusToken` | `'lg'` | Border radius token override. |
| `padding` | `number \| string` | - | - |
| `interactive` | `boolean` | - | - |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential, expressive, or experimental). |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Card

Compound component composed of Card.Root, Card.Header, Card.Title, Card.Description, Card.Body, Card.Footer.

- **Kind**: `compound`
- **Source**: `packages/ui/src/layout/Layout.tsx`
- **Parts**: `Card.Root`, `Card.Header`, `Card.Title`, `Card.Description`, `Card.Body`, `Card.Footer`
- **Extends**: `Omit<SurfaceProps, 'padding'>`

```tsx
import { Card } from '@mercuryui/ui';

export function Example() {
  return (
    <Card tone="butter" silhouette="editorial">
      <Card.Header>
        <Card.Title>Studio Notes</Card.Title>
      </Card.Header>
      <Card.Body>Content inside a color-blocked Mercury card.</Card.Body>
    </Card>
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `silhouette` | `CardSilhouette` | - | Distinctive Mercury card silhouette. |
| `dismissible` | `boolean` | - | Enable horizontal grab & swipe-to-dismiss physics. |
| `onDismiss` | `() => void` | - | Callback fired when dismissed. |
| `stackable` | `boolean` | - | Visual stacked offset cue for overlapping deck compositions. |
| `ref` | `React.Ref<HTMLDivElement>` | - | Forwarded DOM ref. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Stack

Interactive MercuryUI Stack component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/layout/Layout.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { Stack } from '@mercuryui/ui';

export function Example() {
  return <Stack />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `'row' \| 'column'` | `'column'` | - |
| `gap` | `number \| string` | - | - |
| `align` | `React.CSSProperties['alignItems']` | - | Alignment along the trigger edge. |
| `justify` | `React.CSSProperties['justifyContent']` | - | - |
| `wrap` | `React.CSSProperties['flexWrap']` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Grid

Interactive MercuryUI Grid component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/layout/Layout.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { Grid } from '@mercuryui/ui';

export function Example() {
  return <Grid />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `number \| string` | - | Column definitions for table or grid layout. |
| `minColumnWidth` | `string` | - | - |
| `gap` | `number \| string` | - | - |
| `align` | `React.CSSProperties['alignItems']` | - | Alignment along the trigger edge. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Container

Interactive MercuryUI Container component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/layout/Layout.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { Container } from '@mercuryui/ui';

export function Example() {
  return <Container />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'lg'` | Visual size scale. |
| `padding` | `number \| string` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## AspectRatio

Interactive MercuryUI AspectRatio component in the Layout & Typography category.

- **Kind**: `component`
- **Source**: `packages/ui/src/layout/Layout.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { AspectRatio } from '@mercuryui/ui';

export function Example() {
  return <AspectRatio />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number` | `16 / 9` | - |
| `radius` | `RadiusToken` | `'md'` | Border radius token override. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.
