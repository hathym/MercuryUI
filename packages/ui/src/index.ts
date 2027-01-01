export { MERCURY_VERSION } from './version';

/* ── Existing Core & Refined Exports ── */
export {
  Button,
  type ButtonProps,
  type ButtonVariant,
  type ButtonSize,
  type ButtonRadius,
  type ButtonShape,
  type ButtonState,
} from './button/Button';
export {
  IconButton,
  ButtonGroup,
  SplitButton,
  type IconButtonProps,
  type ButtonGroupProps,
  type SplitButtonProps,
  type SplitButtonOption,
} from './button/ButtonExtras';
export {
  Popover,
  type PopoverRootProps,
  type PopoverTriggerProps,
  type PopoverPortalProps,
  type PopoverPositionerProps,
  type PopoverPopupProps,
  type PopoverTitleProps,
  type PopoverDescriptionProps,
  type PopoverCloseProps,
} from './popover/Popover';
export { Dialog, type DialogRootProps } from './dialog/Dialog';
export { AlertDialog, type AlertDialogActionProps } from './alert-dialog/AlertDialog';
export { Select, type SelectRootProps, type SelectListProps } from './select/Select';
export { Combobox } from './combobox/Combobox';
export type { ComboboxInputControlProps } from './combobox/Combobox';
export { Menu, DropdownMenu, type MenuRootProps, type MenuItemProps } from './menu/Menu';
export { ContextMenu } from './context-menu/ContextMenu';
export type { ContextMenuRootProps } from './context-menu/ContextMenu';
export { TooltipBar, type TooltipBarProps, type TooltipBarItem } from './tooltip/TooltipBar';
export { Dock, type DockProps } from './dock/Dock';
export {
  SegmentedControl,
  type SegmentedControlProps,
  type SegmentedOption,
} from './segmented-control/SegmentedControl';
export { Tabs } from './tabs/Tabs';
export type { TabsRootProps } from './tabs/Tabs';
export { Switch, type SwitchProps } from './switch/Switch';
export { Reactions, type ReactionsRootProps, type ReactionItemProps } from './reactions/Reactions';
export { Input, Field, type InputProps } from './input/Input';
export { Textarea, type TextareaProps } from './textarea/Textarea';
export { PasswordField, type PasswordFieldProps } from './password-field/PasswordField';
export { NumberField, type NumberFieldProps } from './number-field/NumberField';
export { OTPField, type OTPFieldProps } from './otp-field/OTPField';
export { Form, Fieldset } from './form/Form';
export { Checkbox, type CheckboxProps } from './checkbox/Checkbox';
export { RadioGroup, type RadioItemProps } from './radio/RadioGroup';
export { Slider, type SliderProps } from './slider/Slider';
export { Accordion } from './accordion/Accordion';
export type { AccordionRootProps } from './accordion/Accordion';
export { Collapsible } from './collapsible/Collapsible';
export { Progress, type ProgressProps } from './progress/Progress';
export { Meter, type MeterProps } from './meter/Meter';
export { Avatar, type AvatarProps } from './avatar/Avatar';
export { Badge, Chip, type BadgeProps, type ChipProps } from './chip/Chip';
export { ListGroup, ListRow, type ListRowProps } from './list-row/ListRow';
export { ScrollArea, type ScrollAreaProps } from './scroll-area/ScrollArea';
export { Skeleton, type SkeletonProps } from './skeleton/Skeleton';
export { EmptyState, type EmptyStateProps } from './empty-state/EmptyState';
export {
  Toaster,
  toast,
  createToaster,
  useToast,
  TOAST_TIMING,
  type ToasterProps,
  type ToasterStore,
} from './toast/Toast';
export { DEFAULT_TOAST_ICONS } from './toast/icons';
export { toastSpringEasing, DEFAULT_TOAST_SPRINGS } from './toast/physics';
export type {
  ToastType,
  ToastPhase,
  ToastPosition,
  ToastTheme,
  ToastHeldMode,
  ToastSoundOption,
  ToastSpringConfig,
  ToastSpringSettings,
  ToastLabels,
  ToastAction,
  ToastIcons,
  ToastOptions,
  ToastPatch,
  ToastItem,
  ToastPromiseMessages,
  ToasterConfig,
  ToasterState,
  LegacyToastAddOptions,
} from './toast/types';
export {
  LineChart,
  AreaChart,
  type LineChartProps,
  type LineChartDatum,
  type LineChartSeries,
} from './charts/LineChart';
export { BarChart, type BarChartProps, type BarChartDatum } from './charts/BarChart';
export { DonutChart, type DonutChartProps, type DonutDatum } from './charts/DonutChart';
export { Sparkline, type SparklineProps } from './charts/Sparkline';
export { CHART_PALETTE } from './charts/math';
export { CarouselGallery, CarouselGallery as Carousel, type CarouselGalleryProps } from './gallery/CarouselGallery';
export { SwipeDeck, type SwipeDeckProps } from './gallery/SwipeDeck';
export {
  FilmstripGallery,
  FilmstripGallery as ImageGallery,
  FilmstripGallery as Filmstrip,
  type FilmstripGalleryProps,
} from './gallery/FilmstripGallery';
export { MasonryGallery, MasonryGallery as MasonryGrid, type MasonryGalleryProps } from './gallery/MasonryGallery';
export { Lightbox, type LightboxProps } from './gallery/Lightbox';
export type { GalleryImage } from './gallery/types';
export { GooeyLayer, type GooeyLayerRefs } from './goo/GooeyLayer';
export { GlidingHighlight } from './highlight/GlidingHighlight';

/* ── Motion & Theme Systems ── */
export {
  MotionProvider,
  useMotionSettings,
  useResolvedMotion,
  defaultMotion,
  resolveMotion,
  type MotionMode,
  type ResolvedMotion,
  type MotionSettings,
  type MorphStats,
} from './motion/MotionProvider';
export {
  stepSpring,
  rubberBand,
  MOTION_SPRINGS,
  MOTION_DURATIONS,
  MOTION_EASING,
  type SpringConfig,
  type SpringState,
} from './motion/spring';
export { useSpringAnimation } from './motion/useSpring';
export {
  createVelocityTracker,
  projectInertia,
  snapToNearest,
  elasticClamp,
  expressionAmplitude,
  useTactilePress,
  useMagneticPull,
  type VelocityTracker,
  type TactilePressOptions,
} from './motion/physics';
export {
  playTactile,
  isMercurySoundEnabled,
  setMercurySoundEnabled,
  subscribeMercurySound,
  type TactileSoundKind,
} from './motion/sound';
export {
  ThemeProvider,
  useTheme,
  useExpression,
  ExpressionScope,
  ThemeToggle,
  ACCENT_PRESETS,
  type ThemeMode,
  type ResolvedTheme,
  type AccentPreset,
  type DensityMode,
  type StyleMode,
  type ExpressionLevel,
  type ExpressionScopeProps,
} from './theme/Theme';
export {
  getMercuryThemeInitScript,
  MERCURY_THEME_INIT_SCRIPT,
  MercuryThemeScript,
  type MercuryThemeInitScriptOptions,
} from './theme/initScript';
/* ── Expressive Tactile Signature Primitives ── */
export {
  RollingPicker,
  type RollingPickerProps,
  type RollingPickerItem,
  type ExpressiveMaterial,
} from './expressive/RollingPicker';
export { LiquidRange, type LiquidRangeProps } from './expressive/LiquidRange';
export { CardStack, type CardStackProps, type CardStackItem } from './expressive/CardStack';
export {
  StickerBadge,
  KineticType,
  OrbitMenu,
  MorphingFab,
  SegmentedGauge,
  ElasticAccordion,
  PeelCard,
  MagneticDock,
  type StickerBadgeProps,
  type KineticTypeProps,
  type OrbitMenuProps,
  type OrbitMenuItem,
  type MorphingFabProps,
  type MorphingFabPlacement,
  type MorphingFabAlign,
  type SegmentedGaugeProps,
  type ElasticAccordionProps,
  type ElasticAccordionItem,
  type PeelCardProps,
  type MagneticDockProps,
  type MagneticDockItem,
} from './expressive/TactileControls';

/* Core Primitives and Layout */
export {
  Text,
  Heading,
  Link,
  Icon,
  VisuallyHidden,
  Divider,
  StatusDot,
  Tag,
  Spinner,
  CircularProgress,
  RadialProgress,
  AvatarGroup,
  type TextProps,
  type HeadingProps,
  type LinkProps,
  type IconProps,
  type DividerProps,
  type StatusDotProps,
  type TagProps,
  type SpinnerProps,
  type CircularProgressProps,
  type AvatarGroupProps,
} from './primitives/Primitives';
export {
  MercuryMark,
  MERCURY_MARK_PATH,
  type MercuryMarkProps,
} from './primitives/MercuryMark';
export {
  Surface,
  Card,
  Stack,
  Grid,
  Container,
  AspectRatio,
  type SurfaceProps,
  type CardProps,
  type StackProps,
  type GridProps,
  type ContainerProps,
  type AspectRatioProps,
  type RadiusToken,
  type ElevationLevel,
  type CardSilhouette,
  type SurfaceTone,
} from './layout/Layout';

/* Advanced Form Controls */
export {
  FormField,
  ValidationMessage,
  TextField,
  SearchField,
  InputGroup,
  PINInput,
  CheckboxGroup,
  Toggle,
  ToggleGroup,
  RangeSlider,
  EditableText,
  type FormFieldProps,
  type ValidationMessageProps,
  type TextFieldProps,
  type SearchFieldProps,
  type InputGroupProps,
  type PINInputProps,
  type CheckboxGroupProps,
  type CheckboxGroupOption,
  type ToggleProps,
  type ToggleGroupProps,
  type ToggleGroupItem,
  type RangeSliderProps,
  type EditableTextProps,
} from './forms-advanced/FormFields';
export {
  TagInput,
  MultiSelect,
  Autocomplete,
  Rating,
  ColorPicker,
  Calendar,
  DatePicker,
  DateRangePicker,
  TimePicker,
  Dropzone,
  FileUpload,
  type TagInputProps,
  type MultiSelectProps,
  type MultiSelectOption,
  type AutocompleteProps,
  type RatingProps,
  type ColorPickerProps,
  type CalendarProps,
  type DatePickerProps,
  type DateRangePickerProps,
  type TimePickerProps,
  type DropzoneProps,
  type FileUploadProps,
} from './forms-advanced/Pickers';
export { Textarea as TextArea } from './textarea/Textarea';
export { PasswordField as PasswordInput } from './password-field/PasswordField';
export { NumberField as NumberInput } from './number-field/NumberField';
export { OTPField as OTPInput } from './otp-field/OTPField';

/* Navigation and Overlays */
export {
  VerticalTabs,
  NavigationBar,
  Sidebar,
  CollapsibleSidebar,
  Breadcrumbs,
  Pagination,
  Stepper,
  Menubar,
  type VerticalTabsProps,
  type VerticalTabItem,
  type NavigationBarProps,
  type SidebarProps,
  type SidebarSection,
  type SidebarItem,
  type BreadcrumbsProps,
  type BreadcrumbItem,
  type PaginationProps,
  type StepperProps,
  type StepperStep,
  type MenubarProps,
  type MenubarMenu,
} from './navigation/Navigation';
export {
  Tooltip,
  HoverCard,
  CommandPalette,
  SpotlightSearch,
  Drawer,
  BottomSheet,
  Sheet,
  ActionSheet,
  FullscreenDialog,
  SpeedDial,
  type TooltipProps,
  type HoverCardProps,
  type CommandPaletteProps,
  type CommandItem,
  type DrawerProps,
  type BottomSheetProps,
  type ActionSheetProps,
  type ActionSheetAction,
  type FullscreenDialogProps,
  type SpeedDialProps,
  type SpeedDialAction,
} from './overlays/Overlays';

/* Feedback and Communication */
export {
  Alert,
  Banner,
  InlineMessage,
  Snackbar,
  UndoToast,
  LoadingOverlay,
  ErrorState,
  SuccessState,
  ConfirmationPopover,
  CopyButton,
  ConnectionStatus,
  OfflineIndicator,
  NotificationCenter,
  PullToRefresh,
  useOnlineStatus,
  type AlertProps,
  type BannerProps,
  type InlineMessageProps,
  type SnackbarProps,
  type LoadingOverlayProps,
  type StatusStateProps,
  type ConfirmationPopoverProps,
  type CopyButtonProps,
  type NotificationCenterProps,
  type NotificationItem,
  type PullToRefreshProps,
} from './feedback/Feedback';

/* Data Display */
export {
  DataTable,
  SortableTable,
  type DataTableProps,
  type DataColumn,
} from './data-display/DataTable';
export { TreeView, type TreeViewProps, type TreeNode } from './data-display/TreeView';
export {
  VirtualizedList,
  ListItem,
  SwipeableListItem,
  Timeline,
  ActivityFeed,
  DescriptionList,
  StatCard,
  Gauge,
  Heatmap,
  CalendarHeatmap,
  ChartLegend,
  ChartTooltip,
  type VirtualizedListProps,
  type SwipeableListItemProps,
  type TimelineProps,
  type TimelineEntry,
  type DescriptionItem,
  type StatCardProps,
  type GaugeProps,
  type HeatmapProps,
} from './data-display/DataDisplay';

/* Media and Interactive */
export { ImageZoom, type ImageZoomProps } from './interactive/ImageZoom';
export {
  ImageComparison,
  ResizablePanels,
  ScrollProgress,
  ScrollShadow,
  DraggableList,
  ReorderableGrid,
  KanbanBoard,
  FloatingToolbar,
  SelectionToolbar,
  EmojiPicker,
  ReactionBar,
  ShareSheet,
  type ImageComparisonProps,
  type ResizablePanelsProps,
  type DraggableListProps,
  type ReorderItem,
  type KanbanBoardProps,
  type KanbanColumn,
  type KanbanCard,
  type ToolbarAction,
  type EmojiOption,
  type ReactionOption,
  type ShareSheetProps,
} from './interactive/Interactive';

/* ── Signature Mercury Components ── */
export { DynamicIsland, type DynamicIslandProps, type DynamicIslandState } from './signature/DynamicIsland';
export {
  LiquidButton,
  MorphingPopover,
  LiquidTabs,
  ExpandableCard,
  FluidBottomSheet,
  MercuryDock,
  MercuryDock as FloatingDock,
  ElasticSwitch,
  SmartToastStack,
  StackedToasts,
  LiquidSlider,
  MorphingSearch,
  AnimatedNumber,
  AnimatedCounter,
  NumberTicker,
  type LiquidButtonProps,
  type LiquidButtonState,
  type MorphingPopoverProps,
  type LiquidTabsProps,
  type LiquidTabOption,
  type ExpandableCardProps,
  type FluidBottomSheetProps,
  type MercuryDockProps,
  type MercuryDockItem,
  type ElasticSwitchProps,
  type SmartToastStackProps,
  type SmartToastItem,
  type LiquidSliderProps,
  type MorphingSearchProps,
  type AnimatedNumberProps,
} from './signature/Signature';

/* ── Experimental Mercury Craft Components (also available via `@mercuryui/ui/experimental`) ── */
export {
  StretchableButton,
  MorphingCheckbox,
  LiquidProgress,
  StickerReactions,
  MagneticSegmentedControl,
  ElasticBottomNavigation,
  MorphingNotification,
  ElasticNumberPad,
  RollingTimePicker,
  KineticCalendar,
  InteractiveRadialDial,
  SwipeableCardWallet,
  PullToReveal,
  DraggableColorMixer,
  type StretchableButtonProps,
  type MorphingCheckboxProps,
  type LiquidProgressProps,
  type StickerReactionsProps,
  type StickerReactionItem,
  type MagneticSegmentedControlProps,
  type MagneticSegmentOption,
  type ElasticBottomNavigationProps,
  type ElasticBottomNavItem,
  type MorphingNotificationProps,
  type ElasticNumberPadProps,
  type RollingTimePickerProps,
  type KineticCalendarProps,
  type InteractiveRadialDialProps,
  type SwipeableCardWalletProps,
  type WalletCardItem,
  type PullToRevealProps,
  type DraggableColorMixerProps,
} from './experimental/index';
