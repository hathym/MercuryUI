# Feedback & Status

Toasts, alerts, banners, progress indicators, loaders, and empty states.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Progress`](#progress) (component)
- [`Meter`](#meter) (component)
- [`Skeleton`](#skeleton) (component)
- [`EmptyState`](#emptystate) (component)
- [`Toaster`](#toaster) (provider)
- [`useToast`](#usetoast) (hook)
- [`Alert`](#alert) (component)
- [`Banner`](#banner) (component)
- [`InlineMessage`](#inlinemessage) (component)
- [`Snackbar`](#snackbar) (component)
- [`UndoToast`](#undotoast) (component)
- [`LoadingOverlay`](#loadingoverlay) (component)
- [`ErrorState`](#errorstate) (component)
- [`SuccessState`](#successstate) (component)
- [`ConfirmationPopover`](#confirmationpopover) (component)
- [`CopyButton`](#copybutton) (component)
- [`ConnectionStatus`](#connectionstatus) (component)
- [`OfflineIndicator`](#offlineindicator) (component)
- [`NotificationCenter`](#notificationcenter) (component)
- [`PullToRefresh`](#pulltorefresh) (component)
- [`useOnlineStatus`](#useonlinestatus) (hook)

---

## Progress

Interactive MercuryUI Progress component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/progress/Progress.tsx`
- **Extends**: `Omit<BaseProgress.Root.Props, 'className'>`

```tsx
import { Progress } from '@mercuryui/ui';

export function Example() {
  return <Progress />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | - | Visible or accessible label. |
| `showValue` | `boolean` | `true` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Meter

Interactive MercuryUI Meter component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/meter/Meter.tsx`
- **Extends**: `Omit<BaseMeter.Root.Props, 'className'>`

```tsx
import { Meter } from '@mercuryui/ui';

export function Example() {
  return <Meter />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | - | Visible or accessible label. |
| `showValue` | `boolean` | `true` | - |
| `tone` | `'auto' \| 'neutral' \| 'accent' \| 'danger'` | `'auto'` | Semantic or material surface tone. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Skeleton

Interactive MercuryUI Skeleton component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/skeleton/Skeleton.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { Skeleton } from '@mercuryui/ui';

export function Example() {
  return <Skeleton />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `number \| string` | `'100%'` | - |
| `height` | `number \| string` | `16` | - |
| `shape` | `'rounded' \| 'pill' \| 'circle'` | `'rounded'` | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## EmptyState

Interactive MercuryUI EmptyState component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/empty-state/EmptyState.tsx`

```tsx
import { EmptyState } from '@mercuryui/ui';

export function Example() {
  return <EmptyState title="Example" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` | - | - |
| `title` * | `React.ReactNode` | - | Primary heading or title content. |
| `description` | `React.ReactNode` | - | Supporting secondary text. |
| `action` | `React.ReactNode` | - | - |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Heading level for the title so empty states fit the surrounding document outline. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Toaster

Interactive MercuryUI Toaster component in the Feedback & Status category.

- **Kind**: `provider`
- **Source**: `packages/ui/src/toast/Toast.tsx`
- **Extends**: `Omit<BaseToast.Provider.Props, 'children'>`

```tsx
import { Toaster } from '@mercuryui/ui';

export function Example() {
  return <Toaster>Example</Toaster>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bottomOffset` | `number` | `0` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |
| `children` * | `React.ReactNode` | - | Component content. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## useToast

React hook exported from @mercuryui/ui for feedback & status workflows.

- **Kind**: `hook`
- **Source**: `packages/ui/src/toast/Toast.tsx`

```tsx
import { useToast } from '@mercuryui/ui';

function Example() {
  const result = useToast();
  return null;
}
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## Alert

Interactive MercuryUI Alert component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`
- **Extends**: `Omit<React.ComponentProps<'div'>, 'title'>`

```tsx
import { Alert } from '@mercuryui/ui';

export function Example() {
  return <Alert>Example</Alert>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Semantic or material surface tone. |
| `title` | `React.ReactNode` | - | Primary heading or title content. |
| `description` | `React.ReactNode` | - | Supporting secondary text. |
| `action` | `React.ReactNode` | - | - |
| `onDismiss` | `() => void` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Banner

Interactive MercuryUI Banner component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { Banner } from '@mercuryui/ui';

export function Example() {
  return <Banner>Example</Banner>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'accent' \| 'warning'` | `'accent'` | Semantic or material surface tone. |
| `action` | `React.ReactNode` | - | - |
| `onDismiss` | `() => void` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## InlineMessage

Interactive MercuryUI InlineMessage component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`
- **Extends**: `React.ComponentProps<'span'>`

```tsx
import { InlineMessage } from '@mercuryui/ui';

export function Example() {
  return <InlineMessage />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Semantic or material surface tone. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Snackbar

Interactive MercuryUI Snackbar component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { Snackbar } from '@mercuryui/ui';

export function Example() {
  return <Snackbar open={true} message="Example" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `message` * | `React.ReactNode` | - | - |
| `actionLabel` | `string` | - | - |
| `onAction` | `() => void` | - | - |
| `onClose` | `() => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## UndoToast

Interactive MercuryUI UndoToast component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { UndoToast } from '@mercuryui/ui';

export function Example() {
  return <UndoToast />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## LoadingOverlay

Interactive MercuryUI LoadingOverlay component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { LoadingOverlay } from '@mercuryui/ui';

export function Example() {
  return <LoadingOverlay loading={true}>Example</LoadingOverlay>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` * | `boolean` | - | - |
| `label` | `string` | `'Loading…'` | Visible or accessible label. |
| `children` * | `React.ReactNode` | - | Component content. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ErrorState

Interactive MercuryUI ErrorState component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { ErrorState } from '@mercuryui/ui';

export function Example() {
  return <ErrorState />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## SuccessState

Interactive MercuryUI SuccessState component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { SuccessState } from '@mercuryui/ui';

export function Example() {
  return <SuccessState />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ConfirmationPopover

Interactive MercuryUI ConfirmationPopover component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { ConfirmationPopover } from '@mercuryui/ui';

export function Example() {
  return <ConfirmationPopover trigger={<button type="button">Open</button>} title="Example" onConfirm={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` * | `React.ReactElement` | - | - |
| `title` * | `string` | - | Primary heading or title content. |
| `description` | `string` | - | Supporting secondary text. |
| `confirmLabel` | `string` | `'Confirm'` | - |
| `cancelLabel` | `string` | `'Cancel'` | - |
| `tone` | `'danger' \| 'primary'` | `'danger'` | Semantic or material surface tone. |
| `onConfirm` * | `() => void` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## CopyButton

Interactive MercuryUI CopyButton component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { CopyButton } from '@mercuryui/ui';

export function Example() {
  return <CopyButton value="Example" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `string` | - | Controlled value. |
| `label` | `string` | `'Copy'` | Visible or accessible label. |
| `copiedLabel` | `string` | `'Copied'` | - |
| `size` | `'sm' \| 'md'` | `'sm'` | Visual size scale. |
| `variant` | `'neutral' \| 'outline' \| 'ghost'` | `'outline'` | Visual style variant. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ConnectionStatus

Interactive MercuryUI ConnectionStatus component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { ConnectionStatus } from '@mercuryui/ui';

export function Example() {
  return <ConnectionStatus />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'online' \| 'reconnecting' \| 'offline'` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## OfflineIndicator

Interactive MercuryUI OfflineIndicator component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { OfflineIndicator } from '@mercuryui/ui';

export function Example() {
  return <OfflineIndicator />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `forceShow` | `boolean` | `false` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## NotificationCenter

Interactive MercuryUI NotificationCenter component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { NotificationCenter } from '@mercuryui/ui';

export function Example() {
  return <NotificationCenter items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `NotificationItem[]` | - | Array of items rendered by the component. |
| `onMarkAllRead` | `() => void` | - | - |
| `onItemClick` | `(id: string) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## PullToRefresh

Interactive MercuryUI PullToRefresh component in the Feedback & Status category.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { PullToRefresh } from '@mercuryui/ui';

export function Example() {
  return <PullToRefresh onRefresh={() => {}}>Example</PullToRefresh>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onRefresh` * | `() => Promise<void> \| void` | - | - |
| `children` * | `React.ReactNode` | - | Component content. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## useOnlineStatus

React hook exported from @mercuryui/ui for feedback & status workflows.

- **Kind**: `hook`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { useOnlineStatus } from '@mercuryui/ui';

function Example() {
  const result = useOnlineStatus();
  return null;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'online' \| 'reconnecting' \| 'offline'` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.
