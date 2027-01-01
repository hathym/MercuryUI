# Accessibility

MercuryUI treats accessibility as a structural requirement rather than an add-on layer.

## Accessible Primitives

Interactive overlays, menus, tabs, selects, comboboxes, dialogs, sliders, switches, checkboxes, and accordions are built on **`@base-ui/react`**. This provides tested ARIA roles, keyboard traversal, typeahead, and pointer/focus synchronization out of the box.

## Keyboard Navigation

- **Actions (`Button`, `IconButton`, `SplitButton`, `StretchableButton`)**: Activate with `Enter` or `Space`. Loading states set `aria-busy="true"` and announce status changes.
- **Navigation (`Tabs`, `VerticalTabs`, `SegmentedControl`, `Menubar`, `ElasticBottomNavigation`)**: Roving `tabindex` with `ArrowLeft`/`ArrowRight` (or `ArrowUp`/`ArrowDown`), `Home`, and `End`.
- **Overlays (`Dialog`, `AlertDialog`, `Drawer`, `BottomSheet`, `FluidBottomSheet`, `CommandPalette`, `ExpandableCard`)**: Trap keyboard focus inside the active surface, apply `inert` to background content, lock body scroll without layout shift, dismiss on `Escape`, and restore focus to the trigger on close. `CommandPalette` pairs a `role="combobox"` input with `aria-activedescendant`, `aria-controls`, and grouped `role="listbox"` options.
- **Data & Pickers (`DataTable`, `TreeView`, `Calendar`, `ImageZoom`)**: Interactive and selectable `DataTable` instances use `role="grid"` with `row`, `columnheader`, and `gridcell`, `aria-selected` on selectable rows, and a single roving `tabIndex` on the focused cell. `ArrowLeft`/`ArrowRight` move across columns, `ArrowUp`/`ArrowDown` move across rows, `Home`/`End` move to the first or last cell in the current row, and `Ctrl+Home`/`Ctrl+End` move to the first or last cell in the grid. Clickable rows activate via click, `Enter`, or `Space`, ignoring nested interactive controls. `TreeView` focuses the `treeitem` itself with roving `tabIndex`, `aria-expanded`, and `aria-selected`, using `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End`. `Calendar` implements the APG grid pattern (`role="grid"`, `row`, `columnheader`, `gridcell`) with a single roving `tabIndex`, `aria-selected` on the chosen day, `aria-current="date"` for today, `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`/`PageUp`/`PageDown` (`Shift` for year), full-date labels, and month shift on overflow clicks. `ImageZoom` supports `Enter`/`Space`/`Escape` with clean center-origin fallback.
- **Gestural & Data Controls (`InteractiveRadialDial`, `RollingPicker`, `CardStack`, `SwipeableCardWallet`, `LineChart`, `BarChart`, `ImageComparison`)**: Every drag or scrub gesture has a keyboard alternative (Arrow keys, PageUp/PageDown, or explicit buttons).

## Touch Targets & Visible Focus

- Interactive controls maintain generous hit areas (targeting `44px`-`48px` touch targets in default and comfortable density).
- Focus indicators use `:focus-visible` with high-contrast ink/milk outlines (`--mx-color-focus-ring`) that remain visible across every material tone.
- High-contrast Windows / Forced Colors mode (`@media (forced-colors: active)`) preserves clear borders and focus rings.

## Color Contrast Guarantees

All token pairings are audited for WCAG AA+ contrast in both Light and Dark themes:

- Standard canvas text meets AAA (`#0B0B0E` on `#F6F6F9` in Light mode and `#F6F6F9` on `#08080A` in Dark mode).
- Secondary and muted copy meets AA+ (`>= 4.5:1`) in both themes.
- All pastel `Surface` and `Card` materials (`butter`, `pistachio`, `peach`, `bubblegum`, `periwinkle`, `tangerine`, `sky`, `sage`, `milk`) enforce Ink text polarity locally so light-on-light text cannot occur even when the page is in Dark mode.
- `tone="ink"` enforces Milk text polarity locally so dark-on-dark text cannot occur even when the page is in Light mode.

## Reduced Motion

When `prefers-reduced-motion: reduce` is active (or `MotionProvider` is set to `mode="reduced"`):

- Spring physics resolve immediately without bounce or oscillation.
- Continuous morphing and elastic stretching animations fall back to crisp opacity or instant state updates.
- Automated Playwright tests verify reduced-motion behavior across core components and overlays.
