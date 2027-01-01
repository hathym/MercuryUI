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

Inside this repository, `@mercuryui/ui` resolves directly to `packages/ui/src`. External apps install `@mercuryui/ui` from npm and must import **both** `@mercuryui/ui/tokens.css` and `@mercuryui/ui/styles.css`.

## Checks Before Opening a PR

Run the same checks enforced by `.github/workflows/check.yml`:

```sh
npm run docs:generate
npm run typecheck
npm run build
npm run check:size
npm run pack:release --workspace @mercuryui/ui
npm run smoke:release --workspace @mercuryui/ui
npm test
```

## API Surface & Aliases

- Core, Base UI-backed primitives are exported from `@mercuryui/ui`.
- Experimental controls are exported from `@mercuryui/ui/experimental` (and re-exported from `@mercuryui/ui` for backwards compatibility).
- Avoid adding new aliases without documenting the canonical export and migration path in `docs/components/README.md` and `CHANGELOG.md`.
- Regenerate API docs (`npm run docs:generate`) whenever exports or prop interfaces change.
- Update `CHANGELOG.md` under `Unreleased` for user-visible changes.
