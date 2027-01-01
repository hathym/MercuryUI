# Navigation

Tabs, docks, sidebars, breadcrumbs, steppers, pagination, and menus.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Dock`](#dock) (compound)
- [`SegmentedControl`](#segmentedcontrol) (component)
- [`Tabs`](#tabs) (compound)
- [`Accordion`](#accordion) (compound)
- [`Collapsible`](#collapsible) (compound)
- [`VerticalTabs`](#verticaltabs) (component)
- [`NavigationBar`](#navigationbar) (component)
- [`Sidebar`](#sidebar) (component)
- [`CollapsibleSidebar`](#collapsiblesidebar) (component)
- [`Breadcrumbs`](#breadcrumbs) (component)
- [`Pagination`](#pagination) (component)
- [`Stepper`](#stepper) (component)
- [`Menubar`](#menubar) (component)
- [`DropdownMenu`](#dropdownmenu) (alias)

---

## Dock

Segmented bottom pill single-select dock using the radiogroup pattern. The active indicator slides smoothly between items via measured `--active-tab-left` and `--active-tab-width` CSS variables.

- **Kind**: `compound`
- **Source**: `packages/ui/src/dock/Dock.tsx`
- **Parts**: `Dock.Root`, `Dock.List`, `Dock.Item`

```tsx
import { Dock } from '@mercuryui/ui';

export function Example() {
  return (
    <Dock.Root aria-label="Workspace actions">
      <Dock.Item label="Home" active>H</Dock.Item>
      <Dock.Item label="Search">S</Dock.Item>
    </Dock.Root>
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | - | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `aria-label` | `string` | - | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |
| `children` | `React.ReactNode` | - | Component content. |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## SegmentedControl

Compact inline sliding-pill single-select switcher with drag-to-select support.

- **Kind**: `component`
- **Source**: `packages/ui/src/segmented-control/SegmentedControl.tsx`

```tsx
import { SegmentedControl } from '@mercuryui/ui';

export function Example() {
  return <SegmentedControl options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` * | `SegmentedOption[]` | - | List of selectable option items. |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | - | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Visual size scale. |
| `aria-label` | `string` | - | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Tabs

Compound component composed of Tabs.Root, Tabs.List, Tabs.Tab, Tabs.Panel.

- **Kind**: `compound`
- **Source**: `packages/ui/src/tabs/Tabs.tsx`
- **Parts**: `Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`

```tsx
import { Tabs } from '@mercuryui/ui';

export function Example() {
  return (
    <Tabs.Root defaultValue="design">
      <Tabs.List>
        <Tabs.Tab value="design">Design</Tabs.Tab>
        <Tabs.Tab value="motion">Motion</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="design">Design tokens and layout.</Tabs.Panel>
      <Tabs.Panel value="motion">Analytical spring physics.</Tabs.Panel>
    </Tabs.Root>
  );
}
```

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Accordion

Compound component composed of Accordion.Root, Accordion.Item, Accordion.Trigger, Accordion.Panel.

- **Kind**: `compound`
- **Source**: `packages/ui/src/accordion/Accordion.tsx`
- **Parts**: `Accordion.Root`, `Accordion.Item`, `Accordion.Trigger`, `Accordion.Panel`

```tsx
import { Accordion } from '@mercuryui/ui';

export function Example() {
  return (
    <Accordion.Root>
      <Accordion.Item value="motion">
        <Accordion.Header>
          <Accordion.Trigger>How does Mercury motion work?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Analytical springs with automatic reduced-motion fallbacks.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
```

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Collapsible

Compound component composed of Collapsible.Root, Collapsible.Trigger, Collapsible.Panel.

- **Kind**: `compound`
- **Source**: `packages/ui/src/collapsible/Collapsible.tsx`
- **Parts**: `Collapsible.Root`, `Collapsible.Trigger`, `Collapsible.Panel`

```tsx
import { Collapsible } from '@mercuryui/ui';

export function Example() {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger>Toggle details</Collapsible.Trigger>
      <Collapsible.Panel>Expandable technical notes.</Collapsible.Panel>
    </Collapsible.Root>
  );
}
```

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## VerticalTabs

Interactive MercuryUI VerticalTabs component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`

```tsx
import { VerticalTabs } from '@mercuryui/ui';

export function Example() {
  return <VerticalTabs items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `VerticalTabItem[]` | - | Array of items rendered by the component. |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | - | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `aria-label` | `string` | `'Sections'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## NavigationBar

Interactive MercuryUI NavigationBar component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`
- **Extends**: `React.ComponentProps<'header'>`

```tsx
import { NavigationBar } from '@mercuryui/ui';

export function Example() {
  return <NavigationBar />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `leading` | `React.ReactNode` | - | - |
| `center` | `React.ReactNode` | - | - |
| `trailing` | `React.ReactNode` | - | - |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Sidebar

Interactive MercuryUI Sidebar component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`
- **Extends**: `Omit<React.ComponentProps<'aside'>, 'onSelect'>`

```tsx
import { Sidebar } from '@mercuryui/ui';

export function Example() {
  return <Sidebar sections={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sections` * | `SidebarSection[]` | - | - |
| `activeId` | `string` | - | - |
| `onSelect` | `(id: string) => void` | - | Callback fired when an item or date is selected. |
| `collapsed` | `boolean` | `false` | - |
| `header` | `React.ReactNode` | - | - |
| `footer` | `React.ReactNode` | - | - |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## CollapsibleSidebar

Interactive MercuryUI CollapsibleSidebar component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`

```tsx
import { CollapsibleSidebar } from '@mercuryui/ui';

export function Example() {
  return <CollapsibleSidebar />;
}
```

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Breadcrumbs

Interactive MercuryUI Breadcrumbs component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`

```tsx
import { Breadcrumbs } from '@mercuryui/ui';

export function Example() {
  return <Breadcrumbs items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `BreadcrumbItem[]` | - | Array of items rendered by the component. |
| `separator` | `React.ReactNode` | `'/'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Pagination

Interactive MercuryUI Pagination component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`

```tsx
import { Pagination } from '@mercuryui/ui';

export function Example() {
  return <Pagination page={50} totalPages={50} onPageChange={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `page` * | `number` | - | - |
| `totalPages` * | `number` | - | - |
| `onPageChange` * | `(page: number) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Stepper

Interactive MercuryUI Stepper component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`

```tsx
import { Stepper } from '@mercuryui/ui';

export function Example() {
  return <Stepper steps={[]} activeStep={50} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` * | `StepperStep[]` | - | - |
| `activeStep` * | `number` | - | - |
| `onStepClick` | `(index: number) => void` | - | - |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout axis ("horizontal" or "vertical"). |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## Menubar

Interactive MercuryUI Menubar component in the Navigation category.

- **Kind**: `component`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`

```tsx
import { Menubar } from '@mercuryui/ui';

export function Example() {
  return <Menubar menus={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `menus` * | `MenubarMenu[]` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.

---

## DropdownMenu

Interactive MercuryUI DropdownMenu component in the Navigation category.

- **Kind**: `alias`
- **Source**: `packages/ui/src/navigation/Navigation.tsx`

```tsx
import { DropdownMenu } from '@mercuryui/ui';

export function Example() {
  return <DropdownMenu />;
}
```

**Accessibility**: Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.
