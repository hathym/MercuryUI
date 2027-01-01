# Pickers & Selection

Selects, comboboxes, date/time pickers, color pickers, and upload controls.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Select`](#select) (compound)
- [`Combobox`](#combobox) (compound)
- [`TagInput`](#taginput) (component)
- [`MultiSelect`](#multiselect) (component)
- [`Autocomplete`](#autocomplete) (component)
- [`Rating`](#rating) (component)
- [`ColorPicker`](#colorpicker) (component)
- [`Calendar`](#calendar) (component)
- [`DatePicker`](#datepicker) (component)
- [`DateRangePicker`](#daterangepicker) (component)
- [`TimePicker`](#timepicker) (component)
- [`Dropzone`](#dropzone) (component)
- [`FileUpload`](#fileupload) (component)

---

## Select

Select is a compound pickers & selection control composed of Select.Root, Select.Trigger, Select.Value, Select.Icon, Select.Portal, Select.Positioner, Select.Popup, Select.List, Select.Item, Select.ItemText, Select.ItemIndicator, Select.Swatch.

- **Kind**: `compound`
- **Source**: `packages/ui/src/select/Select.tsx`
- **Parts**: `Select.Root`, `Select.Trigger`, `Select.Value`, `Select.Icon`, `Select.Portal`, `Select.Positioner`, `Select.Popup`, `Select.List`, `Select.Item`, `Select.ItemText`, `Select.ItemIndicator`, `Select.Swatch`

```tsx
import { Select } from '@mercuryui/ui';

export function Example() {
  return (
    <Select.Root defaultValue="expressive">
      <Select.Trigger>
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.List>
              <Select.Item value="essential"><Select.ItemText>Essential</Select.ItemText></Select.Item>
              <Select.Item value="expressive"><Select.ItemText>Expressive</Select.ItemText></Select.Item>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
```

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Combobox

Combobox is a compound pickers & selection control composed of Combobox.Root, Combobox.InputControl, Combobox.Portal, Combobox.Positioner, Combobox.Popup, Combobox.List, Combobox.Item, Combobox.Empty.

- **Kind**: `compound`
- **Source**: `packages/ui/src/combobox/Combobox.tsx`
- **Parts**: `Combobox.Root`, `Combobox.InputControl`, `Combobox.Portal`, `Combobox.Positioner`, `Combobox.Popup`, `Combobox.List`, `Combobox.Item`, `Combobox.Empty`

```tsx
import { Combobox } from '@mercuryui/ui';

export function Example() {
  return (
    <Combobox.Root items={['Tokyo', 'Paris', 'New York']}>
      <Combobox.InputControl placeholder="Search city..." aria-label="City" />
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={8}>
          <Combobox.Popup>
            <Combobox.List>
              {(item: string) => <Combobox.Item key={item} value={item}>{item}</Combobox.Item>}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
```

**Accessibility**: The text field needs an accessible name via aria-label, aria-labelledby, or a wrapping Field label. The chevron button is labeled separately.

---

## TagInput

TagInput is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { TagInput } from '@mercuryui/ui';

export function Example() {
  return <TagInput />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | - | Controlled value. |
| `defaultValue` | `string[]` | `[]` | Initial uncontrolled value. |
| `onValueChange` | `(tags: string[]) => void` | - | Callback fired when the value changes. |
| `placeholder` | `string` | `'Add tag and press Enter…'` | Placeholder text shown when empty. |
| `maxTags` | `number` | - | - |
| `disabled` | `boolean` | - | Disables interaction and applies disabled styling. |
| `aria-label` | `string` | `'Tags'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## MultiSelect

MultiSelect is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { MultiSelect } from '@mercuryui/ui';

export function Example() {
  return <MultiSelect options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` * | `MultiSelectOption[]` | - | List of selectable option items. |
| `value` | `string[]` | - | Controlled value. |
| `defaultValue` | `string[]` | `[]` | Initial uncontrolled value. |
| `onValueChange` | `(value: string[]) => void` | - | Callback fired when the value changes. |
| `placeholder` | `string` | `'Select items…'` | Placeholder text shown when empty. |
| `aria-label` | `string` | `'Multi-select'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Autocomplete

Autocomplete is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { Autocomplete } from '@mercuryui/ui';

export function Example() {
  return <Autocomplete options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` * | `string[]` | - | List of selectable option items. |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | `''` | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `placeholder` | `string` | `'Type to search…'` | Placeholder text shown when empty. |
| `aria-label` | `string` | `'Autocomplete'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Rating

Rating is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { Rating } from '@mercuryui/ui';

export function Example() {
  return <Rating />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | - | Controlled value. |
| `defaultValue` | `number` | `0` | Initial uncontrolled value. |
| `onValueChange` | `(value: number) => void` | - | Callback fired when the value changes. |
| `max` | `number` | `5` | Maximum numeric value. |
| `readOnly` | `boolean` | `false` | Prevents user edits while keeping content readable. |
| `aria-label` | `string` | `'Rating'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## ColorPicker

ColorPicker is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { ColorPicker } from '@mercuryui/ui';

export function Example() {
  return <ColorPicker />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | `'#73c6f5'` | Initial uncontrolled value. |
| `onValueChange` | `(hex: string) => void` | - | Callback fired when the value changes. |
| `swatches` | `string[]` | `DEFAULT_SWATCHES` | Preset color swatch values. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Calendar

Calendar is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { Calendar } from '@mercuryui/ui';

export function Example() {
  return <Calendar value={new Date(2027, 0, 15)} onSelect={(date) => console.log(date)} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` | - | Controlled value. |
| `range` | `[Date \| null, Date \| null]` | - | Selected start and end date range tuple. |
| `onSelect` | `(date: Date) => void` | - | Callback fired when the current selection changes. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Implements the APG date-grid pattern with a roving tabindex, arrow-key day movement, PageUp/PageDown month changes, aria-selected on the chosen day, and aria-current="date" for today.

---

## DatePicker

DatePicker is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { DatePicker } from '@mercuryui/ui';

export function Example() {
  return <DatePicker />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` | - | Controlled value. |
| `defaultValue` | `Date \| null` | `null` | Initial uncontrolled value. |
| `onValueChange` | `(date: Date) => void` | - | Callback fired when the value changes. |
| `placeholder` | `string` | `'Pick a date'` | Placeholder text shown when empty. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## DateRangePicker

DateRangePicker is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { DateRangePicker } from '@mercuryui/ui';

export function Example() {
  return <DateRangePicker />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `[Date \| null, Date \| null]` | - | Controlled value. |
| `defaultValue` | `[Date \| null, Date \| null]` | `[null` | Initial uncontrolled value. |
| `onValueChange` | `(range: [Date \| null, Date \| null]) => void` | - | Callback fired when the value changes. |
| `placeholder` | `string` | `'Select date range'` | Placeholder text shown when empty. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## TimePicker

TimePicker is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { TimePicker } from '@mercuryui/ui';

export function Example() {
  return <TimePicker />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | `'09:30'` | Initial uncontrolled value. |
| `onValueChange` | `(time: string) => void` | - | Callback fired when the value changes. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Dropzone

Dropzone is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { Dropzone } from '@mercuryui/ui';

export function Example() {
  return <Dropzone />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string` | - | - |
| `multiple` | `boolean` | `true` | - |
| `onFilesChange` | `(files: File[]) => void` | - | - |
| `title` | `string` | `'Drop files here or click to browse'` | Primary heading or title content. |
| `description` | `string` | `'PNG` | Supporting secondary text. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## FileUpload

FileUpload is a MercuryUI pickers & selection component with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/Pickers.tsx`

```tsx
import { FileUpload } from '@mercuryui/ui';

export function Example() {
  return <FileUpload />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `string` | - | - |
| `multiple` | `boolean` | - | - |
| `label` | `string` | `'Upload file'` | Visible or accessible label. |
| `onFilesChange` | `(files: File[]) => void` | - | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.
