import { CopyButton } from '@mercuryui/ui';
import { COMPONENT_INDEX } from '../componentIndex';
import { CodeHighlight } from '../docs/CodeHighlight';
import { libraryDemoHash, routeForShowcase } from '../playgroundNavigation';
import { DEMO_RECIPES, type DemoRecipe, type DemoRecipeId } from './demoRecipes';
import styles from './DemoUsage.module.css';

const WORKSPACE_BOOTSTRAP = `import { createRoot } from 'react-dom/client';
import { MotionProvider, ThemeProvider, Toaster } from '@mercuryui/ui';
import '@mercuryui/ui/tokens.css';
import Example from './Example';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system">
    <MotionProvider>
      <Toaster>
        <Example />
      </Toaster>
    </MotionProvider>
  </ThemeProvider>,
);`;

const NPM_BOOTSTRAP = `import { createRoot } from 'react-dom/client';
import { MotionProvider, ThemeProvider, Toaster } from '@mercuryui/ui';
import '@mercuryui/ui/tokens.css';
import Example from './Example';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider defaultTheme="system">
    <MotionProvider>
      <Toaster>
        <Example />
      </Toaster>
    </MotionProvider>
  </ThemeProvider>,
);`;

export function WorkspaceSetup() {
  return (
    <details className={styles.setup} id="workspace-setup">
      <summary>Workspace setup</summary>
      <div className={styles.body}>
        <p><strong>In-repo workspace:</strong> add <code>"@mercuryui/ui": "*"</code> to your app’s dependencies. Use React and React DOM 19 and a bundler that handles TypeScript and CSS Modules.</p>
        <p>Run <code>npm install</code> from the repository root. Start the playground with <code>npm run dev</code>.</p>
        <p>Save a demo’s JSX as <code>Example.tsx</code> next to your app entry and initialize Mercury there.</p>
        <CopyButton label="Copy app setup" value={WORKSPACE_BOOTSTRAP} />
        <pre><CodeHighlight code={WORKSPACE_BOOTSTRAP} language="tsx" /></pre>
        <p><strong>Using npm instead?</strong> Install <code>@mercuryui/ui</code> and import <code>@mercuryui/ui/tokens.css</code> (component CSS is auto-imported per module; <code>@mercuryui/ui/styles.css</code> is optional if you need a single combined stylesheet):</p>
        <CopyButton label="Copy npm setup" value={NPM_BOOTSTRAP} />
        <pre><CodeHighlight code={NPM_BOOTSTRAP} language="tsx" /></pre>
      </div>
    </details>
  );
}

export function DemoUsage({ demoId, example: exampleOverride }: { demoId: DemoRecipeId; example?: string }) {
  const { imports, example, note, state, reactImports }: DemoRecipe = DEMO_RECIPES[demoId];
  const entry = COMPONENT_INDEX.find(({ anchorId }) => anchorId === demoId);
  const route = entry && routeForShowcase(entry.section, demoId);
  const snippet = [
    reactImports && `import { ${reactImports} } from 'react';`,
    `import { ${imports} } from '@mercuryui/ui';`,
    '',
    'export default function Example() {',
    state && `  ${state.replaceAll('\n', '\n  ')}\n`,
    '  return (',
    (exampleOverride ?? example).split('\n').map((line) => `    ${line}`).join('\n'),
    '  );',
    '}',
  ].filter((line) => line !== undefined).join('\n');

  return (
    <div className={styles.usage}>
      <details className={styles.details}>
        <summary>View JSX</summary>
        <div className={styles.body}>
          <p>{note}</p>
          <CopyButton label="Copy JSX" value={snippet} />
          <pre><CodeHighlight code={snippet} language="tsx" /></pre>
        </div>
      </details>
      {entry && route?.view === 'library' && (
        <a className={styles.link} href={libraryDemoHash(route.section, demoId)} aria-label={`Link to ${entry.name} demo`}>
          Link to demo
        </a>
      )}
    </div>
  );
}
