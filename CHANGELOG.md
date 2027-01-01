# Changelog

Notable changes to `@mercuryui/ui` are documented here. Releases follow Semantic Versioning.

## Unreleased

### Added
- Per-module CSS splitting in the published package (`cssCodeSplit: true`) with side-effect CSS imports so unused component and Swiper styles tree-shake automatically (`@mercuryui/ui/styles.css` remains available as an optional combined bundle).
- Library-exported theme pre-paint helpers: `MercuryThemeScript`, `getMercuryThemeInitScript()`, and `MERCURY_THEME_INIT_SCRIPT`.
- Automated tag-based npm publish workflow (`.github/workflows/publish.yml`) with version/tag check, docs drift check, size check, tarball smoke test, and OIDC `--provenance` publishing (plus `workflow_dispatch` `dry_run` support).
- Comprehensive Playwright accessibility & persistence suite (`tests/a11y-and-persistence.spec.ts`) covering `Calendar`, `DataTable`, `TreeView`, `ImageZoom`, `sound.ts`, `customAccent`, and `getMercuryThemeInitScript()`.
- Dedicated `@mercuryui/ui/experimental` subpath export for the 14 experimental controls (retained on the root entry for compatibility).
- `VirtualizedList` `getItemKey` prop (defaulting to `item.id` when available) and `requestAnimationFrame`-throttled scroll updates.
- Tarball release smoke test (`npm run smoke:release --workspace @mercuryui/ui`) wired into CI alongside `docs:generate` drift checks and `pack:release`.
- Pre-paint theme initialization script in the playground `index.html` and documented for consumers.
- `engines: { "node": ">=24" }` in root `package.json`.
- Repository `CHANGELOG.md`, `CONTRIBUTING.md`, and `SECURITY.md`.

### Changed
- Release bundler (`scripts/build-ui-release.mjs`) now emits multi-module tree-shakeable ESM (`preserveModules: true`) while preserving single-file `@mercuryui/ui/styles.css`.
- Expanded `scripts/check-size.mjs` budgets to cover signature, toast, experimental, and form controls.
- Marked `apps/playground/package.json` as `"private": true`.
- Converted `.github/workflows/pages.yml` to manual `workflow_dispatch` so Cloudflare Workers is the single automatic production deployment.
- Updated `docs/getting-started.md`, `README.md`, `docs/accessibility.md`, `docs/theming-and-expression.md`, and `DemoUsage.tsx` to match runtime tokens, export count (243), and npm vs. workspace setup.

### Fixed
- Restored `localStorage['mx-sound']` preference on initialization in `packages/ui/src/motion/sound.ts`.
- Persisted `customAccent` in `localStorage['mx-custom-accent']` and cleared it when selecting a preset accent.
- `DataTable`: clickable rows now support keyboard focus and `Enter`/`Space` activation.
- `TreeView`: implemented WAI-ARIA roving `tabIndex` and arrow-key navigation (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`Home`/`End`).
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
