# Media & Interactive

Carousels, galleries, lightboxes, zoom, split panes, drag lists, and boards.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`ScrollArea`](#scrollarea) (component)
- [`CarouselGallery`](#carouselgallery) (component)
- [`Carousel`](#carousel) (alias)
- [`SwipeDeck`](#swipedeck) (component)
- [`FilmstripGallery`](#filmstripgallery) (component)
- [`ImageGallery`](#imagegallery) (alias)
- [`Filmstrip`](#filmstrip) (alias)
- [`MasonryGallery`](#masonrygallery) (component)
- [`MasonryGrid`](#masonrygrid) (alias)
- [`Lightbox`](#lightbox) (component)
- [`ImageZoom`](#imagezoom) (component)
- [`ImageComparison`](#imagecomparison) (component)
- [`ResizablePanels`](#resizablepanels) (component)
- [`ScrollProgress`](#scrollprogress) (component)
- [`ScrollShadow`](#scrollshadow) (component)
- [`DraggableList`](#draggablelist) (component)
- [`ReorderableGrid`](#reorderablegrid) (component)
- [`KanbanBoard`](#kanbanboard) (component)
- [`FloatingToolbar`](#floatingtoolbar) (component)
- [`SelectionToolbar`](#selectiontoolbar) (alias)
- [`EmojiPicker`](#emojipicker) (component)
- [`ReactionBar`](#reactionbar) (component)
- [`ShareSheet`](#sharesheet) (component)

---

## ScrollArea

ScrollArea is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/scroll-area/ScrollArea.tsx`

```tsx
import { ScrollArea } from '@mercuryui/ui';

export function Example() {
  return <ScrollArea>Scroll Area</ScrollArea>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `maxHeight` | `number \| string` | `200` | - |
| `children` * | `React.ReactNode` | - | Component content. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## CarouselGallery

Physics-based Swiper hero carousel with finger-linked depth scaling, stretching pill dots, keyboard navigation, and fullscreen Lightbox.

- **Kind**: `component`
- **Source**: `packages/ui/src/gallery/CarouselGallery.tsx`

```tsx
import { CarouselGallery } from '@mercuryui/ui';

export function Example() {
  return <CarouselGallery images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `false` | Infinite loop vs rubber-band edge resistance (default: false / rubber-band). |
| `aria-label` | `string` | `'Image carousel'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Carousel

Physics-based Swiper hero carousel with finger-linked depth scaling, stretching pill dots, keyboard navigation, and fullscreen Lightbox.

- **Kind**: `alias`
- **Source**: `packages/ui/src/gallery/CarouselGallery.tsx`
- **Alias of**: `CarouselGallery`

```tsx
import { Carousel } from '@mercuryui/ui';

export function Example() {
  return <Carousel images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `false` | Infinite loop vs rubber-band edge resistance (default: false / rubber-band). |
| `aria-label` | `string` | `'Image carousel'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## SwipeDeck

Physical stacked photo deck powered by Swiper EffectCards with velocity-aware drag/fling physics, optional infinite loop or rubber-band edges, and Lightbox.

- **Kind**: `component`
- **Source**: `packages/ui/src/gallery/SwipeDeck.tsx`

```tsx
import { SwipeDeck } from '@mercuryui/ui';

export function Example() {
  return <SwipeDeck images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `true` | Infinite loop vs rubber-band edge resistance (default: true / loop). |
| `aria-label` | `string` | `'Swipeable photo deck'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## FilmstripGallery

Linked Swiper stage + momentum FreeMode thumbnail strip with full keyboard navigation, optional loop or rubber-band resistance, and fullscreen Lightbox.

- **Kind**: `component`
- **Source**: `packages/ui/src/gallery/FilmstripGallery.tsx`

```tsx
import { FilmstripGallery } from '@mercuryui/ui';

export function Example() {
  return <FilmstripGallery images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `false` | Infinite loop vs rubber-band edge resistance (default: false / rubber-band). |
| `aria-label` | `string` | `'Filmstrip gallery'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ImageGallery

Linked Swiper stage + momentum FreeMode thumbnail strip with full keyboard navigation, optional loop or rubber-band resistance, and fullscreen Lightbox.

- **Kind**: `alias`
- **Source**: `packages/ui/src/gallery/FilmstripGallery.tsx`
- **Alias of**: `FilmstripGallery`

```tsx
import { ImageGallery } from '@mercuryui/ui';

export function Example() {
  return <ImageGallery images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `false` | Infinite loop vs rubber-band edge resistance (default: false / rubber-band). |
| `aria-label` | `string` | `'Filmstrip gallery'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Filmstrip

Linked Swiper stage + momentum FreeMode thumbnail strip with full keyboard navigation, optional loop or rubber-band resistance, and fullscreen Lightbox.

- **Kind**: `alias`
- **Source**: `packages/ui/src/gallery/FilmstripGallery.tsx`
- **Alias of**: `FilmstripGallery`

```tsx
import { Filmstrip } from '@mercuryui/ui';

export function Example() {
  return <Filmstrip images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `false` | Infinite loop vs rubber-band edge resistance (default: false / rubber-band). |
| `aria-label` | `string` | `'Filmstrip gallery'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MasonryGallery

Editorial rounded masonry grid that opens the fullscreen Swiper-powered Lightbox.

- **Kind**: `component`
- **Source**: `packages/ui/src/gallery/MasonryGallery.tsx`

```tsx
import { MasonryGallery } from '@mercuryui/ui';

export function Example() {
  return <MasonryGallery images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `false` | - |
| `aria-label` | `string` | `'Photo grid'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MasonryGrid

Editorial rounded masonry grid that opens the fullscreen Swiper-powered Lightbox.

- **Kind**: `alias`
- **Source**: `packages/ui/src/gallery/MasonryGallery.tsx`
- **Alias of**: `MasonryGallery`

```tsx
import { MasonryGrid } from '@mercuryui/ui';

export function Example() {
  return <MasonryGrid images={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `lightbox` | `boolean` | `true` | - |
| `loop` | `boolean` | `false` | - |
| `aria-label` | `string` | `'Photo grid'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Lightbox

Fullscreen Swiper-powered Lightbox: - Fluid horizontal swipe with optional infinite loop or rubber-band resistance - Pinch / double-tap zoom via Swiper Zoom module - Zero-rerender vertical swipe-down-to-dismiss when not zoomed - ArrowLeft / ArrowRight / Escape keyboard support + Base UI modal focus trap

- **Kind**: `component`
- **Source**: `packages/ui/src/gallery/Lightbox.tsx`

```tsx
import { Lightbox } from '@mercuryui/ui';

export function Example() {
  return <Lightbox images={[]} index="Lightbox" onIndexChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` * | `GalleryImage[]` | - | - |
| `index` * | `number \| null` | - | - |
| `loop` | `boolean` | `false` | Infinite wrap-around vs rubber-band edge resistance. |
| `onIndexChange` * | `(index: number) => void` | - | - |
| `onClose` * | `() => void` | - | Callback fired when closed. |
| `finalFocus` | `React.RefObject<HTMLElement \| null>` | - | Stable opener to focus even if navigating the lightbox changes the active slide. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ImageZoom

ImageZoom is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/ImageZoom.tsx`

```tsx
import { ImageZoom } from '@mercuryui/ui';

export function Example() {
  return <ImageZoom src="Image Zoom" alt="Image Zoom" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` * | `string` | - | Source URL of the media asset. |
| `alt` * | `string` | - | Alternative text describing the image. |
| `scale` | `number` | `2.1` | Zoom scale multiplier. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: The zoom stage is a button with aria-pressed. Enter or Space toggles zoom from the center; Escape exits zoom without closing a parent overlay.

---

## ImageComparison

ImageComparison is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { ImageComparison } from '@mercuryui/ui';

export function Example() {
  return <ImageComparison beforeSrc="Image Comparison" afterSrc="Image Comparison" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `beforeSrc` * | `string` | - | - |
| `afterSrc` * | `string` | - | - |
| `beforeAlt` | `string` | `'Before'` | - |
| `afterAlt` | `string` | `'After'` | - |
| `initialPosition` | `number` | `50` | - |
| `height` | `number` | `240` | Container height in pixels or CSS length. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ResizablePanels

ResizablePanels is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { ResizablePanels } from '@mercuryui/ui';

export function Example() {
  return <ResizablePanels left="Resizable Panels" right="Resizable Panels" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `left` * | `React.ReactNode` | - | - |
| `right` * | `React.ReactNode` | - | - |
| `defaultRatio` | `number` | `42` | - |
| `minRatio` | `number` | `20` | - |
| `maxRatio` | `number` | `80` | - |
| `height` | `number` | `220` | Container height in pixels or CSS length. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ScrollProgress

ScrollProgress is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { ScrollProgress } from '@mercuryui/ui';

export function Example() {
  return <ScrollProgress />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `progress` | `number` | - | 0 to 1. If omitted, tracks window scroll automatically. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ScrollShadow

ScrollShadow is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { ScrollShadow } from '@mercuryui/ui';

export function Example() {
  return <ScrollShadow />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## DraggableList

DraggableList is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { DraggableList } from '@mercuryui/ui';

export function Example() {
  return <DraggableList items={[]} onReorder={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `ReorderItem[]` | - | Array of items rendered by the component. |
| `onReorder` * | `(items: ReorderItem[]) => void` | - | - |
| `layout` | `'list' \| 'grid'` | `'list'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ReorderableGrid

ReorderableGrid is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { ReorderableGrid } from '@mercuryui/ui';

export function Example() {
  return <ReorderableGrid />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## KanbanBoard

KanbanBoard is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { KanbanBoard } from '@mercuryui/ui';

export function Example() {
  return <KanbanBoard columns={[]} onMoveCard={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` * | `KanbanColumn[]` | - | Column definitions for table or grid layout. |
| `onMoveCard` * | `(cardId: string, fromColId: string, toColId: string) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## FloatingToolbar

FloatingToolbar is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { FloatingToolbar } from '@mercuryui/ui';

export function Example() {
  return <FloatingToolbar actions={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` * | `ToolbarAction[]` | - | - |
| `ariaLabel` | `string` | `'Toolbar'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## SelectionToolbar

Alias of FloatingToolbar.

- **Kind**: `alias`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`
- **Alias of**: `FloatingToolbar`

```tsx
import { SelectionToolbar } from '@mercuryui/ui';

export function Example() {
  return <SelectionToolbar actions={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` * | `ToolbarAction[]` | - | - |
| `ariaLabel` | `string` | `'Toolbar'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## EmojiPicker

EmojiPicker is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { EmojiPicker } from '@mercuryui/ui';

export function Example() {
  return <EmojiPicker onSelect={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSelect` * | `(emoji: string) => void` | - | Callback fired when the current selection changes. |
| `value` | `string` | - | Controlled value. |
| `items` | `EmojiOption[]` | `DEFAULT_EMOJI_OPTIONS` | Array of items rendered by the component. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ReactionBar

ReactionBar is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { ReactionBar } from '@mercuryui/ui';

export function Example() {
  return <ReactionBar items={[]} onToggle={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `ReactionOption[]` | - | Array of items rendered by the component. |
| `onToggle` * | `(emoji: string) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ShareSheet

ShareSheet is a MercuryUI media & interactive component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/interactive/Interactive.tsx`

```tsx
import { ShareSheet } from '@mercuryui/ui';

export function Example() {
  return <ShareSheet url="Share Sheet" trigger={<button type="button">Open Share Sheet</button>} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `url` * | `string` | - | - |
| `title` | `string` | `'Share'` | Primary heading or title content. |
| `trigger` * | `React.ReactElement` | - | Trigger element that opens the overlay. |
| `onShare` | `(channel: string) => void` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.
