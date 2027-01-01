<div align="center">
  <img src="./assets/Mercury.png" width="88" height="88" alt="MercuryUI logo" />
  <h1>MercuryUI</h1>
  <p><strong>Hold the interface.</strong></p>
  <p>React 19 components built on Base UI with flat matte surfaces, analytical springs, and touch-first controls.</p>
  <p>
    <a href="https://mercuryui.hathym-com.workers.dev">Live Playground</a> ·
    <a href="https://mercuryui.hathym-com.workers.dev/#docs">Live Docs</a> ·
    <a href="https://www.npmjs.com/package/@mercuryui/ui">npm</a> ·
    <a href="#preview">Preview</a> ·
    <a href="#install">Install</a> ·
    <a href="#examples">Examples</a> ·
    <a href="#development">Development</a>
  </p>
</div>

<p align="center">
  <a href="https://mercuryui.hathym-com.workers.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/screenshots/hero-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="./assets/screenshots/hero-light.png" />
      <img src="./assets/screenshots/hero-light.png" alt="MercuryUI playground hero showing interactive material sculpture and navigation bar" width="100%" />
    </picture>
  </a>
</p>

MercuryUI is a mobile-first React component library. A popover opens from the button that triggered it. A dialog becomes a bottom sheet on a phone. Tab indicators run on analytical springs that redirect mid-flight when you tap fast.

Surfaces use ten flat matte materials (Ink, Milk, Butter, Pistachio, Peach, Bubblegum, Periwinkle, Tangerine, Sky, and Sage) with minimal borders or shadows. Each color block rebinds its own text and control tokens locally, so contrast holds in both light and dark themes.

## Preview

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://mercuryui.hathym-com.workers.dev/#gallery/exp-world-clock">
        <img src="./assets/screenshots/world-clock.png" alt="Meridian World Clock demo with draggable solar arc, weighted hour and minute drums, and six city cards" width="100%" />
      </a>
      <p align="center"><sub><strong><a href="https://mercuryui.hathym-com.workers.dev/#gallery/exp-world-clock">Meridian World Clock</a></strong>: draggable solar arc, weighted rolling drums, and a 24h daylight scrubber across six cities.</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://mercuryui.hathym-com.workers.dev/#components/signature">
        <img src="./assets/screenshots/components-dark.png" alt="MercuryUI dark theme component catalog showing liquid actions, dynamic island, liquid tabs, and live revenue stat card" width="100%" />
      </a>
      <p align="center"><sub><strong><a href="https://mercuryui.hathym-com.workers.dev/#components/signature">Component catalog (dark theme)</a></strong>: liquid actions, Dynamic Island, spring-driven tabs, and copyable JSX snippets.</sub></p>
    </td>
  </tr>
</table>

<p align="center">
  <a href="https://mercuryui.hathym-com.workers.dev/#gallery/exp-tactile-studio">
    <img src="./assets/screenshots/tactile-studio.png" alt="Tactile Studio showcasing LiquidRange, SegmentedGauge, ElasticSwitch, OrbitMenu, MorphingFab, and ElasticAccordion" width="760" />
  </a>
  <br />
  <sub><strong><a href="https://mercuryui.hathym-com.workers.dev/#gallery/exp-tactile-studio">Tactile Studio</a></strong>: <code>LiquidRange</code>, <code>SegmentedGauge</code>, <code>ElasticSwitch</code>, <code>OrbitMenu</code>, <code>MorphingFab</code>, and <code>ElasticAccordion</code>.</sub>
</p>

## What’s inside

`@mercuryui/ui` exports **246** components, hooks, and utilities across 13 categories:

| Area | Highlights | Reference |
| --- | --- | --- |
| **Foundations & forms** | Buttons, inputs, OTP/PIN fields, switches, sliders, pickers, and color-blocked cards | [Actions](./docs/components/actions.md), [Forms](./docs/components/forms.md), [Pickers](./docs/components/pickers.md), [Layout](./docs/components/layout.md) |
| **Navigation & overlays** | Tabs, docks, sidebars, popovers, dialogs, bottom sheets, and command palettes on `@base-ui/react` | [Navigation](./docs/components/navigation.md), [Overlays](./docs/components/overlays.md), [Feedback](./docs/components/feedback.md) |
| **Data & media** | Scrubbable line/bar/donut charts, gauges, heatmaps, tables, carousels, swipe decks, and lightbox | [Data & Charts](./docs/components/data.md), [Media & Interactive](./docs/components/media.md) |
| **Signature & expressive** | `LiquidButton`, `DynamicIsland`, `LiquidTabs`, `FluidBottomSheet`, `RollingPicker`, `CardStack`, `OrbitMenu` | [Signature](./docs/components/signature.md), [Expressive](./docs/components/expressive.md) |
| **Experimental** | `StretchableButton`, `SwipeableCardWallet`, `DraggableColorMixer`, `InteractiveRadialDial`, `ElasticNumberPad` | [Experimental](./docs/components/experimental.md) |
| **Motion, theme & sound** | `ThemeProvider`, `MotionProvider`, `ExpressionScope`, spring physics hooks, and opt-in Web Audio cues | [System](./docs/components/system.md) |

- **Three expression levels**: switch between `essential`, `expressive` (default), and `experimental` globally on `ThemeProvider`, for a subtree with `ExpressionScope`, or on individual components.
- **Cascade layers**: `@mercuryui/ui/tokens.css` defines `@layer mx.reset, mx.tokens, mx.components, mx.overrides` so your app CSS overrides component rules without `!important`.
- **Motion & accessibility**: `MotionProvider` honors `prefers-reduced-motion` out of the box (and supports slow-motion `timeScale` for inspecting springs). Focus trapping, keyboard patterns, and ARIA wiring come from Base UI. Web Audio tactile cues are off until enabled.

## Install

Install [`@mercuryui/ui`](https://www.npmjs.com/package/@mercuryui/ui) from npm (requires `react` and `react-dom` `^19.0.0`):

```sh
npm install @mercuryui/ui
```

The published package is ESM-only with TypeScript declarations and a `'use client'` directive. `@base-ui/react` and `swiper` are installed as dependencies.

Import `@mercuryui/ui/tokens.css` once in your app entry (component CSS is auto-imported per module so unused components and Swiper styles are tree-shaken; `@mercuryui/ui/styles.css` remains available if you prefer a single combined stylesheet), then wrap your app with `ThemeProvider` and `MotionProvider`:

```tsx
import { createRoot } from 'react-dom/client';
import { MotionProvider, ThemeProvider } from '@mercuryui/ui';
import '@mercuryui/ui/tokens.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system">
    <MotionProvider mode="system">
      <App />
    </MotionProvider>
  </ThemeProvider>,
);
```

Exported entry points:

- `@mercuryui/ui`: components, providers, hooks, and physics/sound utilities
- `@mercuryui/ui/experimental`: dedicated subpath for the 14 experimental controls (also re-exported from `@mercuryui/ui` for compatibility)
- `@mercuryui/ui/tokens.css`: palette, typography, spacing, motion tokens, and `@layer` order
- `@mercuryui/ui/styles.css`: optional combined stylesheet (individual module CSS is auto-imported by JS)

## Examples

### Origin-aware popover

The popup expands from its trigger. Open with `Enter` or `Space`, dismiss with `Escape` or **Done**.

```tsx
import { Button, Popover } from '@mercuryui/ui';

export default function Example() {
  return (
    <Popover.Root>
      <Popover.Trigger render={<Button variant="primary">Field notes</Button>} />
      <Popover.Portal>
        <Popover.Positioner sideOffset={12}>
          <Popover.Popup>
            <Popover.Title>Field notes</Popover.Title>
            <Popover.Description>
              Keep your observations close to the work.
            </Popover.Description>
            <Popover.Close>Done</Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
```

### Material button & controlled switch

Combine a `butter` material button with a controlled `Switch` driving the same state.

```tsx
import { useState } from 'react';
import { Button, Switch } from '@mercuryui/ui';

export default function Example() {
  const [enabled, setEnabled] = useState(false);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Switch
        aria-label="Daily reminders"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
      <Button
        material="butter"
        shape="asymmetric"
        onClick={() => setEnabled(!enabled)}
      >
        {enabled ? 'Turn reminders off' : 'Turn reminders on'}
      </Button>
    </div>
  );
}
```

### Keyboard-navigable tabs

Match each tab to its panel by `value`. Arrow keys move focus between tabs; `Enter` or `Space` selects.

```tsx
import { Tabs } from '@mercuryui/ui';

export default function Example() {
  return (
    <Tabs.Root defaultValue="general">
      <Tabs.List aria-label="Workspace settings">
        <Tabs.Tab value="general">General</Tabs.Tab>
        <Tabs.Tab value="appearance">Appearance</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="general">Manage your workspace name and timezone.</Tabs.Panel>
      <Tabs.Panel value="appearance">Choose how the workspace looks and feels.</Tabs.Panel>
    </Tabs.Root>
  );
}
```

## Documentation

Guides and generated API docs for all 246 exports live in [`docs/`](./docs):

- [Getting Started](./docs/getting-started.md): npm and workspace setups, CSS cascade layers, and root providers
- [Theming & Expression](./docs/theming-and-expression.md): light/dark polarity, the 10 palette materials, accent presets, and expression levels
- [Motion & Sound](./docs/motion-and-sound.md): analytical spring presets, tactile physics hooks, reduced motion, and Web Audio cues
- [Accessibility](./docs/accessibility.md): Base UI primitives, keyboard navigation, touch targets, and contrast
- [Component Reference](./docs/components/README.md): props tables and JSX snippets for every export

All guides and API pages are also searchable online in the [live docs](https://mercuryui.hathym-com.workers.dev/#docs) (press `⌘K` / `Ctrl+K` to jump to any component).

## Development

Use **Node.js 24** to match CI. From the repository root, install dependencies and run the playground:

```sh
npm ci
npm run dev
```

Open [https://localhost:5173](https://localhost:5173) to try the **Gallery** demos, browse **Components** with copyable JSX, inspect **Apps**, or search **Docs**. Inside this monorepo workspace, `@mercuryui/ui` resolves directly to `packages/ui/src` (so workspace apps only import `@mercuryui/ui/tokens.css` and rely on their bundler for TypeScript and CSS Modules).

Useful starting points in the repo:

- [`packages/ui/src/index.ts`](./packages/ui/src/index.ts): public exports
- [`packages/ui/src/tokens/tokens.css`](./packages/ui/src/tokens/tokens.css): palette, surfaces, spacing, and motion tokens
- [`apps/playground/src/sections/demoRecipes.ts`](./apps/playground/src/sections/demoRecipes.ts): additional component recipes

Run the full check suite (matches [`.github/workflows/check.yml`](./.github/workflows/check.yml)):

```sh
npm run docs:generate
npm run typecheck
npm run build
npm run check:size
npm run pack:release --workspace @mercuryui/ui
npm run smoke:release --workspace @mercuryui/ui
npx playwright install chromium webkit
npm test
```

To regenerate docs and deploy the playground to Cloudflare Workers Static Assets (the primary production deployment, configured in [`apps/playground/cloudflare.config.ts`](./apps/playground/cloudflare.config.ts)):

```sh
npm run deploy
```

[`.github/workflows/pages.yml`](./.github/workflows/pages.yml) is kept as a manual-only (`workflow_dispatch`) GitHub Pages mirror so pushes to `main` do not maintain two competing live URLs.

## Project Policies

- [Changelog](./CHANGELOG.md)
- [Contributing](./CONTRIBUTING.md)
- [Security Policy](./SECURITY.md)

To build `@mercuryui/ui` and write a publishable tarball at the repository root (for `0.4.3`, `mercuryui-ui-0.4.3.tgz`):

```sh
npm run pack:release --workspace @mercuryui/ui
```

## License

Licensed under the [Apache License 2.0](./LICENSE). See [NOTICE](./NOTICE) for copyright information.
