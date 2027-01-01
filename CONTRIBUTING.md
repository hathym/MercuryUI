# Contributing to MercuryUI

Thank you for helping improve MercuryUI.

## Environment

- **Node.js 24+** (`engines.node` in root `package.json`)
- **npm** (workspaces are managed from the repository root)

## Local Development

```sh
npm ci
npm run dev
```

Inside this repository, `@mercuryui/ui` resolves directly to `packages/ui/src`. External apps install `@mercuryui/ui` from npm and import `@mercuryui/ui/tokens.css` (component CSS is auto-imported per module for tree-shaking; `@mercuryui/ui/styles.css` remains available as an optional combined bundle).

## Checks Before Opening a PR

Run the same checks enforced by `.github/workflows/check.yml`:

```sh
npm run docs:generate
npm run typecheck
npm run test:unit
npm run build
npm run check:size
npm run pack:release --workspace @mercuryui/ui
npm run smoke:release --workspace @mercuryui/ui
npm test
```

## Releasing

Pushing a version tag matching `v*` (for example `v0.4.3`) triggers [`.github/workflows/publish.yml`](./.github/workflows/publish.yml), which verifies that the tag matches `packages/ui/package.json`, runs all checks and tarball smoke tests, and publishes to npm with `--provenance` (requiring the `NPM_TOKEN` repository secret in the `npm` environment). Use `workflow_dispatch` with `dry_run: true` to test the release pipeline without publishing.

## API Surface & Aliases

- Core, Base UI-backed primitives are exported from `@mercuryui/ui`.
- Experimental controls are exported from `@mercuryui/ui/experimental` (and re-exported from `@mercuryui/ui` for backwards compatibility).
- Avoid adding new aliases without documenting the canonical export and migration path in `docs/components/README.md` and `CHANGELOG.md`.
- Regenerate API docs (`npm run docs:generate`) whenever exports or prop interfaces change.
- Update `CHANGELOG.md` under `Unreleased` for user-visible changes.
