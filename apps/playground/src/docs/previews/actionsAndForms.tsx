import * as React from 'react';
import {
  Button,
  ButtonGroup,
  Checkbox,
  CheckboxGroup,
  EditableText,
  Field,
  Fieldset,
  Form,
  FormField,
  IconButton,
  Input,
  InputGroup,
  NumberField,
  OTPField,
  PasswordField,
  PINInput,
  RadioGroup,
  RangeSlider,
  Reactions,
  SearchField,
  Slider,
  SplitButton,
  Switch,
  Textarea,
  TextField,
  Toggle,
  ToggleGroup,
  ValidationMessage,
} from '@mercuryui/ui';
import { PREVIEW_ICONS, PreviewNote, type PreviewRegistry } from './shared';

function ButtonPreview() {
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success'>('idle');
  const run = () => {
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      window.setTimeout(() => setStatus('idle'), 1400);
    }, 700);
  };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
      <Button variant="accent" status={status} loadingLabel="Saving…" successLabel="Saved" onClick={run}>
        Save changes
      </Button>
      <Button variant="neutral">Neutral</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button material="butter">Butter</Button>
      <Button material="periwinkle">Periwinkle</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}

function IconButtonPreview() {
  const [liked, setLiked] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
      <IconButton
        aria-label={liked ? 'Unlike' : 'Like'}
        variant={liked ? 'accent' : 'neutral'}
        onClick={() => setLiked((v) => !v)}
      >
        {PREVIEW_ICONS.heart}
      </IconButton>
      <IconButton aria-label="Search" variant="neutral">{PREVIEW_ICONS.search}</IconButton>
      <IconButton aria-label="Bookmark" variant="outline">{PREVIEW_ICONS.bookmark}</IconButton>
      <IconButton aria-label="Share" variant="ghost">{PREVIEW_ICONS.share}</IconButton>
      <PreviewNote>{liked ? 'Liked' : 'Tap any icon button'}</PreviewNote>
    </div>
  );
}

function ButtonGroupPreview() {
  const [align, setAlign] = React.useState<'left' | 'center' | 'right'>('left');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <ButtonGroup attached>
        {(['left', 'center', 'right'] as const).map((pos) => (
          <Button
            key={pos}
            size="sm"
            variant={align === pos ? 'accent' : 'neutral'}
            onClick={() => setAlign(pos)}
          >
            {pos[0].toUpperCase() + pos.slice(1)}
          </Button>
        ))}
      </ButtonGroup>
      <PreviewNote>Alignment: {align}</PreviewNote>
    </div>
  );
}

function SplitButtonPreview() {
  const [last, setLast] = React.useState('Ready to deploy');
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <SplitButton
        label="Deploy"
        variant="accent"
        onClick={() => setLast('Deployed to Production')}
        options={[
          { id: 'staging', label: 'Deploy to Staging', shortcut: '⌘S', onSelect: () => setLast('Deployed to Staging') },
          { id: 'preview', label: 'Create Preview URL', shortcut: '⌘P', onSelect: () => setLast('Created Preview URL') },
          { id: 'rollback', label: 'Rollback release', tone: 'danger', onSelect: () => setLast('Rolled back release') },
        ]}
      />
      <PreviewNote>{last}</PreviewNote>
    </div>
  );
}

function SwitchPreview() {
  const [on, setOn] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14 }}>
        <Switch checked={on} onCheckedChange={setOn} aria-label="Spatial haptics" />
        <span>Spatial haptics</span>
      </label>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14 }}>
        <Switch defaultChecked={false} aria-label="Reduced motion" />
        <span>Reduced motion</span>
      </label>
    </div>
  );
}

function ReactionsPreview() {
  const [picked, setPicked] = React.useState<string[]>(['spark']);
  const toggle = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  return (
    <Reactions.Root aria-label="Reactions">
      {[
        { id: 'spark', label: 'Spark', count: 14 },
        { id: 'heart', label: 'Love', count: 8 },
        { id: 'fire', label: 'Ship', count: 5 },
      ].map((r) => {
        const active = picked.includes(r.id);
        return (
          <Reactions.Item
            key={r.id}
            pressed={active}
            onPressedChange={() => toggle(r.id)}
            count={r.count + (active ? 1 : 0)}
          >
            {r.label}
          </Reactions.Item>
        );
      })}
    </Reactions.Root>
  );
}

function InputPreview() {
  const [val, setVal] = React.useState('Mercury Studio');
  return (
    <div style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Input value={val} onChange={(e) => setVal(e.target.value)} placeholder="Workspace name" aria-label="Workspace name" />
      <PreviewNote>Value: {val || '(empty)'}</PreviewNote>
    </div>
  );
}

function FieldPreview() {
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <Field.Root>
        <Field.Label>Project handle</Field.Label>
        <Field.Control defaultValue="mercury-ui" placeholder="my-project" />
        <Field.Description>Lowercase letters, numbers, and hyphens.</Field.Description>
      </Field.Root>
    </div>
  );
}

function TextareaPreview() {
  const [notes, setNotes] = React.useState('Spring-based interactions that stay interruptible mid-flight.');
  return (
    <div style={{ width: 'min(420px, 100%)' }}>
      <Textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Release notes…"
        aria-label="Release notes"
        autoGrow
      />
    </div>
  );
}

function PasswordFieldPreview() {
  const [pw, setPw] = React.useState('mercury-0.3');
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <PasswordField
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        placeholder="Enter password"
        aria-label="Password"
      />
    </div>
  );
}

function NumberFieldPreview() {
  const [qty, setQty] = React.useState<number | null>(3);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
      <NumberField value={qty} onValueChange={setQty} min={0} max={20} aria-label="Seats" />
      <PreviewNote>Selected: {qty ?? 0}</PreviewNote>
    </div>
  );
}

function OTPFieldPreview() {
  const [code, setCode] = React.useState('4281');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <OTPField length={6} value={code} onValueChange={setCode} aria-label="Verification code" />
      <PreviewNote>Code: {code || '—'}</PreviewNote>
    </div>
  );
}

function FormPreview() {
  const [submitted, setSubmitted] = React.useState(false);
  return (
    <Form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 12 }}
    >
      <FormField label="Email" helperText="We only send release notes.">
        <Input type="email" required defaultValue="team@mercury.ui" />
      </FormField>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Button type="submit" size="sm" variant="accent">Subscribe</Button>
        {submitted && <ValidationMessage tone="success">Subscribed!</ValidationMessage>}
      </div>
    </Form>
  );
}

function FieldsetPreview() {
  return (
    <Fieldset.Root style={{ width: 'min(380px, 100%)' }}>
      <Fieldset.Legend>Notification channels</Fieldset.Legend>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
        <Checkbox defaultChecked aria-label="Product updates" />
        <span>Product updates</span>
      </label>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
        <Checkbox aria-label="Weekly digest" />
        <span>Weekly digest</span>
      </label>
    </Fieldset.Root>
  );
}

function CheckboxPreview() {
  const [checked, setChecked] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
        <Checkbox checked={checked} onCheckedChange={setChecked} aria-label="Enable spring physics" />
        <span>Enable spring physics</span>
      </label>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
        <Checkbox indeterminate aria-label="Select all filters" />
        <span>Select all filters</span>
      </label>
    </div>
  );
}

function RadioGroupPreview() {
  const [plan, setPlan] = React.useState('pro');
  return (
    <RadioGroup.Root value={plan} onValueChange={(v) => setPlan(String(v))} aria-label="Plan">
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
        <RadioGroup.Item value="starter" />
        <span>Starter</span>
      </label>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
        <RadioGroup.Item value="pro" />
        <span>Studio</span>
      </label>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
        <RadioGroup.Item value="enterprise" />
        <span>Enterprise</span>
      </label>
    </RadioGroup.Root>
  );
}

function SliderPreview() {
  const [val, setVal] = React.useState(64);
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <Slider value={val} onValueChange={(v) => setVal(Array.isArray(v) ? v[0] : v)} label="Spring damping" showValue />
    </div>
  );
}

function FormFieldPreview() {
  const [name, setName] = React.useState('');
  const error = name.trim().length > 0 && name.trim().length < 3 ? 'Use at least 3 characters.' : undefined;
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <FormField label="Display name" helperText="Shown in activity feeds." error={error} required>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type 1–2 chars to test error…" />
      </FormField>
    </div>
  );
}

function ValidationMessagePreview() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <ValidationMessage tone="danger">This handle is already taken.</ValidationMessage>
      <ValidationMessage tone="success">Handle is available.</ValidationMessage>
      <ValidationMessage tone="warning">Caps lock appears to be enabled.</ValidationMessage>
    </div>
  );
}

function TextFieldPreview() {
  const [v, setV] = React.useState('Kinetic Interface');
  return (
    <div style={{ width: 'min(360px, 100%)' }}>
      <TextField label="Title" value={v} onChange={(e) => setV(e.target.value)} helperText="Visible on the public gallery." />
    </div>
  );
}

function SearchFieldPreview() {
  const [q, setQ] = React.useState('');
  return (
    <div style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <SearchField value={q} onChange={(e) => setQ(e.target.value)} onSearch={setQ} placeholder="Search components…" />
      <PreviewNote>{q ? `Filtering for "${q}"` : 'Type to see clear button'}</PreviewNote>
    </div>
  );
}

function InputGroupPreview() {
  return (
    <div style={{ width: 'min(380px, 100%)' }}>
      <InputGroup leading="https://" trailing=".mercury.ui" defaultValue="studio" aria-label="Subdomain" />
    </div>
  );
}

function PINInputPreview() {
  const [pin, setPin] = React.useState('19');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <PINInput length={4} value={pin} onValueChange={setPin} />
      <PreviewNote>PIN length: {pin.length}/4</PreviewNote>
    </div>
  );
}

function CheckboxGroupPreview() {
  const [vals, setVals] = React.useState(['motion', 'tokens']);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <CheckboxGroup
        value={vals}
        onValueChange={setVals}
        options={[
          { value: 'motion', label: 'Spring motion' },
          { value: 'tokens', label: 'Cool neutrals' },
          { value: 'sound', label: 'Tactile sound' },
        ]}
      />
      <PreviewNote>Selected: {vals.join(', ') || 'none'}</PreviewNote>
    </div>
  );
}

function TogglePreview() {
  const [pressed, setPressed] = React.useState(true);
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <Toggle pressed={pressed} onPressedChange={setPressed}>
        {PREVIEW_ICONS.bookmark}
        <span>{pressed ? 'Pinned' : 'Pin'}</span>
      </Toggle>
      <Toggle defaultPressed={false}>Mute</Toggle>
    </div>
  );
}

function ToggleGroupPreview() {
  const [fmt, setFmt] = React.useState(['bold']);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <ToggleGroup
        multiple
        value={fmt}
        onValueChange={setFmt}
        items={[
          { value: 'bold', label: 'B', 'aria-label': 'Bold' },
          { value: 'italic', label: 'I', 'aria-label': 'Italic' },
          { value: 'underline', label: 'U', 'aria-label': 'Underline' },
        ]}
      />
      <PreviewNote>Active: {fmt.join(', ') || 'none'}</PreviewNote>
    </div>
  );
}

function RangeSliderPreview() {
  const [range, setRange] = React.useState<[number, number]>([24, 76]);
  return (
    <div style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <RangeSlider value={range} onValueChange={setRange} min={0} max={100} label="Price window" />
      <PreviewNote>${range[0]} – ${range[1]}</PreviewNote>
    </div>
  );
}

function EditableTextPreview() {
  const [text, setText] = React.useState('Click to rename sprint');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
      <EditableText value={text} onValueChange={setText} />
      <PreviewNote>Current: {text}</PreviewNote>
    </div>
  );
}

export const ACTIONS_AND_FORMS_PREVIEWS: PreviewRegistry = {
  Button: () => <ButtonPreview />,
  IconButton: () => <IconButtonPreview />,
  ButtonGroup: () => <ButtonGroupPreview />,
  SplitButton: () => <SplitButtonPreview />,
  Switch: () => <SwitchPreview />,
  Reactions: () => <ReactionsPreview />,
  Input: () => <InputPreview />,
  Field: () => <FieldPreview />,
  Textarea: () => <TextareaPreview />,
  TextArea: () => <TextareaPreview />,
  PasswordField: () => <PasswordFieldPreview />,
  PasswordInput: () => <PasswordFieldPreview />,
  NumberField: () => <NumberFieldPreview />,
  NumberInput: () => <NumberFieldPreview />,
  OTPField: () => <OTPFieldPreview />,
  OTPInput: () => <OTPFieldPreview />,
  Form: () => <FormPreview />,
  Fieldset: () => <FieldsetPreview />,
  Checkbox: () => <CheckboxPreview />,
  RadioGroup: () => <RadioGroupPreview />,
  Slider: () => <SliderPreview />,
  FormField: () => <FormFieldPreview />,
  ValidationMessage: () => <ValidationMessagePreview />,
  TextField: () => <TextFieldPreview />,
  SearchField: () => <SearchFieldPreview />,
  InputGroup: () => <InputGroupPreview />,
  PINInput: () => <PINInputPreview />,
  CheckboxGroup: () => <CheckboxGroupPreview />,
  Toggle: () => <TogglePreview />,
  ToggleGroup: () => <ToggleGroupPreview />,
  RangeSlider: () => <RangeSliderPreview />,
  EditableText: () => <EditableTextPreview />,
};
