import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  CarouselGallery,
  Chip,
  Dock,
  DonutChart,
  FilmstripGallery,
  LineChart,
  BarChart,
  EmptyState,
  ListRow,
  MotionProvider,
  PasswordField,
  Popover,
  SegmentedControl,
  Slider,
  Switch,
  SwipeDeck,
  MasonryGallery,
  Textarea,
  ThemeProvider,
  ThemeToggle,
  useTheme,
} from '@mercuryui/ui';

export function MorphCase() {
  const trigger = useRef<HTMLButtonElement>(null);
  const actions = useRef<{ close(): void; unmount(): void } | null>(null);
  return <>
    <button onClick={() => {
      flushSync(() => trigger.current!.click());
      flushSync(() => actions.current!.close());
    }}>Open and immediately close</button>
    <Popover.Root actionsRef={actions}>
      <Popover.Trigger ref={trigger}>Open details</Popover.Trigger>
      <Popover.Portal><Popover.Positioner><Popover.Popup data-testid="popup">
        <Popover.Title>Details</Popover.Title><Popover.Close>Dismiss</Popover.Close>
      </Popover.Popup></Popover.Positioner></Popover.Portal>
    </Popover.Root>
  </>;
}

export function ControlCase() {
  const [submitted, setSubmitted] = useState(false);
  const [removed, setRemoved] = useState('none');
  const [comboSelected, setComboSelected] = useState(false);
  return <>
    <form onSubmit={e => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      setSubmitted(data.get('existing') === 'example' && data.get('replacement') === 'replacement');
    }}>
      <PasswordField aria-label="Current password" name="existing" required autoComplete="current-password" />
      <PasswordField aria-label="New password" name="replacement" required autoComplete="new-password" />
      <button>Submit</button>
    </form>
    <output data-testid="submitted">{String(submitted)}</output>
    <Chip disabled onRemove={() => setRemoved('locked')}>Locked</Chip>
    <Chip onRemove={() => setRemoved('design')} aria-label="Remove design tag"><b>Design</b></Chip>
    <Chip
      selected={comboSelected}
      onClick={() => setComboSelected(v => !v)}
      onRemove={() => setRemoved('combo')}
    >
      Combo
    </Chip>
    <output data-testid="combo-selected">{String(comboSelected)}</output>
    <output data-testid="removed">{removed}</output>
  </>;
}

export function ChartCase() {
  const data = [-10, 0, 10].map((value, i) => ({ label: `Point ${i}`, value }));
  const donut = [
    { id: 'one', label: 'One', value: 2 },
    { id: 'two', label: 'Two', value: 3 },
  ];
  return <><BarChart data={data} /><LineChart data={data} /><DonutChart data={donut} /></>;
}

export function ChartEdgeCase() {
  return (
    <>
      <BarChart data={[{ label: 'Same', value: 1 }, { label: 'Same', value: 2 }]} />
      <LineChart
        showAxes
        aria-label="Uneven line chart"
        formatValue={(v) => `${v}%`}
        series={[
          { id: 'a', label: 'Alpha', data: [{ label: 'X', value: 1 }, { label: 'Y', value: 2 }] },
          { id: 'b', label: 'Beta', data: [{ label: 'Y', value: 3 }, { label: 'Z', value: 4 }] },
        ]}
      />
      <DonutChart
        data={[
          { id: 'a', label: 'Zero A', value: 0 },
          { id: 'b', label: 'Zero B', value: 0 },
        ]}
      />
    </>
  );
}

export function RadiogroupCase() {
  const [segment, setSegment] = useState('day');
  const [dock, setDock] = useState('one');
  return (
    <>
      <SegmentedControl
        aria-label="Range"
        value={segment}
        onValueChange={setSegment}
        options={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
        ]}
      />
      <output data-testid="segment">{segment}</output>
      <Dock.Root value={dock} onValueChange={setDock}>
        <Dock.List aria-label="Sections">
          <Dock.Item value="one">One</Dock.Item>
          <Dock.Item value="two" disabled>Two</Dock.Item>
          <Dock.Item value="three">Three</Dock.Item>
        </Dock.List>
      </Dock.Root>
      <output data-testid="dock">{dock}</output>
      <Dock.Root value="two">
        <Dock.List aria-label="Fallback dock">
          <Dock.Item value="one">First</Dock.Item>
          <Dock.Item value="two" disabled>Disabled Active</Dock.Item>
        </Dock.List>
      </Dock.Root>
    </>
  );
}

export function FormCase() {
  const [rowClicked, setRowClicked] = useState(false);
  return (
    <>
      <Textarea aria-label="Notes" autoGrow rows={1} />
      <Slider defaultValue={[20, 80]} aria-label="Range" />
      <ListRow
        title="Settings"
        subtitle="Enabled row"
        aria-label="Settings row"
        onClick={() => setRowClicked(true)}
      />
      <ListRow title="Locked" subtitle="Disabled row" aria-label="Locked row" disabled onClick={() => setRowClicked(false)} />
      <output data-testid="row-clicked">{String(rowClicked)}</output>
      <EmptyState headingLevel={2} title="Nothing here" description="Create the first item." />
    </>
  );
}

export function MotionCase() {
  return (
    <>
      <MotionProvider>
        <Switch aria-label="Motion switch" />
      </MotionProvider>
      <MotionProvider mode="reduced">
        <SegmentedControl
          aria-label="Reduced range"
          options={[
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ]}
        />
      </MotionProvider>
      <MotionProvider mode="plain">
        <MotionProvider mode="system">
          <Switch aria-label="Nested system switch" />
        </MotionProvider>
      </MotionProvider>
    </>
  );
}

function ThemeReadout() {
  const { theme, resolvedTheme } = useTheme();
  return (
    <>
      <ThemeToggle />
      <output data-testid="theme-state">{theme}:{resolvedTheme}</output>
    </>
  );
}

export function ThemeCase() {
  return (
    <ThemeProvider>
      <ThemeReadout />
    </ThemeProvider>
  );
}

export function EmptyGalleryCase() {
  return (
    <>
      <CarouselGallery images={[]} />
      <FilmstripGallery images={[]} />
      <MasonryGallery images={[]} />
      <SwipeDeck images={[]} />
    </>
  );
}
