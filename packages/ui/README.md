# MercuryUI

Tactile React components with soft surfaces, spring motion, and controls that respond to touch. Built for React 19.

## Install

```sh
npm install @mercuryui/ui@0.4.5
```

Import `@mercuryui/ui/tokens.css` once in your app entry. Component CSS is imported automatically per module so bundlers tree-shake unused styles (and `@mercuryui/ui/styles.css` remains available as a combined bundle).

```tsx
import '@mercuryui/ui/tokens.css';
```

To prevent a first-paint theme flash in SSR/static HTML, render `<MercuryThemeScript />` or inject `getMercuryThemeInitScript()` inside `<head>`.

Published JS and CSS are emitted as tree-shakeable modules. Experimental controls are also available from `@mercuryui/ui/experimental`.

## Try a morphing popover

```tsx
import { Button, MotionProvider, Popover, ThemeProvider } from '@mercuryui/ui';

export default function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <MotionProvider mode="system">
        <Popover.Root>
          <Popover.Trigger render={<Button>Field notes</Button>} />
          <Popover.Portal>
            <Popover.Positioner sideOffset={12}>
              <Popover.Popup>
                <Popover.Title>Field notes</Popover.Title>
                <Popover.Description>Keep observations close to the work.</Popover.Description>
                <Popover.Close>Done</Popover.Close>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </MotionProvider>
    </ThemeProvider>
  );
}
```

## License

[Apache License 2.0](./LICENSE). See [NOTICE](./NOTICE) and [THIRD-PARTY-NOTICES](./THIRD-PARTY-NOTICES) for attribution.
