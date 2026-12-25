# Forms & Inputs

Text fields, switches, sliders, checkboxes, radios, OTP, and form primitives.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`Switch`](#switch) (component)
- [`Reactions`](#reactions) (compound)
- [`Input`](#input) (component)
- [`Field`](#field) (compound)
- [`Textarea`](#textarea) (component)
- [`PasswordField`](#passwordfield) (component)
- [`NumberField`](#numberfield) (component)
- [`OTPField`](#otpfield) (component)
- [`Form`](#form) (component)
- [`Fieldset`](#fieldset) (component)
- [`Checkbox`](#checkbox) (component)
- [`RadioGroup`](#radiogroup) (compound)
- [`Slider`](#slider) (component)
- [`FormField`](#formfield) (component)
- [`ValidationMessage`](#validationmessage) (component)
- [`TextField`](#textfield) (component)
- [`SearchField`](#searchfield) (component)
- [`InputGroup`](#inputgroup) (component)
- [`PINInput`](#pininput) (component)
- [`CheckboxGroup`](#checkboxgroup) (component)
- [`Toggle`](#toggle) (component)
- [`ToggleGroup`](#togglegroup) (component)
- [`RangeSlider`](#rangeslider) (component)
- [`EditableText`](#editabletext) (component)
- [`TextArea`](#textarea) (alias)
- [`PasswordInput`](#passwordinput) (alias)
- [`NumberInput`](#numberinput) (alias)
- [`OTPInput`](#otpinput) (alias)

---

## Switch

Component-level expression override (essential | expressive | experimental). */ expression?: ExpressionLevel; className?: string; } /** Tactile draggable switch with stretchable thumb, track displacement reaction, magnetic endpoints, and velocity-aware snapping. Preserves full Base UI Switch accessibility, keyboard, and form behavior.

- **Kind**: `component`
- **Source**: `packages/ui/src/switch/Switch.tsx`
- **Extends**: `Omit<BaseSwitch.Root.Props, 'className'>`

```tsx
import { Switch } from '@mercuryui/ui';

export function Example() {
  return <Switch />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential \| expressive \| experimental). |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Reactions

Decorative icon; use currentColor to follow the pressed state. */ icon?: React.ReactNode; emoji?: React.ReactNode; count?: number; className?: string; } const Item = React.forwardRef<HTMLButtonElement, ReactionItemProps>(function Item( { icon, emoji, count, children, className, ...rest }, ref, ) { return ( <Toggle {...rest} ref={ref} className={cx(styles.item, className)}> {icon != null ? ( <span className={styles.icon} aria-hidden="true">{icon}</span> ) : emoji && ( <span className={styles.emoji} aria-hidden="true"> {emoji} </span> )} {children} {typeof count === 'number' && <span className={styles.count}>{count}</span>} </Toggle> ); }); /** Tactile pill bar of reaction toggles built on Base UI ToggleGroup + Toggle.

- **Kind**: `compound`
- **Source**: `packages/ui/src/reactions/Reactions.tsx`
- **Parts**: `Reactions.Root`, `Reactions.Item`
- **Extends**: `Omit<ToggleGroup.Props, 'className'>`

```tsx
import { Reactions } from '@mercuryui/ui';

export function Example() {
  return (
    <Reactions.Root>
      <Reactions.Item emoji="👍" count={12} />
      <Reactions.Item emoji="🔥" count={5} />
    </Reactions.Root>
  );
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Input

Interactive MercuryUI Input component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/input/Input.tsx`
- **Extends**: `Omit<BaseInput.Props, 'className'>`

```tsx
import { Input } from '@mercuryui/ui';

export function Example() {
  return <Input />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shape` | `'rounded' \| 'pill'` | `'rounded'` | - |
| `label` | `string` | - | Animated floating/lifting label integrated into the tactile field. |
| `clearable` | `boolean` | `false` | Natural clear button that emerges when the input has content. |
| `onClear` | `() => void` | - | - |
| `showCount` | `boolean` | `false` | Kinetic character counter (uses `maxLength` when provided). |
| `status` | `'default' \| 'error' \| 'success' \| 'warning'` | `'default'` | Friendly contextual validation state. |
| `hint` | `string` | - | Contextual validation or helper copy below the field. |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential \| expressive \| experimental). |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Field

Compound component composed of Field.Control.

- **Kind**: `compound`
- **Source**: `packages/ui/src/input/Input.tsx`
- **Parts**: `Field.Control`

```tsx
import { Field, Input } from '@mercuryui/ui';

export function Example() {
  return (
    <Field.Root>
      <Field.Label>Display name</Field.Label>
      <Input placeholder="Studio Mercury" />
      <Field.Description>Shown publicly in your workspace.</Field.Description>
    </Field.Root>
  );
}
```

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Textarea

Interactive MercuryUI Textarea component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/textarea/Textarea.tsx`
- **Extends**: `React.ComponentProps<'textarea'>`

```tsx
import { Textarea } from '@mercuryui/ui';

export function Example() {
  return <Textarea />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoGrow` | `boolean` | `true` | - |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## PasswordField

Interactive MercuryUI PasswordField component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/password-field/PasswordField.tsx`
- **Extends**: `Omit<BasePassword.Root.Props, 'children'>, Omit<BasePassword.Input.Props, 'id' | 'ref' | 'className' | 'children'>`

```tsx
import { PasswordField } from '@mercuryui/ui';

export function Example() {
  return <PasswordField />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | Styles the group; native input attributes and handlers go to the input. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## NumberField

Interactive MercuryUI NumberField component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/number-field/NumberField.tsx`
- **Extends**: `Omit<BaseNumber.Root.Props, 'className'>`

```tsx
import { NumberField } from '@mercuryui/ui';

export function Example() {
  return <NumberField />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` | `'Quantity'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## OTPField

Interactive MercuryUI OTPField component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/otp-field/OTPField.tsx`
- **Extends**: `Omit<BaseOTP.Root.Props, 'className' | 'length'>`

```tsx
import { OTPField } from '@mercuryui/ui';

export function Example() {
  return <OTPField />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Form

Interactive MercuryUI Form component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/form/Form.tsx`

```tsx
import { Form } from '@mercuryui/ui';

export function Example() {
  return <Form />;
}
```

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Fieldset

Interactive MercuryUI Fieldset component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/form/Form.tsx`

```tsx
import { Fieldset } from '@mercuryui/ui';

export function Example() {
  return <Fieldset />;
}
```

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Checkbox

Interactive MercuryUI Checkbox component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/checkbox/Checkbox.tsx`
- **Extends**: `Omit<BaseCheckbox.Root.Props, 'className'>`

```tsx
import { Checkbox } from '@mercuryui/ui';

export function Example() {
  return <Checkbox />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `material` | `ExpressiveMaterial` | - | Optional Mercury material tint when checked. |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential \| expressive \| experimental). |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## RadioGroup

Compound component composed of RadioGroup.Root, RadioGroup.Item.

- **Kind**: `compound`
- **Source**: `packages/ui/src/radio/RadioGroup.tsx`
- **Parts**: `RadioGroup.Root`, `RadioGroup.Item`

```tsx
import { RadioGroup } from '@mercuryui/ui';

export function Example() {
  return (
    <RadioGroup.Root defaultValue="expressive">
      <RadioGroup.Item value="essential" label="Essential" />
      <RadioGroup.Item value="expressive" label="Expressive" />
      <RadioGroup.Item value="experimental" label="Experimental" />
    </RadioGroup.Root>
  );
}
```

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Slider

Interactive MercuryUI Slider component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/slider/Slider.tsx`
- **Extends**: `Omit<BaseSlider.Root.Props, 'className'>`

```tsx
import { Slider } from '@mercuryui/ui';

export function Example() {
  return <Slider />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` | - | Accessible name for screen readers. |
| `label` | `string` | - | Optional visible label paired with integrated value pill. |
| `showValue` | `boolean` | - | Show integrated numeric readout badge. Defaults to true when `label` is set. |
| `formatValue` | `(value: number) => string` | - | - |
| `ticks` | `number \| boolean` | - | Render discrete tick marks along the track. |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential \| expressive \| experimental). |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## FormField

Interactive MercuryUI FormField component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`
- **Extends**: `React.ComponentProps<'div'>`

```tsx
import { FormField } from '@mercuryui/ui';

export function Example() {
  return <FormField />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | - | Visible or accessible label. |
| `htmlFor` | `string` | - | - |
| `required` | `boolean` | - | - |
| `helperText` | `React.ReactNode` | - | - |
| `error` | `React.ReactNode` | - | - |
| `action` | `React.ReactNode` | - | - |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## ValidationMessage

Interactive MercuryUI ValidationMessage component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`
- **Extends**: `React.ComponentProps<'p'>`

```tsx
import { ValidationMessage } from '@mercuryui/ui';

export function Example() {
  return <ValidationMessage />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'danger' \| 'warning' \| 'success' \| 'info'` | `'danger'` | Semantic or material surface tone. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## TextField

Interactive MercuryUI TextField component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`
- **Extends**: `Omit<React.ComponentProps<'input'>, 'size' | 'prefix'>`

```tsx
import { TextField } from '@mercuryui/ui';

export function Example() {
  return <TextField />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | - | Visible or accessible label. |
| `helperText` | `React.ReactNode` | - | - |
| `error` | `React.ReactNode` | - | - |
| `prefix` | `React.ReactNode` | - | - |
| `suffix` | `React.ReactNode` | - | - |
| `clearable` | `boolean` | - | - |
| `onClear` | `() => void` | - | - |
| `size` | `'sm' \| 'md'` | `'md'` | Visual size scale. |
| `pill` | `boolean` | `false` | - |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## SearchField

Interactive MercuryUI SearchField component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`
- **Extends**: `Omit<TextFieldProps, 'type' | 'prefix'>`

```tsx
import { SearchField } from '@mercuryui/ui';

export function Example() {
  return <SearchField />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shortcut` | `string` | - | - |
| `onSearch` | `(value: string) => void` | - | - |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## InputGroup

Interactive MercuryUI InputGroup component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`
- **Extends**: `Omit<React.ComponentProps<'input'>, 'prefix'>`

```tsx
import { InputGroup } from '@mercuryui/ui';

export function Example() {
  return <InputGroup />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `leading` | `React.ReactNode` | - | - |
| `trailing` | `React.ReactNode` | - | - |
| `wrapperClassName` | `string` | - | - |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## PINInput

Interactive MercuryUI PINInput component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`

```tsx
import { PINInput } from '@mercuryui/ui';

export function Example() {
  return <PINInput />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `4` | - |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | `''` | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `onComplete` | `(value: string) => void` | - | - |
| `mask` | `boolean` | `true` | - |
| `disabled` | `boolean` | `false` | Disables interaction and applies disabled styling. |
| `aria-label` | `string` | `'PIN code'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## CheckboxGroup

Interactive MercuryUI CheckboxGroup component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`

```tsx
import { CheckboxGroup } from '@mercuryui/ui';

export function Example() {
  return <CheckboxGroup options={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` * | `CheckboxGroupOption[]` | - | List of selectable option items. |
| `value` | `string[]` | - | Controlled value. |
| `defaultValue` | `string[]` | `[]` | Initial uncontrolled value. |
| `onValueChange` | `(value: string[]) => void` | - | Callback fired when the value changes. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | - |
| `aria-label` | `string` | - | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## Toggle

Interactive MercuryUI Toggle component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`
- **Extends**: `Omit<React.ComponentProps<'button'>, 'onChange'>`

```tsx
import { Toggle } from '@mercuryui/ui';

export function Example() {
  return <Toggle />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pressed` | `boolean` | - | - |
| `defaultPressed` | `boolean` | `false` | - |
| `onPressedChange` | `(pressed: boolean) => void` | - | - |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## ToggleGroup

Interactive MercuryUI ToggleGroup component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`

```tsx
import { ToggleGroup } from '@mercuryui/ui';

export function Example() {
  return <ToggleGroup items={[]} />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` * | `ToggleGroupItem[]` | - | Array of items rendered by the component. |
| `multiple` | `boolean` | `false` | - |
| `value` | `string[]` | - | Controlled value. |
| `defaultValue` | `string[]` | `[]` | Initial uncontrolled value. |
| `onValueChange` | `(value: string[]) => void` | - | Callback fired when the value changes. |
| `aria-label` | `string` | - | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## RangeSlider

Interactive MercuryUI RangeSlider component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`

```tsx
import { RangeSlider } from '@mercuryui/ui';

export function Example() {
  return <RangeSlider />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `[number, number]` | - | Controlled value. |
| `defaultValue` | `[number, number]` | `[20` | Initial uncontrolled value. |
| `onValueChange` | `(value: [number, number]) => void` | - | Callback fired when the value changes. |
| `min` | `number` | `0` | Minimum numeric value. |
| `max` | `number` | `100` | Maximum numeric value. |
| `step` | `number` | `1` | Numeric increment step. |
| `formatValue` | `(v: number) => string` | - | - |
| `label` | `string` | - | Visible or accessible label. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## EditableText

Interactive MercuryUI EditableText component in the Forms & Inputs category.

- **Kind**: `component`
- **Source**: `packages/ui/src/forms-advanced/FormFields.tsx`

```tsx
import { EditableText } from '@mercuryui/ui';

export function Example() {
  return <EditableText />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | - | Controlled value. |
| `defaultValue` | `string` | `''` | Initial uncontrolled value. |
| `onValueChange` | `(value: string) => void` | - | Callback fired when the value changes. |
| `placeholder` | `string` | `'Click to edit…'` | Placeholder text shown when empty. |
| `aria-label` | `string` | `'Editable text'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## TextArea

Alias of Textarea.

- **Kind**: `alias`
- **Source**: `packages/ui/src/textarea/Textarea.tsx`
- **Alias of**: `Textarea`
- **Extends**: `React.ComponentProps<'textarea'>`

```tsx
import { TextArea } from '@mercuryui/ui';

export function Example() {
  return <TextArea />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoGrow` | `boolean` | `true` | - |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## PasswordInput

Alias of PasswordField.

- **Kind**: `alias`
- **Source**: `packages/ui/src/password-field/PasswordField.tsx`
- **Alias of**: `PasswordField`
- **Extends**: `Omit<BasePassword.Root.Props, 'children'>, Omit<BasePassword.Input.Props, 'id' | 'ref' | 'className' | 'children'>`

```tsx
import { PasswordInput } from '@mercuryui/ui';

export function Example() {
  return <PasswordInput />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | Styles the group; native input attributes and handlers go to the input. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## NumberInput

Alias of NumberField.

- **Kind**: `alias`
- **Source**: `packages/ui/src/number-field/NumberField.tsx`
- **Alias of**: `NumberField`
- **Extends**: `Omit<BaseNumber.Root.Props, 'className'>`

```tsx
import { NumberInput } from '@mercuryui/ui';

export function Example() {
  return <NumberInput />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` | `'Quantity'` | Accessible name for screen readers. |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.

---

## OTPInput

Alias of OTPField.

- **Kind**: `alias`
- **Source**: `packages/ui/src/otp-field/OTPField.tsx`
- **Alias of**: `OTPField`
- **Extends**: `Omit<BaseOTP.Root.Props, 'className' | 'length'>`

```tsx
import { OTPInput } from '@mercuryui/ui';

export function Example() {
  return <OTPInput />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | - |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.
