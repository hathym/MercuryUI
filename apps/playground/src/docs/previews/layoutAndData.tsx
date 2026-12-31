import * as React from 'react';
import {
  AreaChart,
  AspectRatio,
  Avatar,
  AvatarGroup,
  Badge,
  BarChart,
  Button,
  CalendarHeatmap,
  Card,
  CHART_PALETTE,
  ChartLegend,
  ChartTooltip,
  Chip,
  CircularProgress,
  Container,
  DataTable,
  DescriptionList,
  Divider,
  DonutChart,
  Gauge,
  Grid,
  Heading,
  Heatmap,
  Icon,
  LineChart,
  Link,
  ListGroup,
  ListRow,
  MERCURY_MARK_PATH,
  MercuryMark,
  Sparkline,
  Spinner,
  Stack,
  StatCard,
  StatusDot,
  Surface,
  SwipeableListItem,
  Tag,
  Text,
  Timeline,
  TreeView,
  VirtualizedList,
  VisuallyHidden,
  type DataColumn,
} from '@mercuryui/ui';
import { PREVIEW_ICONS, PreviewNote, type PreviewRegistry } from './shared';

const SERIES = [
  { label: 'Mon', value: 1240 },
  { label: 'Tue', value: 1860 },
  { label: 'Wed', value: 1620 },
  { label: 'Thu', value: 2490 },
  { label: 'Fri', value: 2180 },
  { label: 'Sat', value: 2680 },
];

const DONUT_DATA = [
  { id: 'design', label: 'Design', value: 42, color: '#65EFBD' },
  { id: 'motion', label: 'Motion', value: 31, color: '#FFE58F' },
  { id: 'a11y', label: 'A11y', value: 27, color: '#B8B8FF' },
];

interface TableRow {
  id: string;
  component: string;
  category: string;
  gzip: string;
}

const TABLE_ROWS: TableRow[] = [
  { id: '1', component: 'Button', category: 'Actions', gzip: '5.8 kB' },
  { id: '2', component: 'SegmentedControl', category: 'Navigation', gzip: '2.9 kB' },
  { id: '3', component: 'DynamicIsland', category: 'Signature', gzip: '4.1 kB' },
  { id: '4', component: 'DonutChart', category: 'Data', gzip: '1.9 kB' },
];

const TABLE_COLS: DataColumn<TableRow>[] = [
  { key: 'component', header: 'Component', sortable: true },
  { key: 'category', header: 'Category', sortable: true },
  { key: 'gzip', header: 'Gzip', align: 'end', sortable: true },
];

const VIRTUAL_ITEMS = Array.from({ length: 400 }, (_, i) => ({
  id: i + 1,
  label: `Event log #${String(i + 1).padStart(4, '0')}`,
}));

function ChipPreview() {
  const [selected, setSelected] = React.useState(true);
  const [tags, setTags] = React.useState(['Liquid', 'Spring', 'Ink']);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <Chip selected={selected} onClick={() => setSelected((v) => !v)}>
        Selectable
      </Chip>
      {tags.map((t) => (
        <Chip key={t} onRemove={() => setTags((prev) => prev.filter((x) => x !== t))}>
          {t}
        </Chip>
      ))}
      {tags.length < 3 && (
        <Button size="sm" variant="ghost" onClick={() => setTags(['Liquid', 'Spring', 'Ink'])}>
          Reset chips
        </Button>
      )}
    </div>
  );
}

function CircularProgressPreview() {
  const [pct, setPct] = React.useState(72);
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <CircularProgress value={pct} size={56} showValue />
      <Button size="sm" variant="neutral" onClick={() => setPct((v) => (v >= 96 ? 24 : Math.min(100, v + 16)))}>
        Advance
      </Button>
    </div>
  );
}

function SwipeableListItemPreview() {
  const [status, setStatus] = React.useState('Swipe left or click the action');
  return (
    <div style={{ width: 'min(420px, 100%)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <SwipeableListItem
        title="Design tokens PR #42"
        subtitle="Ready for merge · 11 budgets passing"
        actionLabel="Archive"
        onAction={() => setStatus('Archived PR #42')}
      />
      <PreviewNote>{status}</PreviewNote>
    </div>
  );
}

function TreeViewPreview() {
  const [picked, setPicked] = React.useState('tokens.css');
  return (
    <div style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <TreeView
        selectedId={picked}
        onSelect={(node) => setPicked(node.id)}
        nodes={[
          {
            id: 'packages',
            label: 'packages/ui',
            children: [
              { id: 'tokens.css', label: 'tokens.css' },
              { id: 'DynamicIsland.tsx', label: 'DynamicIsland.tsx' },
            ],
          },
          {
            id: 'apps',
            label: 'apps/playground',
            children: [{ id: 'DocsSection.tsx', label: 'DocsSection.tsx' }],
          },
        ]}
      />
      <PreviewNote>Selected: {picked}</PreviewNote>
    </div>
  );
}

function GaugePreview() {
  const [val, setVal] = React.useState(78);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center' }}>
      <Gauge value={val} label="Frame budget" unit="fps" max={120} />
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="sm" variant="neutral" onClick={() => setVal(60)}>60</Button>
        <Button size="sm" variant="neutral" onClick={() => setVal(96)}>96</Button>
        <Button size="sm" variant="neutral" onClick={() => setVal(120)}>120</Button>
      </div>
    </div>
  );
}

export const LAYOUT_AND_DATA_PREVIEWS: PreviewRegistry = {
  Avatar: () => (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <Avatar name="Ada Lovelace" size="sm" />
      <Avatar name="Mercury Studio" size="md" />
      <Avatar name="Grace Hopper" size="lg" />
    </div>
  ),
  AvatarGroup: () => (
    <AvatarGroup max={3}>
      <Avatar name="Ada Lovelace" />
      <Avatar name="Grace Hopper" />
      <Avatar name="Alan Turing" />
      <Avatar name="Margaret Hamilton" />
    </AvatarGroup>
  ),
  Badge: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Badge tone="accent">New</Badge>
      <Badge tone="success">Passing</Badge>
      <Badge tone="warning">Beta</Badge>
      <Badge tone="danger">Breaking</Badge>
      <Badge tone="neutral">v0.3.0</Badge>
    </div>
  ),
  Chip: () => <ChipPreview />,
  Text: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Text size="md">Primary body copy with cool neutral contrast.</Text>
      <Text size="sm" tone="muted">Secondary muted caption text.</Text>
    </div>
  ),
  Heading: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Heading level={2} size="display">Display Heading</Heading>
      <Heading level={3} size="title">Section Subheading</Heading>
    </div>
  ),
  Link: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Link href="#docs/theming-and-expression">Theming guide</Link>
      <Link href="#docs/motion-and-sound" variant="subtle">Motion &amp; sound</Link>
    </div>
  ),
  Icon: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Icon size="sm">{PREVIEW_ICONS.spark}</Icon>
      <Icon size="md">{PREVIEW_ICONS.heart}</Icon>
      <Icon size="lg">{PREVIEW_ICONS.star}</Icon>
    </div>
  ),
  VisuallyHidden: () => (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <Button size="sm" variant="neutral">
        {PREVIEW_ICONS.search}
        <VisuallyHidden>Search documentation</VisuallyHidden>
      </Button>
      <PreviewNote>Screen-reader label hidden visually inside the button.</PreviewNote>
    </div>
  ),
  Divider: () => (
    <div style={{ width: 'min(360px, 100%)', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Text size="sm">Above divider</Text>
      <Divider />
      <Text size="sm">Below divider</Text>
    </div>
  ),
  StatusDot: () => (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
      <StatusDot tone="success" label="Online" />
      <StatusDot tone="accent" />
      <StatusDot tone="warning" />
      <StatusDot tone="danger" />
    </div>
  ),
  Tag: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Tag tone="accent">Mint</Tag>
      <Tag tone="success">WCAG AA+</Tag>
      <Tag tone="neutral">Base UI</Tag>
    </div>
  ),
  Spinner: () => (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
  CircularProgress: () => <CircularProgressPreview />,
  RadialProgress: () => <CircularProgressPreview />,
  MercuryMark: () => (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
      <MercuryMark size={24} />
      <MercuryMark size={36} />
      <MercuryMark size={48} />
    </div>
  ),
  MERCURY_MARK_PATH: () => (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
      <svg viewBox="0 0 32 32" width="36" height="36" fill="currentColor" aria-hidden="true">
        <path d={MERCURY_MARK_PATH} />
      </svg>
      <PreviewNote>SVG path constant ({MERCURY_MARK_PATH.length} chars)</PreviewNote>
    </div>
  ),
  Surface: () => (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Surface tone="surface" padding={16}><Text size="sm">Surface</Text></Surface>
      <Surface tone="butter" padding={16}><Text size="sm">Butter</Text></Surface>
      <Surface tone="periwinkle" padding={16}><Text size="sm">Periwinkle</Text></Surface>
      <Surface tone="ink" padding={16}><Text size="sm">Ink</Text></Surface>
    </div>
  ),
  Card: () => (
    <Card.Root style={{ width: 'min(340px, 100%)' }}>
      <Card.Header>
        <Card.Title>Spatial Surface</Card.Title>
        <Card.Description>Flat color-blocking with clean elevation.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Text size="sm" tone="muted">Cards automatically adapt nested control contrast.</Text>
      </Card.Body>
      <Card.Footer>
        <Button size="sm" variant="accent">Inspect</Button>
      </Card.Footer>
    </Card.Root>
  ),
  Stack: () => (
    <Stack direction="row" gap={10} align="center">
      <Badge tone="accent">One</Badge>
      <Badge tone="neutral">Two</Badge>
      <Badge tone="neutral">Three</Badge>
    </Stack>
  ),
  Grid: () => (
    <Grid columns={3} gap={10} style={{ width: 'min(360px, 100%)' }}>
      <Surface tone="butter" padding={12}><Text size="sm">A</Text></Surface>
      <Surface tone="pistachio" padding={12}><Text size="sm">B</Text></Surface>
      <Surface tone="sky" padding={12}><Text size="sm">C</Text></Surface>
    </Grid>
  ),
  Container: () => (
    <Container size="sm">
      <Surface tone="subtle" padding={14}>
        <Text size="sm">Centered responsive Container (size=&quot;sm&quot;)</Text>
      </Surface>
    </Container>
  ),
  AspectRatio: () => (
    <div style={{ width: 'min(260px, 100%)' }}>
      <AspectRatio ratio={16 / 9}>
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: 'var(--mx-radius-lg)',
            background: 'linear-gradient(135deg, var(--mx-palette-periwinkle), var(--mx-palette-mint, #65EFBD))',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--mx-palette-ink)',
            fontWeight: 700,
          }}
        >
          16 : 9
        </div>
      </AspectRatio>
    </div>
  ),
  ListGroup: () => (
    <ListGroup style={{ width: 'min(380px, 100%)' }}>
      <ListRow title="Motion mode" subtitle="System (Liquid)" />
      <ListRow title="Accent preset" subtitle="Mint" />
      <ListRow title="Touch density" subtitle="Default (48px)" />
    </ListGroup>
  ),
  ListRow: () => (
    <ListGroup style={{ width: 'min(380px, 100%)' }}>
      <ListRow title="Interactive ListRow" subtitle="Tap or focus with keyboard" onClick={() => {}} />
    </ListGroup>
  ),
  ListItem: () => (
    <ListGroup style={{ width: 'min(380px, 100%)' }}>
      <ListRow title="ListItem alias" subtitle="Direct alias of ListRow" onClick={() => {}} />
    </ListGroup>
  ),
  LineChart: () => (
    <div style={{ width: 'min(480px, 100%)' }}>
      <LineChart data={SERIES} height={180} />
    </div>
  ),
  AreaChart: () => (
    <div style={{ width: 'min(480px, 100%)' }}>
      <AreaChart data={SERIES} height={180} />
    </div>
  ),
  BarChart: () => (
    <div style={{ width: 'min(480px, 100%)' }}>
      <BarChart data={SERIES} height={180} />
    </div>
  ),
  DonutChart: () => <DonutChart data={DONUT_DATA} size={180} />,
  Sparkline: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <Sparkline data={[14, 19, 17, 25, 23, 31, 36]} width={140} height={36} />
      <PreviewNote>+24.8% 7d</PreviewNote>
    </div>
  ),
  CHART_PALETTE: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {CHART_PALETTE.map((color, idx) => (
        <div
          key={idx}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 10px',
            borderRadius: 'var(--mx-radius-pill)',
            background: 'var(--mx-color-surface)',
            fontSize: 12,
            fontFamily: 'var(--mx-font-mono)',
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 99, background: color }} />
          chart-{idx + 1}
        </div>
      ))}
    </div>
  ),
  DataTable: () => (
    <div style={{ width: '100%' }}>
      <DataTable data={TABLE_ROWS} columns={TABLE_COLS} />
    </div>
  ),
  SortableTable: () => (
    <div style={{ width: '100%' }}>
      <DataTable data={TABLE_ROWS} columns={TABLE_COLS} />
    </div>
  ),
  VirtualizedList: () => (
    <div style={{ width: 'min(420px, 100%)' }}>
      <VirtualizedList
        items={VIRTUAL_ITEMS}
        itemHeight={40}
        height={180}
        renderItem={(item) => (
          <div style={{ padding: '0 14px', height: 40, display: 'flex', alignItems: 'center', fontSize: 13.5 }}>
            {item.label}
          </div>
        )}
      />
    </div>
  ),
  SwipeableListItem: () => <SwipeableListItemPreview />,
  Timeline: () => (
    <Timeline
      items={[
        { id: '1', title: 'Tokens updated', description: 'Cool neutrals & mint default', time: 'Just now', tone: 'accent' },
        { id: '2', title: 'DynamicIsland rebuilt', description: 'SVG bridge & drag physics', time: '12m ago', tone: 'success' },
      ]}
    />
  ),
  ActivityFeed: () => (
    <Timeline
      items={[
        { id: '1', title: 'v0.3.0 published', description: 'All 237 exports verified', time: '5m ago', tone: 'success' },
        { id: '2', title: 'Docs reworked', description: 'Inline live previews on every page', time: 'Now', tone: 'accent' },
      ]}
    />
  ),
  TreeView: () => <TreeViewPreview />,
  DescriptionList: () => (
    <div style={{ width: 'min(380px, 100%)' }}>
      <DescriptionList
        items={[
          { term: 'Package', detail: '@mercuryui/ui' },
          { term: 'Version', detail: '0.3.0' },
          { term: 'License', detail: 'Apache-2.0' },
        ]}
      />
    </div>
  ),
  StatCard: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <StatCard label="Monthly Active" value="48.9k" delta="+14.2%" deltaTone="success" />
      <StatCard label="Avg Morph" value="11.4ms" delta="60fps" deltaTone="accent" />
    </div>
  ),
  Gauge: () => <GaugePreview />,
  Heatmap: () => (
    <div style={{ width: 'min(320px, 100%)' }}>
      <Heatmap values={[1, 3, 2, 4, 0, 2, 4, 3, 1, 2, 4, 4, 2, 1, 3, 2, 0, 1, 3, 4, 2]} columns={7} />
    </div>
  ),
  CalendarHeatmap: () => (
    <div style={{ width: 'min(480px, 100%)' }}>
      <CalendarHeatmap values={[0, 2, 4, 3, 1, 2, 4, 3, 2, 4, 1, 0, 3, 4, 2, 3, 1, 4, 2, 3, 1, 0, 2, 4, 3, 2, 1, 4]} />
    </div>
  ),
  ChartLegend: () => (
    <ChartLegend
      items={DONUT_DATA.map((d) => ({ label: d.label, color: d.color, value: `${d.value}%` }))}
    />
  ),
  ChartTooltip: () => (
    <ChartTooltip
      title="Thursday"
      items={[
        { label: 'Sessions', value: '2,490', color: '#65EFBD' },
        { label: 'Retained', value: '1,460', color: '#B8B8FF' },
      ]}
    />
  ),
};
