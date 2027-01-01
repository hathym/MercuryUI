# Data Display & Charts

Tables, virtualized lists, charts, gauges, heatmaps, timelines, and stat cards.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`ListGroup`](#listgroup) (component)
- [`ListRow`](#listrow) (component)
- [`LineChart`](#linechart) (component)
- [`AreaChart`](#areachart) (component)
- [`BarChart`](#barchart) (component)
- [`DonutChart`](#donutchart) (component)
- [`Sparkline`](#sparkline) (component)
- [`CHART_PALETTE`](#chart_palette) (constant)
- [`DataTable`](#datatable) (component)
- [`SortableTable`](#sortabletable) (alias)
- [`TreeView`](#treeview) (component)
- [`VirtualizedList`](#virtualizedlist) (component)
- [`ListItem`](#listitem) (alias)
- [`SwipeableListItem`](#swipeablelistitem) (component)
- [`Timeline`](#timeline) (component)
- [`ActivityFeed`](#activityfeed) (alias)
- [`DescriptionList`](#descriptionlist) (component)
- [`StatCard`](#statcard) (component)
- [`Gauge`](#gauge) (component)
- [`Heatmap`](#heatmap) (component)
- [`CalendarHeatmap`](#calendarheatmap) (component)
- [`ChartLegend`](#chartlegend) (component)
- [`ChartTooltip`](#charttooltip) (component)

---

## ListGroup

ListGroup is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/list-row/ListRow.tsx`

```tsx
import { ListGroup } from '@mercuryui/ui';

export function Example() {
  return <ListGroup />;
}
```

**Accessibility**: Rows are keyboard operable. Swipe actions have a visible button or keyboard equivalent.

---

## ListRow

ListRow is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/list-row/ListRow.tsx`

```tsx
import { ListRow } from '@mercuryui/ui';

export function Example() {
  return <ListRow />;
}
```

**Accessibility**: Rows are keyboard operable. Swipe actions have a visible button or keyboard equivalent.

---

## LineChart

LineChart is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/charts/LineChart.tsx`

```tsx
import { LineChart } from '@mercuryui/ui';

export function Example() {
  return <LineChart />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `LineChartDatum[]` | - | Single series shorthand. |
| `series` | `LineChartSeries[]` | - | Multi-series mode (overrides `data`). Series are aligned by datum label. |
| `variant` | `'area' \| 'line'` | `'area'` | Visual style variant. |
| `height` | `number` | `200` | Container height in pixels or CSS length. |
| `color` | `string` | `CHART_PALETTE[0]` | - |
| `showGrid` | `boolean` | `true` | - |
| `showAxes` | `boolean` | `true` | - |
| `formatValue` | `(value: number) => string` | `formatCompact` | - |
| `aria-label` | `string` | `'Line chart'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Charts expose a text alternative through labels and values. Interactive points remain reachable without relying on color alone.

---

## AreaChart

Area-filled alias of `LineChart`.

- **Kind**: `component`
- **Source**: `packages/ui/src/charts/LineChart.tsx`

```tsx
import { AreaChart } from '@mercuryui/ui';

export function Example() {
  return <AreaChart />;
}
```

**Accessibility**: Charts expose a text alternative through labels and values. Interactive points remain reachable without relying on color alone.

---

## BarChart

BarChart is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/charts/BarChart.tsx`

```tsx
import { BarChart } from '@mercuryui/ui';

export function Example() {
  return <BarChart data={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` * | `BarChartDatum[]` | - | Dataset array rendered by the component. |
| `height` | `number` | `200` | Container height in pixels or CSS length. |
| `color` | `string` | `CHART_PALETTE[0]` | - |
| `radius` | `number` | `8` | Border radius token override. |
| `showGrid` | `boolean` | `true` | - |
| `showAxes` | `boolean` | `true` | - |
| `formatValue` | `(value: number) => string` | `formatCompact` | - |
| `aria-label` | `string` | `'Bar chart'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Charts expose a text alternative through labels and values. Interactive points remain reachable without relying on color alone.

---

## DonutChart

DonutChart is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/charts/DonutChart.tsx`

```tsx
import { DonutChart } from '@mercuryui/ui';

export function Example() {
  return <DonutChart data={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` * | `DonutDatum[]` | - | Dataset array rendered by the component. |
| `size` | `number` | `168` | Visual size scale. |
| `thickness` | `number` | `18` | - |
| `centerLabel` | `string` | `'Total'` | - |
| `showLegend` | `boolean` | `true` | - |
| `formatValue` | `(value: number) => string` | `formatCompact` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Charts expose a text alternative through labels and values. Interactive points remain reachable without relying on color alone.

---

## Sparkline

Sparkline is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/charts/Sparkline.tsx`

```tsx
import { Sparkline } from '@mercuryui/ui';

export function Example() {
  return <Sparkline data={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` * | `number[]` | - | Dataset array rendered by the component. |
| `width` | `number` | `88` | Container width in pixels or CSS length. |
| `height` | `number` | `28` | Container height in pixels or CSS length. |
| `color` | `string` | `CHART_PALETTE[0]` | - |
| `showFill` | `boolean` | `true` | - |
| `showEndDot` | `boolean` | `true` | - |
| `aria-label` | `string` | `'Trend'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Charts expose a text alternative through labels and values. Interactive points remain reachable without relying on color alone.

---

## CHART_PALETTE

Chart ramp backed by semantic tokens so charts share the system palette and follow the active theme. Values are CSS var() references; apply them through `style` (not SVG presentation attributes, which reject var()).

- **Kind**: `constant`
- **Source**: `packages/ui/src/charts/math.ts`

```tsx
import { CHART_PALETTE } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## DataTable

DataTable is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataTable.tsx`

```tsx
import { DataTable } from '@mercuryui/ui';

export function Example() {
  return (
    <DataTable
      label="Components"
      data={[{ id: 'btn', name: 'Button', status: 'Stable' }]}
      columns={[
        { key: 'name', header: 'Name', sortable: true },
        { key: 'status', header: 'Status' },
      ]}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` * | `T[]` | - | Dataset array rendered by the component. |
| `columns` * | `DataColumn<T>[]` | - | Column definitions for table or grid layout. |
| `emptyText` | `string` | - | Fallback copy rendered when no items match. |
| `selectedId` | `string \| number \| null` | - | ID of the currently selected row or node. |
| `onRowClick` | `(row: T) => void` | - | Callback fired when a row is activated via click or keyboard. |
| `label` | `string` | - | Accessible name for the table or grid. |
| `caption` | `React.ReactNode` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Interactive and selectable tables use role="grid" with cell-focused roving tabindex. Arrow keys move between cells; Enter or Space activates the row and ignores nested interactive controls.

---

## SortableTable

Alias of DataTable.

- **Kind**: `alias`
- **Source**: `packages/ui/src/data-display/DataTable.tsx`
- **Alias of**: `DataTable`

```tsx
import { DataTable } from '@mercuryui/ui';

export function Example() {
  return (
    <DataTable
      label="Components"
      data={[{ id: 'btn', name: 'Button', status: 'Stable' }]}
      columns={[
        { key: 'name', header: 'Name', sortable: true },
        { key: 'status', header: 'Status' },
      ]}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` * | `T[]` | - | Dataset array rendered by the component. |
| `columns` * | `DataColumn<T>[]` | - | Column definitions for table or grid layout. |
| `emptyText` | `string` | - | Fallback copy rendered when no items match. |
| `selectedId` | `string \| number \| null` | - | ID of the currently selected row or node. |
| `onRowClick` | `(row: T) => void` | - | Callback fired when a row is activated via click or keyboard. |
| `label` | `string` | - | Accessible name for the table or grid. |
| `caption` | `React.ReactNode` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Interactive and selectable tables use role="grid" with cell-focused roving tabindex. Arrow keys move between cells; Enter or Space activates the row and ignores nested interactive controls.

---

## TreeView

TreeView is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/TreeView.tsx`

```tsx
import { TreeView } from '@mercuryui/ui';

export function Example() {
  return (
    <TreeView
      defaultExpanded={['design']}
      nodes={[
        { id: 'design', label: 'Design', children: [{ id: 'tokens', label: 'Tokens' }] },
        { id: 'docs', label: 'Docs' },
      ]}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` * | `TreeNode[]` | - | Hierarchical tree data rendered by the component. |
| `selectedId` | `string` | - | ID of the currently selected row or node. |
| `onSelect` | `(node: TreeNode) => void` | - | Callback fired when the current selection changes. |
| `defaultExpanded` | `string[]` | `[]` | Initially expanded node IDs. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements the APG tree pattern: each item is a focusable treeitem with aria-expanded and aria-selected. Arrow keys move, expand, and collapse; Home and End jump to the first and last visible items; Enter or Space selects.

---

## VirtualizedList

VirtualizedList is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { VirtualizedList } from '@mercuryui/ui';

export function Example() {
  return <VirtualizedList items={[]} itemHeight={50} height={50} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `T[]` | - | Array of items rendered by the component. |
| `itemHeight` * | `number` | - | Fixed height in pixels for each row. |
| `height` * | `number` | - | Container height in pixels or CSS length. |
| `overscan` | `number` | - | Extra rows rendered outside the viewport to reduce flicker. |
| `getItemKey` | `(item: T, index: number) => React.Key` | - | Stable key extractor for rows. Defaults to `item.id` when present, otherwise the row index. |
| `renderItem` * | `(item: T, index: number) => React.ReactNode` | - | Render function for each item. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: The list is keyboard reachable. Offscreen rows stay out of the tab order until rendered.

---

## ListItem

Alias of ListRow.

- **Kind**: `alias`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`
- **Alias of**: `ListRow`

```tsx
import { ListItem } from '@mercuryui/ui';

export function Example() {
  return <ListItem />;
}
```

**Accessibility**: The list is keyboard reachable. Offscreen rows stay out of the tab order until rendered.

---

## SwipeableListItem

SwipeableListItem is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { SwipeableListItem } from '@mercuryui/ui';

export function Example() {
  return <SwipeableListItem title="Swipeable List Item" onAction={() => {}} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `React.ReactNode` | - | Primary heading or title content. |
| `subtitle` | `React.ReactNode` | - | - |
| `actionLabel` | `string` | `'Archive'` | - |
| `actionTone` | `'danger' \| 'accent'` | `'danger'` | - |
| `onAction` * | `() => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Rows are keyboard operable. Swipe actions have a visible button or keyboard equivalent.

---

## Timeline

Timeline is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { Timeline } from '@mercuryui/ui';

export function Example() {
  return <Timeline items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `TimelineEntry[]` | - | Array of items rendered by the component. |
| `lineWidth` | `number` | `1` | Thickness of the vertical connector line in pixels (default 1). |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Timeline entries are rendered in document order with visible status text, not color alone.

---

## ActivityFeed

Alias of Timeline.

- **Kind**: `alias`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`
- **Alias of**: `Timeline`

```tsx
import { ActivityFeed } from '@mercuryui/ui';

export function Example() {
  return <ActivityFeed items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `TimelineEntry[]` | - | Array of items rendered by the component. |
| `lineWidth` | `number` | `1` | Thickness of the vertical connector line in pixels (default 1). |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Timeline entries are rendered in document order with visible status text, not color alone.

---

## DescriptionList

DescriptionList is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { DescriptionList } from '@mercuryui/ui';

export function Example() {
  return <DescriptionList items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `DescriptionItem[]` | - | Array of items rendered by the component. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Values are available as text. Color encodes status only alongside a label or numeric value.

---

## StatCard

StatCard is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { StatCard } from '@mercuryui/ui';

export function Example() {
  return <StatCard label="Stat Card" value="Stat Card" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` * | `string` | - | Visible or accessible label. |
| `value` * | `React.ReactNode` | - | Controlled value. |
| `delta` | `string` | - | - |
| `deltaTone` | `'accent' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'success'` | - |
| `sparkline` | `number[]` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Values are available as text. Color encodes status only alongside a label or numeric value.

---

## Gauge

Gauge is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { Gauge } from '@mercuryui/ui';

export function Example() {
  return <Gauge value={50} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `min` | `number` | `0` | Minimum numeric value. |
| `max` | `number` | `100` | Maximum numeric value. |
| `label` | `string` | - | Visible or accessible label. |
| `unit` | `string` | `'%'` | - |
| `size` | `number` | `152` | Visual size scale. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Values are available as text. Color encodes status only alongside a label or numeric value.

---

## Heatmap

Heatmap is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { Heatmap } from '@mercuryui/ui';

export function Example() {
  return <Heatmap values={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `values` * | `number[]` | - | - |
| `columns` | `number` | `7` | Column definitions for table or grid layout. |
| `ariaLabel` | `string` | `'Activity heatmap'` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Values are available as text. Color encodes status only alongside a label or numeric value.

---

## CalendarHeatmap

CalendarHeatmap is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { CalendarHeatmap } from '@mercuryui/ui';

export function Example() {
  return <CalendarHeatmap items="Calendar Heatmap" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `Array<{ label: string; color: string; value?: string }>` | - | Array of items rendered by the component. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Values are available as text. Color encodes status only alongside a label or numeric value.

---

## ChartLegend

ChartLegend is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { ChartLegend } from '@mercuryui/ui';

export function Example() {
  return <ChartLegend items="Chart Legend" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `Array<{ label: string; color: string; value?: string }>` | - | Array of items rendered by the component. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Values are available as text. Color encodes status only alongside a label or numeric value.

---

## ChartTooltip

ChartTooltip is a MercuryUI data display & charts component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/data-display/DataDisplay.tsx`

```tsx
import { ChartTooltip } from '@mercuryui/ui';

export function Example() {
  return <ChartTooltip title="Chart Tooltip" items="Chart Tooltip" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` * | `string` | - | Primary heading or title content. |
| `items` * | `Array<{ label: string; value: string; color?: string }>` | - | Array of items rendered by the component. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Values are available as text. Color encodes status only alongside a label or numeric value.
