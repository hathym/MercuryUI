<div align="center">
  <img src="./assets/Mercury.png" width="104" height="104" alt="MercuryUI logo" />
  <h1>MercuryUI</h1>
  <p><strong>Hold the interface.</strong></p>
  <p>Tactile React components with soft surfaces, spring motion, and controls that respond to touch.</p>
  <p>
    <a href="#quick-start">Quick start</a> ·
    <a href="#documentation">Documentation</a> ·
    <a href="#examples">Examples</a> ·
    <a href="#development">Development</a> ·
    <a href="#license">License</a>
  </p>
</div>

MercuryUI is built for mobile-first interfaces. A popover grows from the button that opened it. A dialog becomes a bottom sheet on a phone. An indicator glides between tabs and stays connected to the navigation. Motion helps explain where things came from and what changed.

The playground brings these ideas together in a world clock you can scrub through daylight, a swipeable card stack, and a focus timer. The component catalog lets you try individual controls and copy their JSX.

| Explore | What you’ll find |
| --- | --- |
| **Foundations** | Buttons, form controls, semantic tokens, and light and dark themes |
| **Navigation and overlays** | Tabs, menus, popovers, dialogs, and mobile sheets built on Base UI |
| **Data and media** | Interactive charts, carousels, swipe decks, and a lightbox |
| **Experimental** | Rotary dials, stretching buttons, and other explorations in tactile interaction |

## Quick start

Use **Node.js 24** to match CI. From the repository root, install the workspace and start the playground.

```sh
npm ci
npm run dev
```

Open [https://localhost:5173](https://localhost:5173). Start in **Gallery** for the interactive demos or open **Components** for examples with copyable JSX.

`@mercuryui/ui` is consumed as source from this npm workspace. For another app in the monorepo, add `"@mercuryui/ui": "*"` to its dependencies and run `npm install` from the root. Use React and React DOM 19 with a bundler that handles TypeScript and CSS Modules.

## Documentation

Full guides and auto-generated API documentation for all 237 exports from `@mercuryui/ui`:

- [Getting Started](./docs/getting-started.md): installation, CSS layers, and root provider setup
- [Theming & Expression](./docs/theming-and-expression.md): light/dark themes, 10 material surfaces, accent presets, and the 3-level expression system
- [Motion & Sound](./docs/motion-and-sound.md): analytical springs, tactile physics hooks, reduced motion, and opt-in Web Audio cues
- [Accessibility](./docs/accessibility.md): Base UI primitives, keyboard patterns, focus trapping, touch targets, and WCAG AA+ contrast
- [Component Reference](./docs/components/README.md): complete categorized API docs with props tables and JSX usage snippets

You can also browse and search every guide and component reference directly inside the playground under the **Docs** tab (`#docs`).

## Examples

Each example is a standalone `Example.tsx`. Import the tokens and render the example once from your app entry.

```tsx
import { createRoot } from 'react-dom/client';
import { MotionProvider, ThemeProvider } from '@mercuryui/ui';
import '@mercuryui/ui/tokens.css';
import Example from './Example';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system">
    <MotionProvider mode="system">
      <Example />
    </MotionProvider>
  </ThemeProvider>,
);
```

### A popover with a sense of origin

The popup emerges from its trigger. Open it with Enter or Space, and close it with Escape or **Done**.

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

### A tactile preference

Compose a material button with a controlled switch. Both controls update the same preference.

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

### Settings with keyboard navigation

Match each tab to its panel with the same value. Use the arrow keys to move between tabs and Enter or Space to select one.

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

## Development

- [Component exports](./packages/ui/src/index.ts) show the current API surface.
- [Design tokens](./packages/ui/src/tokens/tokens.css) define the palette, surfaces, spacing, and motion.
- [Playground recipes](./apps/playground/src/sections/demoRecipes.ts) contain more examples, from a date picker to a reorderable board.

```sh
npm run docs:generate
npm run typecheck
npm run build
npm run check:size
npx playwright install chromium webkit
npm test
```

Run `npm run pack:release --workspace @mercuryui/ui` from the repository root to build the library and write the publishable tarball there. For version 0.1.0, the file is `mercuryui-ui-0.1.0.tgz`.

## License

MercuryUI is licensed under the [Apache License 2.0](./LICENSE). See [NOTICE](./NOTICE) for copyright information.
