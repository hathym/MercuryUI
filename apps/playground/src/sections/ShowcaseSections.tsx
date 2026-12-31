import * as React from 'react';
import {
  Accordion,
  ActionSheet,
  Alert,
  AlertDialog,
  AnimatedNumber,
  Autocomplete,
  Avatar,
  AvatarGroup,
  Badge,
  Banner,
  BarChart,
  Breadcrumbs,
  Button,
  ButtonGroup,
  CarouselGallery,
  CHART_PALETTE,
  Checkbox,
  CheckboxGroup,
  Chip,
  CircularProgress,
  Collapsible,
  CollapsibleSidebar,
  ColorPicker,
  Combobox,
  ConfirmationPopover,
  ConnectionStatus,
  ContextMenu,
  DataTable,
  DatePicker,
  DateRangePicker,
  DescriptionList,
  Dialog,
  Divider,
  DonutChart,
  DraggableList,
  Drawer,
  Dropzone,
  DynamicIsland,
  EditableText,
  ElasticSwitch,
  EmojiPicker,
  EmptyState,
  ErrorState,
  ExpandableCard,
  FilmstripGallery,
  FloatingToolbar,
  FluidBottomSheet,
  FullscreenDialog,
  Gauge,
  Heading,
  Heatmap,
  HoverCard,
  IconButton,
  ImageComparison,
  ImageZoom,
  InlineMessage,
  Input,
  InputGroup,
  KanbanBoard,
  LineChart,
  Link,
  LiquidButton,
  LiquidSlider,
  LiquidTabs,
  ListGroup,
  ListRow,
  LoadingOverlay,
  MasonryGallery,
  Menu,
  Menubar,
  MercuryDock,
  Meter,
  MorphingPopover,
  MorphingSearch,
  MultiSelect,
  NotificationCenter,
  NumberField,
  OTPField,
  Pagination,
  PasswordField,
  PINInput,
  Popover,
  Progress,
  PullToRefresh,
  RadioGroup,
  RangeSlider,
  Rating,
  ReactionBar,
  Reactions,
  ResizablePanels,
  ScrollProgress,
  SearchField,
  SegmentedControl,
  Select,
  ShareSheet,
  Skeleton,
  Slider,
  SmartToastStack,
  Snackbar,
  Sparkline,
  SpeedDial,
  Spinner,
  SplitButton,
  StatCard,
  StatusDot,
  Stepper,
  SuccessState,
  SwipeableListItem,
  SwipeDeck,
  Switch,
  Tabs,
  Tag,
  TagInput,
  Text,
  Textarea,
  TextField,
  Timeline,
  TimePicker,
  toast,
  ToggleGroup,
  Tooltip,
  TooltipBar,
  TreeView,
  VerticalTabs,
  VirtualizedList,
  type ButtonSize,
  type ButtonVariant,
  type DynamicIslandState,
  type KanbanColumn,
  type LiquidButtonState,
  type NotificationItem,
  type ReorderItem,
  type SmartToastItem,
} from '@mercuryui/ui';
import { GALLERY_IMAGES } from '../galleryArt';
import { ToastStudioExperience } from '../experiences/ToastStudioExperience';
import { DemoUsage } from './DemoUsage';
import styles from '../App.module.css';

export type ShowcaseCategory =
  | 'signature'
  | 'foundations'
  | 'popups'
  | 'forms'
  | 'navigation'
  | 'feedback'
  | 'data'
  | 'gallery'
  | 'experimental'
  | 'examples';

const SWATCHES = [
  { label: 'Ice', value: 'ice', color: '#73c6f5' },
  { label: 'Mint', value: 'mint', color: '#5dd8a8' },
  { label: 'Amber', value: 'amber', color: '#f2be5c' },
  { label: 'Coral', value: 'coral', color: '#f4726b' },
  { label: 'Iris', value: 'iris', color: '#8b95ff' },
  { label: 'Rose', value: 'rose', color: '#f582a7' },
  { label: 'Violet', value: 'violet', color: '#b794f6' },
  { label: 'Stone', value: 'stone', color: '#a1a1aa' },
];

const MODELS = [
  { label: 'Balanced', value: 'balanced' },
  { label: 'Fastest', value: 'fast' },
  { label: 'Detailed', value: 'detailed' },
];

const TIMEZONES = [
  'UTC',
  'Europe/Paris',
  'Europe/London',
  'America/New_York',
  'America/Los_Angeles',
  'Asia/Tokyo',
  'Australia/Sydney',
];

const CHART_SERIES = [
  { label: 'Mon', value: 1240 },
  { label: 'Tue', value: 1860 },
  { label: 'Wed', value: 1620 },
  { label: 'Thu', value: 2490 },
  { label: 'Fri', value: 2180 },
  { label: 'Sat', value: 2680 },
  { label: 'Sun', value: 2130 },
];

const CHART_RETENTION = [
  { label: 'Mon', value: 840 },
  { label: 'Tue', value: 1090 },
  { label: 'Wed', value: 1180 },
  { label: 'Thu', value: 1460 },
  { label: 'Fri', value: 1520 },
  { label: 'Sat', value: 1740 },
  { label: 'Sun', value: 1610 },
];

const VIRTUAL_ROWS = Array.from({ length: 2000 }, (_, i) => ({
  id: i + 1,
  title: `Event log #${String(i + 1).padStart(4, '0')}`,
  status: i % 5 === 0 ? 'Synced' : 'Processed',
}));

function IconSvg({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  home: <IconSvg d="M3.5 9.5L10 4l6.5 5.5v6.5a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V9.5z" />,
  inbox: <IconSvg d="M3.5 11.5l2-6.5h9l2 6.5v3.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-3.5zm0 0H7l1.2 2h3.6l1.2-2h3.5" />,
  search: <IconSvg d="M9 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zm4.2-1.3L16.5 16.5" />,
  folder: <IconSvg d="M3.5 6.5a1.5 1.5 0 0 1 1.5-1.5h3.5l1.5 2h5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5v-8z" />,
  sliders: <IconSvg d="M4 6h12M4 10h12M4 14h12M7.5 4.5v3M12.5 8.5v3M8.5 12.5v3" />,
  reply: <IconSvg d="M8.5 5L4 9.5 8.5 14M4.5 9.5H12a4 4 0 0 1 4 4V15" />,
  bookmark: <IconSvg d="M6 3.5h8a1 1 0 0 1 1 1v12l-5-3-5 3v-12a1 1 0 0 1 1-1z" />,
  share: <IconSvg d="M10 13V3.5m0 0L6.5 7M10 3.5L13.5 7M4.5 11.5v3.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-3.5" />,
  heart: <IconSvg d="M10 16.5L4 10.8a4 4 0 0 1 5.8-5.5l.2.3.2-.3a4 4 0 0 1 5.8 5.5L10 16.5z" />,
  star: <IconSvg d="M10 3l2.1 4.3 4.7.7-3.4 3.3.8 4.7L10 13.8 5.8 16l.8-4.7L3.2 8l4.7-.7L10 3z" />,
  chart: <IconSvg d="M4 15.5V9.5M8.5 15.5V5.5M13 15.5V11M16.5 15.5V7.5" />,
  plus: <IconSvg d="M10 4.5v11M4.5 10h11" />,
  edit: <IconSvg d="M13.5 3.5l3 3-9.5 9.5H4v-3l9.5-9.5z" />,
  upload: <IconSvg d="M10 13.5V4m0 0L6.5 7.5M10 4l3.5 3.5M4 14v1.5A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5V14" />,
};

const FINANCE_PERIODS = {
  '1w': { mrr: 46840, arr: 562080, seats: 1240, delta: '+4.8%', trend: [42, 44, 43, 45, 46, 46.8] },
  '1m': { mrr: 48920, arr: 587040, seats: 1318, delta: '+14.2%', trend: [38, 41, 42, 45, 47, 48.9] },
  '1y': { mrr: 62450, arr: 749400, seats: 1690, delta: '+38.4%', trend: [31, 36, 42, 49, 56, 62.4] },
} as const;

const DOCK_STATUS: Record<string, { title: string; meta: string }> = {
  home: { title: 'Workspace Home', meta: '4 pinned boards' },
  inbox: { title: 'Inbox', meta: '3 unread mentions' },
  search: { title: 'Quick Jump', meta: 'Press ⌘K anywhere' },
  files: { title: 'Design Files', meta: '18 synced docs' },
  prefs: { title: 'Preferences', meta: 'Matte · 60fps spring' },
};

export function SignatureSection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [btnState, setBtnState] = React.useState<LiquidButtonState>('idle');
  const [tab, setTab] = React.useState('overview');
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [dockId, setDockId] = React.useState('home');
  const [elastic, setElastic] = React.useState(true);
  const [islandState, setIslandState] = React.useState<DynamicIslandState>('idle');
  const [sliderVal, setSliderVal] = React.useState(68);
  const [period, setPeriod] = React.useState<'1w' | '1m' | '1y'>('1m');
  const [metricOffset, setMetricOffset] = React.useState(0);
  const [toasts, setToasts] = React.useState<SmartToastItem[]>([
    { id: '1', title: 'Release v4.2 deployed', description: 'Production · 11 budgets passing', tone: 'success', progress: 100 },
    { id: '2', title: 'Alex Rivera mentioned you', description: 'in #design-system · 2m ago', tone: 'accent' },
    { id: '3', title: 'Draft archived', description: 'Tap undo to restore', tone: 'accent', onUndo: () => notify('Restored draft', 'accent') },
  ]);

  const finance = FINANCE_PERIODS[period];
  const liveMrr = Math.max(0, finance.mrr + metricOffset);

  const runLiquidFlow = () => {
    setBtnState('loading');
    window.setTimeout(() => {
      setBtnState('success');
      window.setTimeout(() => setBtnState('idle'), 1600);
    }, 900);
  };

  return (
    <div className={styles.sectionGrid}>
      <div id="sec-sig-actions" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Liquid actions &amp; island</h2>
          <DynamicIsland
            state={islandState}
            onExpandedChange={open => setIslandState(open ? 'expanded' : 'idle')}
            secondary={{ label: 'Toggle recording details', icon: <span aria-hidden="true">●</span> }}
            title={
              islandState === 'loading'
                ? 'Exporting archive'
                : islandState === 'success'
                  ? 'Export complete'
                  : islandState === 'expanded'
                    ? 'Audio recording'
                    : 'Backup ready'
            }
            subtitle={islandState === 'expanded' ? 'Voice memo · 01:24' : '12:40'}
            actions={
              <>
                <Button size="sm" variant="primary" onClick={() => setIslandState('success')}>
                  Save
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setIslandState('idle')}>
                  Dismiss
                </Button>
              </>
            }
          />
        </div>

        <div className={styles.milledTray}>
          <LiquidButton variant="primary" status={btnState} loadingLabel="Publishing…" successLabel="Published" onClick={runLiquidFlow}>
            Publish release
          </LiquidButton>
          <LiquidButton variant="outline" status="error" errorLabel="Retry sync" onClick={() => notify('Retrying sync…')}>
            Retry sync
          </LiquidButton>
          <MorphingPopover
            trigger={<Button variant="neutral">Morphing Popover</Button>}
            title="Spatial continuity"
            description="Expands from the trigger surface with cached zero-reflow spring frames."
          >
            <Button size="sm" variant="primary" onClick={() => notify('Action triggered', 'accent')}>
              Confirm
            </Button>
          </MorphingPopover>
          <div className={styles.trayRight}>
            <SegmentedControl
              size="sm"
              aria-label="Island state"
              value={islandState}
              onValueChange={(v) => setIslandState(v as DynamicIslandState)}
              options={[
                { value: 'idle', label: 'Idle' },
                { value: 'loading', label: 'Loading' },
                { value: 'success', label: 'Success' },
                { value: 'expanded', label: 'Expanded' },
              ]}
            />
          </div>
        </div>
        <DemoUsage demoId="sec-sig-actions" />
      </div>

      <div className={styles.asymGrid}>
        <div id="sec-sig-tabs" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Liquid tabs</h2>
            <span className={styles.cardMeta}>Interruptible spring indicator</span>
          </div>
          <LiquidTabs
            value={tab}
            onValueChange={setTab}
            options={[
              { value: 'overview', label: 'Overview' },
              { value: 'tokens', label: 'Tokens' },
              { value: 'motion', label: 'Motion' },
              { value: 'a11y', label: 'A11y' },
            ]}
          />
          <div key={tab} className={styles.tabPanel} role="tabpanel">
            {tab === 'overview' && (
              <>
                <Text size="sm" tone="muted">
                  Flat matte surfaces paired with analytical springs that retarget smoothly mid-flight.
                </Text>
                <div className={styles.kvGrid}>
                  <div className={styles.kvCell}>
                    <span className={styles.kvLabel}>Frame avg</span>
                    <span className={styles.kvVal}>16.1 ms</span>
                  </div>
                  <div className={styles.kvCell}>
                    <span className={styles.kvLabel}>Size budgets</span>
                    <span className={styles.kvVal}>11 / 11</span>
                  </div>
                  <div className={styles.kvCell}>
                    <span className={styles.kvLabel}>Contrast</span>
                    <span className={styles.kvVal}>AA+</span>
                  </div>
                </div>
              </>
            )}
            {tab === 'tokens' && (
              <>
                <Text size="sm" tone="muted">
                  Stepped neutral matte surfaces with shared form-control height, radius, and focus primitives.
                </Text>
                <div className={styles.row} style={{ gap: 8 }}>
                  {[
                    { label: 'Canvas', bg: 'var(--mx-color-canvas)' },
                    { label: 'Surface', bg: 'var(--mx-color-surface)' },
                    { label: 'Raised', bg: 'var(--mx-color-surface-raised)' },
                    { label: 'Accent', bg: 'var(--mx-color-accent)' },
                  ].map((s) => (
                    <span
                      key={s.label}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '4px 9px',
                        borderRadius: 'var(--mx-radius-pill)',
                        background: 'var(--mx-color-surface)',
                        boxShadow: 'inset 0 0 0 1px var(--mx-color-rim)',
                        fontSize: 12,
                      }}
                    >
                      <span style={{ width: 10, height: 10, borderRadius: '50%', background: s.bg, boxShadow: 'inset 0 0 0 1px var(--mx-color-rim-strong)' }} />
                      {s.label}
                    </span>
                  ))}
                </div>
              </>
            )}
            {tab === 'motion' && (
              <>
                <Text size="sm" tone="muted">
                  Analytical damped springs preserve instantaneous velocity across 60–240 Hz displays.
                </Text>
                <div className={styles.kvGrid}>
                  <div className={styles.kvCell}>
                    <span className={styles.kvLabel}>Response</span>
                    <span className={styles.kvVal}>0.30 s</span>
                  </div>
                  <div className={styles.kvCell}>
                    <span className={styles.kvLabel}>Damping</span>
                    <span className={styles.kvVal}>0.84</span>
                  </div>
                  <div className={styles.kvCell}>
                    <span className={styles.kvLabel}>Press</span>
                    <span className={styles.kvVal}>90 ms</span>
                  </div>
                </div>
              </>
            )}
            {tab === 'a11y' && (
              <>
                <Text size="sm" tone="muted">
                  Full keyboard navigation, roving focus, Escape dismissal, and reduced-motion fallbacks.
                </Text>
                <div className={styles.row} style={{ gap: 6 }}>
                  <Badge tone="success">WCAG 2.2 AA</Badge>
                  <Badge>44px targets</Badge>
                  <Badge>Forced colors</Badge>
                </div>
              </>
            )}
          </div>
          <DemoUsage demoId="sec-sig-tabs" />
        </div>

        <div id="sec-sig-metrics" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Monthly revenue</h2>
            <SegmentedControl
              size="sm"
              aria-label="Revenue period"
              value={period}
              onValueChange={(v) => {
                setPeriod(v as '1w' | '1m' | '1y');
                setMetricOffset(0);
              }}
              options={[
                { value: '1w', label: '1W' },
                { value: '1m', label: '1M' },
                { value: '1y', label: '1Y' },
              ]}
            />
          </div>
          <div className={styles.spreadRow}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <span className={styles.instrumentDisplay}>
                  <AnimatedNumber value={liveMrr} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
                </span>
                <Badge tone="success">{finance.delta}</Badge>
              </div>
              <Text size="xs" tone="muted">Live net revenue · USD</Text>
            </div>
            <Sparkline data={[...finance.trend]} width={96} height={32} aria-label="Revenue trend" />
          </div>
          <div className={styles.financeMeta}>
            <div style={{ display: 'flex', gap: 18 }}>
              <div>
                <div className={styles.kvLabel}>Run rate</div>
                <div className={styles.kvVal}>
                  <AnimatedNumber value={finance.arr + metricOffset * 12} format={{ style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }} />
                </div>
              </div>
              <div>
                <div className={styles.kvLabel}>Active seats</div>
                <div className={styles.kvVal}>
                  <AnimatedNumber value={finance.seats} />
                </div>
              </div>
            </div>
            <ButtonGroup>
              <Button size="sm" onClick={() => setMetricOffset((m) => m - 1250)}>−1,250</Button>
              <Button size="sm" onClick={() => setMetricOffset((m) => m + 1250)}>+1,250</Button>
            </ButtonGroup>
          </div>
          <DemoUsage demoId="sec-sig-metrics" />
        </div>
      </div>

      <div className={styles.asymGridRev}>
        <div id="sec-sig-controls" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Tactile controls</h2>
            <span className={styles.cardMeta}>ElasticSwitch &amp; LiquidSlider</span>
          </div>
          <div className={styles.spreadRow}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Text size="sm">Haptic spring feedback</Text>
              <Text size="xs" tone="muted">Click or drag thumb horizontally</Text>
            </div>
            <ElasticSwitch checked={elastic} onCheckedChange={setElastic} aria-label="Elastic switch" />
          </div>
          <LiquidSlider value={sliderVal} onValueChange={setSliderVal} formatValue={(v) => `${v}%`} aria-label="Intensity" />
          <DemoUsage demoId="sec-sig-controls" />
        </div>

        <div id="sec-sig-expand" className={styles.scrollAnchor}>
          <h2 className={styles.cardTitle}>Expandable card</h2>
          <ExpandableCard
          title="Release 4.2 · Matte System"
          subtitle="Design notes · 4 min read"
          preview={
            <div className={styles.coverPreview}>
              <div className={styles.coverArt} aria-hidden="true">
                <svg viewBox="0 0 72 72" width="72" height="72" fill="none">
                  <rect width="72" height="72" fill="var(--mx-color-surface-subtle)" />
                  <circle cx="46" cy="26" r="15" fill="var(--mx-color-accent)" fillOpacity="0.24" />
                  <circle cx="28" cy="46" r="18" fill="var(--mx-color-accent)" fillOpacity="0.14" />
                  <path d="M14 48 C24 38, 36 44, 58 26" stroke="var(--mx-color-accent)" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                <Text size="sm" tone="muted">
                  Soft matte surfaces, unified form primitives, and interruptible spring transitions across all 90+ components.
                </Text>
                <div className={styles.row} style={{ gap: 6 }}>
                  <Badge tone="accent">Tokens</Badge>
                  <Badge>Motion</Badge>
                </div>
              </div>
            </div>
          }
        >
          <Text tone="muted">
            Mercury 4.2 replaces decorative surface effects with calm matte elevation, shared form-control tokens, and velocity-preserving spring physics.
          </Text>
          <div style={{ marginTop: 16 }}>
            <DescriptionList
              items={[
                { term: 'Target frame budget', detail: '16.6 ms (60fps+)' },
                { term: 'Form controls', detail: 'Unified height & focus' },
                { term: 'Reduced motion', detail: 'Automatic fade fallback' },
                { term: 'Keyboard', detail: 'Enter / Space / Esc' },
              ]}
            />
          </div>
        </ExpandableCard>
          <DemoUsage demoId="sec-sig-expand" />
        </div>
      </div>

      <div id="sec-sig-sheets" className={styles.openBlock}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Sheets, search &amp; toasts</h2>
          <span className={styles.cardMeta}>Hover toast stack to fan out</span>
        </div>
        <div className={styles.asymGrid}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className={styles.row}>
              <Button onClick={() => setSheetOpen(true)}>Open Fluid Sheet</Button>
              <MorphingSearch
                suggestions={['LiquidButton', 'DynamicIsland', 'FluidBottomSheet', 'DataTable', 'CommandPalette']}
                recents={['LiquidTabs', 'ElasticSwitch']}
                onSelect={(v) => notify(`Selected ${v}`, 'accent')}
              />
            </div>
            <div className={styles.dockPanel}>
              <div className={styles.dockReadout}>
                <span style={{ color: 'var(--mx-color-text)', fontWeight: 500 }}>
                  {DOCK_STATUS[dockId]?.title}
                </span>
                <span>{DOCK_STATUS[dockId]?.meta}</span>
              </div>
              <div>
                <MercuryDock
                  activeId={dockId}
                  onSelect={setDockId}
                  items={[
                    { id: 'home', label: 'Home', icon: ICONS.home },
                    { id: 'inbox', label: 'Inbox', icon: ICONS.inbox },
                    { id: 'search', label: 'Search', icon: ICONS.search },
                    { id: 'files', label: 'Files', icon: ICONS.folder },
                    { id: 'prefs', label: 'Prefs', icon: ICONS.sliders },
                  ]}
                />
              </div>
            </div>
          </div>

          <div id="sec-sig-toasts" className={styles.scrollAnchor} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 className={styles.cardTitle}>Toasts &amp; morphing pills</h3>
            <div className={styles.row}>
              <Button size="sm" variant="accent" onClick={() => toast.success('Release published')}>
                Morph success
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  void toast.promise(
                    new Promise<string>((resolve) => window.setTimeout(() => resolve('42ms'), 1000)),
                    { loading: 'Deploying…', success: (ms) => `Deployed in ${ms}`, error: 'Deploy failed' },
                  )
                }
              >
                Promise morph
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  toast.success('Draft deleted', {
                    material: 'butter',
                    action: {
                      label: 'Undo',
                      onClick: () => ({ type: 'info', title: 'Draft restored' }),
                    },
                  })
                }
              >
                Butter undo
              </Button>
            </div>
            <SmartToastStack
              items={toasts}
              onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
            />
            {toasts.length < 3 && (
              <div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    setToasts((prev) => [
                      { id: String(Date.now()), title: 'Build passed', description: 'Zero errors · 2.1s', tone: 'success' },
                      ...prev,
                    ])
                  }
                >
                  Push notification
                </Button>
              </div>
            )}
            <DemoUsage demoId="sec-sig-toasts" />
          </div>
        </div>
        <FluidBottomSheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          title="Multi-snap Fluid Sheet"
          snapPoints={[0.42, 0.85]}
        >
          <Text tone="muted">
            Drag anywhere on the sheet to snap between 42% and 85% viewport height or dismiss, or use the Expand/Done buttons for non-gesture control.
          </Text>
        </FluidBottomSheet>
        <DemoUsage demoId="sec-sig-sheets" />
      </div>
    </div>
  );
}

export function FoundationsSection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [btnVariant, setBtnVariant] = React.useState<ButtonVariant>('primary');
  const [btnSize, setBtnSize] = React.useState<ButtonSize>('md');
  const [btnShape, setBtnShape] = React.useState<'pill' | 'squircle' | 'asymmetric'>('pill');
  const [btnLoading, setBtnLoading] = React.useState(false);
  const [btnDisabled, setBtnDisabled] = React.useState(false);
  const [noteVal, setNoteVal] = React.useState('Studio');
  const buttonExample = `<>
  <Button variant="${btnVariant}" size="${btnSize}" shape="${btnShape}"${btnLoading ? ' loading' : ''}${btnDisabled ? ' disabled' : ''}>Save changes</Button>
  <IconButton aria-label="Add item"><span aria-hidden="true">+</span></IconButton>
</>`;

  return (
    <div className={styles.sectionGrid}>
      <div id="sec-core-buttons" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Buttons &amp; silhouettes</h2>
        </div>
        <div className={styles.milledTray}>
          <Button variant={btnVariant} size={btnSize} shape={btnShape} loading={btnLoading} disabled={btnDisabled} rightIcon={<span>→</span>} onClick={() => notify('Saved', 'accent')}>
            Save changes
          </Button>
          <Button shape="asymmetric" material="butter" size={btnSize} onClick={() => notify('Asymmetric Butter silhouette')}>
            Asymmetric
          </Button>
          <Button shape="squircle" material="periwinkle" size={btnSize} onClick={() => notify('Squircle Periwinkle silhouette')}>
            Squircle
          </Button>
          <IconButton aria-label="Quick add" variant={btnVariant} size={btnSize} disabled={btnDisabled}>
            {ICONS.plus}
          </IconButton>
          <SplitButton
            label="Deploy"
            variant={btnVariant === 'ghost' || btnVariant === 'quiet' ? 'primary' : btnVariant}
            size={btnSize}
            onClick={() => notify('Deployed!', 'accent')}
            options={[
              { id: 'staging', label: 'Deploy to Staging', shortcut: '⌘S', onSelect: () => notify('Staging queued') },
              { id: 'preview', label: 'Create Preview', shortcut: '⌘P', onSelect: () => notify('Preview built') },
              { id: 'rollback', label: 'Rollback last', tone: 'danger', onSelect: () => notify('Rolled back', 'danger') },
            ]}
          />
        </div>
        <div className={styles.row}>
          <SegmentedControl
            size="sm"
            aria-label="Button variant"
            value={btnVariant}
            onValueChange={(v) => setBtnVariant(v as ButtonVariant)}
            options={[
              { value: 'primary', label: 'Primary' },
              { value: 'secondary', label: 'Secondary' },
              { value: 'outline', label: 'Outline' },
              { value: 'ghost', label: 'Ghost' },
              { value: 'destructive', label: 'Destructive' },
              { value: 'quiet', label: 'Quiet' },
            ]}
          />
          <SegmentedControl
            size="sm"
            aria-label="Button silhouette"
            value={btnShape}
            onValueChange={(v) => setBtnShape(v as 'pill' | 'squircle' | 'asymmetric')}
            options={[
              { value: 'pill', label: 'Pill' },
              { value: 'squircle', label: 'Squircle' },
              { value: 'asymmetric', label: 'Asymmetric' },
            ]}
          />
          <SegmentedControl
            size="sm"
            aria-label="Button size"
            value={btnSize}
            onValueChange={(v) => setBtnSize(v as ButtonSize)}
            options={[
              { value: 'sm', label: 'SM' },
              { value: 'md', label: 'MD' },
              { value: 'lg', label: 'LG' },
            ]}
          />
          <Chip selected={btnLoading} onClick={() => setBtnLoading((v) => !v)}>Loading</Chip>
          <Chip selected={btnDisabled} onClick={() => setBtnDisabled((v) => !v)}>Disabled</Chip>
        </div>
        <DemoUsage demoId="sec-core-buttons" example={buttonExample} />
      </div>

      <div className={styles.asymGrid}>
        <div id="sec-core-type" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Typography &amp; Field</h2>
            <span className={styles.cardMeta}>DM Sans · Tabular numerals</span>
          </div>
          <Heading level={3} size="heading">Display scale</Heading>
          <Heading level={4} size="title">Type hierarchy and spacing</Heading>
          <Input
            label="Studio title"
            value={noteVal}
            onChange={(e) => setNoteVal(e.target.value)}
            clearable
            onClear={() => setNoteVal('')}
            showCount
            maxLength={32}
            status={noteVal.length > 0 ? 'success' : 'default'}
            hint={noteVal.length > 0 ? 'Valid title' : 'Enter a project title'}
          />
          <div className={styles.row}>
            <Text variant="label">Label text</Text>
            <Text variant="caption">Caption 11px</Text>
            <Text variant="mono">spring-0.24s</Text>
            <Text variant="numeric">14,280.40</Text>
            <Link href="#foundations" underline="hover">Tokens →</Link>
          </div>
          <DemoUsage demoId="sec-core-type" />
        </div>

        <div id="sec-core-identity" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Status &amp; identity</h2>
            <span className={styles.cardMeta}>Badges, tags &amp; avatars</span>
          </div>
          <div className={styles.row}>
            <Badge>Neutral</Badge>
            <Badge tone="accent" dot>Synced</Badge>
            <Badge tone="success">Healthy</Badge>
            <Badge tone="warning">Pending</Badge>
            <Badge tone="danger">Failed</Badge>
            <Badge tone="info">Beta</Badge>
          </div>
          <div className={styles.row}>
            <StatusDot tone="success" label="Live" />
            <StatusDot tone="warning" label="Degraded" />
            <Tag tone="accent" onRemove={() => notify('Tag removed')}>Design Tokens</Tag>
            <Tag tone="info">WCAG 2.2 AA</Tag>
          </div>
          <div className={styles.row}>
            <AvatarGroup max={4}>
              <Avatar name="Alex Rivera" />
              <Avatar name="Samira Chen" />
              <Avatar name="Liam Patel" />
              <Avatar name="Maya Lin" />
              <Avatar name="Noah Kim" />
            </AvatarGroup>
            <Spinner size="sm" tone="accent" />
            <CircularProgress value={74} showValue />
          </div>
          <DemoUsage demoId="sec-core-identity" />
        </div>
      </div>

      <div id="sec-core-surfaces" className={styles.openBlock}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Surfaces &amp; progress</h2>
          <span className={styles.cardMeta}>XS 6px → 2XL 32px · Elevation 0–5</span>
        </div>
        <div className={styles.row}>
          {(['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'pill'] as const).map((r) => (
            <div
              key={r}
              style={{
                padding: '10px 14px',
                borderRadius: `var(--mx-radius-${r})`,
                background: 'var(--mx-color-surface)',
                boxShadow: 'var(--mx-elevation-2)',
                fontSize: 12,
              }}
            >
              {r}
            </div>
          ))}
        </div>
        <Divider label="Meters & Skeletons" />
        <div className={styles.twoCol}>
          <div className={styles.scrollAnchor} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Progress value={68} />
            <Meter value={82} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Skeleton shape="circle" width={36} height={36} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <Skeleton width="65%" height={12} />
              <Skeleton width="42%" height={10} />
            </div>
          </div>
        </div>
        <DemoUsage demoId="sec-core-surfaces" />
      </div>
    </div>
  );
}

export function PopupsSection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [swatch, setSwatch] = React.useState('ice');
  const [model, setModel] = React.useState('balanced');
  const [timezone, setTimezone] = React.useState<string | null>('Europe/Paris');
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [actionOpen, setActionOpen] = React.useState(false);
  const [fullOpen, setFullOpen] = React.useState(false);
  const activeSwatch = SWATCHES.find((s) => s.value === swatch) ?? SWATCHES[0];

  return (
    <div className={styles.sectionGrid}>
      <section id="demo-popover" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Popover</h2>
        </div>
        <div className={styles.row}>
          <Popover.Root>
            <Popover.Trigger render={<Button>Actions</Button>} />
            <Popover.Portal>
              <Popover.Positioner sideOffset={14}>
                <Popover.Popup className={styles.popover}>
                  <div className={styles.popoverHead}>
                    <div>
                      <Popover.Title>Field notes</Popover.Title>
                      <Popover.Description>Tap midway to interrupt &amp; reverse smoothly.</Popover.Description>
                    </div>
                    <Popover.Close>Done</Popover.Close>
                  </div>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
        </div>
        <DemoUsage demoId="demo-popover" />
      </section>
      <div id="sec-pop-selects" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Selects &amp; comboboxes</h2>
          <span className={styles.cardMeta}>Viewport-safe alignment</span>
        </div>
        <div className={styles.row}>
          <Select.Root value={swatch} onValueChange={(v) => v && setSwatch(v)}>
            <Select.Trigger aria-label="Color swatch">
              <Select.Value>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Select.Swatch color={activeSwatch.color} size="sm" />
                  <span>{activeSwatch.label}</span>
                </span>
              </Select.Value>
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner sideOffset={14}>
                <Select.Popup>
                  <Select.List layout="grid">
                    {SWATCHES.map((s) => (
                      <Select.Item key={s.value} value={s.value} aria-label={s.label}>
                        <Select.Swatch color={s.color} />
                      </Select.Item>
                    ))}
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>

          <Select.Root items={MODELS} value={model} onValueChange={(v) => v && setModel(v)}>
            <Select.Trigger aria-label="Model preset">
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner sideOffset={14}>
                <Select.Popup>
                  <Select.List>
                    {MODELS.map((m) => (
                      <Select.Item key={m.value} value={m.value}>
                        <Select.ItemText>{m.label}</Select.ItemText>
                        <Select.ItemIndicator />
                      </Select.Item>
                    ))}
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </div>

        <Combobox.Root items={TIMEZONES} value={timezone} onValueChange={(v) => setTimezone(v)}>
          <Combobox.InputControl placeholder="Search timezone…" />
          <Combobox.Portal>
            <Combobox.Positioner sideOffset={12}>
              <Combobox.Popup>
                <Combobox.Empty>No matching timezone.</Combobox.Empty>
                <Combobox.List>
                  {(tz: string) => (
                    <Combobox.Item key={tz} value={tz}>
                      {tz}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
        <DemoUsage demoId="sec-pop-selects" />
      </div>

      <div className={styles.asymGridRev}>
      <div id="sec-pop-menus" className={styles.cardSubtle}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Menus &amp; previews</h2>
          <span className={styles.cardMeta}>Keyboard &amp; shortcuts</span>
        </div>
        <div className={styles.row}>
          <Menu.Root>
            <Menu.Trigger className={styles.avatarBtn} aria-label="Account menu">AR</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner align="start" sideOffset={14}>
                <Menu.Popup>
                  <Menu.Header title="Alex Rivera" subtitle="alex@example.com" />
                  <Menu.Item shortcut="⌘P" onClick={() => notify('Profile')}>Profile</Menu.Item>
                  <Menu.Item shortcut="⌘," onClick={() => notify('Preferences')}>Preferences</Menu.Item>
                  <Menu.Separator />
                  <Menu.Item tone="danger" shortcut="⇧⌘Q" onClick={() => notify('Signed out', 'danger')}>
                    Sign out
                  </Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>

          <Tooltip content="Press ⌘S to publish changes">
            <Button variant="outline">Hover Tooltip</Button>
          </Tooltip>

          <HoverCard trigger={<Button variant="ghost">HoverCard @alex</Button>}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name="Alex Rivera" />
              <div>
                <div style={{ fontWeight: 600 }}>Alex Rivera</div>
                <div style={{ fontSize: 12, color: 'var(--mx-color-text-muted)' }}>Frontend Engineer</div>
              </div>
            </div>
          </HoverCard>
        </div>

        <ContextMenu.Root>
          <ContextMenu.Trigger
            style={{
              padding: '14px 16px',
              borderRadius: 'var(--mx-radius-md)',
              border: '1px dashed var(--mx-color-rim-strong)',
              color: 'var(--mx-color-text-muted)',
              fontSize: 13,
              textAlign: 'center',
              userSelect: 'none',
            }}
          >
            Right-click or long-press here for ContextMenu
          </ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <ContextMenu.Item onClick={() => notify('Duplicated')}>Duplicate</ContextMenu.Item>
                <ContextMenu.Item onClick={() => notify('Link copied')}>Copy link</ContextMenu.Item>
                <ContextMenu.Separator />
                <ContextMenu.Item tone="danger" onClick={() => notify('Removed', 'danger')}>Remove</ContextMenu.Item>
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
        <DemoUsage demoId="sec-pop-menus" />
      </div>

      <div id="sec-pop-dialogs" className={styles.card}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Dialogs &amp; drawers</h2>
          <span className={styles.cardMeta}>Focus trap &amp; scroll lock</span>
        </div>
        <div className={styles.row}>
          <Dialog.Root>
            <Dialog.Trigger render={<Button>Dialog / Sheet</Button>} />
            <Dialog.Portal>
              <Dialog.Backdrop />
              <Dialog.Popup>
                <Dialog.Title>Edit workspace</Dialog.Title>
                <Dialog.Description>Centered modal on desktop, swipeable sheet on mobile.</Dialog.Description>
                <div style={{ marginTop: 14 }}>
                  <Input defaultValue="Mercury Design System" aria-label="Workspace name" />
                </div>
                <Dialog.Actions>
                  <Dialog.Close>Cancel</Dialog.Close>
                  <Dialog.Close render={<Button variant="primary" />} onClick={() => notify('Saved', 'accent')}>
                    Save
                  </Dialog.Close>
                </Dialog.Actions>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>

          <AlertDialog.Root>
            <AlertDialog.Trigger render={<Button variant="outline">AlertDialog</Button>} />
            <AlertDialog.Portal>
              <AlertDialog.Backdrop />
              <AlertDialog.Popup>
                <AlertDialog.Title>Delete draft?</AlertDialog.Title>
                <AlertDialog.Description>This action cannot be undone.</AlertDialog.Description>
                <AlertDialog.Actions>
                  <AlertDialog.Close>Cancel</AlertDialog.Close>
                  <AlertDialog.Close tone="danger" onClick={() => notify('Deleted', 'danger')}>Delete</AlertDialog.Close>
                </AlertDialog.Actions>
              </AlertDialog.Popup>
            </AlertDialog.Portal>
          </AlertDialog.Root>

          <Button variant="neutral" onClick={() => setDrawerOpen(true)}>Drawer</Button>
          <Button variant="neutral" onClick={() => setActionOpen(true)}>ActionSheet</Button>
          <Button variant="ghost" onClick={() => setFullOpen(true)}>Fullscreen</Button>

          <SpeedDial
            actions={[
              { id: 'note', label: 'New note', icon: ICONS.edit, onClick: () => notify('New note') },
              { id: 'upload', label: 'Upload', icon: ICONS.upload, onClick: () => notify('Upload') },
            ]}
          />
        </div>

        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} title="Inspector Drawer">
          <Text tone="muted">Slide-over panel with Escape dismissal and backdrop click.</Text>
        </Drawer>
        <ActionSheet
          open={actionOpen}
          onOpenChange={setActionOpen}
          title="Export format"
          actions={[
            { id: 'svg', label: 'Export SVG', onSelect: () => notify('Exported SVG') },
            { id: 'png', label: 'Export PNG (2×)', onSelect: () => notify('Exported PNG') },
            { id: 'del', label: 'Delete asset', tone: 'danger', onSelect: () => notify('Deleted', 'danger') },
          ]}
        />
        <FullscreenDialog open={fullOpen} onOpenChange={setFullOpen} title="Fullscreen Workspace">
          <Text tone="muted">Immersive edge-to-edge dialog for complex editors or media previews.</Text>
        </FullscreenDialog>
        <DemoUsage demoId="sec-pop-dialogs" />
      </div>
      </div>
    </div>
  );
}

export function FormsSection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [period, setPeriod] = React.useState('week');
  const [chips, setChips] = React.useState(['Mobile', 'PWA', 'Base UI']);
  const [autoSave, setAutoSave] = React.useState(true);
  const [reactions, setReactions] = React.useState(['spark']);
  const [qty, setQty] = React.useState<number | null>(4);
  const [tags, setTags] = React.useState(['React 19', 'Motion']);
  const [multi, setMulti] = React.useState(['tokens', 'motion']);
  const [rating, setRating] = React.useState(4);
  const [color, setColor] = React.useState('#73c6f5');
  const [date, setDate] = React.useState<Date | null>(new Date());
  const [dateRange, setDateRange] = React.useState<[Date | null, Date | null]>([new Date(), null]);
  const [time, setTime] = React.useState('09:30');
  const [editable, setEditable] = React.useState('Mercury Q4 Spec');

  return (
    <div className={styles.sectionGrid}>
      <div id="sec-form-selection" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Selection controls</h2>
          <span className={styles.cardMeta}>Segmented, chips, switch &amp; reactions</span>
        </div>
        <div className={styles.row}>
          <SegmentedControl
            aria-label="Period"
            value={period}
            onValueChange={setPeriod}
            options={[
              { value: 'day', label: 'Day' },
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' },
            ]}
          />
          <TooltipBar
            aria-label="Quick actions"
            items={[
              { id: 'a', label: 'Reply', icon: ICONS.reply, onClick: () => notify('Reply') },
              { id: 'b', label: 'Bookmark', icon: ICONS.bookmark, onClick: () => notify('Bookmarked', 'accent') },
              { id: 'c', label: 'Share', icon: ICONS.share, onClick: () => notify('Shared') },
            ]}
          />
        </div>
        <div className={styles.row}>
          {chips.map((c) => (
            <Chip key={c} selected onRemove={() => setChips((prev) => prev.filter((x) => x !== c))}>
              {c}
            </Chip>
          ))}
          <Switch checked={autoSave} onCheckedChange={setAutoSave} aria-label="Auto-save" />
          <Reactions.Root multiple value={reactions} onValueChange={setReactions} aria-label="Reactions">
            <Reactions.Item value="spark" icon={ICONS.star} count={reactions.includes('spark') ? 5 : 4} aria-label="Star" />
            <Reactions.Item value="heart" icon={ICONS.heart} count={reactions.includes('heart') ? 12 : 11} aria-label="Heart" />
          </Reactions.Root>
        </div>
        <DemoUsage demoId="sec-form-selection" />
      </div>

      <div className={styles.asymGrid}>
        <div id="sec-form-text" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Text inputs</h2>
            <span className={styles.cardMeta}>Validation &amp; clearable</span>
          </div>
          <TextField label="Project Name" defaultValue="Mercury UI" clearable helperText="Displayed in workspace header." />
          <SearchField placeholder="Filter tokens…" shortcut="⌘K" />
          <InputGroup leading="https://" trailing=".mercury.ui" placeholder="studio" aria-label="Subdomain" />
          <PasswordField placeholder="Enter password" aria-label="Password" />
          <Textarea placeholder="Auto-resizing notes…" aria-label="Notes" />
          <DemoUsage demoId="sec-form-text" />
        </div>

        <div id="sec-form-rich" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Rich inputs</h2>
            <span className={styles.cardMeta}>Multi-select, tags &amp; inline edit</span>
          </div>
          <MultiSelect
            value={multi}
            onValueChange={setMulti}
            options={[
              { value: 'tokens', label: 'Design Tokens' },
              { value: 'motion', label: 'Spring Motion' },
              { value: 'a11y', label: 'WCAG 2.2 AA' },
              { value: 'charts', label: 'Charts' },
            ]}
          />
          <Autocomplete options={['Linear', 'Raycast', 'Vercel', 'Arc', 'Things 3', 'Mercury']} placeholder="Autocomplete inspiration…" />
          <TagInput value={tags} onValueChange={setTags} />
          <div className={styles.spreadRow}>
            <Text size="sm" tone="muted">Editable title</Text>
            <EditableText value={editable} onValueChange={setEditable} />
          </div>
          <div className={styles.spreadRow}>
            <Text size="sm" tone="muted">Quantity</Text>
            <NumberField value={qty} onValueChange={setQty} min={0} max={20} aria-label="Quantity" />
          </div>
          <DemoUsage demoId="sec-form-rich" />
        </div>
      </div>

      <div className={styles.asymGridRev}>
        <div id="sec-form-choices" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Choices &amp; ranges</h2>
            <span className={styles.cardMeta}>OTP, PIN, toggles &amp; sliders</span>
          </div>
          <OTPField length={6} />
          <PINInput length={4} onComplete={(code) => notify(`PIN entered (${code.length} digits)`)} />
          <RangeSlider label="Budget range" defaultValue={[25, 75]} formatValue={(v) => `$${v}k`} />
          <Slider defaultValue={60} aria-label="Volume" />
          <div className={styles.row}>
            <CheckboxGroup
              orientation="horizontal"
              defaultValue={['email']}
              options={[
                { value: 'email', label: 'Email' },
                { value: 'push', label: 'Push' },
              ]}
            />
            <Checkbox defaultChecked aria-label="Standalone check" />
          </div>
          <div className={styles.row}>
            <RadioGroup.Root defaultValue="default">
              <RadioGroup.Item value="default">Default</RadioGroup.Item>
              <RadioGroup.Item value="compact">Compact</RadioGroup.Item>
            </RadioGroup.Root>
            <ToggleGroup
              multiple
              defaultValue={['bold']}
              items={[
                { value: 'bold', label: 'B', 'aria-label': 'Bold' },
                { value: 'italic', label: 'I', 'aria-label': 'Italic' },
                { value: 'code', label: '</>', 'aria-label': 'Code' },
              ]}
            />
          </div>
          <DemoUsage demoId="sec-form-choices" />
        </div>

        <div id="sec-form-pickers" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Pickers &amp; uploads</h2>
            <span className={styles.cardMeta}>Date, time, rating &amp; color</span>
          </div>
          <div className={styles.row}>
            <DatePicker value={date} onValueChange={setDate} />
            <TimePicker value={time} onValueChange={setTime} />
          </div>
          <DateRangePicker value={dateRange} onValueChange={setDateRange} />
          <div className={styles.spreadRow}>
            <Rating value={rating} onValueChange={setRating} />
            <Badge tone="accent">{rating} / 5</Badge>
          </div>
          <ColorPicker value={color} onValueChange={setColor} />
          <Dropzone onFilesChange={(f) => notify(`${f.length} file(s) staged`, 'accent')} />
          <DemoUsage demoId="sec-form-pickers" />
        </div>
      </div>
    </div>
  );
}

export function NavigationSection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [page, setPage] = React.useState(2);
  const [step, setStep] = React.useState(1);
  const [sideId, setSideId] = React.useState('overview');

  return (
    <div className={styles.sectionGrid}>
      <div id="sec-nav-tabs" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Tabs &amp; menubars</h2>
          <span className={styles.cardMeta}>Keyboard roving focus</span>
        </div>
        <Menubar
          menus={[
            {
              label: 'File',
              items: [
                { label: 'New Document', shortcut: '⌘N', onSelect: () => notify('New doc') },
                { label: 'Export', shortcut: '⌘E', onSelect: () => notify('Exported') },
              ],
            },
            {
              label: 'View',
              items: [
                { label: 'Zoom In', shortcut: '⌘+', onSelect: () => notify('Zoomed in') },
                { label: 'Toggle Sidebar', shortcut: '⌘\\', onSelect: () => notify('Toggled sidebar') },
              ],
            },
          ]}
        />
        <Tabs.Root defaultValue="design">
          <Tabs.List>
            <Tabs.Tab value="design">Design</Tabs.Tab>
            <Tabs.Tab value="motion">Motion</Tabs.Tab>
            <Tabs.Tab value="tokens">Tokens</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="design"><Text size="sm" tone="muted">Layered elevation and concentric radii.</Text></Tabs.Panel>
          <Tabs.Panel value="motion"><Text size="sm" tone="muted">Velocity-preserving analytical springs.</Text></Tabs.Panel>
          <Tabs.Panel value="tokens"><Text size="sm" tone="muted">Semantic light/dark/accent/density scales.</Text></Tabs.Panel>
        </Tabs.Root>
        <VerticalTabs
          items={[
            { value: 'general', label: 'General', content: <Text size="sm" tone="muted">Workspace identity, slug, and default timezone.</Text> },
            { value: 'security', label: 'Security', content: <Text size="sm" tone="muted">Passkeys, hardware tokens, and active sessions.</Text> },
            { value: 'billing', label: 'Billing', content: <Text size="sm" tone="muted">Usage quotas and invoice history.</Text> },
          ]}
        />
        <DemoUsage demoId="sec-nav-tabs" />
      </div>

      <div id="sec-nav-wayfinding" className={styles.openBlock}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Wayfinding &amp; steps</h2>
          <span className={styles.cardMeta}>Breadcrumbs, stepper &amp; sidebar</span>
        </div>
        <Breadcrumbs
          items={[
            { label: 'Mercury', onClick: () => notify('Home') },
            { label: 'Components', onClick: () => notify('Components') },
            { label: 'Navigation' },
          ]}
        />
        <Stepper
          activeStep={step}
          onStepClick={setStep}
          steps={[
            { title: 'Account', description: 'Identity' },
            { title: 'Workspace', description: 'Tokens' },
            { title: 'Publish', description: 'Deploy' },
          ]}
        />
        <Pagination page={page} totalPages={9} onPageChange={setPage} />
        <div style={{ display: 'flex', borderRadius: 'var(--mx-radius-md)', overflow: 'hidden', border: '1px solid var(--mx-color-rim)', minHeight: 200 }}>
          <CollapsibleSidebar
            header={<Text weight="semibold" size="sm">Workspace</Text>}
            activeId={sideId}
            onSelect={setSideId}
            sections={[
              {
                title: 'Core',
                items: [
                  { id: 'overview', label: 'Overview', icon: ICONS.home },
                  { id: 'analytics', label: 'Analytics', icon: ICONS.chart },
                  { id: 'settings', label: 'Settings', icon: ICONS.sliders },
                ],
              },
            ]}
          />
          <div style={{ flex: 1, padding: 16 }}>
            <Text size="sm" tone="muted">Selected sidebar section: <strong>{sideId}</strong></Text>
          </div>
        </div>
        <DemoUsage demoId="sec-nav-wayfinding" />
      </div>
    </div>
  );
}

export function FeedbackSection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [overlay, setOverlay] = React.useState(false);
  const [snackOpen, setSnackOpen] = React.useState(true);
  const [notifs, setNotifs] = React.useState<NotificationItem[]>([
    { id: '1', title: 'Release v4.2 live', description: 'Zero regressions across 7 viewports', time: '2m', tone: 'success' },
    { id: '2', title: 'Alex mentioned you', description: 'Check the morph spring timing', time: '18m', tone: 'accent' },
    { id: '3', title: 'Bundle check passed', description: 'All 11 size budgets green', time: '1h', read: true },
  ]);

  return (
    <div className={styles.sectionGrid}>
      <div id="sec-fb-toast" className={styles.stage}>
        <ToastStudioExperience embedded />
        <DemoUsage demoId="sec-fb-toast" />
      </div>

      <div id="sec-fb-alerts" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Alerts &amp; status</h2>
          <span className={styles.cardMeta}>Non-color-only state cues</span>
        </div>
        <Banner tone="accent" action={<Button size="sm" variant="primary" onClick={() => notify('Updated', 'accent')}>Update</Button>}>
          Mercury v4 design tokens and 60fps morph engine are active.
        </Banner>
        <div className={styles.twoCol}>
          <Alert tone="info" title="System update" description="Spring presets are now centralized in motion/spring.ts." />
          <Alert tone="success" title="Checks passed" description="TypeScript, Playwright, and bundle budgets are green." />
          <Alert tone="warning" title="Approaching quota" description="84% of monthly edge compute consumed." />
          <Alert tone="danger" title="Sync paused" description="Reconnect your account to resume live updates." />
        </div>
        <div className={styles.row}>
          <InlineMessage tone="success">All changes saved</InlineMessage>
          <ConnectionStatus />
          <ConnectionStatus status="reconnecting" />
          <ConfirmationPopover
            trigger={<Button size="sm" variant="destructive">Revoke key…</Button>}
            title="Revoke API key?"
            description="Active clients using this key will lose access immediately."
            confirmLabel="Revoke"
            onConfirm={() => notify('API key revoked', 'danger')}
          />
        </div>
        <Snackbar
          open={snackOpen}
          message="Archived 3 notes"
          actionLabel="Undo"
          onAction={() => notify('Restored 3 notes', 'accent')}
          onClose={() => setSnackOpen(false)}
        />
        <DemoUsage demoId="sec-fb-alerts" />
      </div>

      <div className={styles.asymGridRev}>
        <div id="sec-fb-notif" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Notifications</h2>
            <span className={styles.cardMeta}>Unread tracking</span>
          </div>
          <NotificationCenter
            items={notifs}
            onMarkAllRead={() => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })))}
            onItemClick={(id) => setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))}
          />
          <DemoUsage demoId="sec-fb-notif" />
        </div>

        <div id="sec-fb-states" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Loading &amp; states</h2>
            <Button size="sm" variant="outline" onClick={() => setOverlay((v) => !v)}>
              {overlay ? 'Stop loading' : 'Simulate load'}
            </Button>
          </div>
          <LoadingOverlay loading={overlay} label="Refreshing metrics…">
            <PullToRefresh onRefresh={() => new Promise((r) => setTimeout(() => { notify('Refreshed!', 'accent'); r(); }, 600))}>
              <div className={styles.scrollAnchor} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <SuccessState title="Payment confirmed" description="Receipt sent to alex@mercury.ui." />
                <ErrorState title="Connection lost" description="Check your network and retry." action={<Button size="sm" onClick={() => notify('Retrying…')}>Retry</Button>} />
                <EmptyState title="No archived items" description="Archived records will appear here." />
              </div>
            </PullToRefresh>
          </LoadingOverlay>
          <DemoUsage demoId="sec-fb-states" />
        </div>
      </div>
    </div>
  );
}

export function DataSection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [selectedRow, setSelectedRow] = React.useState<string | null>('1');
  const [treeSelected, setTreeSelected] = React.useState('tokens');

  const rows = [
    { id: '1', name: 'LiquidButton', category: 'Signature', gzip: 1.4, status: 'Stable' },
    { id: '2', name: 'MorphingPopover', category: 'Overlay', gzip: 4.1, status: 'Stable' },
    { id: '3', name: 'FluidBottomSheet', category: 'Signature', gzip: 2.2, status: 'Stable' },
    { id: '4', name: 'DataTable', category: 'Data', gzip: 1.9, status: 'Stable' },
  ];

  return (
    <div className={styles.sectionGrid}>
      <div id="sec-data-stats" className={styles.stage}>
        <h2 className={styles.cardTitle}>Stat cards</h2>
        <div className={styles.twoCol}>
        <StatCard label="Active sessions" value={<AnimatedNumber value={14280} />} delta="+18.4%" sparkline={[12, 18, 15, 24, 22, 29, 34]} />
        <StatCard label="Avg morph frame" value="8.2ms" delta="60fps+" deltaTone="accent" sparkline={[32, 24, 14, 10, 9, 8, 8]} />
        </div>
        <DemoUsage demoId="sec-data-stats" />
      </div>

      <div id="sec-data-charts" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Charts &amp; trends</h2>
          <span className={styles.cardMeta}>Touch &amp; keyboard scrubbing</span>
        </div>
        <LineChart
          variant="area"
          height={200}
          series={[
            { id: 'active', label: 'Active', color: CHART_PALETTE[0], data: CHART_SERIES },
            { id: 'ret', label: 'Returning', color: CHART_PALETTE[1], data: CHART_RETENTION },
          ]}
        />
        <div className={styles.twoCol}>
          <BarChart
            height={170}
            data={[
              { label: 'Mon', value: 42 },
              { label: 'Tue', value: 68 },
              { label: 'Wed', value: 54 },
              { label: 'Thu', value: 91 },
              { label: 'Fri', value: 76 },
            ]}
          />
          <DonutChart
            centerLabel="Clients"
            data={[
              { id: 'ios', label: 'iOS', value: 540 },
              { id: 'android', label: 'Android', value: 380 },
              { id: 'desktop', label: 'Desktop', value: 210 },
            ]}
          />
        </div>
        <DemoUsage demoId="sec-data-charts" />
      </div>

      <div className={styles.asymGridRev}>
        <div id="sec-data-gauge" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Gauges &amp; heatmaps</h2>
            <span className={styles.cardMeta}>Compact telemetry</span>
          </div>
          <div className={styles.row} style={{ justifyContent: 'space-around' }}>
            <Gauge value={86} label="Health score" />
            <div style={{ flex: 1, minWidth: 160 }}>
              <Heatmap columns={10} values={[1, 3, 2, 5, 8, 4, 2, 6, 9, 7, 0, 2, 4, 7, 9, 5, 3, 8, 6, 4, 2, 1, 5, 6, 8, 9, 7, 4, 3, 5]} />
            </div>
          </div>
          <DemoUsage demoId="sec-data-gauge" />
        </div>

        <div id="sec-data-table" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Data table</h2>
            <span className={styles.cardMeta}>Click headers to sort</span>
          </div>
          <DataTable
            data={rows}
            selectedId={selectedRow}
            onRowClick={(r) => setSelectedRow(r.id)}
            columns={[
              { key: 'name', header: 'Component', sortable: true },
              { key: 'category', header: 'Group', sortable: true },
              { key: 'gzip', header: 'kB', sortable: true, align: 'end', render: (r) => `${r.gzip} kB` },
              { key: 'status', header: 'Status', render: (r) => <Badge size="sm" tone="success">{r.status}</Badge> },
            ]}
          />
          <DemoUsage demoId="sec-data-table" />
        </div>
      </div>

      <div className={styles.asymGrid}>
        <div id="sec-data-list" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Lists &amp; swipes</h2>
            <span className={styles.cardMeta}>2,000 windowed rows</span>
          </div>
          <VirtualizedList
            items={VIRTUAL_ROWS}
            itemHeight={40}
            height={160}
            renderItem={(item) => (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 12px', borderBottom: '1px solid var(--mx-color-rim-subtle)', fontSize: 13 }}>
                <span>{item.title}</span>
                <Badge size="sm" tone={item.status === 'Synced' ? 'accent' : 'neutral'}>{item.status}</Badge>
              </div>
            )}
          />
          <SwipeableListItem
            title="Swipe left or click Archive"
            subtitle="Non-gesture fallback always available"
            actionTone="accent"
            onAction={() => notify('Archived item', 'accent')}
          />
          <DemoUsage demoId="sec-data-list" />
        </div>

        <div id="sec-data-hierarchy" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Hierarchy &amp; logs</h2>
            <span className={styles.cardMeta}>Timeline, tree &amp; accordion</span>
          </div>
          <Timeline
            items={[
              { id: '1', title: 'Tokens v4 published', description: 'Added elevation 0–5 & density modes', time: '2m ago', tone: 'success' },
              { id: '2', title: 'Morph cache landed', description: 'Zero per-frame reflows', time: '14m ago', tone: 'accent' },
            ]}
          />
          <TreeView
            defaultExpanded={['ui']}
            selectedId={treeSelected}
            onSelect={(n) => setTreeSelected(n.id)}
            nodes={[
              {
                id: 'ui',
                label: 'packages/ui',
                children: [
                  { id: 'tokens', label: 'tokens.css' },
                  { id: 'motion', label: 'spring.ts' },
                  { id: 'signature', label: 'Signature.tsx' },
                ],
              },
            ]}
          />
          <Accordion.Root defaultValue={['q1']}>
            <Accordion.Item value="q1">
              <Accordion.Trigger>Why analytical springs?</Accordion.Trigger>
              <Accordion.Panel>Identical feel across 60, 120, and 240Hz displays with velocity-preserving retargeting.</Accordion.Panel>
            </Accordion.Item>
          </Accordion.Root>
          <Collapsible.Root>
            <Collapsible.Trigger>Show token specs</Collapsible.Trigger>
            <Collapsible.Panel>
              <ListGroup>
                <ListRow title="Sparkline inline" trailing={<Sparkline data={[3, 7, 5, 9, 12, 10, 14]} />} />
              </ListGroup>
            </Collapsible.Panel>
          </Collapsible.Root>
          <DemoUsage demoId="sec-data-hierarchy" />
        </div>
      </div>
    </div>
  );
}

export function GallerySection({ notify }: { notify: (title: string, tone?: 'accent' | 'danger') => void }) {
  const [reorder, setReorder] = React.useState<ReorderItem[]>([
    { id: '1', label: '1. Audit architecture' },
    { id: '2', label: '2. Refine design tokens' },
    { id: '3', label: '3. Polish signature motion' },
  ]);
  const [kanban, setKanban] = React.useState<KanbanColumn[]>([
    { id: 'todo', title: 'Queued', cards: [{ id: 'c1', title: 'Theme presets', tag: 'Tokens' }] },
    { id: 'doing', title: 'In Progress', cards: [{ id: 'c2', title: 'FluidBottomSheet', tag: 'Motion' }] },
    { id: 'done', title: 'Shipped', cards: [{ id: 'c3', title: 'Zero-reflow morph', tag: 'Perf' }] },
  ]);
  const [barReactions, setBarReactions] = React.useState([
    { emoji: 'thumbs-up', label: 'Approve', count: 14, reacted: true },
    { emoji: 'eye', label: 'Watching', count: 8, reacted: false },
    { emoji: 'heart', label: 'Love', count: 5, reacted: false },
  ]);

  const moveKanban = (cardId: string, fromId: string, toId: string) => {
    setKanban((cols) => {
      const card = cols.find((c) => c.id === fromId)?.cards.find((x) => x.id === cardId);
      if (!card) return cols;
      return cols.map((c) => {
        if (c.id === fromId) return { ...c, cards: c.cards.filter((x) => x.id !== cardId) };
        if (c.id === toId) return { ...c, cards: [...c.cards, card] };
        return c;
      });
    });
  };

  return (
    <div className={styles.sectionGrid}>
      <div id="sec-gal-media" className={styles.stage}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Image galleries</h2>
          <span className={styles.cardMeta}>Swiper 14 &amp; lightbox zoom</span>
        </div>
        <CarouselGallery images={GALLERY_IMAGES} />
        <div className={styles.twoCol}>
          <SwipeDeck images={GALLERY_IMAGES} loop />
          <MasonryGallery images={GALLERY_IMAGES.slice(0, 4)} />
        </div>
        <FilmstripGallery images={GALLERY_IMAGES} />
        <DemoUsage demoId="sec-gal-media" />
      </div>

      <div className={styles.asymGrid}>
        <div id="sec-gal-inspect" className={styles.cardSubtle}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Image inspection</h2>
            <span className={styles.cardMeta}>Zoom &amp; compare</span>
          </div>
          <ImageZoom src={GALLERY_IMAGES[0].src} alt={GALLERY_IMAGES[0].alt} />
          <ImageComparison
            beforeSrc={GALLERY_IMAGES[0].src}
            afterSrc={GALLERY_IMAGES[2].src}
            beforeAlt="Blue Hour"
            afterAlt="Sunset"
          />
          <DemoUsage demoId="sec-gal-inspect" />
        </div>

        <div id="sec-gal-layout" className={styles.card}>
          <div className={styles.cardHead}>
            <h2 className={styles.cardTitle}>Layout &amp; reorder</h2>
            <span className={styles.cardMeta}>Split panes &amp; drag list</span>
          </div>
          <ScrollProgress />
          <ResizablePanels
            height={130}
            left={<Text size="sm" tone="muted">Left pane. Drag divider or use arrow keys.</Text>}
            right={<Text size="sm" tone="muted">Right pane resizes smoothly without layout jitter.</Text>}
          />
          <DraggableList items={reorder} onReorder={setReorder} />
          <DemoUsage demoId="sec-gal-layout" />
        </div>
      </div>

      <div id="sec-gal-boards" className={styles.openBlock}>
        <div className={styles.cardHead}>
          <h2 className={styles.cardTitle}>Boards &amp; sharing</h2>
          <span className={styles.cardMeta}>Kanban, toolbar, emoji &amp; share</span>
        </div>
        <KanbanBoard columns={kanban} onMoveCard={moveKanban} />
        <div className={styles.row}>
          <FloatingToolbar
            actions={[
              { id: 'b', label: 'Bold', active: true, onClick: () => notify('Bold') },
              { id: 'i', label: 'Italic', onClick: () => notify('Italic') },
              { id: 'c', label: 'Comment', onClick: () => notify('Comment added') },
            ]}
          />
          <ReactionBar
            items={barReactions}
            onToggle={(emoji) =>
              setBarReactions((prev) =>
                prev.map((r) =>
                  r.emoji === emoji
                    ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
                    : r,
                ),
              )
            }
          />
          <ShareSheet url="https://mercury.ui/v4" trigger={<Button size="sm" variant="outline">Share Sheet</Button>} onShare={(ch) => notify(`Shared via ${ch}`, 'accent')} />
          <Popover.Root>
            <Popover.Trigger render={<Button size="sm" variant="neutral">Emoji</Button>} />
            <Popover.Portal>
              <Popover.Positioner sideOffset={10}>
                <Popover.Popup>
                  <EmojiPicker onSelect={(e) => notify(`Picked ${e}`)} />
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
        </div>
        <DemoUsage demoId="sec-gal-boards" />
      </div>
    </div>
  );
}
