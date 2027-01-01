# Changelog

Notable changes to `@mercuryui/ui` are documented here. Releases follow Semantic Versioning.

## 0.4.6

### Fixed
- Custom overlay focus traps keep nested portaled pickers, menus, and toast viewports interactive, retry empty refs, and stay mounted through exit motion.
- Selected Calendar and Chip fills follow system dark as well as explicit `data-theme='dark'`.
- Accent text and CircularProgress use `--mx-color-accent-text` so default mint meets contrast on light surfaces.
- Custom accents set hover and contrast tokens, reject unsafe stored colors, and apply the same tokens in the pre-paint init script.
- `ImageZoom`, `DataTable`, `TreeView`, gallery aliases, `AreaChart`, `RadialProgress`, and `DropdownMenu` no longer pull sibling gallery/Swiper barrels.
- `CommandPalette` shows a visible search focus ring, Home/End navigation, and a live empty state.
- `TreeView` focuses the `treeitem`, `Calendar` uses `aria-selected`/`aria-current`, `Combobox` names the input, and snap sheets expose a keyboard snap control.
- `FluidBottomSheet` drag follows the pointer under reduced motion. `useOnlineStatus` hydrates through `useSyncExternalStore`.
- Publish `workflow_dispatch` requires a matching `v*` tag unless the run is a dry run. WebKit runs the full Playwright suite.

### Changed
- `ThemeProvider` still defaults to `defaultTheme: 'system'`. The playground continues to pass `defaultTheme: 'light'` for its own chrome. `npm test` runs unit tests and Playwright.

## 0.4.5

### Added
- `DataTable` cell-focused keyboard grid: roving `tabIndex` on `gridcell`s, `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`, `Home`/`End` within the row, and `Ctrl+Home`/`Ctrl+End` to the grid extremes. Row click, `Enter`/`Space` activation, and nested-control isolation are unchanged.

### Changed
- Playground theme pre-paint uses `defaultTheme: 'light'` to match the playground `ThemeProvider`. Library `ThemeProvider` defaults to `'system'`. The Playwright playground harness injects the same `getMercuryThemeInitScript({ defaultTheme: 'light' })` before first paint.
- Playwright ignores `tests/unit` so the browser suite stays separate from `npm run test:unit`.
- Restored mercury-craft button-roundness and QA screenshot coverage, LineChart `pathLength` draw-in assertions, and v4 reduced-motion theme coverage.
- Documented `DataTable` keyboard behavior in `docs/accessibility.md`. Compatibility aliases and experimental root re-exports remain a later version decision.

## 0.4.4

### Added
- Unit tests (`npm run test:unit`) covering analytical springs (`stepSpring`, `rubberBand`, `MOTION_SPRINGS`) and the toast store (`createToaster`).
- Automated `DataTable` grid semantics: `role="row"`, `role="columnheader"`, `role="gridcell"`, roving `tabIndex`, and `ArrowUp`/`ArrowDown`/`Home`/`End` row navigation.
- Release guards preventing private workspace `package.json.js` from leaking into the published tarball (`packages/ui/src/version.ts`).
- Vite `transformIndexHtml` plugin in the playground injecting `getMercuryThemeInitScript()` directly from library source instead of a hand-copied inline script.

### Changed
- Gated `.github/workflows/publish.yml` on the full Playwright suite (Chromium + WebKit) and unit tests so a failing check cannot publish to npm.
- Updated `CONTRIBUTING.md`, `apps/playground/src/sections/DemoUsage.tsx`, `README.md`, `docs/motion-and-sound.md`, and playground demo copy to reflect auto-imported CSS, persisted `mx-sound`, and 246 exports.
- Updated stale pre-redesign Playwright specs (`tests/mercury-v4.spec.ts`, `tests/mercury-craft.spec.ts`, `tests/expressive-gallery.spec.ts`) to match the current Gallery-first playground UI and raised the timeout on the 246-page docs sweep.

### Fixed
- `useModalA11y`: excluded `tabIndex < 0` elements (such as `CommandPalette` option buttons and roving grid/tree controls) from the Tab focus trap list so `Tab` cannot escape single-tabstop modals to `BODY`.
- Upgraded `tests/a11y-and-persistence.spec.ts` to execute `getMercuryThemeInitScript()` against `localStorage` and assert DOM attributes, plus `DataTable` arrow-key/gridcell checks.
- CI: made the MorphingFab scroll check and Lightbox swipe more resilient so GitHub Check and the `v0.4.4` publish could pass (commit `4dd4781`).

## 0.4.3

### Added
- Per-module CSS splitting in the published package (`cssCodeSplit: true`) with side-effect CSS imports so unused component and Swiper styles tree-shake automatically (`@mercuryui/ui/styles.css` remains available as an optional combined bundle).
- Library-exported theme pre-paint helpers: `MercuryThemeScript`, `getMercuryThemeInitScript()`, and `MERCURY_THEME_INIT_SCRIPT` (bringing total exports to **246**).
- Automated tag-based npm publish workflow (`.github/workflows/publish.yml`) with version/tag check, docs drift check, size check, tarball smoke test, and OIDC `--provenance` publishing (plus `workflow_dispatch` `dry_run` support).
- Playwright accessibility & persistence suite (`tests/a11y-and-persistence.spec.ts`) covering `Calendar`, `DataTable`, `TreeView`, `ImageZoom`, `sound.ts`, `customAccent`, and `getMercuryThemeInitScript()`.
- `Calendar`: APG grid semantics (`role="grid"`, `row`, `columnheader`, `gridcell`), single roving `tabIndex`, and `Arrow`/`Home`/`End`/`PageUp`/`PageDown` navigation.
- `DataTable`: `role="grid"` and `aria-selected` on selectable rows.
- Repository metadata (`repository`, `homepage`, `bugs`) in `packages/ui/package.json` for npm OIDC provenance (commit `5c96d1d`).

### Changed
- Release commit `cdcf29e` published `@mercuryui/ui` v0.4.3 with 246 exports.
- `DataTable`: guarded `onClick` so bubbled clicks from nested interactive controls do not hijack row selection (commit `a52456a`).
- Updated `ImageZoom` and `Calendar`/`DataTable`/`TreeView` accessibility tests (commit `a52456a`).
- Docs and README export count updated from 243 to 246.

## 0.4.2

### Added
- Dedicated `@mercuryui/ui/experimental` subpath export for the 14 experimental controls (retained on the root entry for compatibility).
- `VirtualizedList` `getItemKey` prop (defaulting to `item.id` when available) and `requestAnimationFrame`-throttled scroll updates.
- Tarball release smoke test (`npm run smoke:release --workspace @mercuryui/ui`) wired into CI alongside `docs:generate` drift checks and `pack:release`.
- Pre-paint theme initialization script in the playground `index.html` and documented for consumers.
- `engines: { "node": ">=24" }` in root `package.json`.
- Repository `CHANGELOG.md`, `CONTRIBUTING.md`, and `SECURITY.md`.

### Changed
- Release bundler (`scripts/build-ui-release.mjs`) emits multi-module tree-shakeable ESM (`preserveModules: true`) while preserving single-file `@mercuryui/ui/styles.css`. The published CSS bundle was still combined (`cssCodeSplit: false`) in this release.
- Expanded `scripts/check-size.mjs` budgets to cover signature, toast, experimental, and form controls.
- Marked `apps/playground/package.json` as `"private": true`.
- Converted `.github/workflows/pages.yml` to manual `workflow_dispatch` so Cloudflare Workers is the single automatic production deployment.
- Updated `docs/getting-started.md`, `README.md`, `docs/accessibility.md`, `docs/theming-and-expression.md`, and `DemoUsage.tsx` to match runtime tokens, export count (243), and npm vs. workspace setup.

### Fixed
- Restored `localStorage['mx-sound']` preference on initialization in `packages/ui/src/motion/sound.ts`.
- Persisted `customAccent` in `localStorage['mx-custom-accent']` and cleared it when selecting a preset accent.
- `DataTable`: clickable rows support keyboard focus and `Enter`/`Space` activation.
- `TreeView`: WAI-ARIA roving `tabIndex` and arrow-key navigation (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End`).
- `Calendar`: replaced `role="application"` with `role="group"`, added full-date `aria-label` attributes, and shifted the displayed month when clicking overflow dates.
- `CommandPalette`: added `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, and grouped `role="listbox"` semantics.
- `ImageZoom`: removed invalid click-to-pointer cast and handled keyboard center-origin toggling cleanly.

## 0.4.1
- Release `@mercuryui/ui` v0.4.1 (commit `7377cc2`).

## 0.4.0
- Release `@mercuryui/ui` v0.4.0 (commit `e1128c4`).

## 0.3.4
- Release `@mercuryui/ui` v0.3.4 (commit `e62bb4e`).

## 0.3.3
- Release `@mercuryui/ui` v0.3.3 (commit `a5b7776`).

## 0.3.2
- Release `@mercuryui/ui` v0.3.2 (commit `f084b0a`).

## 0.3.1
- Release `@mercuryui/ui` v0.3.1 (commit `3ea3b94`).

## 0.3.0
- Release `@mercuryui/ui` v0.3.0 (commit `40f8501`).

## 0.2.0
- Release `@mercuryui/ui` v0.2.0 (commit `b2fb053`).

## 0.1.0
- Initial MercuryUI release (commit `b835071`).
