import * as React from 'react';
import {
  isMercurySoundEnabled,
  playTactile,
  setMercurySoundEnabled,
  subscribeMercurySound,
} from '../motion/sound';
import { cx } from '../utils/refs';
import { applyCustomAccentTokens, isSafeAccentColor } from './customAccent';
import styles from './Theme.module.css';

export type ThemeMode = 'dark' | 'light' | 'system';
export type ResolvedTheme = 'dark' | 'light';
export type AccentPreset =
  | 'mint'
  | 'tangerine'
  | 'periwinkle'
  | 'butter'
  | 'pistachio'
  | 'bubblegum'
  | 'sky'
  | 'sage'
  | 'ink'
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'violet'
  | 'mono';
export type DensityMode = 'compact' | 'default' | 'comfortable';
export type StyleMode = 'expressive' | 'restrained';
export type ExpressionLevel = 'essential' | 'expressive' | 'experimental';

export const ACCENT_PRESETS: ReadonlyArray<{
  id: AccentPreset;
  label: string;
  swatchDark: string;
  swatchLight: string;
}> = [
  { id: 'mint', label: 'Mint', swatchDark: '#65EFBD', swatchLight: '#65EFBD' },
  { id: 'tangerine', label: 'Tangerine', swatchDark: '#FF784F', swatchLight: '#FF784F' },
  { id: 'butter', label: 'Butter', swatchDark: '#FFE58F', swatchLight: '#FFE58F' },
  { id: 'pistachio', label: 'Pistachio', swatchDark: '#E5F5BC', swatchLight: '#E5F5BC' },
  { id: 'periwinkle', label: 'Periwinkle', swatchDark: '#B8B8FF', swatchLight: '#B8B8FF' },
  { id: 'bubblegum', label: 'Bubblegum', swatchDark: '#FFC9D8', swatchLight: '#FFC9D8' },
  { id: 'sky', label: 'Sky', swatchDark: '#AFE4FF', swatchLight: '#AFE4FF' },
  { id: 'sage', label: 'Sage', swatchDark: '#C9DCD1', swatchLight: '#C9DCD1' },
  { id: 'ink', label: 'Ink', swatchDark: '#F6F6F9', swatchLight: '#0B0B0E' },
];

const ALL_VALID_ACCENTS: ReadonlySet<string> = new Set([
  ...ACCENT_PRESETS.map((p) => p.id),
  'indigo',
  'emerald',
  'amber',
  'rose',
  'violet',
  'mono',
]);

interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  accent: AccentPreset;
  setAccent: (accent: AccentPreset) => void;
  customAccent: string | null;
  setCustomAccent: (color: string | null) => void;
  density: DensityMode;
  setDensity: (density: DensityMode) => void;
  expression: ExpressionLevel;
  setExpression: (level: ExpressionLevel) => void;
  /** Opt-in Web Audio tactile micro-sounds & subtle mobile haptics. */
  sound: boolean;
  setSound: (enabled: boolean) => void;
  /** Backwards-compatible alias for expression (`restrained` maps to `essential`). */
  styleMode: StyleMode;
  setStyleMode: (mode: StyleMode) => void;
}

const STORAGE_KEY = 'mx-theme';
const ACCENT_STORAGE_KEY = 'mx-accent';
const CUSTOM_ACCENT_STORAGE_KEY = 'mx-custom-accent';
const DENSITY_STORAGE_KEY = 'mx-density';
const EXPRESSION_STORAGE_KEY = 'mx-expression';

const ThemeContext = React.createContext<ThemeContextValue>({
  theme: 'light',
  resolvedTheme: 'light',
  setTheme: () => {},
  toggleTheme: () => {},
  accent: 'mint',
  setAccent: () => {},
  customAccent: null,
  setCustomAccent: () => {},
  density: 'default',
  setDensity: () => {},
  expression: 'expressive',
  setExpression: () => {},
  sound: false,
  setSound: () => {},
  styleMode: 'expressive',
  setStyleMode: () => {},
});

const ExpressionContext = React.createContext<ExpressionLevel | null>(null);

function readStoredTheme(fallback: ThemeMode): ThemeMode {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'dark' || raw === 'light' || raw === 'system') return raw;
  } catch {
    // Ignore storage access errors.
  }
  return fallback;
}

function readStoredAccent(fallback: AccentPreset): AccentPreset {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(ACCENT_STORAGE_KEY);
    if (raw && ALL_VALID_ACCENTS.has(raw)) return raw as AccentPreset;
  } catch {
    // Ignore storage access errors.
  }
  return fallback;
}

function readStoredCustomAccent(): string | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(CUSTOM_ACCENT_STORAGE_KEY);
    return raw && isSafeAccentColor(raw) ? raw.trim() : null;
  } catch {
    // Ignore storage access errors.
  }
  return null;
}

function readStoredDensity(fallback: DensityMode): DensityMode {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(DENSITY_STORAGE_KEY);
    if (raw === 'compact' || raw === 'default' || raw === 'comfortable') return raw;
  } catch {
    // Ignore storage access errors.
  }
  return fallback;
}

function readStoredExpression(fallback: ExpressionLevel): ExpressionLevel {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(EXPRESSION_STORAGE_KEY);
    if (raw === 'essential' || raw === 'expressive' || raw === 'experimental') return raw;
    const legacy = localStorage.getItem('mx-style-mode');
    if (legacy === 'restrained') return 'essential';
  } catch {
    // Ignore storage access errors.
  }
  return fallback;
}

export function ThemeProvider({
  defaultTheme = 'system',
  defaultAccent = 'mint',
  defaultDensity = 'default',
  defaultExpression,
  defaultStyleMode = 'expressive',
  children,
}: {
  /** Theme used before stored preferences are read. Defaults to `'system'`. */
  defaultTheme?: ThemeMode;
  /** Default accent preset. */
  defaultAccent?: AccentPreset;
  /** Default spacing/control density. */
  defaultDensity?: DensityMode;
  /** Three-tier expression level: `'essential'`, `'expressive'` (default), or `'experimental'`. */
  defaultExpression?: ExpressionLevel;
  /** Legacy alias for expression (`'restrained'` -> `'essential'`). */
  defaultStyleMode?: StyleMode;
  children: React.ReactNode;
}) {
  const initialExpression: ExpressionLevel =
    defaultExpression ?? (defaultStyleMode === 'restrained' ? 'essential' : 'expressive');

  const [theme, setThemeState] = React.useState<ThemeMode>(defaultTheme);
  const [accent, setAccentState] = React.useState<AccentPreset>(defaultAccent);
  const [customAccent, setCustomAccentState] = React.useState<string | null>(null);
  const [density, setDensityState] = React.useState<DensityMode>(defaultDensity);
  const [expression, setExpressionState] = React.useState<ExpressionLevel>(initialExpression);
  const [systemTheme, setSystemTheme] = React.useState<ResolvedTheme>('light');

  const resolvedTheme: ResolvedTheme = theme === 'system' ? systemTheme : theme;
  const styleMode: StyleMode = expression === 'essential' ? 'restrained' : 'expressive';

  React.useLayoutEffect(() => {
    const storedTheme = readStoredTheme(defaultTheme);
    setThemeState((prev) => (prev === storedTheme ? prev : storedTheme));
    const storedAccent = readStoredAccent(defaultAccent);
    setAccentState((prev) => (prev === storedAccent ? prev : storedAccent));
    const storedCustomAccent = readStoredCustomAccent();
    setCustomAccentState((prev) => (prev === storedCustomAccent ? prev : storedCustomAccent));
    const storedDensity = readStoredDensity(defaultDensity);
    setDensityState((prev) => (prev === storedDensity ? prev : storedDensity));
    const storedExpression = readStoredExpression(initialExpression);
    setExpressionState((prev) => (prev === storedExpression ? prev : storedExpression));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useLayoutEffect(() => {
    if (typeof matchMedia === 'undefined') return;
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => setSystemTheme(mq.matches ? 'dark' : 'light');
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  React.useLayoutEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }

    if (accent === 'mint') {
      root.removeAttribute('data-accent');
    } else {
      root.setAttribute('data-accent', accent);
    }

    applyCustomAccentTokens(root, customAccent);

    if (density === 'default') {
      root.removeAttribute('data-density');
    } else {
      root.setAttribute('data-density', density);
    }

    root.setAttribute('data-expression', expression);
    if (expression === 'essential') {
      root.setAttribute('data-style', 'restrained');
    } else {
      root.removeAttribute('data-style');
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', resolvedTheme === 'dark' ? '#08080A' : '#F6F6F9');
    }
  }, [theme, resolvedTheme, accent, customAccent, density, expression]);

  const setTheme = React.useCallback((next: ThemeMode) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const toggleTheme = React.useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme, setTheme]);

  const setAccent = React.useCallback((next: AccentPreset) => {
    setCustomAccentState(null);
    setAccentState(next);
    try {
      localStorage.removeItem(CUSTOM_ACCENT_STORAGE_KEY);
      localStorage.setItem(ACCENT_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const setCustomAccent = React.useCallback((color: string | null) => {
    const next = color && isSafeAccentColor(color) ? color.trim() : null;
    setCustomAccentState(next);
    try {
      if (next) {
        localStorage.setItem(CUSTOM_ACCENT_STORAGE_KEY, next);
      } else {
        localStorage.removeItem(CUSTOM_ACCENT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const setDensity = React.useCallback((next: DensityMode) => {
    setDensityState(next);
    try {
      localStorage.setItem(DENSITY_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const setExpression = React.useCallback((next: ExpressionLevel) => {
    setExpressionState(next);
    try {
      localStorage.setItem(EXPRESSION_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const setStyleMode = React.useCallback(
    (next: StyleMode) => {
      setExpression(next === 'restrained' ? 'essential' : 'expressive');
    },
    [setExpression],
  );

  const sound = React.useSyncExternalStore(
    subscribeMercurySound,
    isMercurySoundEnabled,
    () => false,
  );

  const setSound = React.useCallback((next: boolean) => {
    setMercurySoundEnabled(next);
    if (next) playTactile('pop', true);
  }, []);

  const value = React.useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      toggleTheme,
      accent,
      setAccent,
      customAccent,
      setCustomAccent,
      density,
      setDensity,
      expression,
      setExpression,
      sound,
      setSound,
      styleMode,
      setStyleMode,
    }),
    [
      theme,
      resolvedTheme,
      setTheme,
      toggleTheme,
      accent,
      setAccent,
      customAccent,
      setCustomAccent,
      density,
      setDensity,
      expression,
      setExpression,
      sound,
      setSound,
      styleMode,
      setStyleMode,
    ],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}

/**
 * Resolves the effective ExpressionLevel for a component:
 * explicit component prop > nearest ExpressionScope > global ThemeProvider expression.
 */
export function useExpression(override?: ExpressionLevel): ExpressionLevel {
  const scoped = React.useContext(ExpressionContext);
  const { expression } = React.useContext(ThemeContext);
  return override ?? scoped ?? expression;
}

export interface ExpressionScopeProps extends React.HTMLAttributes<HTMLDivElement> {
  level: ExpressionLevel;
  children: React.ReactNode;
}

/**
 * Overrides Mercury's expression level (`essential` | `expressive` | `experimental`)
 * for a subtree without duplicating component implementations.
 */
export function ExpressionScope({ level, children, style, ...rest }: ExpressionScopeProps) {
  return (
    <ExpressionContext.Provider value={level}>
      <div {...rest} data-expression={level} style={{ display: 'contents', ...style }}>
        {children}
      </div>
    </ExpressionContext.Provider>
  );
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="3.6" fill="currentColor" stroke="none" />
      <path d="M10 2.3v2M10 15.7v2M2.3 10h2M15.7 10h2M4.6 4.6l1.4 1.4M14 14l1.4 1.4M15.4 4.6L14 6M6 14l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M15.8 11.7A6.2 6.2 0 0 1 8.3 4.2a6.4 6.4 0 1 0 7.5 7.5z" />
    </svg>
  );
}

/**
 * Circular tactile button that morphs between Sun and Moon to toggle light / dark theme.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const nextLabel = resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      data-theme={resolvedTheme}
      aria-label={nextLabel}
      title={nextLabel}
      onClick={toggleTheme}
      className={cx(styles.toggle, className)}
    >
      <SunIcon className={cx(styles.icon, styles.sun)} />
      <MoonIcon className={cx(styles.icon, styles.moon)} />
    </button>
  );
}
