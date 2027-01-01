# MercuryUI v0.4.4 Component Reference

Complete API reference for all **246** exports from `@mercuryui/ui`.

## Categories

| Category | Exports | Description |
| --- | ---: | --- |
| [Actions](./actions.md) | 4 | Buttons, icon buttons, split actions, and pressable triggers. |
| [Forms & Inputs](./forms.md) | 28 | Text fields, switches, sliders, checkboxes, radios, OTP, and form primitives. |
| [Pickers & Selection](./pickers.md) | 13 | Selects, comboboxes, date/time pickers, color pickers, and upload controls. |
| [Navigation](./navigation.md) | 14 | Tabs, docks, sidebars, breadcrumbs, steppers, pagination, and menus. |
| [Overlays & Popups](./overlays.md) | 16 | Popovers, dialogs, drawers, bottom sheets, tooltips, and command palettes. |
| [Feedback & Status](./feedback.md) | 27 | Toasts, alerts, banners, progress indicators, loaders, and empty states. |
| [Data Display & Charts](./data.md) | 24 | Tables, virtualized lists, charts, gauges, heatmaps, timelines, and stat cards. |
| [Layout & Typography](./layout.md) | 22 | Surfaces, cards, stacks, grids, containers, headings, text, and icons. |
| [Media & Interactive](./media.md) | 23 | Carousels, galleries, lightboxes, zoom, split panes, drag lists, and boards. |
| [Signature Components](./signature.md) | 16 | Motion-first Mercury signature surfaces, islands, tabs, and expanding cards. |
| [Expressive Controls](./expressive.md) | 11 | Tactile rolling pickers, card stacks, radial gauges, orbit menus, and stickers. |
| [Experimental](./experimental.md) | 14 | Fourteen experimental tactile controls including wallets, mixers, pads, and dials. |
| [Motion, Theme & Sound](./system.md) | 34 | Providers, spring physics, tactile press hooks, expression scopes, and Web Audio cues. |

## Experimental Subpath & Aliases

- **Experimental controls**: The 14 experimental components are available from `@mercuryui/ui/experimental` and remain re-exported from `@mercuryui/ui` for backwards compatibility.
- **Aliases**: Convenience aliases (marked `alias` in the table below, such as `Carousel` → `CarouselGallery`, `Sheet` → `BottomSheet`, `SpotlightSearch` → `CommandPalette`, `SortableTable` → `DataTable`, `ActivityFeed` → `Timeline`, `TextArea` → `Textarea`, `NumberInput` → `NumberField`, `OTPInput` → `OTPField`, `PasswordInput` → `PasswordField`, `FloatingDock` → `MercuryDock`, `StackedToasts` → `SmartToastStack`, `AnimatedCounter`/`NumberTicker` → `AnimatedNumber`) are retained for compatibility. Prefer the canonical export names in new code.
- **Input vs. TextField**: `Input` wraps `@base-ui/react/input` (recommended for new forms). `TextField` is a lightweight native `<input>` wrapper with prefix/suffix/clearable slots.

## Alphabetical Index

| Export | Kind | Category | Source |
| --- | --- | --- | --- |
| [`ACCENT_PRESETS`](./system.md#accent_presets) | `constant` | Motion, Theme & Sound | `packages/ui/src/theme/Theme.tsx` |
| [`Accordion`](./navigation.md#accordion) | `compound` | Navigation | `packages/ui/src/accordion/Accordion.tsx` |
| [`ActionSheet`](./overlays.md#actionsheet) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`ActivityFeed`](./data.md#activityfeed) | `alias` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`Alert`](./feedback.md#alert) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`AlertDialog`](./overlays.md#alertdialog) | `compound` | Overlays & Popups | `packages/ui/src/alert-dialog/AlertDialog.tsx` |
| [`AnimatedCounter`](./signature.md#animatedcounter) | `alias` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`AnimatedNumber`](./signature.md#animatednumber) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`AreaChart`](./data.md#areachart) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`AspectRatio`](./layout.md#aspectratio) | `component` | Layout & Typography | `packages/ui/src/layout/Layout.tsx` |
| [`Autocomplete`](./pickers.md#autocomplete) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`Avatar`](./layout.md#avatar) | `component` | Layout & Typography | `packages/ui/src/avatar/Avatar.tsx` |
| [`AvatarGroup`](./layout.md#avatargroup) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`Badge`](./layout.md#badge) | `component` | Layout & Typography | `packages/ui/src/chip/Chip.tsx` |
| [`Banner`](./feedback.md#banner) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`BarChart`](./data.md#barchart) | `component` | Data Display & Charts | `packages/ui/src/charts/BarChart.tsx` |
| [`BottomSheet`](./overlays.md#bottomsheet) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`Breadcrumbs`](./navigation.md#breadcrumbs) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`Button`](./actions.md#button) | `component` | Actions | `packages/ui/src/button/Button.tsx` |
| [`ButtonGroup`](./actions.md#buttongroup) | `component` | Actions | `packages/ui/src/button/ButtonExtras.tsx` |
| [`Calendar`](./pickers.md#calendar) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`CalendarHeatmap`](./data.md#calendarheatmap) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`Card`](./layout.md#card) | `compound` | Layout & Typography | `packages/ui/src/layout/Layout.tsx` |
| [`CardStack`](./expressive.md#cardstack) | `component` | Expressive Controls | `packages/ui/src/expressive/CardStack.tsx` |
| [`Carousel`](./media.md#carousel) | `alias` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`CarouselGallery`](./media.md#carouselgallery) | `component` | Media & Interactive | `packages/ui/src/gallery/CarouselGallery.tsx` |
| [`CHART_PALETTE`](./data.md#chart_palette) | `constant` | Data Display & Charts | `packages/ui/src/charts/math.ts` |
| [`ChartLegend`](./data.md#chartlegend) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`ChartTooltip`](./data.md#charttooltip) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`Checkbox`](./forms.md#checkbox) | `component` | Forms & Inputs | `packages/ui/src/checkbox/Checkbox.tsx` |
| [`CheckboxGroup`](./forms.md#checkboxgroup) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`Chip`](./layout.md#chip) | `component` | Layout & Typography | `packages/ui/src/chip/Chip.tsx` |
| [`CircularProgress`](./layout.md#circularprogress) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`Collapsible`](./navigation.md#collapsible) | `compound` | Navigation | `packages/ui/src/collapsible/Collapsible.tsx` |
| [`CollapsibleSidebar`](./navigation.md#collapsiblesidebar) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`ColorPicker`](./pickers.md#colorpicker) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`Combobox`](./pickers.md#combobox) | `compound` | Pickers & Selection | `packages/ui/src/combobox/Combobox.tsx` |
| [`CommandPalette`](./overlays.md#commandpalette) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`ConfirmationPopover`](./feedback.md#confirmationpopover) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`ConnectionStatus`](./feedback.md#connectionstatus) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`Container`](./layout.md#container) | `component` | Layout & Typography | `packages/ui/src/layout/Layout.tsx` |
| [`ContextMenu`](./overlays.md#contextmenu) | `compound` | Overlays & Popups | `packages/ui/src/context-menu/ContextMenu.tsx` |
| [`CopyButton`](./feedback.md#copybutton) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`createToaster`](./feedback.md#createtoaster) | `utility` | Feedback & Status | `packages/ui/src/toast/Toast.tsx` |
| [`createVelocityTracker`](./system.md#createvelocitytracker) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/physics.ts` |
| [`DataTable`](./data.md#datatable) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`DatePicker`](./pickers.md#datepicker) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`DateRangePicker`](./pickers.md#daterangepicker) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`DEFAULT_TOAST_ICONS`](./feedback.md#default_toast_icons) | `constant` | Feedback & Status | `packages/ui/src/toast/icons.ts` |
| [`DEFAULT_TOAST_SPRINGS`](./feedback.md#default_toast_springs) | `constant` | Feedback & Status | `packages/ui/src/toast/physics.ts` |
| [`defaultMotion`](./system.md#defaultmotion) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/MotionProvider.tsx` |
| [`DescriptionList`](./data.md#descriptionlist) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`Dialog`](./overlays.md#dialog) | `compound` | Overlays & Popups | `packages/ui/src/dialog/Dialog.tsx` |
| [`Divider`](./layout.md#divider) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`Dock`](./navigation.md#dock) | `compound` | Navigation | `packages/ui/src/dock/Dock.tsx` |
| [`DonutChart`](./data.md#donutchart) | `component` | Data Display & Charts | `packages/ui/src/charts/DonutChart.tsx` |
| [`DraggableColorMixer`](./experimental.md#draggablecolormixer) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalPickers.tsx` |
| [`DraggableList`](./media.md#draggablelist) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`Drawer`](./overlays.md#drawer) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`DropdownMenu`](./navigation.md#dropdownmenu) | `alias` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`Dropzone`](./pickers.md#dropzone) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`DynamicIsland`](./signature.md#dynamicisland) | `component` | Signature Components | `packages/ui/src/signature/DynamicIsland.tsx` |
| [`EditableText`](./forms.md#editabletext) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`ElasticAccordion`](./expressive.md#elasticaccordion) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`ElasticBottomNavigation`](./experimental.md#elasticbottomnavigation) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalControls.tsx` |
| [`elasticClamp`](./system.md#elasticclamp) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/physics.ts` |
| [`ElasticNumberPad`](./experimental.md#elasticnumberpad) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalPickers.tsx` |
| [`ElasticSwitch`](./signature.md#elasticswitch) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`EmojiPicker`](./media.md#emojipicker) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`EmptyState`](./feedback.md#emptystate) | `component` | Feedback & Status | `packages/ui/src/empty-state/EmptyState.tsx` |
| [`ErrorState`](./feedback.md#errorstate) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`ExpandableCard`](./signature.md#expandablecard) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`expressionAmplitude`](./system.md#expressionamplitude) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/physics.ts` |
| [`ExpressionScope`](./system.md#expressionscope) | `provider` | Motion, Theme & Sound | `packages/ui/src/theme/Theme.tsx` |
| [`Field`](./forms.md#field) | `compound` | Forms & Inputs | `packages/ui/src/input/Input.tsx` |
| [`Fieldset`](./forms.md#fieldset) | `component` | Forms & Inputs | `packages/ui/src/form/Form.tsx` |
| [`FileUpload`](./pickers.md#fileupload) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`Filmstrip`](./media.md#filmstrip) | `alias` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`FilmstripGallery`](./media.md#filmstripgallery) | `component` | Media & Interactive | `packages/ui/src/gallery/FilmstripGallery.tsx` |
| [`FloatingDock`](./signature.md#floatingdock) | `alias` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`FloatingToolbar`](./media.md#floatingtoolbar) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`FluidBottomSheet`](./signature.md#fluidbottomsheet) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`Form`](./forms.md#form) | `component` | Forms & Inputs | `packages/ui/src/form/Form.tsx` |
| [`FormField`](./forms.md#formfield) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`FullscreenDialog`](./overlays.md#fullscreendialog) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`Gauge`](./data.md#gauge) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`getMercuryThemeInitScript`](./system.md#getmercurythemeinitscript) | `utility` | Motion, Theme & Sound | `packages/ui/src/theme/initScript.tsx` |
| [`GlidingHighlight`](./system.md#glidinghighlight) | `component` | Motion, Theme & Sound | `packages/ui/src/highlight/GlidingHighlight.tsx` |
| [`GooeyLayer`](./system.md#gooeylayer) | `component` | Motion, Theme & Sound | `packages/ui/src/goo/GooeyLayer.tsx` |
| [`Grid`](./layout.md#grid) | `component` | Layout & Typography | `packages/ui/src/layout/Layout.tsx` |
| [`Heading`](./layout.md#heading) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`Heatmap`](./data.md#heatmap) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`HoverCard`](./overlays.md#hovercard) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`Icon`](./layout.md#icon) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`IconButton`](./actions.md#iconbutton) | `component` | Actions | `packages/ui/src/button/ButtonExtras.tsx` |
| [`ImageComparison`](./media.md#imagecomparison) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`ImageGallery`](./media.md#imagegallery) | `alias` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`ImageZoom`](./media.md#imagezoom) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`InlineMessage`](./feedback.md#inlinemessage) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`Input`](./forms.md#input) | `component` | Forms & Inputs | `packages/ui/src/input/Input.tsx` |
| [`InputGroup`](./forms.md#inputgroup) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`InteractiveRadialDial`](./experimental.md#interactiveradialdial) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalPickers.tsx` |
| [`isMercurySoundEnabled`](./system.md#ismercurysoundenabled) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/sound.ts` |
| [`KanbanBoard`](./media.md#kanbanboard) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`KineticCalendar`](./experimental.md#kineticcalendar) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalPickers.tsx` |
| [`KineticType`](./expressive.md#kinetictype) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`Lightbox`](./media.md#lightbox) | `component` | Media & Interactive | `packages/ui/src/gallery/Lightbox.tsx` |
| [`LineChart`](./data.md#linechart) | `component` | Data Display & Charts | `packages/ui/src/charts/LineChart.tsx` |
| [`Link`](./layout.md#link) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`LiquidButton`](./signature.md#liquidbutton) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`LiquidProgress`](./experimental.md#liquidprogress) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalControls.tsx` |
| [`LiquidRange`](./expressive.md#liquidrange) | `component` | Expressive Controls | `packages/ui/src/expressive/LiquidRange.tsx` |
| [`LiquidSlider`](./signature.md#liquidslider) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`LiquidTabs`](./signature.md#liquidtabs) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`ListGroup`](./data.md#listgroup) | `component` | Data Display & Charts | `packages/ui/src/list-row/ListRow.tsx` |
| [`ListItem`](./data.md#listitem) | `alias` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`ListRow`](./data.md#listrow) | `component` | Data Display & Charts | `packages/ui/src/list-row/ListRow.tsx` |
| [`LoadingOverlay`](./feedback.md#loadingoverlay) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`MagneticDock`](./expressive.md#magneticdock) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`MagneticSegmentedControl`](./experimental.md#magneticsegmentedcontrol) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalControls.tsx` |
| [`MasonryGallery`](./media.md#masonrygallery) | `component` | Media & Interactive | `packages/ui/src/gallery/MasonryGallery.tsx` |
| [`MasonryGrid`](./media.md#masonrygrid) | `alias` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`Menu`](./overlays.md#menu) | `compound` | Overlays & Popups | `packages/ui/src/menu/Menu.tsx` |
| [`Menubar`](./navigation.md#menubar) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`MERCURY_MARK_PATH`](./layout.md#mercury_mark_path) | `constant` | Layout & Typography | `packages/ui/src/primitives/MercuryMark.tsx` |
| [`MERCURY_THEME_INIT_SCRIPT`](./system.md#mercury_theme_init_script) | `constant` | Motion, Theme & Sound | `packages/ui/src/theme/initScript.tsx` |
| [`MERCURY_VERSION`](./system.md#mercury_version) | `constant` | Motion, Theme & Sound | `packages/ui/src/version.ts` |
| [`MercuryDock`](./signature.md#mercurydock) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`MercuryMark`](./layout.md#mercurymark) | `component` | Layout & Typography | `packages/ui/src/primitives/MercuryMark.tsx` |
| [`MercuryThemeScript`](./system.md#mercurythemescript) | `component` | Motion, Theme & Sound | `packages/ui/src/theme/initScript.tsx` |
| [`Meter`](./feedback.md#meter) | `component` | Feedback & Status | `packages/ui/src/meter/Meter.tsx` |
| [`MorphingCheckbox`](./experimental.md#morphingcheckbox) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalControls.tsx` |
| [`MorphingFab`](./expressive.md#morphingfab) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`MorphingNotification`](./experimental.md#morphingnotification) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalControls.tsx` |
| [`MorphingPopover`](./signature.md#morphingpopover) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`MorphingSearch`](./signature.md#morphingsearch) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`MOTION_DURATIONS`](./system.md#motion_durations) | `constant` | Motion, Theme & Sound | `packages/ui/src/motion/spring.ts` |
| [`MOTION_EASING`](./system.md#motion_easing) | `constant` | Motion, Theme & Sound | `packages/ui/src/motion/spring.ts` |
| [`MOTION_SPRINGS`](./system.md#motion_springs) | `constant` | Motion, Theme & Sound | `packages/ui/src/motion/spring.ts` |
| [`MotionProvider`](./system.md#motionprovider) | `provider` | Motion, Theme & Sound | `packages/ui/src/motion/MotionProvider.tsx` |
| [`MultiSelect`](./pickers.md#multiselect) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`NavigationBar`](./navigation.md#navigationbar) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`NotificationCenter`](./feedback.md#notificationcenter) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`NumberField`](./forms.md#numberfield) | `component` | Forms & Inputs | `packages/ui/src/number-field/NumberField.tsx` |
| [`NumberInput`](./forms.md#numberinput) | `alias` | Forms & Inputs | `packages/ui/src/number-field/NumberField.tsx` |
| [`NumberTicker`](./signature.md#numberticker) | `alias` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`OfflineIndicator`](./feedback.md#offlineindicator) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`OrbitMenu`](./expressive.md#orbitmenu) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`OTPField`](./forms.md#otpfield) | `component` | Forms & Inputs | `packages/ui/src/otp-field/OTPField.tsx` |
| [`OTPInput`](./forms.md#otpinput) | `alias` | Forms & Inputs | `packages/ui/src/otp-field/OTPField.tsx` |
| [`Pagination`](./navigation.md#pagination) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`PasswordField`](./forms.md#passwordfield) | `component` | Forms & Inputs | `packages/ui/src/password-field/PasswordField.tsx` |
| [`PasswordInput`](./forms.md#passwordinput) | `alias` | Forms & Inputs | `packages/ui/src/password-field/PasswordField.tsx` |
| [`PeelCard`](./expressive.md#peelcard) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`PINInput`](./forms.md#pininput) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`playTactile`](./system.md#playtactile) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/sound.ts` |
| [`Popover`](./overlays.md#popover) | `compound` | Overlays & Popups | `packages/ui/src/popover/Popover.tsx` |
| [`Progress`](./feedback.md#progress) | `component` | Feedback & Status | `packages/ui/src/progress/Progress.tsx` |
| [`projectInertia`](./system.md#projectinertia) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/physics.ts` |
| [`PullToRefresh`](./feedback.md#pulltorefresh) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`PullToReveal`](./experimental.md#pulltoreveal) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalPickers.tsx` |
| [`RadialProgress`](./data.md#radialprogress) | `alias` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`RadioGroup`](./forms.md#radiogroup) | `compound` | Forms & Inputs | `packages/ui/src/radio/RadioGroup.tsx` |
| [`RangeSlider`](./forms.md#rangeslider) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`Rating`](./pickers.md#rating) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`ReactionBar`](./media.md#reactionbar) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`Reactions`](./forms.md#reactions) | `compound` | Forms & Inputs | `packages/ui/src/reactions/Reactions.tsx` |
| [`ReorderableGrid`](./media.md#reorderablegrid) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`ResizablePanels`](./media.md#resizablepanels) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`resolveMotion`](./system.md#resolvemotion) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/MotionProvider.tsx` |
| [`RollingPicker`](./expressive.md#rollingpicker) | `component` | Expressive Controls | `packages/ui/src/expressive/RollingPicker.tsx` |
| [`RollingTimePicker`](./experimental.md#rollingtimepicker) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalPickers.tsx` |
| [`rubberBand`](./system.md#rubberband) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/spring.ts` |
| [`ScrollArea`](./media.md#scrollarea) | `component` | Media & Interactive | `packages/ui/src/scroll-area/ScrollArea.tsx` |
| [`ScrollProgress`](./media.md#scrollprogress) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`ScrollShadow`](./media.md#scrollshadow) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`SearchField`](./forms.md#searchfield) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`SegmentedControl`](./navigation.md#segmentedcontrol) | `component` | Navigation | `packages/ui/src/segmented-control/SegmentedControl.tsx` |
| [`SegmentedGauge`](./expressive.md#segmentedgauge) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`Select`](./pickers.md#select) | `compound` | Pickers & Selection | `packages/ui/src/select/Select.tsx` |
| [`SelectionToolbar`](./media.md#selectiontoolbar) | `alias` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`setMercurySoundEnabled`](./system.md#setmercurysoundenabled) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/sound.ts` |
| [`ShareSheet`](./media.md#sharesheet) | `component` | Media & Interactive | `packages/ui/src/interactive/Interactive.tsx` |
| [`Sheet`](./overlays.md#sheet) | `alias` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`Sidebar`](./navigation.md#sidebar) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`Skeleton`](./feedback.md#skeleton) | `component` | Feedback & Status | `packages/ui/src/skeleton/Skeleton.tsx` |
| [`Slider`](./forms.md#slider) | `component` | Forms & Inputs | `packages/ui/src/slider/Slider.tsx` |
| [`SmartToastStack`](./signature.md#smarttoaststack) | `component` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`Snackbar`](./feedback.md#snackbar) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`snapToNearest`](./system.md#snaptonearest) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/physics.ts` |
| [`SortableTable`](./data.md#sortabletable) | `alias` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`Sparkline`](./data.md#sparkline) | `component` | Data Display & Charts | `packages/ui/src/charts/Sparkline.tsx` |
| [`SpeedDial`](./overlays.md#speeddial) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`Spinner`](./layout.md#spinner) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`SplitButton`](./actions.md#splitbutton) | `component` | Actions | `packages/ui/src/button/ButtonExtras.tsx` |
| [`SpotlightSearch`](./overlays.md#spotlightsearch) | `alias` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`Stack`](./layout.md#stack) | `component` | Layout & Typography | `packages/ui/src/layout/Layout.tsx` |
| [`StackedToasts`](./signature.md#stackedtoasts) | `alias` | Signature Components | `packages/ui/src/signature/Signature.tsx` |
| [`StatCard`](./data.md#statcard) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`StatusDot`](./layout.md#statusdot) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`Stepper`](./navigation.md#stepper) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`stepSpring`](./system.md#stepspring) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/spring.ts` |
| [`StickerBadge`](./expressive.md#stickerbadge) | `component` | Expressive Controls | `packages/ui/src/expressive/TactileControls.tsx` |
| [`StickerReactions`](./experimental.md#stickerreactions) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalControls.tsx` |
| [`StretchableButton`](./experimental.md#stretchablebutton) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalControls.tsx` |
| [`subscribeMercurySound`](./system.md#subscribemercurysound) | `utility` | Motion, Theme & Sound | `packages/ui/src/motion/sound.ts` |
| [`SuccessState`](./feedback.md#successstate) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`Surface`](./layout.md#surface) | `component` | Layout & Typography | `packages/ui/src/layout/Layout.tsx` |
| [`SwipeableCardWallet`](./experimental.md#swipeablecardwallet) | `component` | Experimental | `packages/ui/src/experimental/ExperimentalPickers.tsx` |
| [`SwipeableListItem`](./data.md#swipeablelistitem) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`SwipeDeck`](./media.md#swipedeck) | `component` | Media & Interactive | `packages/ui/src/gallery/SwipeDeck.tsx` |
| [`Switch`](./forms.md#switch) | `component` | Forms & Inputs | `packages/ui/src/switch/Switch.tsx` |
| [`Tabs`](./navigation.md#tabs) | `compound` | Navigation | `packages/ui/src/tabs/Tabs.tsx` |
| [`Tag`](./layout.md#tag) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`TagInput`](./pickers.md#taginput) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`Text`](./layout.md#text) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
| [`Textarea`](./forms.md#textarea) | `component` | Forms & Inputs | `packages/ui/src/textarea/Textarea.tsx` |
| [`TextArea`](./forms.md#textarea) | `alias` | Forms & Inputs | `packages/ui/src/textarea/Textarea.tsx` |
| [`TextField`](./forms.md#textfield) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`ThemeProvider`](./system.md#themeprovider) | `provider` | Motion, Theme & Sound | `packages/ui/src/theme/Theme.tsx` |
| [`ThemeToggle`](./system.md#themetoggle) | `component` | Motion, Theme & Sound | `packages/ui/src/theme/Theme.tsx` |
| [`Timeline`](./data.md#timeline) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`TimePicker`](./pickers.md#timepicker) | `component` | Pickers & Selection | `packages/ui/src/forms-advanced/Pickers.tsx` |
| [`toast`](./feedback.md#toast) | `utility` | Feedback & Status | `packages/ui/src/toast/Toast.tsx` |
| [`TOAST_TIMING`](./feedback.md#toast_timing) | `constant` | Feedback & Status | `packages/ui/src/toast/Toast.tsx` |
| [`Toaster`](./feedback.md#toaster) | `provider` | Feedback & Status | `packages/ui/src/toast/Toast.tsx` |
| [`toastSpringEasing`](./feedback.md#toastspringeasing) | `utility` | Feedback & Status | `packages/ui/src/toast/physics.ts` |
| [`Toggle`](./forms.md#toggle) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`ToggleGroup`](./forms.md#togglegroup) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`Tooltip`](./overlays.md#tooltip) | `component` | Overlays & Popups | `packages/ui/src/overlays/Overlays.tsx` |
| [`TooltipBar`](./overlays.md#tooltipbar) | `component` | Overlays & Popups | `packages/ui/src/tooltip/TooltipBar.tsx` |
| [`TreeView`](./data.md#treeview) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`UndoToast`](./feedback.md#undotoast) | `component` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`useExpression`](./system.md#useexpression) | `hook` | Motion, Theme & Sound | `packages/ui/src/theme/Theme.tsx` |
| [`useMagneticPull`](./system.md#usemagneticpull) | `hook` | Motion, Theme & Sound | `packages/ui/src/motion/physics.ts` |
| [`useMotionSettings`](./system.md#usemotionsettings) | `hook` | Motion, Theme & Sound | `packages/ui/src/motion/MotionProvider.tsx` |
| [`useOnlineStatus`](./feedback.md#useonlinestatus) | `hook` | Feedback & Status | `packages/ui/src/feedback/Feedback.tsx` |
| [`useResolvedMotion`](./system.md#useresolvedmotion) | `hook` | Motion, Theme & Sound | `packages/ui/src/motion/MotionProvider.tsx` |
| [`useSpringAnimation`](./system.md#usespringanimation) | `hook` | Motion, Theme & Sound | `packages/ui/src/motion/useSpring.ts` |
| [`useTactilePress`](./system.md#usetactilepress) | `hook` | Motion, Theme & Sound | `packages/ui/src/motion/physics.ts` |
| [`useTheme`](./system.md#usetheme) | `hook` | Motion, Theme & Sound | `packages/ui/src/theme/Theme.tsx` |
| [`useToast`](./feedback.md#usetoast) | `hook` | Feedback & Status | `packages/ui/src/toast/Toast.tsx` |
| [`ValidationMessage`](./forms.md#validationmessage) | `component` | Forms & Inputs | `packages/ui/src/forms-advanced/FormFields.tsx` |
| [`VerticalTabs`](./navigation.md#verticaltabs) | `component` | Navigation | `packages/ui/src/navigation/Navigation.tsx` |
| [`VirtualizedList`](./data.md#virtualizedlist) | `component` | Data Display & Charts | `packages/ui/src/data-display/DataDisplay.tsx` |
| [`VisuallyHidden`](./layout.md#visuallyhidden) | `component` | Layout & Typography | `packages/ui/src/primitives/Primitives.tsx` |
