import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const UI_SRC = path.join(ROOT, 'packages', 'ui', 'src');
const UI_PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'packages', 'ui', 'package.json'), 'utf8'));
const VERSION = UI_PKG.version;

const INDEX_FILE = path.join(UI_SRC, 'index.ts');
const OUT_DOCS_DIR = path.join(ROOT, 'docs', 'components');
const OUT_TS_DATA = path.join(ROOT, 'apps', 'playground', 'src', 'docs', 'componentDocs.generated.ts');

/**
 * Category metadata and live demo route mapping.
 */
const CATEGORY_META = [
  { id: 'actions', title: 'Actions', description: 'Buttons, icon buttons, split actions, and pressable triggers.' },
  { id: 'forms', title: 'Forms & Inputs', description: 'Text fields, switches, sliders, checkboxes, radios, OTP, and form primitives.' },
  { id: 'pickers', title: 'Pickers & Selection', description: 'Selects, comboboxes, date/time pickers, color pickers, and upload controls.' },
  { id: 'navigation', title: 'Navigation', description: 'Tabs, docks, sidebars, breadcrumbs, steppers, pagination, and menus.' },
  { id: 'overlays', title: 'Overlays & Popups', description: 'Popovers, dialogs, drawers, bottom sheets, tooltips, and command palettes.' },
  { id: 'feedback', title: 'Feedback & Status', description: 'Toasts, alerts, banners, progress indicators, loaders, and empty states.' },
  { id: 'data', title: 'Data Display & Charts', description: 'Tables, virtualized lists, charts, gauges, heatmaps, timelines, and stat cards.' },
  { id: 'layout', title: 'Layout & Typography', description: 'Surfaces, cards, stacks, grids, containers, headings, text, and icons.' },
  { id: 'media', title: 'Media & Interactive', description: 'Carousels, galleries, lightboxes, zoom, split panes, drag lists, and boards.' },
  { id: 'signature', title: 'Signature Components', description: 'Motion-first Mercury signature surfaces, islands, tabs, and expanding cards.' },
  { id: 'expressive', title: 'Expressive Controls', description: 'Tactile rolling pickers, card stacks, radial gauges, orbit menus, and stickers.' },
  { id: 'experimental', title: 'Experimental', description: 'Fourteen experimental tactile controls including wallets, mixers, pads, and dials.' },
  { id: 'system', title: 'Motion, Theme & Sound', description: 'Providers, spring physics, tactile press hooks, expression scopes, and Web Audio cues.' },
];

const CATEGORY_RULES = [
  { match: (n, f) => f.includes('experimental/'), cat: 'experimental' },
  { match: (n, f) => f.includes('signature/'), cat: 'signature' },
  { match: (n, f) => f.includes('expressive/'), cat: 'expressive' },
  { match: (n, f) => f.includes('motion/') || f.includes('theme/') || f.includes('goo/') || f.includes('highlight/') || n === 'MERCURY_VERSION', cat: 'system' },
  { match: (n, f) => f.includes('button/'), cat: 'actions' },
  { match: (n, f) => f.includes('charts/') || f.includes('data-display/') || f.includes('list-row/'), cat: 'data' },
  { match: (n, f) => f.includes('gallery/') || f.includes('interactive/') || f.includes('scroll-area/'), cat: 'media' },
  { match: (n, f) => f.includes('layout/') || f.includes('primitives/') || f.includes('avatar/') || f.includes('chip/'), cat: 'layout' },
  { match: (n, f) => f.includes('feedback/') || f.includes('toast/') || f.includes('progress/') || f.includes('meter/') || f.includes('skeleton/') || f.includes('empty-state/'), cat: 'feedback' },
  { match: (n, f) => f.includes('overlays/') || f.includes('popover/') || f.includes('dialog/') || f.includes('alert-dialog/') || f.includes('menu/') || f.includes('context-menu/') || f.includes('tooltip/'), cat: 'overlays' },
  { match: (n, f) => f.includes('navigation/') || f.includes('tabs/') || f.includes('dock/') || f.includes('segmented-control/') || f.includes('accordion/') || f.includes('collapsible/'), cat: 'navigation' },
  { match: (n, f) => f.includes('select/') || f.includes('combobox/') || f.includes('Pickers'), cat: 'pickers' },
  { match: () => true, cat: 'forms' },
];

const DEMO_ROUTE_BY_CAT = {
  actions: '#components/foundations/sec-core-buttons',
  forms: '#components/forms/sec-form-text',
  pickers: '#components/popups/sec-pop-selects',
  navigation: '#components/navigation/sec-nav-tabs',
  overlays: '#components/popups/sec-pop-dialogs',
  feedback: '#components/feedback/sec-fb-alerts',
  data: '#components/data/sec-data-charts',
  layout: '#components/foundations/sec-core-surfaces',
  media: '#components/gallery/sec-gal-media',
  signature: '#components/signature/sec-sig-actions',
  expressive: '#gallery/exp-tactile-studio',
  experimental: '#components/experimental/exp-lab',
  system: '#components/foundations/sec-core-surfaces',
};

const SPECIFIC_ROUTES = {
  Button: '#components/foundations/sec-core-buttons',
  IconButton: '#components/foundations/sec-core-buttons',
  ButtonGroup: '#components/foundations/sec-core-buttons',
  SplitButton: '#components/foundations/sec-core-buttons',
  Heading: '#components/foundations/sec-core-type',
  Text: '#components/foundations/sec-core-type',
  Link: '#components/foundations/sec-core-type',
  Badge: '#components/foundations/sec-core-identity',
  Tag: '#components/foundations/sec-core-identity',
  StatusDot: '#components/foundations/sec-core-identity',
  Avatar: '#components/foundations/sec-core-identity',
  AvatarGroup: '#components/foundations/sec-core-identity',
  Spinner: '#components/foundations/sec-core-identity',
  CircularProgress: '#components/foundations/sec-core-identity',
  Progress: '#components/foundations/sec-core-surfaces',
  Meter: '#components/foundations/sec-core-surfaces',
  Skeleton: '#components/foundations/sec-core-surfaces',
  Popover: '#components/popups/demo-popover',
  Select: '#components/popups/sec-pop-selects',
  Combobox: '#components/popups/sec-pop-selects',
  Menu: '#components/popups/sec-pop-menus',
  ContextMenu: '#components/popups/sec-pop-menus',
  Tooltip: '#components/popups/sec-pop-menus',
  HoverCard: '#components/popups/sec-pop-menus',
  Dialog: '#components/popups/sec-pop-dialogs',
  AlertDialog: '#components/popups/sec-pop-dialogs',
  Drawer: '#components/popups/sec-pop-dialogs',
  BottomSheet: '#components/popups/sec-pop-dialogs',
  Sheet: '#components/popups/sec-pop-dialogs',
  ActionSheet: '#components/popups/sec-pop-dialogs',
  FullscreenDialog: '#components/popups/sec-pop-dialogs',
  SpeedDial: '#components/popups/sec-pop-dialogs',
  SegmentedControl: '#components/forms/sec-form-selection',
  TooltipBar: '#components/forms/sec-form-selection',
  Chip: '#components/forms/sec-form-selection',
  Switch: '#components/forms/sec-form-selection',
  Reactions: '#components/forms/sec-form-selection',
  Input: '#components/forms/sec-form-text',
  Field: '#components/forms/sec-form-text',
  TextField: '#components/forms/sec-form-text',
  SearchField: '#components/forms/sec-form-text',
  PasswordField: '#components/forms/sec-form-text',
  Textarea: '#components/forms/sec-form-text',
  InputGroup: '#components/forms/sec-form-text',
  MultiSelect: '#components/forms/sec-form-rich',
  Autocomplete: '#components/forms/sec-form-rich',
  TagInput: '#components/forms/sec-form-rich',
  EditableText: '#components/forms/sec-form-rich',
  NumberField: '#components/forms/sec-form-rich',
  OTPField: '#components/forms/sec-form-choices',
  PINInput: '#components/forms/sec-form-choices',
  Slider: '#components/forms/sec-form-choices',
  RangeSlider: '#components/forms/sec-form-choices',
  Checkbox: '#components/forms/sec-form-choices',
  CheckboxGroup: '#components/forms/sec-form-choices',
  RadioGroup: '#components/forms/sec-form-choices',
  Toggle: '#components/forms/sec-form-choices',
  ToggleGroup: '#components/forms/sec-form-choices',
  Calendar: '#components/forms/sec-form-pickers',
  DatePicker: '#components/forms/sec-form-pickers',
  DateRangePicker: '#components/forms/sec-form-pickers',
  TimePicker: '#components/forms/sec-form-pickers',
  Rating: '#components/forms/sec-form-pickers',
  ColorPicker: '#components/forms/sec-form-pickers',
  Dropzone: '#components/forms/sec-form-pickers',
  FileUpload: '#components/forms/sec-form-pickers',
  Tabs: '#components/navigation/sec-nav-tabs',
  VerticalTabs: '#components/navigation/sec-nav-tabs',
  Menubar: '#components/navigation/sec-nav-tabs',
  Breadcrumbs: '#components/navigation/sec-nav-wayfinding',
  Stepper: '#components/navigation/sec-nav-wayfinding',
  Pagination: '#components/navigation/sec-nav-wayfinding',
  Sidebar: '#components/navigation/sec-nav-wayfinding',
  CollapsibleSidebar: '#components/navigation/sec-nav-wayfinding',
  Toaster: '#components/feedback/sec-fb-toast',
  toast: '#components/feedback/sec-fb-toast',
  createToaster: '#components/feedback/sec-fb-toast',
  useToast: '#components/feedback/sec-fb-toast',
  Alert: '#components/feedback/sec-fb-alerts',
  Banner: '#components/feedback/sec-fb-alerts',
  InlineMessage: '#components/feedback/sec-fb-alerts',
  Snackbar: '#components/feedback/sec-fb-alerts',
  UndoToast: '#components/feedback/sec-fb-alerts',
  ConfirmationPopover: '#components/feedback/sec-fb-alerts',
  CopyButton: '#components/feedback/sec-fb-alerts',
  ConnectionStatus: '#components/feedback/sec-fb-alerts',
  NotificationCenter: '#components/feedback/sec-fb-notif',
  LoadingOverlay: '#components/feedback/sec-fb-states',
  PullToRefresh: '#components/feedback/sec-fb-states',
  EmptyState: '#components/feedback/sec-fb-states',
  ErrorState: '#components/feedback/sec-fb-states',
  SuccessState: '#components/feedback/sec-fb-states',
  StatCard: '#components/data/sec-data-stats',
  LineChart: '#components/data/sec-data-charts',
  AreaChart: '#components/data/sec-data-charts',
  BarChart: '#components/data/sec-data-charts',
  DonutChart: '#components/data/sec-data-charts',
  Sparkline: '#components/data/sec-data-charts',
  Gauge: '#components/data/sec-data-gauge',
  RadialProgress: '#components/data/sec-data-gauge',
  Heatmap: '#components/data/sec-data-gauge',
  CalendarHeatmap: '#components/data/sec-data-gauge',
  DataTable: '#components/data/sec-data-table',
  SortableTable: '#components/data/sec-data-table',
  VirtualizedList: '#components/data/sec-data-list',
  SwipeableListItem: '#components/data/sec-data-list',
  Timeline: '#components/data/sec-data-hierarchy',
  ActivityFeed: '#components/data/sec-data-hierarchy',
  TreeView: '#components/data/sec-data-hierarchy',
  Accordion: '#components/data/sec-data-hierarchy',
  Collapsible: '#components/data/sec-data-hierarchy',
  CarouselGallery: '#components/gallery/sec-gal-media',
  SwipeDeck: '#components/gallery/sec-gal-media',
  FilmstripGallery: '#components/gallery/sec-gal-media',
  MasonryGallery: '#components/gallery/sec-gal-media',
  Lightbox: '#components/gallery/sec-gal-media',
  ImageZoom: '#components/gallery/sec-gal-inspect',
  ImageComparison: '#components/gallery/sec-gal-inspect',
  ResizablePanels: '#components/gallery/sec-gal-layout',
  DraggableList: '#components/gallery/sec-gal-layout',
  ReorderableGrid: '#components/gallery/sec-gal-layout',
  ScrollProgress: '#components/gallery/sec-gal-layout',
  KanbanBoard: '#components/gallery/sec-gal-boards',
  FloatingToolbar: '#components/gallery/sec-gal-boards',
  EmojiPicker: '#components/gallery/sec-gal-boards',
  ReactionBar: '#components/gallery/sec-gal-boards',
  ShareSheet: '#components/gallery/sec-gal-boards',
  LiquidButton: '#components/signature/sec-sig-actions',
  MorphingPopover: '#components/signature/sec-sig-actions',
  DynamicIsland: '#components/signature/sec-sig-actions',
  LiquidTabs: '#components/signature/sec-sig-tabs',
  AnimatedNumber: '#components/signature/sec-sig-metrics',
  ElasticSwitch: '#components/signature/sec-sig-controls',
  LiquidSlider: '#components/signature/sec-sig-controls',
  ExpandableCard: '#components/signature/sec-sig-expand',
  FluidBottomSheet: '#components/signature/sec-sig-sheets',
  MorphingSearch: '#components/signature/sec-sig-sheets',
  MercuryDock: '#components/signature/sec-sig-sheets',
  SmartToastStack: '#components/signature/sec-sig-toasts',
  RollingPicker: '#gallery/exp-world-clock',
  CardStack: '#gallery/exp-card-stack',
  PeelCard: '#gallery/exp-card-stack',
  LiquidRange: '#gallery/exp-tactile-studio',
  SegmentedGauge: '#gallery/exp-tactile-studio',
  OrbitMenu: '#gallery/exp-tactile-studio',
  MorphingFab: '#gallery/exp-tactile-studio',
  KineticType: '#gallery/exp-tactile-studio',
  ElasticAccordion: '#gallery/exp-tactile-studio',
  StickerBadge: '#gallery/exp-tactile-studio',
  MagneticDock: '#gallery/exp-tactile-studio',
};

function toSlug(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

function resolveModuleFile(relImport, fromDir = UI_SRC) {
  const base = path.join(fromDir, relImport);
  for (const ext of ['', '.tsx', '.ts', '/index.tsx', '/index.ts']) {
    if (fs.existsSync(base + ext) && fs.statSync(base + ext).isFile()) return base + ext;
  }
  return null;
}

function followReexport(file, sourceName, depth = 0) {
  if (!file || depth > 4) return file;
  const src = fs.readFileSync(file, 'utf8');
  const re = /export\s*\{([\s\S]*?)\}\s*from\s*'([^']+)'/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const items = m[1]
      .split(',')
      .map((s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '').trim())
      .filter(Boolean);
    for (const item of items) {
      if (item.startsWith('type ')) continue;
      const asMatch = item.match(/^(\w+)\s+as\s+(\w+)$/);
      const expName = asMatch ? asMatch[2] : item;
      const targetName = asMatch ? asMatch[1] : item;
      if (expName === sourceName) {
        const nextFile = resolveModuleFile(m[2], path.dirname(file));
        return followReexport(nextFile, targetName, depth + 1);
      }
    }
  }
  return file;
}

/**
 * Parse all value exports from packages/ui/src/index.ts (skipping `type ...` exports).
 */
function parseIndexExports() {
  const src = fs.readFileSync(INDEX_FILE, 'utf8');
  const entries = [];
  const seen = new Set();

  // Direct const export (MERCURY_VERSION)
  if (src.includes('export const MERCURY_VERSION')) {
    entries.push({ name: 'MERCURY_VERSION', sourceName: 'MERCURY_VERSION', relImport: './index', file: INDEX_FILE, aliasOf: null });
    seen.add('MERCURY_VERSION');
  }

  const re = /export\s*\{([\s\S]*?)\}\s*from\s*'([^']+)'/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const block = m[1];
    const relImport = m[2];
    const initialFile = resolveModuleFile(relImport);
    const items = block
      .split(',')
      .map((s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '').trim())
      .filter(Boolean);

    for (const item of items) {
      if (item.startsWith('type ')) continue;
      const asMatch = item.match(/^(\w+)\s+as\s+(\w+)$/);
      const sourceName = asMatch ? asMatch[1] : item;
      const exportName = asMatch ? asMatch[2] : item;
      if (seen.has(exportName)) continue;
      seen.add(exportName);
      entries.push({
        name: exportName,
        sourceName,
        relImport,
        file: followReexport(initialFile, sourceName),
        aliasOf: asMatch ? sourceName : null,
      });
    }
  }
  return entries;
}

function sanitizeText(str) {
  return String(str || '')
    .replace(/\u2014/g, ' - ')
    .replace(/\u2013/g, '-')
    .replace(/[\u2726\u2605\u2665\u3030]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract JSDoc comment immediately preceding an index in source text.
 */
function extractPrecedingJsDoc(src, index) {
  const before = src.slice(Math.max(0, index - 1600), index).trimEnd();
  if (!before.endsWith('*/')) return '';
  const start = before.lastIndexOf('/**');
  if (start === -1) return '';
  const body = before.slice(start + 3, -2);
  if (body.includes('*/')) return '';
  return sanitizeText(
    body
      .split('\n')
      .map((line) => line.replace(/^\s*\*\s?/, '').trim())
      .filter((line) => line && !line.startsWith('@'))
      .join(' '),
  );
}

/**
 * Find matching closing brace starting from opening `{` index.
 */
function findMatchingBrace(src, openIdx) {
  let depth = 0;
  let inStr = null;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    const prev = src[i - 1];
    if (inStr) {
      if (ch === inStr && prev !== '\\') inStr = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      inStr = ch;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

/**
 * Extract prop rows from an `interface FooProps` or `type FooProps = { ... }` body.
 */
function parsePropsBody(body) {
  const props = [];
  // Normalize single-line semicolon-separated properties onto separate lines when outside braces/parens
  let expanded = '';
  let bd = 0;
  let pd = 0;
  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (ch === '{') bd++;
    else if (ch === '}') bd--;
    else if (ch === '(') pd++;
    else if (ch === ')') pd--;
    expanded += ch;
    if (ch === ';' && bd === 0 && pd === 0 && body[i + 1] !== '\n') {
      expanded += '\n';
    }
  }
  const lines = expanded.split('\n');
  let pendingDoc = [];
  let inBlockComment = false;
  let current = null;
  let braceDepth = 0;
  let parenDepth = 0;

  const flushCurrent = () => {
    if (!current) return;
    const raw = current.text.trim().replace(/;$/, '').trim();
    const pm = raw.match(/^(['"]?[\w-]+['"]?)(\?)?\s*:\s*([\s\S]+)$/);
    if (pm) {
      const propName = pm[1].replace(/^['"]|['"]$/g, '');
      const optional = Boolean(pm[2]);
      const type = pm[3].replace(/\s+/g, ' ').trim();
      props.push({
        name: propName,
        type,
        required: !optional,
        defaultValue: '',
        description: sanitizeText(current.doc) || defaultPropDescription(propName),
      });
    }
    current = null;
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!current) {
      if (trimmed.startsWith('/**') || inBlockComment) {
        inBlockComment = true;
        const cleaned = trimmed
          .replace(/^\/\*\*/, '')
          .replace(/\*\/$/, '')
          .replace(/^\*\s?/, '')
          .trim();
        if (cleaned) pendingDoc.push(cleaned);
        if (trimmed.includes('*/')) inBlockComment = false;
        continue;
      }
      if (!trimmed || trimmed.startsWith('//')) continue;
      current = { text: trimmed, doc: pendingDoc.join(' ').trim() };
      pendingDoc = [];
    } else {
      current.text += ' ' + trimmed;
    }

    for (const ch of trimmed) {
      if (ch === '{') braceDepth++;
      else if (ch === '}') braceDepth--;
      else if (ch === '(') parenDepth++;
      else if (ch === ')') parenDepth--;
    }

    if (braceDepth <= 0 && parenDepth <= 0 && (trimmed.endsWith(';') || trimmed.endsWith(','))) {
      braceDepth = 0;
      parenDepth = 0;
      flushCurrent();
    }
  }
  flushCurrent();
  return props;
}

function defaultPropDescription(name) {
  const map = {
    className: 'Additional CSS class name applied to the root element.',
    style: 'Inline CSS style overrides.',
    children: 'Component content.',
    ref: 'Forwarded DOM ref.',
    value: 'Controlled value.',
    defaultValue: 'Initial uncontrolled value.',
    onValueChange: 'Callback fired when the value changes.',
    checked: 'Controlled checked state.',
    defaultChecked: 'Initial uncontrolled checked state.',
    onCheckedChange: 'Callback fired when checked state changes.',
    open: 'Controlled open state.',
    defaultOpen: 'Initial uncontrolled open state.',
    onOpenChange: 'Callback fired when open state changes.',
    disabled: 'Disables interaction and applies disabled styling.',
    size: 'Visual size scale.',
    variant: 'Visual style variant.',
    tone: 'Semantic or material surface tone.',
    material: 'Full-surface Mercury color material.',
    expression: 'Component-level expression override (essential, expressive, or experimental).',
    label: 'Visible or accessible label.',
    title: 'Primary heading or title content.',
    description: 'Supporting secondary text.',
    placeholder: 'Placeholder text shown when empty.',
    options: 'List of selectable option items.',
    items: 'Array of items rendered by the component.',
    min: 'Minimum numeric value.',
    max: 'Maximum numeric value.',
    step: 'Numeric increment step.',
    side: 'Preferred placement side relative to the trigger.',
    align: 'Alignment along the trigger edge.',
    'aria-label': 'Accessible name for screen readers.',
    shape: 'Surface silhouette or corner geometry.',
    radius: 'Border radius token override.',
    loading: 'Displays a loading indicator and disables activation.',
    loadingLabel: 'Accessible or visible label shown while loading.',
    successLabel: 'Label shown when status is "success".',
    leftIcon: 'Leading icon rendered before the label.',
    rightIcon: 'Trailing icon rendered after the label.',
    fullWidth: 'Stretches the control to fill its container width.',
    attached: 'Joins child controls into a single connected bar.',
    orientation: 'Layout axis ("horizontal" or "vertical").',
    getItemKey: 'Returns a stable React key for each virtualized item.',
    overscan: 'Extra rows rendered outside the viewport to reduce flicker.',
    itemHeight: 'Fixed height in pixels for each row.',
    height: 'Container height in pixels or CSS length.',
    width: 'Container width in pixels or CSS length.',
    emptyText: 'Fallback copy rendered when no items match.',
    selectedId: 'ID of the currently selected row or node.',
    onRowClick: 'Callback fired when a row is activated via click or keyboard.',
    onSelect: 'Callback fired when the current selection changes.',
    initialSnap: 'Zero-based snap index used when the sheet opens.',
    nodes: 'Hierarchical tree data rendered by the component.',
    defaultExpanded: 'Initially expanded node IDs.',
    columns: 'Column definitions for table or grid layout.',
    data: 'Dataset array rendered by the component.',
    renderItem: 'Render function for each item.',
    icon: 'Icon element displayed alongside content.',
    badge: 'Optional badge or count indicator.',
    shortcut: 'Keyboard shortcut hint label.',
    src: 'Source URL of the media asset.',
    alt: 'Alternative text describing the image.',
    scale: 'Zoom scale multiplier.',
    duration: 'Animation or display duration in milliseconds.',
    position: 'Viewport anchor position.',
    placement: 'Preferred placement relative to the anchor.',
    readOnly: 'Prevents user edits while keeping content readable.',
    required: 'Marks the field as required for form submission.',
    autoFocus: 'Focuses the element automatically on mount.',
    id: 'HTML element id.',
    name: 'Form field name attribute.',
    maxLength: 'Maximum allowed character count.',
    onClick: 'Click event handler.',
    onDismiss: 'Callback fired when dismissed.',
    onClose: 'Callback fired when closed.',
    onClear: 'Callback fired when cleared.',
    clearable: 'Shows a clear button when the field has a value.',
    error: 'Validation error message.',
    helperText: 'Supporting guidance text displayed below the control.',
    hint: 'Contextual helper or validation message.',
    status: 'Visual/interactive state indicator.',
    swatches: 'Preset color swatch values.',
    range: 'Selected start and end date range tuple.',
    trigger: 'Trigger element that opens the overlay.',
    action: 'Action button or element rendered in the component.',
  };
  return map[name] ?? '';
}

/**
 * Extract default values from function parameter destructuring for a component.
 */
function extractDefaults(src, componentName) {
  const defaults = new Map();
  const fnRe = new RegExp(`(?:function\\s+${componentName}|const\\s+${componentName}\\s*=\\s*(?:React\\.forwardRef[^(]*\\()?\\s*(?:function\\s*\\w*)?)\\s*\\(\\s*\\{([\\s\\S]{0,1200}?)\\}`, 'm');
  const m = src.match(fnRe);
  if (!m) return defaults;
  const destruct = m[1];
  const pairRe = /(['"]?[\w-]+['"]?)\s*(?::\s*\w+\s*)?=\s*([^,\n}]+)/g;
  let pm;
  while ((pm = pairRe.exec(destruct)) !== null) {
    const k = pm[1].replace(/^['"]|['"]$/g, '');
    const v = pm[2].trim();
    if (v && v.length <= 36 && !v.includes('(')) {
      defaults.set(k, v);
    }
  }
  return defaults;
}

/**
 * Extract compound sub-parts (`export const Dialog = { Root, Trigger, ... }` or `Object.assign(CardRoot, { Header, ... })`).
 */
function extractCompoundParts(src, name) {
  const assignRe = new RegExp(`export\\s+const\\s+${name}\\s*=\\s*Object\\.assign\\([^,]+,\\s*\\{([\\s\\S]*?)\\}\\)`);
  const objRe = new RegExp(`export\\s+const\\s+${name}\\s*=\\s*\\{([\\s\\S]*?)\\};`);
  const m = src.match(assignRe) || src.match(objRe);
  if (!m) return [];
  const body = m[1];
  const parts = [];
  for (const raw of body.split(',')) {
    const clean = raw.replace(/\/\/.*/g, '').trim();
    if (!clean) continue;
    const key = clean.split(':')[0].trim();
    if (/^[A-Z]\w*$/.test(key)) parts.push(key);
  }
  return parts;
}

/**
 * Find props interface for a component inside its source file.
 */
function extractPropsForComponent(src, name) {
  const candidateNames = [
    `${name}Props`,
    `${name}RootProps`,
    name.endsWith('Group') ? `${name}Props` : null,
  ].filter(Boolean);

  for (const iface of candidateNames) {
    const ifaceRe = new RegExp(`export\\s+interface\\s+${iface}(?:<[^>]*>)?(?:\\s+extends\\s+([^{]+))?\\s*\\{`);
    const m = ifaceRe.exec(src);
    if (m) {
      const openIdx = m.index + m[0].length - 1;
      const closeIdx = findMatchingBrace(src, openIdx);
      if (closeIdx > openIdx) {
        const body = src.slice(openIdx + 1, closeIdx);
        const extendsClause = m[1] ? m[1].replace(/\s+/g, ' ').trim() : '';
        return { props: parsePropsBody(body), extendsClause };
      }
    }
  }

  // Inline props type on function signature: `export function Foo({ ... }: { ... })`
  const inlineRe = new RegExp(`export\\s+function\\s+${name}\\s*\\([\\s\\S]{0,600}?:\\s*\\{`);
  const im = inlineRe.exec(src);
  if (im) {
    const openIdx = im.index + im[0].length - 1;
    const closeIdx = findMatchingBrace(src, openIdx);
    if (closeIdx > openIdx) {
      return { props: parsePropsBody(src.slice(openIdx + 1, closeIdx)), extendsClause: '' };
    }
  }

  return { props: [], extendsClause: '' };
}

function classifyKind(name, subParts, src) {
  if (name === 'MERCURY_VERSION' || /^[A-Z0-9_]+$/.test(name)) return 'constant';
  if (name.startsWith('use')) return 'hook';
  if (/^[a-z]/.test(name)) return 'utility';
  if (name.endsWith('Provider') || name === 'ExpressionScope' || name === 'Toaster') return 'provider';
  if (subParts.length > 0) return 'compound';
  if (src && new RegExp(`export\\s+const\\s+${name}\\s*=\\s*\\w+;`).test(src)) return 'alias';
  return 'component';
}

function defaultSummary(name, kind, cat, subParts, aliasOf) {
  if (aliasOf) return `Alias of ${aliasOf}.`;
  if (kind === 'constant') return `Exported library constant (${name}).`;
  if (kind === 'hook') return `${name} is a React hook for ${cat.toLowerCase()} state in MercuryUI applications.`;
  if (kind === 'utility') return `${name} is a MercuryUI helper for ${cat.toLowerCase()} workflows.`;
  if (kind === 'compound') return `${name} is a compound ${cat.toLowerCase()} control composed of ${subParts.map((p) => `${name}.${p}`).join(', ')}.`;
  return `${name} is a MercuryUI ${cat.toLowerCase()} ${kind} with token-driven styling, visible focus, and reduced-motion support.`;
}

function accessibilityNotes(name, kind, cat) {
  if (kind === 'hook' || kind === 'utility' || kind === 'constant') {
    return 'Respects user reduced-motion preferences when paired with MotionProvider.';
  }
  if (name === 'DataTable' || name === 'SortableTable') {
    return 'Interactive and selectable tables use role="grid" with cell-focused roving tabindex. Arrow keys move between cells; Enter or Space activates the row and ignores nested interactive controls.';
  }
  if (name === 'TreeView') {
    return 'Implements the APG tree pattern: each item is a focusable treeitem with aria-expanded and aria-selected. Arrow keys move, expand, and collapse; Home and End jump to the first and last visible items; Enter or Space selects.';
  }
  if (name === 'Calendar') {
    return 'Implements the APG date-grid pattern with a roving tabindex, arrow-key day movement, PageUp/PageDown month changes, aria-selected on the chosen day, and aria-current="date" for today.';
  }
  if (name === 'ImageZoom') {
    return 'The zoom stage is a button with aria-pressed. Enter or Space toggles zoom from the center; Escape exits zoom without closing a parent overlay.';
  }
  if (name === 'Combobox') {
    return 'The text field needs an accessible name via aria-label, aria-labelledby, or a wrapping Field label. The chevron button is labeled separately.';
  }
  if (name === 'CommandPalette' || name === 'SpotlightSearch') {
    return 'The search field is labeled and shows a focus-visible ring. Arrow keys, Home, and End move the active option; Enter runs it; Escape closes the dialog.';
  }
  if (name === 'BottomSheet' || name === 'Sheet' || name === 'FluidBottomSheet') {
    return 'Traps focus, restores it to the trigger, and dismisses on Escape. Multi-snap sheets expose a Resize sheet button that cycles snap heights from the keyboard.';
  }
  if (name === 'LineChart' || name === 'AreaChart' || name === 'BarChart' || name === 'DonutChart' || name === 'Sparkline') {
    return 'Charts expose a text alternative through labels and values. Interactive points remain reachable without relying on color alone.';
  }
  if (name === 'VirtualizedList' || name === 'ListItem') {
    return 'The list is keyboard reachable. Offscreen rows stay out of the tab order until rendered.';
  }
  if (name === 'Timeline' || name === 'ActivityFeed') {
    return 'Timeline entries are rendered in document order with visible status text, not color alone.';
  }
  if (name === 'StatCard' || name === 'Gauge' || name === 'Heatmap' || name === 'CalendarHeatmap' || name === 'DescriptionList' || name === 'ChartLegend' || name === 'ChartTooltip') {
    return 'Values are available as text. Color encodes status only alongside a label or numeric value.';
  }
  if (name === 'ListGroup' || name === 'ListRow' || name === 'SwipeableListItem') {
    return 'Rows are keyboard operable. Swipe actions have a visible button or keyboard equivalent.';
  }
  if (cat === 'overlays') {
    return 'Manages focus trapping, Escape key dismissal, scroll locking, and focus restoration to the trigger element.';
  }
  if (cat === 'forms' || cat === 'pickers') {
    return 'Supports keyboard navigation, visible :focus-visible rings, ARIA state attributes, and 48px minimum touch targets.';
  }
  if (cat === 'navigation') {
    return 'Implements roving keyboard focus (Arrow keys, Home, End) and semantic ARIA landmarks or tablist roles.';
  }
  if (cat === 'data') {
    return 'Uses semantic roles, visible focus, and WCAG AA+ contrast in light, dark, and system themes. Interactive data widgets expose keyboard alternatives for pointer actions.';
  }
  if (cat === 'actions') {
    return 'Supports Enter and Space activation, aria-busy loading semantics, and reduced-motion fallbacks.';
  }
  return 'Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.';
}

function buildUsageSnippet(entry) {
  const { name, kind, subParts, props } = entry;
  if (name === 'Calendar') {
    return `import { Calendar } from '@mercuryui/ui';\n\nexport function Example() {\n  return <Calendar value={new Date(2027, 0, 15)} onSelect={(date) => console.log(date)} />;\n}`;
  }
  if (name === 'BottomSheet' || name === 'Sheet') {
    return `import { BottomSheet } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <BottomSheet open onOpenChange={() => {}} title="Quick share" snapPoints={[0.45, 0.85]}>\n      Copy a link or export the current view.\n    </BottomSheet>\n  );\n}`;
  }
  if (name === 'FluidBottomSheet') {
    return `import { FluidBottomSheet } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <FluidBottomSheet open onOpenChange={() => {}} title="Filters" snapPoints={[0.42, 0.86]}>\n      Narrow results by status and owner.\n    </FluidBottomSheet>\n  );\n}`;
  }
  if (name === 'Button') {
    return `import { Button } from '@mercuryui/ui';\n\nexport function Example() {\n  return <Button variant="accent">Save changes</Button>;\n}`;
  }
  if (name === 'Chip') {
    return `import { Chip } from '@mercuryui/ui';\n\nexport function Example() {\n  return <Chip selected>Draft</Chip>;\n}`;
  }
  if (name === 'CommandPalette' || name === 'SpotlightSearch') {
    return `import { CommandPalette } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <CommandPalette\n      open\n      onOpenChange={() => {}}\n      items={[{ id: 'save', label: 'Save changes', onSelect: () => {} }]}\n    />\n  );\n}`;
  }
  if (name === 'TreeView') {
    return `import { TreeView } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <TreeView\n      defaultExpanded={['design']}\n      nodes={[\n        { id: 'design', label: 'Design', children: [{ id: 'tokens', label: 'Tokens' }] },\n        { id: 'docs', label: 'Docs' },\n      ]}\n    />\n  );\n}`;
  }
  if (name === 'DataTable' || name === 'SortableTable') {
    return `import { DataTable } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <DataTable\n      label="Components"\n      data={[{ id: 'btn', name: 'Button', status: 'Stable' }]}\n      columns={[\n        { key: 'name', header: 'Name', sortable: true },\n        { key: 'status', header: 'Status' },\n      ]}\n    />\n  );\n}`;
  }
  if (name === 'Toaster') {
    return `import { Button, Toaster, toast } from '@mercuryui/ui';

export function Example() {
  return (
    <>
      <Toaster position="top-center" />
      <Button onClick={() => toast.success('Saved changes')}>Save</Button>
    </>
  );
}`;
  }
  if (name === 'toast') {
    return `import { toast } from '@mercuryui/ui';

toast.success('Saved');
toast.error('Payment failed', { description: 'Card declined' });
toast.promise(save(), {
  loading: 'Saving…',
  success: 'Saved',
  error: (err) => \`Failed: \${String(err)}\`,
});`;
  }
  if (name === 'DynamicIsland') {
    return `import { DynamicIsland } from '@mercuryui/ui';

export function Example() {
  return (
    <DynamicIsland
      state="idle"
      title="Night Swim"
      subtitle="1:24"
      secondary={{ label: 'Timer', icon: '5m' }}
      actions={<button type="button">Pause</button>}
    />
  );
}`;
  }
  if (name === 'MERCURY_VERSION') {
    return `import { MERCURY_VERSION } from '@mercuryui/ui';\n\nconsole.log(MERCURY_VERSION); // "${VERSION}"`;
  }
  if (kind === 'hook') {
    return `import { ${name} } from '@mercuryui/ui';\n\nfunction Example() {\n  const result = ${name}();\n  return null;\n}`;
  }
  if (kind === 'utility') {
    return `import { ${name} } from '@mercuryui/ui';`;
  }
  if (kind === 'constant') {
    return `import { ${name} } from '@mercuryui/ui';`;
  }
  if (subParts.length > 0) {
    if (name === 'Card') {
      return `import { Card } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Card tone="butter" silhouette="editorial">\n      <Card.Header>\n        <Card.Title>Studio Notes</Card.Title>\n      </Card.Header>\n      <Card.Body>Content inside a color-blocked Mercury card.</Card.Body>\n    </Card>\n  );\n}`;
    }
    if (name === 'Tabs') {
      return `import { Tabs } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Tabs.Root defaultValue="design">\n      <Tabs.List>\n        <Tabs.Tab value="design">Design</Tabs.Tab>\n        <Tabs.Tab value="motion">Motion</Tabs.Tab>\n      </Tabs.List>\n      <Tabs.Panel value="design">Design tokens and layout.</Tabs.Panel>\n      <Tabs.Panel value="motion">Analytical spring physics.</Tabs.Panel>\n    </Tabs.Root>\n  );\n}`;
    }
    if (name === 'Dialog' || name === 'AlertDialog') {
      return `import { Button, ${name} } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <${name}.Root>\n      <${name}.Trigger render={<Button variant="accent">Open</Button>} />\n      <${name}.Portal>\n        <${name}.Backdrop />\n        <${name}.Popup>\n          <${name}.Title>Confirm action</${name}.Title>\n          <${name}.Description>Review details before continuing.</${name}.Description>\n          <${name}.Close>Close</${name}.Close>\n        </${name}.Popup>\n      </${name}.Portal>\n    </${name}.Root>\n  );\n}`;
    }
    if (name === 'Select') {
      return `import { Select } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Select.Root defaultValue="expressive">\n      <Select.Trigger>\n        <Select.Value />\n        <Select.Icon />\n      </Select.Trigger>\n      <Select.Portal>\n        <Select.Positioner>\n          <Select.Popup>\n            <Select.List>\n              <Select.Item value="essential"><Select.ItemText>Essential</Select.ItemText></Select.Item>\n              <Select.Item value="expressive"><Select.ItemText>Expressive</Select.ItemText></Select.Item>\n            </Select.List>\n          </Select.Popup>\n        </Select.Positioner>\n      </Select.Portal>\n    </Select.Root>\n  );\n}`;
    }
    if (name === 'Popover') {
      return `import { Button, Popover } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Popover.Root>\n      <Popover.Trigger render={<Button variant="neutral">Open Popover</Button>} />\n      <Popover.Portal>\n        <Popover.Positioner sideOffset={12}>\n          <Popover.Popup>\n            <Popover.Title>Quick Settings</Popover.Title>\n            <Popover.Description>Adjust options right from the trigger.</Popover.Description>\n            <Popover.Close>Done</Popover.Close>\n          </Popover.Popup>\n        </Popover.Positioner>\n      </Popover.Portal>\n    </Popover.Root>\n  );\n}`;
    }
    if (name === 'Menu' || name === 'DropdownMenu') {
      return `import { Button, ${name} } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <${name}.Root>\n      <${name}.Trigger render={<Button variant="neutral">Actions</Button>} />\n      <${name}.Portal>\n        <${name}.Positioner sideOffset={10}>\n          <${name}.Popup>\n            <${name}.Item>Duplicate</${name}.Item>\n            <${name}.Item>Share link</${name}.Item>\n            <${name}.Separator />\n            <${name}.Item>Delete</${name}.Item>\n          </${name}.Popup>\n        </${name}.Positioner>\n      </${name}.Portal>\n    </${name}.Root>\n  );\n}`;
    }
    if (name === 'ContextMenu') {
      return `import { ContextMenu } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <ContextMenu.Root>\n      <ContextMenu.Trigger>Right-click this area</ContextMenu.Trigger>\n      <ContextMenu.Portal>\n        <ContextMenu.Positioner>\n          <ContextMenu.Popup>\n            <ContextMenu.Item>Inspect</ContextMenu.Item>\n            <ContextMenu.Item>Copy link</ContextMenu.Item>\n          </ContextMenu.Popup>\n        </ContextMenu.Positioner>\n      </ContextMenu.Portal>\n    </ContextMenu.Root>\n  );\n}`;
    }
    if (name === 'Combobox') {
      return `import { Combobox } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Combobox.Root items={['Tokyo', 'Paris', 'New York']}>\n      <Combobox.InputControl placeholder="Search city..." aria-label="City" />\n      <Combobox.Portal>\n        <Combobox.Positioner sideOffset={8}>\n          <Combobox.Popup>\n            <Combobox.List>\n              {(item: string) => <Combobox.Item key={item} value={item}>{item}</Combobox.Item>}\n            </Combobox.List>\n          </Combobox.Popup>\n        </Combobox.Positioner>\n      </Combobox.Portal>\n    </Combobox.Root>\n  );\n}`;
    }
    if (name === 'Accordion') {
      return `import { Accordion } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Accordion.Root>\n      <Accordion.Item value="motion">\n        <Accordion.Header>\n          <Accordion.Trigger>How does Mercury motion work?</Accordion.Trigger>\n        </Accordion.Header>\n        <Accordion.Panel>Analytical springs with automatic reduced-motion fallbacks.</Accordion.Panel>\n      </Accordion.Item>\n    </Accordion.Root>\n  );\n}`;
    }
    if (name === 'Collapsible') {
      return `import { Collapsible } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Collapsible.Root>\n      <Collapsible.Trigger>Toggle details</Collapsible.Trigger>\n      <Collapsible.Panel>Expandable technical notes.</Collapsible.Panel>\n    </Collapsible.Root>\n  );\n}`;
    }
    if (name === 'Field') {
      return `import { Field, Input } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Field.Root>\n      <Field.Label>Display name</Field.Label>\n      <Input placeholder="Studio Mercury" />\n      <Field.Description>Shown publicly in your workspace.</Field.Description>\n    </Field.Root>\n  );\n}`;
    }
    if (name === 'RadioGroup') {
      return `import { RadioGroup } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <RadioGroup.Root defaultValue="expressive">\n      <RadioGroup.Item value="essential" label="Essential" />\n      <RadioGroup.Item value="expressive" label="Expressive" />\n      <RadioGroup.Item value="experimental" label="Experimental" />\n    </RadioGroup.Root>\n  );\n}`;
    }
    if (name === 'Dock') {
      return `import { Dock } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Dock.Root aria-label="Workspace actions">\n      <Dock.Item label="Home" active>H</Dock.Item>\n      <Dock.Item label="Search">S</Dock.Item>\n    </Dock.Root>\n  );\n}`;
    }
    if (name === 'Reactions') {
      return `import { Reactions } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <Reactions.Root multiple defaultValue={['thumbs-up']} aria-label="Reactions">\n      <Reactions.Item value="thumbs-up" emoji="thumbs-up" count={12} />\n      <Reactions.Item value="flame" emoji="flame" count={5} />\n      <Reactions.Item value="heart" emoji="heart" count={8} />\n    </Reactions.Root>\n  );\n}`;
    }
    const innerParts = subParts.slice(1, 4).map((p) => `      <${name}.${p} />`).join('\n');
    return `import { ${name} } from '@mercuryui/ui';\n\nexport function Example() {\n  return (\n    <${name}.${subParts[0]}>\n${innerParts || `      {/* ${name} content */}`}\n    </${name}.${subParts[0]}>\n  );\n}`;
  }

  // Build sensible JSX props from required props
  const sampleLabel = name.replace(/([a-z])([A-Z])/g, '$1 $2');
  const reqProps = props.filter((p) => p.required && p.name !== 'children').slice(0, 3);
  const propStrings = reqProps.map((p) => {
    if (p.name === 'aria-label' || p.name === 'ariaLabel' || p.name === 'label') return `${p.name}="${sampleLabel}"`;
    if (p.name === 'title') return `${p.name}="${sampleLabel}"`;
    if (p.type === 'string' || p.type.includes("'")) return `${p.name}="${sampleLabel}"`;
    if (p.type === 'number') return `${p.name}={50}`;
    if (p.type === 'boolean') return `${p.name}={true}`;
    if (p.type.includes('[]')) return `${p.name}={[]}`;
    if (p.type.includes('=>')) return `${p.name}={() => {}}`;
    if (p.type.includes('ReactElement') || p.name === 'trigger') return `${p.name}={<button type="button">Open ${sampleLabel}</button>}`;
    if (p.type.includes('ReactNode')) return `${p.name}="${sampleLabel}"`;
    if (p.type.includes('Date')) return `${p.name}={new Date(2027, 0, 1)}`;
    return `${p.name}="${sampleLabel}"`;
  });
  const hasChildren = props.some((p) => p.name === 'children') || ['Button', 'Badge', 'Chip', 'Card', 'Surface', 'Alert', 'Banner', 'StickerBadge', 'StretchableButton', 'ThemeProvider', 'MotionProvider', 'ExpressionScope'].includes(name);
  const propChunk = propStrings.length ? ' ' + propStrings.join(' ') : '';
  const childText = name === 'Badge' || name === 'Tag' ? 'New' : name === 'Alert' || name === 'Banner' ? 'Changes saved' : sampleLabel;
  const jsx = hasChildren ? `<${name}${propChunk}>${childText}</${name}>` : `<${name}${propChunk} />`;
  return `import { ${name} } from '@mercuryui/ui';\n\nexport function Example() {\n  return ${jsx};\n}`;
}

function buildDocs() {
  const exportsList = parseIndexExports();
  const fileCache = new Map();
  const readFile = (f) => {
    if (!f) return '';
    if (!fileCache.has(f)) fileCache.set(f, fs.readFileSync(f, 'utf8'));
    return fileCache.get(f);
  };

  const docs = exportsList.map((exp) => {
    const src = readFile(exp.file);
    const relSourcePath = exp.file ? path.relative(ROOT, exp.file).replaceAll('\\', '/') : 'packages/ui/src/index.ts';
    const catId = CATEGORY_RULES.find((r) => r.match(exp.name, relSourcePath))?.cat ?? 'forms';
    const catMeta = CATEGORY_META.find((c) => c.id === catId) ?? CATEGORY_META[0];
    const constAliasMatch = src.match(new RegExp(`export\\s+const\\s+${exp.sourceName}\\s*=\\s*(\\w+);`));
    const resolvedTargetName = exp.aliasOf ?? (constAliasMatch ? constAliasMatch[1] : null);
    const subParts = extractCompoundParts(src, resolvedTargetName ?? exp.sourceName);
    const kind = exp.aliasOf ? 'alias' : classifyKind(exp.sourceName, subParts, src);

    // Find declaration index for JSDoc summary
    const declRe = new RegExp(`export\\s+(?:function|const)\\s+${exp.sourceName}\\b`);
    const dm = declRe.exec(src);
    const jsdoc = dm ? extractPrecedingJsDoc(src, dm.index) : '';

    const { props, extendsClause } = extractPropsForComponent(src, resolvedTargetName ?? exp.sourceName);
    const defaults = extractDefaults(src, resolvedTargetName ?? exp.sourceName);
    for (const p of props) {
      if (defaults.has(p.name)) p.defaultValue = defaults.get(p.name);
    }

    const aliasOf = exp.aliasOf ?? (constAliasMatch ? constAliasMatch[1] : null);
    const summary = jsdoc || defaultSummary(exp.name, kind, catMeta.title, subParts, aliasOf);
    const entry = {
      name: exp.name,
      slug: toSlug(exp.name),
      kind,
      category: catId,
      categoryTitle: catMeta.title,
      sourcePath: relSourcePath,
      aliasOf,
      summary,
      subParts,
      extendsClause,
      props,
      demoRoute: SPECIFIC_ROUTES[exp.name] ?? SPECIFIC_ROUTES[exp.sourceName] ?? DEMO_ROUTE_BY_CAT[catId],
      accessibility: accessibilityNotes(exp.name, kind, catId),
      importCode: `import { ${exp.name} } from '@mercuryui/ui';`,
      usageCode: '',
    };
    entry.usageCode = buildUsageSnippet(entry);
    return entry;
  });

  // 1. Write generated TypeScript data for the playground Docs view
  fs.mkdirSync(path.dirname(OUT_TS_DATA), { recursive: true });
  const tsOut = `/* Auto-generated by scripts/generate-docs.mjs. Run \`npm run docs:generate\` after changing exports. */

export interface ComponentPropDoc {
  name: string;
  type: string;
  required: boolean;
  defaultValue: string;
  description: string;
}

export interface ComponentDocEntry {
  name: string;
  slug: string;
  kind: 'component' | 'compound' | 'provider' | 'hook' | 'utility' | 'constant' | 'alias';
  category: string;
  categoryTitle: string;
  sourcePath: string;
  aliasOf: string | null;
  summary: string;
  subParts: string[];
  extendsClause: string;
  props: ComponentPropDoc[];
  demoRoute: string;
  accessibility: string;
  importCode: string;
  usageCode: string;
}

export interface DocCategoryMeta {
  id: string;
  title: string;
  description: string;
}

export const DOC_CATEGORIES: DocCategoryMeta[] = ${JSON.stringify(CATEGORY_META, null, 2)};

export const COMPONENT_DOCS: ComponentDocEntry[] = ${JSON.stringify(docs, null, 2)};
`;
  fs.writeFileSync(OUT_TS_DATA, tsOut, 'utf8');

  // 2. Write Markdown reference docs per category in docs/components/
  fs.mkdirSync(OUT_DOCS_DIR, { recursive: true });
  const escMd = (s) => String(s || '').replaceAll('|', '\\|').replaceAll('\n', ' ');

  const indexLines = [
    `# MercuryUI v${VERSION} Component Reference`,
    '',
    `Complete API reference for all **${docs.length}** exports from \`@mercuryui/ui\`.`,
    '',
    '## Categories',
    '',
    '| Category | Exports | Description |',
    '| --- | ---: | --- |',
  ];

  for (const cat of CATEGORY_META) {
    const items = docs.filter((d) => d.category === cat.id);
    indexLines.push(`| [${cat.title}](./${cat.id}.md) | ${items.length} | ${cat.description} |`);

    const md = [
      `# ${cat.title}`,
      '',
      cat.description,
      '',
      `[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)`,
      '',
      '## Contents',
      '',
      ...items.map((d) => `- [\`${d.name}\`](#${d.name.toLowerCase()}) (${d.kind})`),
      '',
    ];

    for (const d of items) {
      md.push(`---`, '', `## ${d.name}`, '');
      md.push(d.summary, '');
      md.push(`- **Kind**: \`${d.kind}\``);
      md.push(`- **Source**: \`${d.sourcePath}\``);
      if (d.aliasOf) md.push(`- **Alias of**: \`${d.aliasOf}\``);
      if (d.subParts.length > 0) {
        md.push(`- **Parts**: ${d.subParts.map((p) => `\`${d.name}.${p}\``).join(', ')}`);
      }
      if (d.extendsClause) {
        md.push(`- **Extends**: \`${d.extendsClause}\``);
      }
      md.push('');
      md.push('```tsx', d.usageCode, '```', '');

      if (d.props.length > 0) {
        md.push('### Props', '');
        md.push('| Prop | Type | Default | Description |');
        md.push('| --- | --- | --- | --- |');
        for (const p of d.props) {
          const nameCell = p.required ? `\`${p.name}\` *` : `\`${p.name}\``;
          const typeCell = `\`${escMd(p.type)}\``;
          const defCell = p.defaultValue ? `\`${escMd(p.defaultValue)}\`` : '-';
          const descCell = escMd(p.description) || '-';
          md.push(`| ${nameCell} | ${typeCell} | ${defCell} | ${descCell} |`);
        }
        md.push('');
      }

      md.push(`**Accessibility**: ${d.accessibility}`, '');
    }

    fs.writeFileSync(path.join(OUT_DOCS_DIR, `${cat.id}.md`), md.join('\n'), 'utf8');
  }

  indexLines.push(
    '',
    '## Experimental Subpath & Aliases',
    '',
    '- **Experimental controls**: The 14 experimental components are available from `@mercuryui/ui/experimental` and remain re-exported from `@mercuryui/ui` for backwards compatibility.',
    '- **Aliases**: Convenience aliases (marked `alias` in the table below, such as `Carousel` → `CarouselGallery`, `Sheet` → `BottomSheet`, `SpotlightSearch` → `CommandPalette`, `SortableTable` → `DataTable`, `ActivityFeed` → `Timeline`, `TextArea` → `Textarea`, `NumberInput` → `NumberField`, `OTPInput` → `OTPField`, `PasswordInput` → `PasswordField`, `FloatingDock` → `MercuryDock`, `StackedToasts` → `SmartToastStack`, `AnimatedCounter`/`NumberTicker` → `AnimatedNumber`) are retained for compatibility. Prefer the canonical export names in new code.',
    '- **Input vs. TextField**: `Input` wraps `@base-ui/react/input` (recommended for new forms). `TextField` is a lightweight native `<input>` wrapper with prefix/suffix/clearable slots.',
    '',
    '## Alphabetical Index',
    '',
    '| Export | Kind | Category | Source |',
    '| --- | --- | --- | --- |',
  );
  for (const d of [...docs].sort((a, b) => a.name.localeCompare(b.name))) {
    indexLines.push(`| [\`${d.name}\`](./${d.category}.md#${d.name.toLowerCase()}) | \`${d.kind}\` | ${d.categoryTitle} | \`${d.sourcePath}\` |`);
  }
  indexLines.push('');
  fs.writeFileSync(path.join(OUT_DOCS_DIR, 'README.md'), indexLines.join('\n'), 'utf8');

  console.log(`Generated docs for ${docs.length} exports across ${CATEGORY_META.length} categories.`);
}

buildDocs();
