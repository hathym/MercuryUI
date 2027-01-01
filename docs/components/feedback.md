# Feedback & Status

Toasts, alerts, banners, progress indicators, loaders, and empty states.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Progress`](#progress) (component)
- [`Meter`](#meter) (component)
- [`Skeleton`](#skeleton) (component)
- [`EmptyState`](#emptystate) (component)
- [`Toaster`](#toaster) (provider)
- [`toast`](#toast) (utility)
- [`createToaster`](#createtoaster) (utility)
- [`useToast`](#usetoast) (hook)
- [`TOAST_TIMING`](#toast_timing) (constant)
- [`DEFAULT_TOAST_ICONS`](#default_toast_icons) (constant)
- [`toastSpringEasing`](#toastspringeasing) (utility)
- [`DEFAULT_TOAST_SPRINGS`](#default_toast_springs) (constant)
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

Progress is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

Meter is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

Skeleton is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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
| `width` | `number \| string` | `'100%'` | Container width in pixels or CSS length. |
| `height` | `number \| string` | `16` | Container height in pixels or CSS length. |
| `shape` | `'rounded' \| 'pill' \| 'circle'` | `'rounded'` | Surface silhouette or corner geometry. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## EmptyState

EmptyState is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/empty-state/EmptyState.tsx`

```tsx
import { EmptyState } from '@mercuryui/ui';

export function Example() {
  return <EmptyState title="Empty State" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` | - | Icon element displayed alongside content. |
| `title` * | `React.ReactNode` | - | Primary heading or title content. |
| `description` | `React.ReactNode` | - | Supporting secondary text. |
| `action` | `React.ReactNode` | - | Action button or element rendered in the component. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Heading level for the title so empty states fit the surrounding document outline. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Toaster

Spring-morphing toast viewport inspired by Ding and styled with MercuryUI materials. Mount once at the root of your app (standalone `<Toaster />` or wrapping `<Toaster>{children}</Toaster>`), then call `toast.success()`, `toast.error()`, `toast.promise()`, or `useToast()` anywhere.

- **Kind**: `provider`
- **Source**: `packages/ui/src/toast/Toast.tsx`

```tsx
import { Button, Toaster, toast } from '@mercuryui/ui';

export function Example() {
  return (
    <>
      <Toaster position="top-center" />
      <Button onClick={() => toast.success('Saved changes')}>Save</Button>
    </>
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `ToastPosition` | - | Viewport edge placement. Defaults to `'top-center'`. |
| `theme` | `ToastTheme` | - | Color polarity. Defaults to `'system'` (follows ThemeProvider or OS preference). |
| `held` | `ToastHeldMode` | - | How new toasts interact with held toasts (`'list'` \| `'queue'` \| `'replace'`). |
| `sound` | `ToastSoundOption` | - | Optional Web Audio chimes (`true`, `false`, `'mercury'`, or custom callback). |
| `volume` | `number` | - | Master sound volume (`0` to `1`). Defaults to `0.5`. |
| `filled` | `boolean` | - | Fill pills with semantic status surfaces by default. |
| `springs` | `ToastSpringSettings` | - | Custom spring stiffness/damping for enter, morph, and stack motions. |
| `icons` | `ToastIcons` | - | Custom 24x24 SVG stroke path lists per status type. |
| `labels` | `Partial<ToastLabels>` | - | Localized accessible labels for the region and dismiss button. |
| `bottomOffset` | `number` | - | Extra clearance from the bottom viewport edge (px). |
| `topOffset` | `number` | - | Extra clearance from the top viewport edge (px). |
| `expression` | `ExpressionLevel` | - | Expression level override (`'essential'` \| `'expressive'` \| `'experimental'`). |
| `store` | `ToasterStore` | `toast` | Optional isolated toast store from `createToaster()`. Defaults to global `toast`. |
| `className` | `string` | - | Additional CSS class applied to the toast viewport. |
| `style` | `React.CSSProperties` | - | Inline style overrides applied to the toast viewport. |
| `children` | `React.ReactNode` | - | Optional children - `<Toaster />` works both standalone and as an app wrapper. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## toast

toast is a MercuryUI helper for feedback & status workflows.

- **Kind**: `utility`
- **Source**: `packages/ui/src/toast/Toast.tsx`

```tsx
import { toast } from '@mercuryui/ui';

toast.success('Saved');
toast.error('Payment failed', { description: 'Card declined' });
toast.promise(save(), {
  loading: 'Saving…',
  success: 'Saved',
  error: (err) => `Failed: ${String(err)}`,
});
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## createToaster

createToaster is a MercuryUI helper for feedback & status workflows.

- **Kind**: `utility`
- **Source**: `packages/ui/src/toast/Toast.tsx`

```tsx
import { createToaster } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## useToast

Returns the nearest `<Toaster>` store (or the global `toast` controller) along with reactive `toasts` state and backwards-compatible `add()` support.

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

## TOAST_TIMING

Exported library constant (TOAST_TIMING).

- **Kind**: `constant`
- **Source**: `packages/ui/src/toast/Toast.tsx`

```tsx
import { TOAST_TIMING } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## DEFAULT_TOAST_ICONS

Exported library constant (DEFAULT_TOAST_ICONS).

- **Kind**: `constant`
- **Source**: `packages/ui/src/toast/icons.ts`

```tsx
import { DEFAULT_TOAST_ICONS } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## toastSpringEasing

Bakes a spring into a CSS `linear()` easing curve and settle duration (ms) so CSS transitions and keyframes run off the main thread.

- **Kind**: `utility`
- **Source**: `packages/ui/src/toast/physics.ts`

```tsx
import { toastSpringEasing } from '@mercuryui/ui';
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `easing` * | `string` | - | - |
| `duration` * | `number` | - | Animation or display duration in milliseconds. |

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## DEFAULT_TOAST_SPRINGS

Exported library constant (DEFAULT_TOAST_SPRINGS).

- **Kind**: `constant`
- **Source**: `packages/ui/src/toast/physics.ts`

```tsx
import { DEFAULT_TOAST_SPRINGS } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## Alert

Alert is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`
- **Extends**: `Omit<React.ComponentProps<'div'>, 'title'>`

```tsx
import { Alert } from '@mercuryui/ui';

export function Example() {
  return <Alert>Changes saved</Alert>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Semantic or material surface tone. |
| `title` | `React.ReactNode` | - | Primary heading or title content. |
| `description` | `React.ReactNode` | - | Supporting secondary text. |
| `action` | `React.ReactNode` | - | Action button or element rendered in the component. |
| `onDismiss` | `() => void` | - | Callback fired when dismissed. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## Banner

Banner is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { Banner } from '@mercuryui/ui';

export function Example() {
  return <Banner>Changes saved</Banner>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'accent' \| 'warning'` | `'accent'` | Semantic or material surface tone. |
| `action` | `React.ReactNode` | - | Action button or element rendered in the component. |
| `onDismiss` | `() => void` | - | Callback fired when dismissed. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## InlineMessage

InlineMessage is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

Snackbar is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { Snackbar } from '@mercuryui/ui';

export function Example() {
  return <Snackbar open={true} message="Snackbar" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` * | `boolean` | - | Controlled open state. |
| `message` * | `React.ReactNode` | - | - |
| `actionLabel` | `string` | - | - |
| `onAction` | `() => void` | - | - |
| `onClose` | `() => void` | - | Callback fired when closed. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## UndoToast

UndoToast is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

LoadingOverlay is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { LoadingOverlay } from '@mercuryui/ui';

export function Example() {
  return <LoadingOverlay loading={true}>Loading Overlay</LoadingOverlay>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` * | `boolean` | - | Displays a loading indicator and disables activation. |
| `label` | `string` | `'Loading…'` | Visible or accessible label. |
| `children` * | `React.ReactNode` | - | Component content. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ErrorState

ErrorState is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

SuccessState is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

ConfirmationPopover is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { ConfirmationPopover } from '@mercuryui/ui';

export function Example() {
  return <ConfirmationPopover trigger={<button type="button">Open Confirmation Popover</button>} title="Confirmation Popover" onConfirm={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` * | `React.ReactElement` | - | Trigger element that opens the overlay. |
| `title` * | `string` | - | Primary heading or title content. |
| `description` | `string` | - | Supporting secondary text. |
| `confirmLabel` | `string` | `'Confirm'` | - |
| `cancelLabel` | `string` | `'Cancel'` | - |
| `tone` | `'danger' \| 'primary'` | `'danger'` | Semantic or material surface tone. |
| `onConfirm` * | `() => void` | - | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## CopyButton

CopyButton is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { CopyButton } from '@mercuryui/ui';

export function Example() {
  return <CopyButton value="Copy Button" />;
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

ConnectionStatus is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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
| `status` | `'online' \| 'reconnecting' \| 'offline'` | - | Visual/interactive state indicator. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## OfflineIndicator

OfflineIndicator is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

NotificationCenter is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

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

PullToRefresh is a MercuryUI feedback & status component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/feedback/Feedback.tsx`

```tsx
import { PullToRefresh } from '@mercuryui/ui';

export function Example() {
  return <PullToRefresh onRefresh={() => {}}>Pull To Refresh</PullToRefresh>;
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

useOnlineStatus is a React hook for feedback & status state in MercuryUI applications.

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
| `status` | `'online' \| 'reconnecting' \| 'offline'` | - | Visual/interactive state indicator. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.
