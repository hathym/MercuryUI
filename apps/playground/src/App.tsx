import * as React from 'react';
import {
  ACCENT_PRESETS,
  Button,
  CommandPalette,
  KineticType,
  MERCURY_VERSION,
  MotionProvider,
  Popover,
  SegmentedControl,
  Switch,
  Tabs,
  ThemeProvider,
  ThemeToggle,
  Toaster,
  useTheme,
  useToast,
  type AccentPreset,
  type DensityMode,
  type ExpressionLevel,
  type MorphStats,
  type MotionMode,
} from '@mercuryui/ui';
import type { ShowcaseCategory } from './sections/ShowcaseSections';
import { WorldClockExperience } from './experiences/WorldClockExperience';
import { IllustratedStackExperience } from './experiences/IllustratedStackExperience';
import { TactilePlaygroundExperience } from './experiences/TactilePlaygroundExperience';
import { LiveActivities } from './experiences/LiveActivities';
import { HeroSculpture } from './experiences/HeroSculpture';
import { ExperimentalLabExperience } from './experiences/ExperimentalLabExperience';
import { ToastStudioExperience } from './experiences/ToastStudioExperience';
import { SoulTestCanvas } from './experiences/SoulTestCanvas';
import { COMPONENT_INDEX, type ExampleTabId } from './componentIndex';
import type { ComponentDocEntry } from './docs/componentDocs.generated';
import { DOC_GUIDES } from './docs/docGuides';
import { WorkspaceSetup } from './sections/DemoUsage';
import {
  parsePlaygroundHash,
  routeForShowcase,
  usePlaygroundNavigation,
  type LibraryTabId,
  type TopView,
} from './playgroundNavigation';
import mercuryLogo from '../../../assets/Mercury.png';
import styles from './App.module.css';

const GITHUB_URL = 'https://github.com/hathym/MercuryUI';

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const DocsSection = React.lazy(() =>
  import('./sections/DocsSection').then((m) => ({ default: m.DocsSection })),
);

const ExamplesSection = React.lazy(() =>
  import('./sections/ExamplesSection').then((m) => ({ default: m.ExamplesSection })),
);
const SignatureSection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.SignatureSection })),
);
const FoundationsSection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.FoundationsSection })),
);
const PopupsSection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.PopupsSection })),
);
const FormsSection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.FormsSection })),
);
const NavigationSection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.NavigationSection })),
);
const FeedbackSection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.FeedbackSection })),
);
const DataSection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.DataSection })),
);
const GallerySection = React.lazy(() =>
  import('./sections/ShowcaseSections').then((m) => ({ default: m.GallerySection })),
);

const PRIMARY_NAV_ITEMS: ReadonlyArray<{ id: TopView; label: string }> = [
  { id: 'gallery', label: 'Gallery' },
  { id: 'library', label: 'Components' },
  { id: 'docs', label: 'Docs' },
  { id: 'examples', label: 'Apps' },
];

const LIBRARY_TABS: Array<{ id: LibraryTabId; label: string; subtitle: string }> = [
  {
    id: 'signature',
    label: 'Signature',
    subtitle: 'Liquid actions, dynamic island, elastic controls, fluid sheets, and motion-first primitives.',
  },
  {
    id: 'foundations',
    label: 'Foundations',
    subtitle: 'Expressive color materials, button geometry, typography hierarchy, and semantic status.',
  },
  {
    id: 'popups',
    label: 'Popups',
    subtitle: 'Origin-aware popovers, collision-safe selects, menus, focus-trapped dialogs, and drawers.',
  },
  {
    id: 'forms',
    label: 'Forms',
    subtitle: 'Tactile toggles, text inputs, OTP codes, multi-select, date/time pickers, and file uploads.',
  },
  {
    id: 'navigation',
    label: 'Navigation',
    subtitle: 'Tabs, menubars, breadcrumbs, pagination, steppers, and collapsible sidebars.',
  },
  {
    id: 'feedback',
    label: 'Feedback',
    subtitle: 'Alerts, banners, notifications, copy actions, loaders, and pull-to-refresh.',
  },
  {
    id: 'data',
    label: 'Data & Charts',
    subtitle: 'Interactive charts, gauges, heatmaps, sortable tables, windowed lists, and timelines.',
  },
  {
    id: 'gallery',
    label: 'Media & Boards',
    subtitle: 'Carousels, lightbox zoom, image comparison, split panes, drag-reorder, and boards.',
  },
  {
    id: 'experimental',
    label: 'Experimental',
    subtitle: '14 experimental controls: stretch buttons, card wallets, pigment mixer, radial dials, and morphing checks.',
  },
];

const PALETTE_SWATCHES: ReadonlyArray<{
  name: string;
  hex: string;
  darkText: boolean;
  accentId?: AccentPreset;
}> = [
  { name: 'Ink', hex: '#0B0B0E', darkText: false, accentId: 'ink' },
  { name: 'Milk', hex: '#F6F6F9', darkText: true },
  { name: 'Butter', hex: '#FFE58F', darkText: true, accentId: 'butter' },
  { name: 'Pistachio', hex: '#E5F5BC', darkText: true, accentId: 'pistachio' },
  { name: 'Peach', hex: '#FFD9BD', darkText: true },
  { name: 'Bubblegum', hex: '#FFC9D8', darkText: true, accentId: 'bubblegum' },
  { name: 'Periwinkle', hex: '#B8B8FF', darkText: true, accentId: 'periwinkle' },
  { name: 'Tangerine', hex: '#FF784F', darkText: true, accentId: 'tangerine' },
  { name: 'Sky', hex: '#AFE4FF', darkText: true, accentId: 'sky' },
  { name: 'Sage', hex: '#C9DCD1', darkText: true, accentId: 'sage' },
];

function PlaygroundShell() {
  const toastManager = useToast();
  const {
    resolvedTheme,
    accent,
    setAccent,
    density,
    setDensity,
    expression,
    setExpression,
    sound,
    setSound,
    toggleTheme,
  } = useTheme();

  const mainRef = React.useRef<HTMLElement>(null);
  const { route, navigate } = usePlaygroundNavigation(mainRef);
  const { view } = route;
  const lastLibrarySection = React.useRef<LibraryTabId>('signature');
  const lastExampleTab = React.useRef<ExampleTabId>('focus');
  const lastDocSlug = React.useRef<string | undefined>(undefined);
  const librarySection = route.view === 'library' ? route.section : lastLibrarySection.current;
  const exampleTab = route.view === 'examples' ? route.tab : lastExampleTab.current;
  const docSlug = route.view === 'docs' ? route.slug : lastDocSlug.current;
  React.useEffect(() => {
    lastLibrarySection.current = librarySection;
    lastExampleTab.current = exampleTab;
    if (route.view === 'docs') lastDocSlug.current = route.slug;
  }, [librarySection, exampleTab, route]);

  const setView = (next: TopView) => {
    if (next === 'library') navigate({ view: next, section: librarySection });
    else if (next === 'docs') navigate({ view: next, slug: docSlug });
    else if (next === 'examples') navigate({ view: next, tab: exampleTab });
    else navigate({ view: next });
  };
  const setLibrarySection = (section: LibraryTabId) => navigate({ view: 'library', section });
  const setExampleTab = (tab: ExampleTabId) => navigate({ view: 'examples', tab });
  const setDocSlug = React.useCallback((slug?: string) => navigate({ view: 'docs', slug }), [navigate]);
  const openDocHash = React.useCallback((hash: string) => navigate(parsePlaygroundHash(hash), true), [navigate]);
  const [mode, setMode] = React.useState<MotionMode>('system');
  const [timeScale, setTimeScale] = React.useState(1);
  const [frame, setFrame] = React.useState<'full' | 'tablet' | 'mobile'>('full');
  const [devOpen, setDevOpen] = React.useState(false);
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [docIndex, setDocIndex] = React.useState<ComponentDocEntry[]>([]);
  const [stats, setStats] = React.useState<MorphStats | null>(null);
  const topBarRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (!cmdOpen || docIndex.length > 0) return;
    let active = true;
    import('./docs/componentDocs.generated').then((m) => {
      if (active) setDocIndex(m.COMPONENT_DOCS);
    });
    return () => {
      active = false;
    };
  }, [cmdOpen, docIndex.length]);

  React.useLayoutEffect(() => {
    const bar = topBarRef.current;
    if (!bar) return;
    const sync = () => {
      document.documentElement.style.setProperty('--mx-topbar-offset', `${Math.ceil(bar.offsetHeight) + 24}px`);
    };
    sync();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(sync);
    ro.observe(bar);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const jumpToAnchor = React.useCallback((anchor: string) => {
    navigate({ view: 'gallery', anchor }, true);
  }, [navigate]);

  const navigateToComponent = React.useCallback(
    (section: ShowcaseCategory, anchor: string, tab?: ExampleTabId) => navigate(routeForShowcase(section, anchor, tab), true),
    [navigate],
  );

  const notify = React.useCallback(
    (title: string, tone?: 'accent' | 'danger') => {
      toastManager.add({ title, type: tone });
    },
    [toastManager],
  );

  const activeLibraryMeta = LIBRARY_TABS.find((t) => t.id === librarySection) ?? LIBRARY_TABS[0];

  React.useEffect(() => {
    if (route.view === 'gallery') {
      document.title = 'MercuryUI — Tactile React Components';
    } else if (route.view === 'library') {
      document.title = `${activeLibraryMeta.label} · Components · MercuryUI`;
    } else if (route.view === 'docs') {
      const guide = DOC_GUIDES.find((g) => g.slug === route.slug);
      document.title = guide
        ? `${guide.title} · Docs · MercuryUI`
        : route.slug
          ? `${route.slug} · Docs · MercuryUI`
          : 'Documentation · MercuryUI';
    } else {
      document.title = 'App Examples · MercuryUI';
    }
  }, [activeLibraryMeta.label, route]);

  const commandItems = React.useMemo(
    () => [
      {
        id: 'exp-clock',
        label: '01 · Meridian World Clock & Time Picker',
        description: 'Typographic timepiece with rolling drums and draggable solar arc',
        group: 'Interactive Gallery',
        shortcut: 'Gallery',
        keywords: ['clock', 'world', 'time', 'rolling', 'picker', 'solar'],
        onSelect: () => jumpToAnchor('exp-world-clock'),
      },
      {
        id: 'exp-deck',
        label: '02 · Card Stack',
        description: 'Swipeable illustrated card deck with spring physics',
        group: 'Interactive Gallery',
        shortcut: 'Gallery',
        keywords: ['cards', 'stack', 'swipe', 'illustrated', 'deck', 'peel'],
        onSelect: () => jumpToAnchor('exp-card-stack'),
      },
      {
        id: 'exp-studio',
        label: '03 · The Tactile Studio',
        description: 'LiquidRange, SegmentedGauge, OrbitMenu, KineticType & ElasticSwitch',
        group: 'Interactive Gallery',
        shortcut: 'Gallery',
        keywords: ['tactile', 'playground', 'slider', 'gauge', 'orbit', 'kinetic'],
        onSelect: () => jumpToAnchor('exp-tactile-studio'),
      },
      {
        id: 'exp-lab',
        label: '04 · Experimental Lab & Expression Voices',
        description: '14 experimental controls + Essential, Expressive & Experimental modes',
        group: 'Interactive Gallery',
        shortcut: 'Gallery',
        keywords: ['experimental', 'expression', 'wallet', 'mixer', 'calendar', 'pad', 'dial'],
        onSelect: () => jumpToAnchor('exp-lab'),
      },
      ...LIBRARY_TABS.map((t) => ({
        id: `lib-${t.id}`,
        label: t.label,
        description: t.subtitle,
        group: 'Component Library',
        shortcut: 'Library',
        onSelect: () => navigate({ view: 'library', section: t.id }, true),
      })),
      ...DOC_GUIDES.map((g) => ({
        id: `doc-guide-${g.slug}`,
        label: `Guide · ${g.title}`,
        description: g.summary,
        group: 'Documentation',
        shortcut: 'Docs',
        keywords: ['docs', 'guide', g.title, g.slug, g.summary],
        onSelect: () => navigate({ view: 'docs', slug: g.slug }, true),
      })),
      ...docIndex.map((doc) => ({
        id: `doc-api-${doc.slug}`,
        label: `${doc.name} API`,
        description: doc.summary,
        group: 'API Documentation',
        shortcut: doc.categoryTitle,
        keywords: ['api', 'docs', 'props', doc.name, doc.categoryTitle, ...doc.props.map((p) => p.name)],
        onSelect: () => navigate({ view: 'docs', slug: doc.slug }, true),
      })),
      ...COMPONENT_INDEX.map((c) => ({
        id: c.id,
        label: c.name,
        description: c.summary,
        group: 'Components & Examples',
        shortcut: c.section,
        keywords: [c.name, c.section, c.summary, ...(c.keywords ?? [])],
        onSelect: () => navigateToComponent(c.section, c.anchorId, c.exampleTab),
      })),
      {
        id: 'toggle-theme',
        label: `Switch to ${resolvedTheme === 'dark' ? 'Milk Light' : 'Ink Dark'} theme`,
        group: 'Appearance',
        shortcut: 'Theme',
        onSelect: toggleTheme,
      },
      {
        id: 'toggle-style',
        label: `Cycle Expression (${expression})`,
        group: 'Appearance',
        onSelect: () =>
          setExpression(
            expression === 'essential'
              ? 'expressive'
              : expression === 'expressive'
                ? 'experimental'
                : 'essential',
          ),
      },
      {
        id: 'toggle-dev',
        label: devOpen ? 'Hide Developer Diagnostics' : 'Show Developer Diagnostics',
        group: 'Diagnostics',
        onSelect: () => setDevOpen((v) => !v),
      },
      {
        id: 'open-github',
        label: 'Open GitHub Repository',
        description: 'View source code, issues, and releases on GitHub',
        group: 'Links',
        shortcut: 'GitHub',
        keywords: ['github', 'repo', 'repository', 'source', 'code', 'issues'],
        onSelect: () => {
          window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
        },
      },
    ],
    [devOpen, docIndex, expression, jumpToAnchor, navigate, navigateToComponent, resolvedTheme, setExpression, toggleTheme],
  );

  return (
    <MotionProvider mode={mode} timeScale={timeScale} onStats={setStats}>
      <div className="mx-root">
        <div className={styles.galleryShell}>
          <a href="#main-content" className={styles.skipLink}>
            Skip to main content
          </a>

          {/* Editorial Sticky Top Bar */}
          <header ref={topBarRef} className={styles.topBar}>
            <div className={styles.topBarInner}>
              <button
                type="button"
                className={styles.brandBtn}
                onClick={() => setView('gallery')}
                aria-label="MercuryUI Gallery home"
              >
                <span className={styles.brandBadge}>
                  <img
                    src={mercuryLogo}
                    alt=""
                    width={36}
                    height={36}
                    className={styles.brandLogoImg}
                  />
                </span>
                <span className={styles.brandWordmark}>MercuryUI</span>
                <span className={styles.brandVersion}>v{MERCURY_VERSION}</span>
              </button>

              <nav className={styles.modeNav} aria-label="Primary sections">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-active={view === item.id ? 'true' : undefined}
                    aria-current={view === item.id ? 'page' : undefined}
                    className={styles.modeBtn}
                    onClick={() => setView(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className={styles.topActions}>
                <button
                  type="button"
                  className={styles.searchPill}
                  onClick={() => setCmdOpen(true)}
                  aria-label="Open command palette"
                >
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
                    <circle cx="9" cy="9" r="5.5" />
                    <path d="M13.5 13.5L17 17" />
                  </svg>
                  <span className={styles.searchText}>Search</span>
                  <kbd className={styles.searchKbd}>⌘K</kbd>
                </button>

                <Popover.Root>
                  <Popover.Trigger
                    render={
                      <button
                        type="button"
                        className={styles.paletteTrigger}
                        aria-label="Studio appearance settings"
                        title="Palette & style"
                      >
                        <span
                          className={styles.paletteDot}
                          style={{ background: 'var(--mx-color-accent)' }}
                          aria-hidden="true"
                        />
                        <span className={styles.paletteLabel}>Studio</span>
                      </button>
                    }
                  />
                  <Popover.Portal>
                    <Popover.Positioner align="end" sideOffset={12}>
                      <Popover.Popup style={{ width: 292 }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                          <div>
                            <div className={styles.popLabel}>Material Accent</div>
                            <div className={styles.accentDots} role="group" aria-label="Accent color">
                              {ACCENT_PRESETS.map((p) => (
                                <button
                                  key={p.id}
                                  type="button"
                                  aria-label={p.label}
                                  aria-pressed={accent === p.id}
                                  onClick={() => setAccent(p.id)}
                                  className={styles.accentDot}
                                  style={{ backgroundColor: resolvedTheme === 'light' ? p.swatchLight : p.swatchDark }}
                                />
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className={styles.popLabel}>Expression Level</div>
                            <SegmentedControl
                              size="sm"
                              aria-label="Expression level"
                              value={expression}
                              onValueChange={(v) => setExpression(v as ExpressionLevel)}
                              options={[
                                { value: 'essential', label: 'Essential' },
                                { value: 'expressive', label: 'Expressive' },
                                { value: 'experimental', label: 'Experimental' },
                              ]}
                            />
                          </div>

                          <div>
                            <div className={styles.popLabel}>Touch Density</div>
                            <SegmentedControl
                              size="sm"
                              aria-label="Density"
                              value={density}
                              onValueChange={(v) => setDensity(v as DensityMode)}
                              options={[
                                { value: 'compact', label: 'Compact' },
                                { value: 'default', label: 'Default' },
                                { value: 'comfortable', label: 'Comfy' },
                              ]}
                            />
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className={styles.popLabel} style={{ margin: 0 }}>
                              Acoustic Feel
                            </span>
                            <Switch checked={sound} onCheckedChange={setSound} aria-label="Acoustic tactile sound" />
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className={styles.popLabel} style={{ margin: 0 }}>
                              Dev Diagnostics
                            </span>
                            <Button
                              size="sm"
                              variant={devOpen ? 'accent' : 'neutral'}
                              aria-pressed={devOpen}
                              onClick={() => setDevOpen((v) => !v)}
                            >
                              {devOpen ? 'Active' : 'Open'}
                            </Button>
                          </div>

                          <div className={styles.popoverFooterRow}>
                            <span className={styles.popLabel} style={{ margin: 0 }}>
                              Source
                            </span>
                            <a
                              href={GITHUB_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.popoverGithubLink}
                            >
                              <GitHubIcon size={15} />
                              <span>GitHub</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          </div>
                        </div>
                      </Popover.Popup>
                    </Popover.Positioner>
                  </Popover.Portal>
                </Popover.Root>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.githubLink}
                  aria-label="MercuryUI on GitHub"
                  title="GitHub"
                >
                  <GitHubIcon size={19} />
                </a>

                <ThemeToggle className={styles.headerThemeToggle} />
              </div>
            </div>
          </header>

          {/* Main Canvas */}
          <main id="main-content" ref={mainRef} className={styles.canvas}>
            {devOpen && (
              <div className={styles.devPanel} role="region" aria-label="Developer motion and viewport diagnostics">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <SegmentedControl
                    size="sm"
                    aria-label="Motion mode"
                    value={mode}
                    onValueChange={(v) => setMode(v as MotionMode)}
                    options={[
                      { value: 'system', label: 'System' },
                      { value: 'liquid', label: 'Liquid' },
                      { value: 'plain', label: 'Plain' },
                      { value: 'reduced', label: 'Reduced' },
                    ]}
                  />
                  <SegmentedControl
                    size="sm"
                    aria-label="Speed"
                    value={String(timeScale)}
                    onValueChange={(v) => setTimeScale(Number(v))}
                    options={[
                      { value: '1', label: '1×' },
                      { value: '0.5', label: '0.5×' },
                      { value: '0.25', label: '0.25×' },
                    ]}
                  />
                  <div className={styles.desktopOnly}>
                    <SegmentedControl
                      size="sm"
                      aria-label="Preview viewport"
                      value={frame}
                      onValueChange={(v) => setFrame(v as 'full' | 'tablet' | 'mobile')}
                      options={[
                        { value: 'full', label: 'Full' },
                        { value: 'tablet', label: '768px' },
                        { value: 'mobile', label: '390px' },
                      ]}
                    />
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--mx-font-mono)', fontSize: 12, color: 'var(--mx-color-text-muted)' }}>
                  {stats
                    ? `${stats.direction} · ${stats.mode} · ${stats.durationMs}ms · ${stats.avgFrameMs}ms avg`
                    : 'Interact with a morphing popup to measure frames'}
                </span>
              </div>
            )}

            <div className={styles.viewportFrame} data-frame={frame}>
                  {/* Interactive Design Gallery */}
              {view === 'gallery' && (
                <div className={styles.galleryFlow}>
                  {/* Editorial Poster Hero */}
                  <section className={styles.posterHero} aria-label="Mercury Creative Direction">
                    <div className={styles.posterHeroLeft}>
                      <h1 className={styles.posterHeadline}>
                        Hold the <KineticType text="interface." size="inherit" baseWeight={700} peakWeight={800} />
                      </h1>

                      <p className={styles.posterLead}>
                        React components that stretch under your touch and settle into place. Try the player controls.
                      </p>

                      <div className={styles.posterActions}>
                        <Button
                          material={resolvedTheme === 'dark' ? 'milk' : 'ink'}
                          size="lg"
                          onClick={() => jumpToAnchor('exp-world-clock')}
                        >
                          Explore Gallery
                        </Button>
                        <Button
                          variant="neutral"
                          size="lg"
                          onClick={() => navigate({ view: 'library', section: 'popups', anchor: 'demo-popover' }, true)}
                        >
                          Browse components
                        </Button>
                      </div>
                    </div>

                    <LiveActivities />
                  </section>

                  {/* Gallery Section Index */}
                  <nav className={styles.posterPillRow} aria-label="Gallery experiences">
                    <span className={styles.posterIndexLabel}>In this gallery</span>
                    <div className={styles.posterIndexLinks}>
                      {[
                        { label: 'World Clock', anchor: 'exp-world-clock' },
                        { label: 'Card Stack', anchor: 'exp-card-stack' },
                        { label: 'Tactile Studio', anchor: 'exp-tactile-studio' },
                        { label: 'Experimental Lab', anchor: 'exp-lab' },
                        { label: 'Morphing Toast', anchor: 'exp-toast-studio' },
                      ].map((item, index) => (
                        <button
                          type="button"
                          key={item.anchor}
                          onClick={() => jumpToAnchor(item.anchor)}
                        >
                          <span className={styles.posterIndexNum}>0{index + 1}</span>
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </nav>
                  <WorldClockExperience />
                  <IllustratedStackExperience />
                  <TactilePlaygroundExperience />
                  <ExperimentalLabExperience notify={notify} />
                  <ToastStudioExperience />

                  {/* Palette Strip Footer */}
                  <section className={styles.paletteStripSection} aria-label="Full Mercury Color System">
                    <div className={styles.paletteStripHead}>
                      <div>
                        <h2 className={styles.paletteStripTitle}>The Ten Mercury Materials</h2>
                        <p className={styles.paletteStripSub}>
                          Drag a tethered piece or select a swatch to tint the live theme.
                        </p>
                      </div>
                      <Button variant="neutral" size="sm" onClick={() => setView('library')}>
                        Explore Components →
                      </Button>
                    </div>
                    <div className={styles.paletteShowcaseGrid}>
                      <HeroSculpture />
                      <div className={styles.tenSwatches} role="group" aria-label="Mercury material swatches">
                        {PALETTE_SWATCHES.map((sw) => {
                          const isSelected = Boolean(sw.accentId && accent === sw.accentId);
                          if (sw.accentId) {
                            return (
                              <button
                                key={sw.name}
                                type="button"
                                className={styles.tenSwatchChip}
                                data-interactive="true"
                                aria-pressed={isSelected}
                                onClick={() => setAccent(sw.accentId!)}
                                style={{
                                  background: sw.hex,
                                  color: sw.darkText ? '#0B0B0E' : '#F6F6F9',
                                }}
                              >
                                <span className={styles.tenSwatchName}>{sw.name}</span>
                                <span className={styles.tenSwatchHex}>{sw.hex}</span>
                              </button>
                            );
                          }
                          return (
                            <div
                              key={sw.name}
                              className={styles.tenSwatchChip}
                              style={{
                                background: sw.hex,
                                color: sw.darkText ? '#0B0B0E' : '#F6F6F9',
                              }}
                            >
                              <span className={styles.tenSwatchName}>{sw.name}</span>
                              <span className={styles.tenSwatchHex}>{sw.hex}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </section>
                </div>
              )}

                  {/* Component Library */}
              {view === 'library' && (
                <div className={styles.libraryFlow}>
                  <div className={styles.libraryHeader}>
                    <div className={styles.libraryIntro}>
                      <div>
                        <h1 className={styles.heroTitle}>{activeLibraryMeta.label}</h1>
                        <p className={styles.heroSub}>{activeLibraryMeta.subtitle}</p>
                      </div>
                      <WorkspaceSetup />
                    </div>
                    <label className={styles.categoryPicker}>
                      <span>Component category</span>
                      <select value={librarySection} onChange={(event) => setLibrarySection(event.currentTarget.value as LibraryTabId)}>
                        {LIBRARY_TABS.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                      </select>
                    </label>
                  </div>

                  <Tabs.Root value={librarySection} onValueChange={(value) => setLibrarySection(value as LibraryTabId)}>
                    <Tabs.List aria-label="Component categories" className={styles.categoryTabs}>
                      {LIBRARY_TABS.map(({ id, label }) => (
                        <Tabs.Tab key={id} value={id}>{label}</Tabs.Tab>
                      ))}
                    </Tabs.List>
                    {LIBRARY_TABS.map(({ id }) => (
                      <Tabs.Panel key={id} value={id} className={styles.categoryPanel}>
                        {librarySection === id && (
                          <React.Suspense fallback={<div role="status" className={styles.loadingStatus}>Loading components…</div>}>
                            {id === 'experimental' && <ExperimentalLabExperience notify={notify} embedded />}
                            {id === 'signature' && <SignatureSection notify={notify} />}
                            {id === 'foundations' && <FoundationsSection notify={notify} />}
                            {id === 'popups' && <PopupsSection notify={notify} />}
                            {id === 'forms' && <FormsSection notify={notify} />}
                            {id === 'navigation' && <NavigationSection notify={notify} />}
                            {id === 'feedback' && <FeedbackSection notify={notify} />}
                            {id === 'data' && <DataSection notify={notify} />}
                            {id === 'gallery' && <GallerySection notify={notify} />}
                            {id === 'signature' && <SoulTestCanvas />}
                          </React.Suspense>
                        )}
                      </Tabs.Panel>
                    ))}
                  </Tabs.Root>
                </div>
              )}

                  {/* Documentation */}
              {view === 'docs' && (
                <div className={styles.libraryFlow}>
                  <React.Suspense fallback={<div role="status" className={styles.loadingStatus}>Loading documentation…</div>}>
                    <DocsSection
                      activeSlug={route.view === 'docs' ? route.slug : undefined}
                      onSelectSlug={setDocSlug}
                      onOpenHash={openDocHash}
                    />
                  </React.Suspense>
                </div>
              )}

                  {/* Application Examples */}
              {view === 'examples' && (
                <div className={styles.libraryFlow}>
                  <div className={styles.libraryHeader}>
                    <div>
                      <h1 className={styles.heroTitle}>App Examples</h1>
                      <p className={styles.heroSub}>
                        Seven consumer application examples built with exported Mercury components.
                      </p>
                    </div>
                  </div>
                  <React.Suspense
                    fallback={<div role="status" className={styles.loadingStatus}>Loading apps…</div>}
                  >
                    <ExamplesSection
                      activeTab={exampleTab}
                      onActiveTabChange={setExampleTab}
                      notify={notify}
                      onOpenCommandPalette={() => setCmdOpen(true)}
                    />
                  </React.Suspense>
                </div>
              )}
            </div>
          </main>

          {/* Mobile Primary Navigation Bar */}
          <nav className={styles.mobileNav} aria-label="Quick navigation">
            <div className={styles.mobileNavInner}>
              {PRIMARY_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-active={view === item.id ? 'true' : undefined}
                  aria-current={view === item.id ? 'page' : undefined}
                  className={styles.mobileNavBtn}
                  onClick={() => setView(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        </div>

        <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} items={commandItems} />
      </div>
    </MotionProvider>
  );
}

export function App() {
  return (
    <ThemeProvider defaultTheme="light" defaultAccent="mint">
      <Toaster className={styles.toasterViewport}>
        <PlaygroundShell />
      </Toaster>
    </ThemeProvider>
  );
}
