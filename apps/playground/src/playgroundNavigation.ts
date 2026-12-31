import * as React from 'react';
import { COMPONENT_INDEX, type ExampleTabId } from './componentIndex';
import type { ShowcaseCategory } from './sections/ShowcaseSections';

const librarySections = ['signature', 'foundations', 'popups', 'forms', 'navigation', 'feedback', 'data', 'gallery', 'experimental'] as const;
export type LibraryTabId = (typeof librarySections)[number];
export type TopView = 'gallery' | 'library' | 'docs' | 'examples';
export type PlaygroundRoute =
  | { view: 'gallery'; anchor?: string }
  | { view: 'library'; section: LibraryTabId; anchor?: string }
  | { view: 'docs'; slug?: string }
  | { view: 'examples'; tab: ExampleTabId; anchor?: string };

const componentSections = new Map(COMPONENT_INDEX.map(({ anchorId, section }) => [anchorId, section]));
const galleryAnchors = new Set(['exp-world-clock', 'exp-card-stack', 'exp-tactile-studio', 'exp-lab', 'exp-toast-studio']);

export function libraryDemoHash(section: LibraryTabId, anchor?: string) {
  return `#components/${section}${anchor ? `/${anchor}` : ''}`;
}

function routeHash(route: PlaygroundRoute) {
  if (route.view === 'library') return libraryDemoHash(route.section, route.anchor);
  if (route.view === 'docs') return route.slug ? `#docs/${route.slug}` : '#docs';
  if (route.view === 'examples') return `#apps/${route.tab}${route.anchor ? `/${route.anchor}` : ''}`;
  return route.anchor ? `#gallery/${route.anchor}` : '';
}

export function parsePlaygroundHash(hash: string): PlaygroundRoute {
  const [view, section, anchor] = hash.replace(/^#/, '').split('/');
  if (view === 'components' && librarySections.some((id) => id === section)) {
    return {
      view: 'library',
      section: section as LibraryTabId,
      anchor: componentSections.get(anchor) === section ? anchor : undefined,
    };
  }
  if (view === 'docs') {
    return {
      view: 'docs',
      slug: section || undefined,
    };
  }
  if (view === 'apps') {
    const example = COMPONENT_INDEX.find(({ exampleTab }) => exampleTab === section);
    return {
      view: 'examples',
      tab: example?.exampleTab ?? 'focus',
      anchor: anchor === example?.anchorId ? anchor : undefined,
    };
  }
  return { view: 'gallery', anchor: view === 'gallery' && galleryAnchors.has(section) ? section : undefined };
}

function readRoute(): PlaygroundRoute {
  return parsePlaygroundHash(window.location.hash);
}

export function usePlaygroundNavigation(mainRef: React.RefObject<HTMLElement | null>) {
  const [location, setLocation] = React.useState(() => ({ route: readRoute(), focus: false, scroll: 0 }));
  const activeHash = React.useRef(window.location.hash);

  const navigate = React.useCallback((route: PlaygroundRoute, focus = false) => {
    const hash = routeHash(route);
    if (hash !== window.location.hash) {
      history.replaceState({ ...history.state, playgroundScroll: window.scrollY }, '');
      history.pushState({ playgroundScroll: 0 }, '', hash || window.location.pathname + window.location.search);
    }
    activeHash.current = hash;
    setLocation({ route, focus, scroll: 0 });
  }, []);

  React.useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const restore = () => {
      // The mobile dialog can use Back to dismiss a sheet on the current route.
      if (window.location.hash === activeHash.current) return;
      activeHash.current = window.location.hash;
      setLocation({
        route: readRoute(),
        focus: true,
        scroll: history.state?.playgroundScroll ?? 0,
      });
    };
    window.addEventListener('popstate', restore);
    return () => {
      history.scrollRestoration = previousRestoration;
      window.removeEventListener('popstate', restore);
    };
  }, []);

  React.useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const { route, focus, scroll } = location;
    const anchor = 'anchor' in route ? route.anchor : undefined;
    let highlighted: HTMLElement | null = null;
    let highlightTimeout: number | undefined;
    let observer: MutationObserver | undefined;

    const reveal = () => {
      const target = anchor ? document.getElementById(anchor) : main.querySelector('h1');
      if (!target || !main.contains(target)) return false;
      if (focus || anchor) {
        const heading = target.matches('h1, h2, h3, h4') ? target : target.querySelector<HTMLElement>('h1, h2, h3, h4') ?? target;
        if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
      if (anchor) {
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
        target.setAttribute('data-search-highlight', '');
        highlighted = target;
        highlightTimeout = window.setTimeout(() => target.removeAttribute('data-search-highlight'), 1900);
      } else {
        window.scrollTo({ top: scroll, behavior: 'instant' });
      }
      return true;
    };

    // Lazy showcase content can commit after the route and the palette have changed.
    const frame = requestAnimationFrame(() => {
      if (reveal()) return;
      observer = new MutationObserver(() => {
        if (reveal()) observer?.disconnect();
      });
      observer.observe(main, { childList: true, subtree: true });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.clearTimeout(highlightTimeout);
      highlighted?.removeAttribute('data-search-highlight');
    };
  }, [location, mainRef]);

  return { route: location.route, navigate };
}

export function routeForShowcase(section: ShowcaseCategory, anchor: string, tab?: ExampleTabId): PlaygroundRoute {
  if (section === 'examples') return { view: 'examples', tab: tab ?? 'focus', anchor };
  return { view: 'library', section, anchor };
}
