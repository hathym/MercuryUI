# Getting Started

MercuryUI (`@mercuryui/ui`) is a React 19 component library built on `@base-ui/react`, CSS Modules, and analytical spring physics.

## Requirements

- **React** `^19.0.0` and **React DOM** `^19.0.0`
- A bundler that handles ESM and CSS imports (Vite, Next.js, or compatible)
- **Node.js 24+** when working inside this repository

## Choose Your Setup

`@mercuryui/ui` supports two distinct consumption models. Pick the one that matches your project:

| Model | Package specifier | Stylesheets to import |
| --- | --- | --- |
| **npm package** (external apps) | `@mercuryui/ui` from npm | `@mercuryui/ui/tokens.css` (component CSS is auto-imported per module for tree-shaking; `@mercuryui/ui/styles.css` remains available as a combined bundle) |
| **Workspace source** (apps inside this monorepo) | `"@mercuryui/ui": "*"` | `@mercuryui/ui/tokens.css` only (your bundler compiles source CSS Modules) |

Experimental controls are also available from the dedicated subpath `@mercuryui/ui/experimental` (they remain re-exported from `@mercuryui/ui` for backwards compatibility).

## Option 1: Install from npm (Recommended)

1. Install the published package:

```sh
npm install @mercuryui/ui
```

2. Import `@mercuryui/ui/tokens.css` once at the top of your application entry point (component CSS is imported automatically per module so unused components and Swiper styles are tree-shaken; you can also import `@mercuryui/ui/styles.css` if your tooling needs a single combined stylesheet):

```tsx
import '@mercuryui/ui/tokens.css';
```

3. Wrap your app with `ThemeProvider`, `MotionProvider`, and `Toaster` (if you use `toast()` / `useToast()`):

```tsx
import { createRoot } from 'react-dom/client';
import {
  MotionProvider,
  ThemeProvider,
  Toaster,
} from '@mercuryui/ui';
import '@mercuryui/ui/tokens.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider
    defaultTheme="system"
    defaultAccent="tangerine"
    defaultExpression="expressive"
  >
    <MotionProvider mode="system">
      <Toaster>
        <App />
      </Toaster>
    </MotionProvider>
  </ThemeProvider>,
);
```

## Option 2: In-Repo Workspace Installation

Inside this monorepo, `@mercuryui/ui` resolves directly to `packages/ui/src`.

1. Add the workspace dependency to your app's `package.json`:

```json
{
  "dependencies": {
    "@mercuryui/ui": "*"
  }
}
```

2. Install dependencies from the repository root and start the playground:

```sh
npm install
npm run dev
```

3. Import `@mercuryui/ui/tokens.css` once at your app entry (your bundler compiles source CSS Modules directly, so `@mercuryui/ui/styles.css` is not used in-repo):

```tsx
import '@mercuryui/ui/tokens.css';
```

## CSS Cascade Layers

MercuryUI declares an explicit CSS cascade layer order in `tokens.css`:

```css
@layer mx.reset, mx.tokens, mx.components, mx.overrides;
```

Every component stylesheet lives inside `mx.components`. Application styles placed inside `@layer mx.overrides` or in unlayered CSS rules override component styles cleanly without `!important`.

## Avoiding First-Paint Theme Flash

`ThemeProvider` restores `localStorage` preferences (`mx-theme`, `mx-accent`, `mx-custom-accent`, `mx-density`, `mx-expression`) inside `useLayoutEffect`. To avoid a flash of the default theme on static/SSR pages, render the exported `<MercuryThemeScript />` component (or inject `getMercuryThemeInitScript()`) inside `<head>` before your app bundle loads (see [Theming & Expression](./theming-and-expression.md#persisted-preferences--pre-paint-script)).

## Provider Summary

| Provider | Responsibility |
| --- | --- |
| `ThemeProvider` | Controls light/dark mode (`data-theme`), accent preset (`data-accent`), custom accent (`mx-custom-accent`), touch density (`data-density`), global expression tier (`data-expression`), and persisted opt-in sound cues (`mx-sound`). |
| `MotionProvider` | Resolves motion mode (`system`, `liquid`, `plain`, `reduced`), optional animation `timeScale`, and frame diagnostics (`onStats`). |
| `Toaster` | Provides the toast notification stack accessed via `toast()` / `useToast()`. |
| `ExpressionScope` | Overrides the expression tier (`essential`, `expressive`, `experimental`) for a subtree without affecting the rest of the page. |

## First Component

```tsx
import { Button, Card, Stack } from '@mercuryui/ui';

export function WelcomeCard() {
  return (
    <Card tone="butter" silhouette="editorial">
      <Card.Header>
        <Card.Title>Ready to build</Card.Title>
      </Card.Header>
      <Card.Body>
        <Stack gap={12}>
          <p>Start composing tactile surfaces with MercuryUI.</p>
          <Button variant="accent">Continue</Button>
        </Stack>
      </Card.Body>
    </Card>
  );
}
```

## Next Steps

- [Theming & Expression](./theming-and-expression.md)
- [Motion & Sound](./motion-and-sound.md)
- [Accessibility](./accessibility.md)
- [Full Component Reference](./components/README.md)
