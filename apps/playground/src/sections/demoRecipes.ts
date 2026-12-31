export interface DemoRecipe {
  imports: string;
  example: string;
  note: string;
  reactImports?: string;
  state?: string;
}

export const DEMO_RECIPES = {
  'sec-sig-actions': {
    imports: 'Button, LiquidButton, MorphingPopover',
    example: `<>
  <LiquidButton status="idle">Publish release</LiquidButton>
  <MorphingPopover trigger={<Button>Release notes</Button>} title="Release notes">
    <p>Review the changes before publishing.</p>
  </MorphingPopover>
</>`,
    note: 'Drive the button status from the operation. Wrap a compact disclosure in MorphingPopover to keep its origin visible.',
  },
  'sec-sig-tabs': {
    imports: 'LiquidTabs',
    example: `<LiquidTabs
  aria-label="Workspace sections"
  defaultValue="overview"
  options={[
    { value: 'overview', label: 'Overview' },
    { value: 'motion', label: 'Motion' },
  ]}
/>`,
    note: 'Use the animated indicator for a short set of peer views. Provide a label that names the set.',
  },
  'sec-sig-metrics': {
    imports: 'AnimatedNumber',
    example: '<AnimatedNumber value={14280} />',
    note: 'When the value changes, the number interpolates between values. Add units or context beside the readout.',
  },
  'sec-sig-controls': {
    imports: 'ElasticSwitch, LiquidSlider',
    reactImports: 'useState',
    state: 'const [enabled, setEnabled] = useState(true);\nconst [intensity, setIntensity] = useState(68);',
    example: `<>
  <ElasticSwitch checked={enabled} onCheckedChange={setEnabled} aria-label="Boost" />
  <LiquidSlider value={intensity} onValueChange={setIntensity} aria-label="Intensity" />
</>`,
    note: 'Name both controls. Keep the final switch value and slider position tied to application state.',
  },
  'sec-sig-expand': {
    imports: 'ExpandableCard',
    example: `<ExpandableCard title="Release 4.2" subtitle="Design notes" preview={<p>Read the release notes</p>}>
  <p>This release introduces the new surface tokens.</p>
</ExpandableCard>`,
    note: 'Give the collapsed card a recognizable preview and a title that still makes sense in the expanded dialog.',
  },
  'sec-sig-sheets': {
    imports: 'Button, FluidBottomSheet',
    reactImports: 'useState',
    state: 'const [open, setOpen] = useState(false);',
    example: `<>
  <Button onClick={() => setOpen(true)}>Open filters</Button>
  <FluidBottomSheet open={open} onOpenChange={setOpen} title="Filters">
    <p>Choose the filters for this view.</p>
  </FluidBottomSheet>
</>`,
    note: 'Keep the sheet open state in sync with dismissal. Use a short title so the sheet has clear context.',
  },
  'sec-sig-toasts': {
    imports: 'SmartToastStack, type SmartToastItem',
    reactImports: 'useState',
    state: `const [items, setItems] = useState<SmartToastItem[]>([
  { id: 'release', title: 'Release published', tone: 'success', progress: 100 },
]);`,
    example: `<SmartToastStack
  items={items}
  onDismiss={(id) => setItems((current) => current.filter((item) => item.id !== id))}
/>`,
    note: 'Use stable IDs so dismissing one notification leaves the other items in place.',
  },
  'sec-core-buttons': {
    imports: 'Button, IconButton',
    example: `<>
  <Button variant="primary">Save changes</Button>
  <IconButton aria-label="Add item"><span aria-hidden="true">+</span></IconButton>
</>`,
    note: 'Use a visible verb for the main action and an accessible name for icon-only controls.',
  },
  'sec-core-type': {
    imports: 'Heading, Text',
    example: `<>
  <Heading level={2} size="title">Workspace settings</Heading>
  <Text tone="muted">Manage identity and preferences.</Text>
</>`,
    note: 'Choose heading level from the page outline and size from the visual hierarchy.',
  },
  'sec-core-identity': {
    imports: 'Avatar, AvatarGroup, Badge',
    example: `<>
  <Badge tone="success" dot>Synced</Badge>
  <AvatarGroup max={2}>
    <Avatar name="Alex Rivera" />
    <Avatar name="Samira Chen" />
  </AvatarGroup>
</>`,
    note: 'Give statuses visible text and avatars names. Use max to control how many avatars fit.',
  },
  'sec-core-surfaces': {
    imports: 'Meter, Progress, Skeleton',
    example: `<>
  <Progress value={68} aria-label="Upload progress" />
  <Meter value={82} aria-label="Storage used" />
  <Skeleton style={{ width: 120, height: 16 }} />
</>`,
    note: 'Use Progress for an operation and Meter for a measurement. Match skeleton dimensions to the content they replace.',
  },
  'demo-popover': {
    imports: 'Button, Popover',
    example: `<Popover.Root>
  <Popover.Trigger render={<Button>Actions</Button>} />
  <Popover.Portal>
    <Popover.Positioner sideOffset={14}>
      <Popover.Popup>
        <Popover.Title>Field notes</Popover.Title>
        <Popover.Description>Review the notes before continuing.</Popover.Description>
        <Popover.Close>Done</Popover.Close>
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
</Popover.Root>`,
    note: 'Open with Enter or Space and dismiss with Escape or Done. Positioner aligns the popup to its trigger, while the portal keeps it clear of clipped containers.',
  },
  'sec-pop-selects': {
    imports: 'Select',
    example: `<Select.Root defaultValue="studio" items={[{ value: 'studio', label: 'Studio' }, { value: 'field', label: 'Field' }]}>
  <Select.Trigger aria-label="Preset"><Select.Value /><Select.Icon /></Select.Trigger>
  <Select.Portal>
    <Select.Positioner>
      <Select.Popup>
        <Select.List>
          <Select.Item value="studio"><Select.ItemText>Studio</Select.ItemText></Select.Item>
          <Select.Item value="field"><Select.ItemText>Field</Select.ItemText></Select.Item>
        </Select.List>
      </Select.Popup>
    </Select.Positioner>
  </Select.Portal>
</Select.Root>`,
    note: 'Use Select when users know the choices. A Combobox is useful when they need to filter a longer list.',
  },
  'sec-pop-menus': {
    imports: 'Button, Menu',
    example: `<Menu.Root>
  <Menu.Trigger render={<Button>Actions</Button>} />
  <Menu.Portal>
    <Menu.Positioner>
      <Menu.Popup>
        <Menu.Item onClick={() => alert('Archived')}>Archive</Menu.Item>
      </Menu.Popup>
    </Menu.Positioner>
  </Menu.Portal>
</Menu.Root>`,
    note: 'Use a menu for actions. Attach behavior to each menu item so mouse, touch, and keyboard activate the same action.',
  },
  'sec-pop-dialogs': {
    imports: 'Button, Dialog',
    example: `<Dialog.Root>
  <Dialog.Trigger render={<Button>Edit workspace</Button>} />
  <Dialog.Portal>
    <Dialog.Backdrop />
    <Dialog.Popup>
      <Dialog.Title>Edit workspace</Dialog.Title>
      <Dialog.Description>Update the workspace settings.</Dialog.Description>
      <Dialog.Actions><Dialog.Close>Done</Dialog.Close></Dialog.Actions>
    </Dialog.Popup>
  </Dialog.Portal>
</Dialog.Root>`,
    note: 'Give the dialog a title and an explicit close action. The default dialog adapts to a sheet on phones.',
  },
  'sec-form-selection': {
    imports: 'SegmentedControl, Switch',
    example: `<>
  <SegmentedControl aria-label="Period" defaultValue="week" options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
  ]} />
  <Switch aria-label="Enable alerts" defaultChecked />
</>`,
    note: 'Use segments for one choice in a small set and a switch for an independent on/off setting.',
  },
  'sec-form-text': {
    imports: 'TextField, Textarea',
    example: `<>
  <TextField label="Project name" helperText="Shown in your workspace." clearable />
  <Textarea aria-label="Notes" placeholder="Add context" />
</>`,
    note: 'Name inputs independently of placeholder text and put help or validation next to the relevant field.',
  },
  'sec-form-rich': {
    imports: 'MultiSelect, TagInput',
    reactImports: 'useState',
    state: "const [selected, setSelected] = useState<string[]>([]);\nconst [tags, setTags] = useState(['Design']);",
    example: `<>
  <MultiSelect value={selected} onValueChange={setSelected} options={[
    { value: 'tokens', label: 'Tokens' },
    { value: 'motion', label: 'Motion' },
  ]} />
  <TagInput value={tags} onValueChange={setTags} />
</>`,
    note: 'Use MultiSelect for a predefined set and TagInput when people need to create their own entries.',
  },
  'sec-form-choices': {
    imports: 'RangeSlider, Slider',
    example: `<>
  <Slider label="Intensity" defaultValue={60} />
  <RangeSlider label="Budget range" defaultValue={[25, 75]} formatValue={(value) => value + 'k'} />
</>`,
    note: 'Give sliders a label and format values with the units users need to interpret them.',
  },
  'sec-form-pickers': {
    imports: 'DatePicker',
    reactImports: 'useState',
    state: 'const [date, setDate] = useState<Date | null>(null);',
    example: '<DatePicker value={date} onValueChange={setDate} />',
    note: 'Keep the selected date in app state and validate any booking or scheduling limits before saving.',
  },
  'sec-nav-tabs': {
    imports: 'Tabs',
    example: `<Tabs.Root defaultValue="design">
  <Tabs.List aria-label="Documentation">
    <Tabs.Tab value="design">Design</Tabs.Tab>
    <Tabs.Tab value="motion">Motion</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="design">Design tokens and surfaces.</Tabs.Panel>
  <Tabs.Panel value="motion">Spring behavior and reduced motion.</Tabs.Panel>
</Tabs.Root>`,
    note: 'Match each tab to a panel with the same value. Arrow keys move focus within the tab list.',
  },
  'sec-nav-wayfinding': {
    imports: 'Breadcrumbs, Pagination',
    reactImports: 'useState',
    state: 'const [page, setPage] = useState(1);',
    example: `<>
  <Breadcrumbs items={[{ label: 'Workspace', href: '/' }, { label: 'Projects' }]} />
  <Pagination page={page} totalPages={9} onPageChange={setPage} />
</>`,
    note: 'Use breadcrumbs to show hierarchy and pagination to change position within a collection.',
  },
  'sec-fb-toast': {
    imports: 'Button, Toaster, toast',
    example: `<>
  <Toaster position="top-center" />
  <Button onClick={() => toast.success('Saved changes')}>Save</Button>
  <Button onClick={() => toast.promise(save(), { loading: 'Saving…', success: 'Saved', error: 'Failed' })}>
    Run promise
  </Button>
</>`,
    note: 'One pill morphs in place across status changes, progress updates, and synchronous action patches. Press Alt+T to focus or Esc to dismiss.',
  },
  'sec-fb-alerts': {
    imports: 'Alert, Banner',
    example: `<>
  <Banner tone="accent">Maintenance begins tonight.</Banner>
  <Alert tone="warning" title="Approaching quota" description="Review your storage usage." />
</>`,
    note: 'Name the condition in words and include the action or consequence when it helps.',
  },
  'sec-fb-notif': {
    imports: 'NotificationCenter, type NotificationItem',
    reactImports: 'useState',
    state: `const [items, setItems] = useState<NotificationItem[]>([
  { id: 'release', title: 'Release published', time: 'Just now' },
]);`,
    example: `<NotificationCenter
  items={items}
  onMarkAllRead={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}
  onItemClick={(id) => setItems((current) => current.map((item) => item.id === id ? { ...item, read: true } : item))}
 />`,
    note: 'Keep read state in the app so opening the same inbox again preserves changes.',
  },
  'sec-fb-states': {
    imports: 'Button, EmptyState, LoadingOverlay',
    reactImports: 'useState',
    state: 'const [loading, setLoading] = useState(false);',
    example: `<>
  <Button onClick={() => setLoading(!loading)}>{loading ? 'Stop loading' : 'Simulate load'}</Button>
  <LoadingOverlay loading={loading} label="Loading projects">
    <EmptyState title="No projects" description="New projects will appear here." />
  </LoadingOverlay>
</>`,
    note: 'Label loading regions and use empty states to explain what belongs in the region.',
  },
  'sec-data-stats': {
    imports: 'StatCard',
    example: '<StatCard label="Active sessions" value="142" delta="+18%" sparkline={[30, 50, 42, 142]} />',
    note: 'Put the metric name and its current value in text. The sparkline can provide additional context.',
  },
  'sec-data-charts': {
    imports: 'BarChart, DonutChart, LineChart',
    state: "const data = [{ label: 'Mon', value: 42 }, { label: 'Tue', value: 68 }];",
    example: `<>
  <LineChart series={[{ id: 'visits', label: 'Visits', data }]} />
  <BarChart data={data} />
  <DonutChart centerLabel="Visits" data={data.map((point) => ({ ...point, id: point.label }))} />
</>`,
    note: 'Give data points meaningful labels. Use an accessible text summary when people need the overall trend or comparison.',
  },
  'sec-data-gauge': {
    imports: 'Gauge',
    example: '<Gauge value={86} label="Health score" />',
    note: 'Label what the value measures. Use a separate status description if ranges call for different actions.',
  },
  'sec-data-table': {
    imports: 'DataTable',
    example: `<DataTable
  data={[{ id: 'button', name: 'Button', size: 2 }, { id: 'tabs', name: 'Tabs', size: 4 }]}
  columns={[{ key: 'name', header: 'Component', sortable: true }, { key: 'size', header: 'kB', sortable: true }]}
 />`,
    note: 'Give rows stable IDs and mark the columns that users can sort.',
  },
  'sec-data-list': {
    imports: 'VirtualizedList',
    example: `<VirtualizedList
  items={Array.from({ length: 200 }, (_, index) => 'Event ' + (index + 1))}
  itemHeight={40}
  height={160}
  renderItem={(item) => <div style={{ height: 40 }}>{item}</div>}
 />`,
    note: 'Match itemHeight to the rendered row height so the virtual scroll offsets stay accurate.',
  },
  'sec-data-hierarchy': {
    imports: 'Timeline, TreeView',
    example: `<>
  <Timeline items={[{ id: 'release', title: 'Release published', time: 'Just now' }]} />
  <TreeView nodes={[{ id: 'ui', label: 'UI', children: [{ id: 'tokens', label: 'Tokens' }] }]} />
</>`,
    note: 'Use a timeline for chronological events and a tree for parent-child relationships.',
  },
  'sec-gal-media': {
    imports: 'CarouselGallery, SwipeDeck',
    state: "const images = [{ id: 'mercury', src: '/mercury-logo.png', alt: 'Mercury studio mark' }];",
    example: `<>
  <CarouselGallery images={images} />
  <SwipeDeck images={images} />
</>`,
    note: 'Use the playground’s Mercury image to try the example, or replace it with your own images and descriptive alt text.',
  },
  'sec-gal-inspect': {
    imports: 'ImageComparison',
    example: `<ImageComparison
  beforeSrc="/mercury-logo.png"
  afterSrc="/icon.svg"
  beforeAlt="Mercury studio mark"
  afterAlt="Mercury app icon"
 />`,
    note: 'Use descriptive before and after labels. For aligned comparisons, choose images with the same framing.',
  },
  'sec-gal-layout': {
    imports: 'DraggableList, ResizablePanels, type ReorderItem',
    reactImports: 'useState',
    state: "const [items, setItems] = useState<ReorderItem[]>([{ id: 'first', label: 'First task' }, { id: 'second', label: 'Second task' }]);",
    example: `<ResizablePanels
  height={180}
  left={<DraggableList items={items} onReorder={setItems} />}
  right={<p>Task details</p>}
 />`,
    note: 'Keep reorderable items in state with stable IDs. The panel divider supports keyboard resizing.',
  },
  'sec-gal-boards': {
    imports: 'KanbanBoard, type KanbanColumn',
    reactImports: 'useState',
    state: `const [columns, setColumns] = useState<KanbanColumn[]>([
  { id: 'todo', title: 'To do', cards: [{ id: 'review', title: 'Review design' }] },
  { id: 'done', title: 'Done', cards: [] },
]);
function moveCard(id: string, from: string, to: string) {
  setColumns((current) => {
    if (from === to) return current;
    const card = current.find((column) => column.id === from)?.cards.find((item) => item.id === id);
    if (!card) return current;
    return current.map((column) => {
      if (column.id === from) return { ...column, cards: column.cards.filter((item) => item.id !== id) };
      if (column.id === to) return { ...column, cards: [...column.cards, card] };
      return column;
    });
  });
}`,
    example: '<KanbanBoard columns={columns} onMoveCard={moveCard} />',
    note: 'Persist card movement in the application state. The board reports card, source, and destination IDs.',
  },
  'exp-lab': {
    imports: 'StretchableButton, LiquidProgress, MorphingCheckbox',
    reactImports: 'useState',
    state: 'const [checked, setChecked] = useState(false);',
    example: `<>
  <StretchableButton onClick={() => setChecked((value) => !value)}>Toggle completion</StretchableButton>
  <MorphingCheckbox checked={checked} onCheckedChange={setChecked} aria-label="Complete" />
  <LiquidProgress value={checked ? 100 : 0} />
</>`,
    note: 'Give playful motion a clear state to communicate, and keep a direct control for toggling that state.',
  },
} satisfies Record<string, DemoRecipe>;

export type DemoRecipeId = keyof typeof DEMO_RECIPES;
