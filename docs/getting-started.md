# Getting Started

MercuryUI (`@mercuryui/ui`) is a React 19 component library built on `@base-ui/react`, CSS Modules, and analytical spring physics.

## Requirements

- **React** `^19.0.0` and **React DOM** `^19.0.0`
- A bundler that handles TypeScript and CSS Modules (Vite, Next.js, or compatible)
- **Node.js 24+** when working inside this workspace

## Workspace Installation

`@mercuryui/ui` is currently shipped as a source workspace package inside this monorepo.

1. Add the workspace dependency to your app's `package.json`:

```json
{
  "dependencies": {
    "@mercuryui/ui": "*"
  }
}
```

2. Install dependencies from the repository root:

```sh
npm install
```

3. Run the interactive playground locally:

```sh
npm run dev
```

## Importing Design Tokens & CSS Layers

Import `@mercuryui/ui/tokens.css` once at the top of your application entry point before rendering components:

```tsx
import '@mercuryui/ui/tokens.css';
```

MercuryUI declares an explicit CSS cascade layer order in `tokens.css`:

```css
@layer mx.reset, mx.tokens, mx.components, mx.overrides;
```

Every component stylesheet lives inside `mx.components`. Application styles placed inside `@layer mx.overrides` or in unlayered CSS rules override component styles cleanly without `!important`.

## Root Providers

Wrap your application with `ThemeProvider`, `MotionProvider`, and `Toaster` (if you use `useToast`):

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

### Provider Summary

| Provider | Responsibility |
| --- | --- |
| `ThemeProvider` | Controls light/dark mode (`data-theme`), accent preset (`data-accent`), touch density (`data-density`), global expression tier (`data-expression`), and opt-in sound cues. |
| `MotionProvider` | Resolves motion mode (`system`, `liquid`, `plain`, `reduced`), optional animation `timeScale`, and frame diagnostics (`onStats`). |
| `Toaster` | Provides the toast notification stack accessed via `useToast()`. |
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
