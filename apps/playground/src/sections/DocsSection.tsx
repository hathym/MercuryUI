import * as React from 'react';
import {
  Badge,
  Button,
  CopyButton,
  ExpressionScope,
  MERCURY_VERSION,
  playTactile,
  useTheme,
} from '@mercuryui/ui';
import {
  COMPONENT_DOCS,
  DOC_CATEGORIES,
  type ComponentDocEntry,
} from '../docs/componentDocs.generated';
import { DOC_GUIDES } from '../docs/docGuides';
import { CodeHighlight, inferLanguage } from '../docs/CodeHighlight';
import { ComponentLivePreview } from '../docs/previews';
import styles from './DocsSection.module.css';

export { DOC_GUIDES, type DocGuideMeta, type DocGuideSlug } from '../docs/docGuides';

const MATERIAL_TABLE = [
  { name: 'Ink', token: '--mx-palette-ink', hex: '#0B0B0E', inkText: false },
  { name: 'Milk', token: '--mx-palette-milk', hex: '#F6F6F9', inkText: true },
  { name: 'Butter', token: '--mx-palette-butter', hex: '#FFE58F', inkText: true },
  { name: 'Pistachio', token: '--mx-palette-pistachio', hex: '#E5F5BC', inkText: true },
  { name: 'Peach', token: '--mx-palette-peach', hex: '#FFD9BD', inkText: true },
  { name: 'Bubblegum', token: '--mx-palette-bubblegum', hex: '#FFC9D8', inkText: true },
  { name: 'Periwinkle', token: '--mx-palette-periwinkle', hex: '#B8B8FF', inkText: true },
  { name: 'Tangerine', token: '--mx-palette-tangerine', hex: '#FF784F', inkText: true },
  { name: 'Sky', token: '--mx-palette-sky', hex: '#AFE4FF', inkText: true },
  { name: 'Sage', token: '--mx-palette-sage', hex: '#C9DCD1', inkText: true },
] as const;

const INSTALL_SNIPPET = `npm install
npm run dev`;

const ROOT_PROVIDER_SNIPPET = `import { createRoot } from 'react-dom/client';
import { MotionProvider, ThemeProvider, Toaster } from '@mercuryui/ui';
import '@mercuryui/ui/tokens.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider
    defaultTheme="system"
    defaultAccent="mint"
    defaultExpression="expressive"
  >
    <MotionProvider mode="system">
      <Toaster>
        <App />
      </Toaster>
    </MotionProvider>
  </ThemeProvider>,
);`;

const EXPRESSION_SNIPPET = `import { Button, ExpressionScope } from '@mercuryui/ui';

export function MixedControls() {
  return (
    <ExpressionScope level="essential">
      <Button variant="neutral">Quiet cancel</Button>
      <Button variant="accent" expression="experimental">
        Playful submit
      </Button>
    </ExpressionScope>
  );
}`;

const MOTION_SNIPPET = `import { useTactilePress, playTactile } from '@mercuryui/ui';

export function TactileTile() {
  const { handlers, style } = useTactilePress({ scale: 0.96, tilt: 4 });
  return (
    <button
      type="button"
      style={style}
      {...handlers}
      onClick={() => playTactile('pop')}
    >
      Press me
    </button>
  );
}`;

const A11Y_SNIPPET = `import { Button, Dialog } from '@mercuryui/ui';

export function AccessibleModal() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="accent">Open dialog</Button>} />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Focus-trapped dialog</Dialog.Title>
          <Dialog.Description>
            Press Escape or Close to restore focus back to the trigger.
          </Dialog.Description>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}`;

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <div className={styles.codeCard}>
      <div className={styles.codeHeader}>
        <span className={styles.codeLabel}>{label}</span>
        <CopyButton value={code} label="Copy" copiedLabel="Copied" size="sm" variant="ghost" />
      </div>
      <pre className={styles.codePre}>
        <CodeHighlight code={code} language={inferLanguage(label)} />
      </pre>
    </div>
  );
}

export interface DocsSectionProps {
  activeSlug?: string;
  onSelectSlug: (slug?: string) => void;
  onOpenHash?: (hash: string) => void;
}

export function DocsSection({ activeSlug, onSelectSlug }: DocsSectionProps) {
  const { sound, setSound } = useTheme();
  const [query, setQuery] = React.useState('');
  const [expandedCats, setExpandedCats] = React.useState<Record<string, boolean>>({
    actions: true,
    forms: true,
    overlays: true,
    experimental: true,
  });

  const normalizedQuery = query.trim().toLowerCase();

  const docsBySlug = React.useMemo(
    () => new Map(COMPONENT_DOCS.map((doc) => [doc.slug, doc])),
    [],
  );

  const activeGuide = DOC_GUIDES.find((g) => g.slug === activeSlug) ?? null;
  const activeComponent: ComponentDocEntry | null = activeSlug ? (docsBySlug.get(activeSlug) ?? null) : null;

  React.useEffect(() => {
    if (activeComponent) {
      setExpandedCats((prev) =>
        prev[activeComponent.category] ? prev : { ...prev, [activeComponent.category]: true },
      );
    }
  }, [activeComponent]);

  const filteredGuides = React.useMemo(() => {
    if (!normalizedQuery) return DOC_GUIDES;
    return DOC_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(normalizedQuery) ||
        g.summary.toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const groupedComponents = React.useMemo(() => {
    return DOC_CATEGORIES.map((cat) => {
      const items = COMPONENT_DOCS.filter((doc) => {
        if (doc.category !== cat.id) return false;
        if (!normalizedQuery) return true;
        return (
          doc.name.toLowerCase().includes(normalizedQuery) ||
          doc.summary.toLowerCase().includes(normalizedQuery) ||
          doc.categoryTitle.toLowerCase().includes(normalizedQuery) ||
          doc.props.some((p) => p.name.toLowerCase().includes(normalizedQuery))
        );
      });
      return { cat, items };
    }).filter((group) => group.items.length > 0);
  }, [normalizedQuery]);

  const totalMatches =
    filteredGuides.length + groupedComponents.reduce((sum, g) => sum + g.items.length, 0);

  const toggleCat = (id: string) => {
    setExpandedCats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeIndex = activeComponent
    ? COMPONENT_DOCS.findIndex((d) => d.slug === activeComponent.slug)
    : -1;
  const prevComponent = activeIndex > 0 ? COMPONENT_DOCS[activeIndex - 1] : null;
  const nextComponent =
    activeIndex >= 0 && activeIndex < COMPONENT_DOCS.length - 1
      ? COMPONENT_DOCS[activeIndex + 1]
      : null;

  return (
    <div className={styles.docsShell}>
      {/* Sidebar */}
      <aside className={styles.sidebar} aria-label="Documentation navigation">
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon} aria-hidden="true">
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5L17 17" />
            </svg>
          </span>
          <input
            type="search"
            className={styles.searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${COMPONENT_DOCS.length} exports...`}
            aria-label="Filter documentation"
          />
          {query && (
            <button
              type="button"
              className={styles.searchClear}
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* Mobile page selector */}
        <label className={styles.mobileSelectWrap}>
          <span className={styles.mobileSelectLabel}>Jump to page</span>
          <select
            className={styles.mobileSelect}
            value={activeSlug ?? ''}
            onChange={(e) => onSelectSlug(e.target.value || undefined)}
          >
            <option value="">Documentation Overview</option>
            <optgroup label="Guides">
              {DOC_GUIDES.map((g) => (
                <option key={g.slug} value={g.slug}>
                  {g.title}
                </option>
              ))}
            </optgroup>
            {DOC_CATEGORIES.map((cat) => (
              <optgroup key={cat.id} label={cat.title}>
                {COMPONENT_DOCS.filter((d) => d.category === cat.id).map((doc) => (
                  <option key={doc.slug} value={doc.slug}>
                    {doc.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>

        <nav className={styles.sidebarNav} data-searching={normalizedQuery ? 'true' : undefined}>
          {!normalizedQuery && (
            <div className={styles.navGroup}>
              <button
                type="button"
                className={styles.navLink}
                data-active={!activeSlug ? 'true' : undefined}
                aria-current={!activeSlug ? 'page' : undefined}
                onClick={() => onSelectSlug(undefined)}
              >
                <span>Overview</span>
                <span className={styles.navKindDot}>{COMPONENT_DOCS.length}</span>
              </button>
            </div>
          )}

          {filteredGuides.length > 0 && (
            <div className={styles.navGroup}>
              <h2 className={styles.navGroupHeading}>Guides</h2>
              {filteredGuides.map((g) => (
                <button
                  key={g.slug}
                  type="button"
                  className={styles.navLink}
                  data-active={activeSlug === g.slug ? 'true' : undefined}
                  aria-current={activeSlug === g.slug ? 'page' : undefined}
                  onClick={() => onSelectSlug(g.slug)}
                >
                  <span>{g.title}</span>
                </button>
              ))}
            </div>
          )}

          {groupedComponents.length > 0 && (
            <div className={styles.navGroup}>
              <h2 className={styles.navGroupHeading}>API Reference</h2>
              {groupedComponents.map(({ cat, items }) => {
                const open = Boolean(normalizedQuery || expandedCats[cat.id]);
                return (
                  <div key={cat.id}>
                    <button
                      type="button"
                      className={styles.catToggle}
                      aria-expanded={open}
                      onClick={() => toggleCat(cat.id)}
                    >
                      <span className={styles.catToggleLabel}>
                        <svg
                          viewBox="0 0 12 12"
                          width="10"
                          height="10"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={styles.catChevron}
                          data-open={open ? 'true' : undefined}
                          aria-hidden="true"
                        >
                          <path d="M4 2.5L7.5 6L4 9.5" />
                        </svg>
                        <span>{cat.title}</span>
                      </span>
                      <span className={styles.catCount}>{items.length}</span>
                    </button>
                    {open && (
                      <div className={styles.navItemList}>
                        {items.map((doc) => (
                          <button
                            key={doc.slug}
                            type="button"
                            className={styles.navLink}
                            data-active={activeSlug === doc.slug ? 'true' : undefined}
                            aria-current={activeSlug === doc.slug ? 'page' : undefined}
                            onClick={() => onSelectSlug(doc.slug)}
                          >
                            <span>{doc.name}</span>
                            {doc.kind !== 'component' && (
                              <span className={styles.navKindDot}>{doc.kind}</span>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {totalMatches === 0 && (
            <div className={styles.emptyResult}>No docs matched &ldquo;{query}&rdquo;.</div>
          )}
        </nav>
      </aside>

      {/* Main Reading Column */}
      <article className={styles.content} aria-label="Documentation content">
        {!activeGuide && !activeComponent && (
          <>
            <header className={styles.headerBlock}>
              <div className={styles.titleRow}>
                <h1 className={styles.pageTitle}>MercuryUI Documentation</h1>
                <Badge tone="neutral">v{MERCURY_VERSION}</Badge>
              </div>
              <p className={styles.lead}>
                Guides and complete TypeScript API reference for all {COMPONENT_DOCS.length} exports
                in <code>@mercuryui/ui</code> across {DOC_CATEGORIES.length} categories.
              </p>
              <div className={styles.actionRow}>
                <Button variant="accent" onClick={() => onSelectSlug('getting-started')}>
                  Read Getting Started
                </Button>
                <Button variant="neutral" onClick={() => onSelectSlug('button')}>
                  Inspect Button API
                </Button>
              </div>
            </header>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Core Guides</h2>
              <div className={styles.overviewGrid}>
                {DOC_GUIDES.map((g) => (
                  <button
                    key={g.slug}
                    type="button"
                    className={styles.overviewCard}
                    onClick={() => onSelectSlug(g.slug)}
                  >
                    <div className={styles.overviewCardTop}>
                      <span className={styles.overviewCardTitle}>{g.title}</span>
                      <span className={styles.catCount}>Guide</span>
                    </div>
                    <span className={styles.overviewCardDesc}>{g.summary}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Component Categories</h2>
              <div className={styles.overviewGrid}>
                {DOC_CATEGORIES.map((cat) => {
                  const first = COMPONENT_DOCS.find((d) => d.category === cat.id);
                  const count = COMPONENT_DOCS.filter((d) => d.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={styles.overviewCard}
                      onClick={() => {
                        setExpandedCats((prev) => ({ ...prev, [cat.id]: true }));
                        if (first) onSelectSlug(first.slug);
                      }}
                    >
                      <div className={styles.overviewCardTop}>
                        <span className={styles.overviewCardTitle}>{cat.title}</span>
                        <span className={styles.catCount}>{count} exports</span>
                      </div>
                      <span className={styles.overviewCardDesc}>{cat.description}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {activeGuide?.slug === 'getting-started' && (
          <>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <button type="button" className={styles.breadcrumbBtn} onClick={() => onSelectSlug(undefined)}>
                Docs
              </button>
              <span aria-hidden="true">/</span>
              <span>Getting Started</span>
            </nav>

            <header className={styles.headerBlock}>
              <div className={styles.titleRow}>
                <h1 className={styles.pageTitle}>Getting Started</h1>
                <Badge tone="neutral">v{MERCURY_VERSION}</Badge>
              </div>
              <p className={styles.lead}>
                MercuryUI is a React 19 component library built on Base UI, CSS Modules, and analytical spring physics.
              </p>
            </header>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>1. Install workspace dependencies</h2>
              <p className={styles.lead}>
                Add <code>&quot;@mercuryui/ui&quot;: &quot;*&quot;</code> to your workspace app with React 19 and run install from the repository root.
              </p>
              <CodeBlock label="Shell" code={INSTALL_SNIPPET} />
            </section>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>2. Import tokens &amp; wrap root providers</h2>
              <p className={styles.lead}>
                <code>@mercuryui/ui/tokens.css</code> registers the layer order <code>mx.reset, mx.tokens, mx.components, mx.overrides</code> so application overrides win without <code>!important</code>.
              </p>
              <CodeBlock label="main.tsx" code={ROOT_PROVIDER_SNIPPET} />
            </section>

            <footer className={styles.pager}>
              <button type="button" className={styles.pagerBtn} onClick={() => onSelectSlug(undefined)}>
                <span className={styles.pagerMeta}>Previous</span>
                <span className={styles.pagerTitle}>Documentation Overview</span>
              </button>
              <button
                type="button"
                className={`${styles.pagerBtn} ${styles.pagerBtnNext}`}
                onClick={() => onSelectSlug('theming-and-expression')}
              >
                <span className={styles.pagerMeta}>Next guide</span>
                <span className={styles.pagerTitle}>Theming &amp; Expression</span>
              </button>
            </footer>
          </>
        )}

        {activeGuide?.slug === 'theming-and-expression' && (
          <>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <button type="button" className={styles.breadcrumbBtn} onClick={() => onSelectSlug(undefined)}>
                Docs
              </button>
              <span aria-hidden="true">/</span>
              <span>Theming &amp; Expression</span>
            </nav>

            <header className={styles.headerBlock}>
              <h1 className={styles.pageTitle}>Theming &amp; Expression</h1>
              <p className={styles.lead}>
                Theme polarity, accent color, touch density, and expression tier operate independently so you can compose restrained and experimental surfaces in the same app.
              </p>
            </header>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Ten Compositional Materials</h2>
              <p className={styles.lead}>
                Pastel surfaces automatically enforce Ink text polarity and Ink surfaces enforce Milk polarity, preventing light-on-light contrast issues in Dark mode.
              </p>
              <div className={styles.swatchGrid}>
                {MATERIAL_TABLE.map((sw) => (
                  <div
                    key={sw.name}
                    className={styles.swatchCard}
                    style={{
                      background: sw.hex,
                      color: sw.inkText ? '#0B0B0E' : '#F6F6F9',
                    }}
                  >
                    <strong style={{ fontFamily: 'var(--mx-font-display)', fontSize: 15 }}>{sw.name}</strong>
                    <span style={{ fontFamily: 'var(--mx-font-mono)', fontSize: 11.5 }}>{sw.hex}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Expression Levels &amp; Live Scope Preview</h2>
              <p className={styles.lead}>
                Configure <code>essential</code>, <code>expressive</code> (default), or <code>experimental</code> globally, per subtree with <code>ExpressionScope</code>, or per component with the <code>expression</code> prop.
              </p>
              <div className={styles.calloutCard} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <ExpressionScope level="essential">
                  <Button variant="neutral">Essential</Button>
                </ExpressionScope>
                <ExpressionScope level="expressive">
                  <Button variant="accent">Expressive</Button>
                </ExpressionScope>
                <ExpressionScope level="experimental">
                  <Button material="butter" shape="asymmetric">Experimental</Button>
                </ExpressionScope>
              </div>
              <CodeBlock label="ExpressionScope.tsx" code={EXPRESSION_SNIPPET} />
            </section>

            <footer className={styles.pager}>
              <button type="button" className={styles.pagerBtn} onClick={() => onSelectSlug('getting-started')}>
                <span className={styles.pagerMeta}>Previous guide</span>
                <span className={styles.pagerTitle}>Getting Started</span>
              </button>
              <button
                type="button"
                className={`${styles.pagerBtn} ${styles.pagerBtnNext}`}
                onClick={() => onSelectSlug('motion-and-sound')}
              >
                <span className={styles.pagerMeta}>Next guide</span>
                <span className={styles.pagerTitle}>Motion &amp; Sound</span>
              </button>
            </footer>
          </>
        )}

        {activeGuide?.slug === 'motion-and-sound' && (
          <>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <button type="button" className={styles.breadcrumbBtn} onClick={() => onSelectSlug(undefined)}>
                Docs
              </button>
              <span aria-hidden="true">/</span>
              <span>Motion &amp; Sound</span>
            </nav>

            <header className={styles.headerBlock}>
              <h1 className={styles.pageTitle}>Motion &amp; Sound</h1>
              <p className={styles.lead}>
                Every interaction follows anticipation, direct manipulation, and spring resolution while respecting <code>prefers-reduced-motion</code>.
              </p>
            </header>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Physics Primitives</h2>
              <div className={styles.tableWrap}>
                <table className={styles.propsTable}>
                  <thead>
                    <tr>
                      <th>Export</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className={styles.propName}>MotionProvider</td>
                      <td>Resolves system, liquid, plain, and reduced motion plus dev timeScale diagnostics.</td>
                    </tr>
                    <tr>
                      <td className={styles.propName}>MOTION_SPRINGS / stepSpring</td>
                      <td>Analytical 1D spring presets (snappy, expressive, fluid, bouncy, gentle).</td>
                    </tr>
                    <tr>
                      <td className={styles.propName}>useTactilePress / useMagneticPull</td>
                      <td>Directional press compression, tilt, and bounded pointer attraction hooks.</td>
                    </tr>
                    <tr>
                      <td className={styles.propName}>rubberBand / projectInertia</td>
                      <td>Elastic boundary resistance and velocity-preserving snap projection.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Opt-In Web Audio Tactile Cues</h2>
              <p className={styles.lead}>
                Tactile sound is off by default and synthesized via Web Audio with zero audio assets. Toggle it below and sample a cue.
              </p>
              <div className={styles.calloutCard} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <Button
                  size="sm"
                  variant={sound ? 'accent' : 'neutral'}
                  onClick={() => {
                    const next = !sound;
                    setSound(next);
                    if (next) playTactile('pop');
                  }}
                >
                  Acoustic feel: {sound ? 'On' : 'Off'}
                </Button>
                <Button size="sm" variant="neutral" onClick={() => playTactile('snap')}>
                  Play snap
                </Button>
                <Button size="sm" variant="neutral" onClick={() => playTactile('chime')}>
                  Play chime
                </Button>
              </div>
              <CodeBlock label="TactileTile.tsx" code={MOTION_SNIPPET} />
            </section>

            <footer className={styles.pager}>
              <button type="button" className={styles.pagerBtn} onClick={() => onSelectSlug('theming-and-expression')}>
                <span className={styles.pagerMeta}>Previous guide</span>
                <span className={styles.pagerTitle}>Theming &amp; Expression</span>
              </button>
              <button
                type="button"
                className={`${styles.pagerBtn} ${styles.pagerBtnNext}`}
                onClick={() => onSelectSlug('accessibility')}
              >
                <span className={styles.pagerMeta}>Next guide</span>
                <span className={styles.pagerTitle}>Accessibility</span>
              </button>
            </footer>
          </>
        )}

        {activeGuide?.slug === 'accessibility' && (
          <>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <button type="button" className={styles.breadcrumbBtn} onClick={() => onSelectSlug(undefined)}>
                Docs
              </button>
              <span aria-hidden="true">/</span>
              <span>Accessibility</span>
            </nav>

            <header className={styles.headerBlock}>
              <h1 className={styles.pageTitle}>Accessibility</h1>
              <p className={styles.lead}>
                Built on @base-ui/react primitives with keyboard parity, modal focus trapping, 48px touch targets, and WCAG AA+ contrast in light and dark modes.
              </p>
            </header>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Built-in Guarantees</h2>
              <div className={styles.calloutCard}>
                <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <li>Overlays trap keyboard focus, apply <code>inert</code> to background content, lock body scroll, dismiss on Escape, and restore trigger focus.</li>
                  <li>Every drag, swipe, or scrub control (dials, card stacks, charts, comparison sliders) provides an equivalent keyboard or button control.</li>
                  <li>Pastel and Ink surfaces rebind semantic typography tokens locally so light-on-light and dark-on-dark contrast failures cannot occur.</li>
                  <li><code>prefers-reduced-motion: reduce</code> disables spring oscillation and morph deformation across every component.</li>
                </ul>
              </div>
              <CodeBlock label="AccessibleModal.tsx" code={A11Y_SNIPPET} />
            </section>

            <footer className={styles.pager}>
              <button type="button" className={styles.pagerBtn} onClick={() => onSelectSlug('motion-and-sound')}>
                <span className={styles.pagerMeta}>Previous guide</span>
                <span className={styles.pagerTitle}>Motion &amp; Sound</span>
              </button>
              <button
                type="button"
                className={`${styles.pagerBtn} ${styles.pagerBtnNext}`}
                onClick={() => onSelectSlug('button')}
              >
                <span className={styles.pagerMeta}>Start API Reference</span>
                <span className={styles.pagerTitle}>Button</span>
              </button>
            </footer>
          </>
        )}

        {activeComponent && (
          <>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <button type="button" className={styles.breadcrumbBtn} onClick={() => onSelectSlug(undefined)}>
                Docs
              </button>
              <span aria-hidden="true">/</span>
              <span>{activeComponent.categoryTitle}</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className={styles.breadcrumbCurrent}>{activeComponent.name}</span>
            </nav>

            <header className={styles.headerBlock}>
              <div className={styles.titleRow}>
                <h1 className={styles.pageTitle}>{activeComponent.name}</h1>
                <Badge tone="neutral">{activeComponent.kind}</Badge>
              </div>
              <p className={styles.lead}>{activeComponent.summary}</p>
              <div className={styles.metaRow}>
                <span className={styles.metaPill}>{activeComponent.sourcePath}</span>
                {activeComponent.aliasOf && (
                  <span className={styles.metaPill}>Alias of {activeComponent.aliasOf}</span>
                )}
                <CopyButton
                  value={activeComponent.importCode}
                  label="Copy import"
                  copiedLabel="Import copied"
                  size="sm"
                  variant="outline"
                />
              </div>
            </header>

            <ComponentLivePreview entry={activeComponent} />

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Usage</h2>
              <CodeBlock label="TSX" code={activeComponent.usageCode} />
            </section>

            {activeComponent.subParts.length > 0 && (
              <section className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>Compound Parts</h2>
                <div className={styles.partsRow}>
                  {activeComponent.subParts.map((part) => (
                    <span key={part} className={styles.partChip}>
                      {activeComponent.name}.{part}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className={styles.sectionBlock}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                <h2 className={styles.sectionHeading}>Props &amp; API</h2>
                {activeComponent.extendsClause && (
                  <span className={styles.metaPill}>Extends {activeComponent.extendsClause}</span>
                )}
              </div>

              {activeComponent.props.length > 0 ? (
                <div className={styles.tableWrap}>
                  <table className={styles.propsTable}>
                    <thead>
                      <tr>
                        <th>Prop</th>
                        <th>Type</th>
                        <th>Default</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeComponent.props.map((prop) => (
                        <tr key={prop.name}>
                          <td className={styles.propName}>
                            {prop.name}
                            {prop.required && (
                              <span className={styles.requiredMark} title="Required">
                                *
                              </span>
                            )}
                          </td>
                          <td className={styles.propType}>{prop.type}</td>
                          <td className={styles.propDefault}>{prop.defaultValue || '-'}</td>
                          <td>{prop.description || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className={styles.calloutCard}>
                  {activeComponent.extendsClause
                    ? `Inherits all props from ${activeComponent.extendsClause}.`
                    : activeComponent.aliasOf
                      ? `Direct alias of ${activeComponent.aliasOf}. See ${activeComponent.aliasOf} for full prop definitions.`
                      : activeComponent.kind === 'compound'
                        ? `Compose using the sub-parts listed above. Each sub-part forwards its corresponding Base UI / HTML element props.`
                        : `Exported ${activeComponent.kind} from ${activeComponent.sourcePath}.`}
                </div>
              )}
            </section>

            <section className={styles.sectionBlock}>
              <h2 className={styles.sectionHeading}>Accessibility</h2>
              <div className={styles.calloutCard}>{activeComponent.accessibility}</div>
            </section>

            <footer className={styles.pager}>
              {prevComponent ? (
                <button
                  type="button"
                  className={styles.pagerBtn}
                  onClick={() => onSelectSlug(prevComponent.slug)}
                >
                  <span className={styles.pagerMeta}>Previous</span>
                  <span className={styles.pagerTitle}>{prevComponent.name}</span>
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.pagerBtn}
                  onClick={() => onSelectSlug('accessibility')}
                >
                  <span className={styles.pagerMeta}>Previous</span>
                  <span className={styles.pagerTitle}>Accessibility Guide</span>
                </button>
              )}

              {nextComponent && (
                <button
                  type="button"
                  className={`${styles.pagerBtn} ${styles.pagerBtnNext}`}
                  onClick={() => onSelectSlug(nextComponent.slug)}
                >
                  <span className={styles.pagerMeta}>Next</span>
                  <span className={styles.pagerTitle}>{nextComponent.name}</span>
                </button>
              )}
            </footer>
          </>
        )}
      </article>
    </div>
  );
}
