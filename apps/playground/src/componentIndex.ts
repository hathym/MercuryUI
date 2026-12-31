import type { ShowcaseCategory } from './sections/ShowcaseSections';

export type ExampleTabId =
  | 'focus'
  | 'activity'
  | 'habits'
  | 'finance'
  | 'onboarding'
  | 'weather'
  | 'planner';

export interface IndexedComponent {
  id: string;
  name: string;
  section: ShowcaseCategory;
  anchorId: string;
  summary: string;
  keywords?: string[];
  exampleTab?: ExampleTabId;
}

/**
 * Complete index of individual Mercury components and application examples
 * for direct navigation and target highlighting via CommandPalette (⌘K).
 */
export const COMPONENT_INDEX: IndexedComponent[] = [
  /* ── Signature ── */
  { id: 'c-liquid-button', name: 'LiquidButton', section: 'signature', anchorId: 'sec-sig-actions', summary: 'Capsule button with idle, loading, success & error morph states', keywords: ['liquid', 'capsule', 'status', 'publish'] },
  { id: 'c-morphing-popover', name: 'MorphingPopover', section: 'signature', anchorId: 'sec-sig-actions', summary: 'Droplet-morphing popover emerging from its trigger', keywords: ['popover', 'morph', 'gooey', 'neck'] },
  { id: 'c-dynamic-island', name: 'DynamicIsland', section: 'signature', anchorId: 'sec-sig-actions', summary: 'Drag to expand a live activity and merge a second control', keywords: ['island', 'status', 'recording', 'live'] },
  { id: 'c-liquid-tabs', name: 'LiquidTabs', section: 'signature', anchorId: 'sec-sig-tabs', summary: 'Shared-element tabs with dual velocity-preserving springs', keywords: ['tabs', 'indicator', 'spring'] },
  { id: 'c-animated-number', name: 'AnimatedNumber', section: 'signature', anchorId: 'sec-sig-metrics', summary: 'Smoothly interpolating tabular numeric readout', keywords: ['counter', 'ticker', 'metric', 'revenue', 'number'] },
  { id: 'c-elastic-switch', name: 'ElasticSwitch', section: 'signature', anchorId: 'sec-sig-controls', summary: 'Drag-or-tap switch with stretching tactile thumb', keywords: ['switch', 'toggle', 'elastic', 'drag'] },
  { id: 'c-liquid-slider', name: 'LiquidSlider', section: 'signature', anchorId: 'sec-sig-controls', summary: 'Slider with floating value bubble readout', keywords: ['slider', 'range', 'bubble'] },
  { id: 'c-expandable-card', name: 'ExpandableCard', section: 'signature', anchorId: 'sec-sig-expand', summary: 'Origin-aware expanding card with full modal focus trap', keywords: ['card', 'expand', 'modal', 'detail'] },
  { id: 'c-fluid-sheet', name: 'FluidBottomSheet', section: 'signature', anchorId: 'sec-sig-sheets', summary: 'Velocity-aware multi-snap bottom sheet with rubber-band drag', keywords: ['sheet', 'bottom sheet', 'snap', 'drawer'] },
  { id: 'c-morphing-search', name: 'MorphingSearch', section: 'signature', anchorId: 'sec-sig-sheets', summary: 'Compact trigger expanding into live suggestions panel', keywords: ['search', 'recents', 'suggestions'] },
  { id: 'c-mercury-dock', name: 'MercuryDock', section: 'signature', anchorId: 'sec-sig-sheets', summary: 'Magnifying liquid icon navigation dock', keywords: ['dock', 'navigation', 'magnify'] },
  { id: 'c-smart-toast', name: 'SmartToastStack', section: 'signature', anchorId: 'sec-sig-toasts', summary: 'Hover-expanding stacked notifications with progress & undo', keywords: ['toast', 'stack', 'undo', 'notifications'] },

  /* ── Foundations ── */
  { id: 'c-button', name: 'Button', section: 'foundations', anchorId: 'sec-core-buttons', summary: 'Refined matte button with variants, sizes & loading state', keywords: ['primary', 'secondary', 'outline', 'ghost', 'destructive'] },
  { id: 'c-icon-button', name: 'IconButton', section: 'foundations', anchorId: 'sec-core-buttons', summary: 'Circular tactile icon-only action button', keywords: ['icon', 'circle', 'action'] },
  { id: 'c-split-button', name: 'SplitButton', section: 'foundations', anchorId: 'sec-core-buttons', summary: 'Primary action paired with dropdown menu options', keywords: ['split', 'dropdown', 'deploy'] },
  { id: 'c-typography', name: 'Heading & Text', section: 'foundations', anchorId: 'sec-core-type', summary: 'DM Sans display + UI hierarchy & optical tracking', keywords: ['typography', 'heading', 'text', 'link', 'font'] },
  { id: 'c-badge', name: 'Badge & Tag', section: 'foundations', anchorId: 'sec-core-identity', summary: 'Semantic status badges, dots & removable tags', keywords: ['badge', 'tag', 'status dot', 'chip'] },
  { id: 'c-avatar', name: 'Avatar & AvatarGroup', section: 'foundations', anchorId: 'sec-core-identity', summary: 'Identity avatars with overflow stacking & spinner', keywords: ['avatar', 'spinner', 'circular progress'] },
  { id: 'c-progress', name: 'Progress, Meter & Skeleton', section: 'foundations', anchorId: 'sec-core-surfaces', summary: 'Radius scale, elevation, progress bars & loading skeletons', keywords: ['radius', 'elevation', 'progress', 'meter', 'skeleton'] },

  /* ── Popups & Overlays ── */
  { id: 'c-popover', name: 'Popover', section: 'popups', anchorId: 'demo-popover', summary: 'Fluid droplet popover emerging cleanly from trigger', keywords: ['popup', 'popover', 'overlay'] },
  { id: 'c-select', name: 'Select', section: 'popups', anchorId: 'sec-pop-selects', summary: 'Collision-safe list and color-swatch grid select', keywords: ['select', 'dropdown', 'swatch', 'color'] },
  { id: 'c-combobox', name: 'Combobox', section: 'popups', anchorId: 'sec-pop-selects', summary: 'Filterable timezone picker with keyboard navigation', keywords: ['combobox', 'autocomplete', 'timezone'] },
  { id: 'c-menu', name: 'Menu & ContextMenu', section: 'popups', anchorId: 'sec-pop-menus', summary: 'Keyboard menus, shortcuts & right-click context actions', keywords: ['menu', 'context menu', 'shortcut', 'right-click'] },
  { id: 'c-tooltip', name: 'Tooltip & HoverCard', section: 'popups', anchorId: 'sec-pop-menus', summary: 'Compact contextual tips and rich hover preview cards', keywords: ['tooltip', 'hovercard', 'preview'] },
  { id: 'c-dialog', name: 'Dialog & AlertDialog', section: 'popups', anchorId: 'sec-pop-dialogs', summary: 'Centered modal on desktop, swipeable sheet on mobile', keywords: ['dialog', 'modal', 'alert dialog', 'confirm'] },
  { id: 'c-drawer', name: 'Drawer', section: 'popups', anchorId: 'sec-pop-dialogs', summary: 'Slide-over panel with focus trap, inert background & scroll lock', keywords: ['drawer', 'panel', 'inspector'] },
  { id: 'c-action-sheet', name: 'ActionSheet & Fullscreen', section: 'popups', anchorId: 'sec-pop-dialogs', summary: 'Mobile action sheet and immersive fullscreen dialog', keywords: ['action sheet', 'fullscreen', 'modal'] },
  { id: 'c-speed-dial', name: 'SpeedDial', section: 'popups', anchorId: 'sec-pop-dialogs', summary: 'Floating radial quick-action launcher', keywords: ['speed dial', 'fab', 'quick actions'] },

  /* ── Forms & Pickers ── */
  { id: 'c-segmented', name: 'SegmentedControl', section: 'forms', anchorId: 'sec-form-selection', summary: 'Capsule radio switcher with gliding spring highlight', keywords: ['segmented', 'radio', 'capsule'] },
  { id: 'c-tooltip-bar', name: 'TooltipBar & Reactions', section: 'forms', anchorId: 'sec-form-selection', summary: 'Floating icon bar, chips, switch & reaction toggles', keywords: ['tooltip bar', 'chip', 'switch', 'reactions'] },
  { id: 'c-text-field', name: 'TextField & SearchField', section: 'forms', anchorId: 'sec-form-text', summary: 'Text input, clearable search, password & textarea', keywords: ['input', 'textfield', 'search', 'password', 'textarea', 'input group'] },
  { id: 'c-multi-select', name: 'MultiSelect & TagInput', section: 'forms', anchorId: 'sec-form-rich', summary: 'Multi-select, autocomplete, tags, editable text & number field', keywords: ['multiselect', 'autocomplete', 'tag input', 'editable', 'number'] },
  { id: 'c-otp', name: 'OTPField & PINInput', section: 'forms', anchorId: 'sec-form-choices', summary: 'Verification code & PIN entry with keyboard progression', keywords: ['otp', 'pin', 'code', 'verify'] },
  { id: 'c-slider', name: 'Slider & RangeSlider', section: 'forms', anchorId: 'sec-form-choices', summary: 'Tactile single & dual-thumb sliders, checkbox & radio', keywords: ['slider', 'range', 'checkbox', 'radio', 'toggle group'] },
  { id: 'c-date-picker', name: 'DatePicker & TimePicker', section: 'forms', anchorId: 'sec-form-pickers', summary: 'Date, range, time, rating, color picker & file dropzone', keywords: ['calendar', 'date', 'time', 'rating', 'color', 'dropzone', 'upload'] },

  /* ── Navigation ── */
  { id: 'c-tabs', name: 'Tabs, VerticalTabs & Menubar', section: 'navigation', anchorId: 'sec-nav-tabs', summary: 'Horizontal, vertical tabs & desktop menubar with roving focus', keywords: ['tabs', 'vertical tabs', 'menubar'] },
  { id: 'c-breadcrumbs', name: 'Breadcrumbs, Stepper & Pagination', section: 'navigation', anchorId: 'sec-nav-wayfinding', summary: 'Wayfinding breadcrumbs, steps, pagination & collapsible sidebar', keywords: ['breadcrumbs', 'stepper', 'pagination', 'sidebar'] },

  /* ── Feedback ── */
  { id: 'c-toaster', name: 'Toaster & toast', section: 'feedback', anchorId: 'sec-fb-toast', summary: 'Spring-morphing pill toasts with promise flow, progress, undo patch & drag dismiss', keywords: ['toast', 'toaster', 'ding', 'morph', 'promise', 'progress', 'undo', 'notification'] },
  { id: 'c-alert', name: 'Alert & Banner', section: 'feedback', anchorId: 'sec-fb-alerts', summary: 'Semantic alerts, banners, inline status & confirm popover', keywords: ['alert', 'banner', 'snackbar', 'copy', 'connection', 'confirm'] },
  { id: 'c-notifications', name: 'NotificationCenter', section: 'feedback', anchorId: 'sec-fb-notif', summary: 'Grouped unread inbox with one-click mark-all-read', keywords: ['notification', 'inbox', 'unread'] },
  { id: 'c-loading-overlay', name: 'LoadingOverlay & States', section: 'feedback', anchorId: 'sec-fb-states', summary: 'Animated Mercury-mark loader, pull-to-refresh & state cards', keywords: ['loading', 'loader', 'pull to refresh', 'empty', 'error', 'success'] },

  /* ── Data & Charts ── */
  { id: 'c-stat-card', name: 'StatCard', section: 'data', anchorId: 'sec-data-stats', summary: 'Metric headline cards with delta badge and inline sparkline', keywords: ['stat', 'kpi', 'sparkline'] },
  { id: 'c-charts', name: 'LineChart, BarChart & DonutChart', section: 'data', anchorId: 'sec-data-charts', summary: 'Interactive SVG charts with touch & keyboard scrubbing', keywords: ['line chart', 'area chart', 'bar chart', 'donut', 'chart'] },
  { id: 'c-gauge', name: 'Gauge & Heatmap', section: 'data', anchorId: 'sec-data-gauge', summary: 'Radial health gauge and activity intensity heatmap', keywords: ['gauge', 'heatmap', 'activity'] },
  { id: 'c-data-table', name: 'DataTable', section: 'data', anchorId: 'sec-data-table', summary: 'Sortable tabular grid with row selection & aligned numerals', keywords: ['table', 'sort', 'grid', 'rows'] },
  { id: 'c-virtual-list', name: 'VirtualizedList', section: 'data', anchorId: 'sec-data-list', summary: 'Smoothly windowed 2,000-row list & swipeable item actions', keywords: ['virtual', 'list', 'swipeable', '2000'] },
  { id: 'c-timeline', name: 'Timeline, TreeView & Accordion', section: 'data', anchorId: 'sec-data-hierarchy', summary: 'Event timeline, collapsible tree view, accordion & collapsible', keywords: ['timeline', 'tree', 'accordion', 'collapsible'] },

  /* ── Gallery & Interactive ── */
  { id: 'c-carousel', name: 'Carousel, SwipeDeck & Masonry', section: 'gallery', anchorId: 'sec-gal-media', summary: 'Swiper 14 carousels, swipe deck, filmstrip, masonry & lightbox', keywords: ['carousel', 'swiper', 'deck', 'filmstrip', 'masonry', 'lightbox'] },
  { id: 'c-image-zoom', name: 'ImageZoom & ImageComparison', section: 'gallery', anchorId: 'sec-gal-inspect', summary: 'Interactive zoom stage and before/after wipe slider', keywords: ['zoom', 'compare', 'before after', 'image'] },
  { id: 'c-resizable', name: 'ResizablePanels & DraggableList', section: 'gallery', anchorId: 'sec-gal-layout', summary: 'Keyboard-accessible split panes, scroll progress & drag reorder', keywords: ['resizable', 'split pane', 'draggable', 'reorder'] },
  { id: 'c-kanban', name: 'KanbanBoard & ShareSheet', section: 'gallery', anchorId: 'sec-gal-boards', summary: 'Column board, floating toolbar, emoji picker & share sheet', keywords: ['kanban', 'board', 'toolbar', 'emoji', 'share'] },

  /* ── Experimental Components ── */
  { id: 'c-exp-pad', name: 'ElasticNumberPad', section: 'experimental', anchorId: 'exp-lab', summary: 'Number keypad with spring-compressed keys and live readout', keywords: ['number', 'pad', 'keypad', 'finance'] },
  { id: 'c-exp-prog', name: 'LiquidProgress', section: 'experimental', anchorId: 'exp-lab', summary: 'Capsule progress bar with wave fill and large percentage readout', keywords: ['liquid', 'progress', 'bar'] },
  { id: 'c-exp-mcheck', name: 'MorphingCheckbox', section: 'experimental', anchorId: 'exp-lab', summary: 'Shape-shifting checkbox with stroke draw & spark burst', keywords: ['checkbox', 'morph', 'habit'] },
  { id: 'c-exp-time', name: 'RollingTimePicker', section: 'experimental', anchorId: 'exp-lab', summary: 'Weighted momentum hour & minute drum picker', keywords: ['rolling', 'time', 'picker', 'drum'] },
  { id: 'c-exp-cal', name: 'KineticCalendar', section: 'experimental', anchorId: 'exp-lab', summary: 'Tactile month calendar with bouncy date selection', keywords: ['calendar', 'date', 'kinetic'] },
  { id: 'c-exp-stretch', name: 'StretchableButton', section: 'experimental', anchorId: 'exp-lab', summary: 'Rubber-band pointer-following button with elastic recoil', keywords: ['stretch', 'elastic', 'button'] },
  { id: 'c-exp-react', name: 'StickerReactions', section: 'experimental', anchorId: 'exp-lab', summary: 'Collectible rotated die-cut sticker reaction bar', keywords: ['sticker', 'reactions', 'counter'] },
  { id: 'c-exp-magseg', name: 'MagneticSegmentedControl', section: 'experimental', anchorId: 'exp-lab', summary: 'Cursor-attracted segmented pill with velocity spring', keywords: ['magnetic', 'segmented', 'control'] },
  { id: 'c-exp-wallet', name: 'SwipeableCardWallet', section: 'experimental', anchorId: 'exp-lab', summary: 'Overlapping consumer card wallet with fling & tap cycling', keywords: ['wallet', 'cards', 'swipe', 'finance'] },
  { id: 'c-exp-bnav', name: 'ElasticBottomNavigation', section: 'experimental', anchorId: 'exp-lab', summary: 'Floating capsule navigation bar with elastic indicator', keywords: ['bottom', 'nav', 'elastic'] },
  { id: 'c-exp-dial', name: 'InteractiveRadialDial', section: 'experimental', anchorId: 'exp-lab', summary: 'Scrubbable rotary dial with tactile segments', keywords: ['radial', 'dial', 'timer', 'gauge'] },
  { id: 'c-exp-pull', name: 'PullToReveal', section: 'experimental', anchorId: 'exp-lab', summary: 'Rubber-band pull-down curtain with hidden studio tray', keywords: ['pull', 'reveal', 'gesture'] },
  { id: 'c-exp-mnotif', name: 'MorphingNotification', section: 'experimental', anchorId: 'exp-lab', summary: 'Expandable capsule-to-card tactile notification', keywords: ['morphing', 'notification', 'pill'] },
  { id: 'c-exp-mixer', name: 'DraggableColorMixer', section: 'experimental', anchorId: 'exp-lab', summary: 'Interactive pigment bowl to blend & apply live Mercury tints', keywords: ['color', 'mixer', 'pigment', 'draggable'] },

  /* ── App Examples (7 Consumer Products) ── */
  { id: 'e-focus', name: 'App · Focus Timer', section: 'examples', exampleTab: 'focus', anchorId: 'sec-examples-stage', summary: 'Typographic focus timer with draggable radial duration dial', keywords: ['focus', 'timer', 'dial', 'pomodoro'] },
  { id: 'e-activity', name: 'App · Activity Tracker', section: 'examples', exampleTab: 'activity', anchorId: 'sec-examples-stage', summary: 'Playful movement tracker with segmented gauges & scrubbable bars', keywords: ['activity', 'fitness', 'gauge', 'steps'] },
  { id: 'e-habits', name: 'App · Habit Tracker', section: 'examples', exampleTab: 'habits', anchorId: 'sec-examples-stage', summary: 'Daily rituals with morphing stamps & collectible sticker badges', keywords: ['habits', 'rituals', 'streak', 'badges'] },
  { id: 'e-finance', name: 'App · Personal Finance', section: 'examples', exampleTab: 'finance', anchorId: 'sec-examples-stage', summary: 'Monumental numerals, swipeable card wallet & elastic transfer pad', keywords: ['finance', 'wallet', 'money', 'cards'] },
  { id: 'e-onboarding', name: 'App · Illustrated Learning', section: 'examples', exampleTab: 'onboarding', anchorId: 'sec-examples-stage', summary: 'Hand-drawn illustrated onboarding cards, peel flashcards & quiz', keywords: ['onboarding', 'learning', 'illustrated', 'quiz'] },
  { id: 'e-weather', name: 'App · Gesture Weather', section: 'examples', exampleTab: 'weather', anchorId: 'sec-examples-stage', summary: 'Color-blocked sky mood canvas with hourly scrubber & pull-to-reveal', keywords: ['weather', 'sky', 'forecast', 'gesture'] },
  { id: 'e-planner', name: 'App · Daily Planner', section: 'examples', exampleTab: 'planner', anchorId: 'sec-examples-stage', summary: 'Minimal tactile schedule with rolling time picker & elastic nav', keywords: ['planner', 'daily', 'schedule', 'calendar'] },
];
