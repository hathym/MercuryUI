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
- [`RadialProgress`](#radialprogress) (alias)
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

Avatar is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Badge is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/chip/Chip.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { Badge } from '@mercuryui/ui';

export function Example() {
  return <Badge>New</Badge>;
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

Chip is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/chip/Chip.tsx`
- **Extends**: `Omit<React.ComponentProps<'button'>, 'onClick'>`

```tsx
import { Chip } from '@mercuryui/ui';

export function Example() {
  return <Chip selected>Draft</Chip>;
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

Text is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Heading is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Link is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Icon is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

VisuallyHidden is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Divider is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

StatusDot is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Tag is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Spinner is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

CircularProgress is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

## RadialProgress

Alias of CircularProgress.

- **Kind**: `alias`
- **Source**: `packages/ui/src/primitives/Primitives.tsx`
- **Alias of**: `CircularProgress`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { RadialProgress } from '@mercuryui/ui';

export function Example() {
  return <RadialProgress />;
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

AvatarGroup is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

MercuryMark is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Surface is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/layout/Layout.tsx`
- **Extends**: `React.HTMLAttributes<HTMLElement>`

```tsx
import { Surface } from '@mercuryui/ui';

export function Example() {
  return <Surface>Surface</Surface>;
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

Card is a compound layout & typography control composed of Card.Root, Card.Header, Card.Title, Card.Description, Card.Body, Card.Footer.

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

Stack is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Grid is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

Container is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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

AspectRatio is a MercuryUI layout & typography component with token-driven styling, visible focus, and reduced-motion support.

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
