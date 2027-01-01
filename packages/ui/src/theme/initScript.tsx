import type { AccentPreset, DensityMode, ExpressionLevel, ThemeMode } from './Theme';
import { CUSTOM_ACCENT_INIT_SNIPPET, SAFE_ACCENT_COLOR_SOURCE } from './customAccent.js';

export interface MercuryThemeInitScriptOptions {
  /** Fallback theme mode before `localStorage` is read. Defaults to `'system'`. */
  defaultTheme?: ThemeMode;
  /** Fallback accent preset. Defaults to `'mint'`. */
  defaultAccent?: AccentPreset;
  /** Fallback touch density. Defaults to `'default'`. */
  defaultDensity?: DensityMode;
  /** Fallback expression level. Defaults to `'expressive'`. */
  defaultExpression?: ExpressionLevel;
}

/**
 * Generates an inline script body that applies persisted MercuryUI theme, accent,
 * custom accent, density, expression, and `theme-color` meta values before first paint.
 *
 * Safe to inject in `<head>` during SSR or static HTML builds so returning users do
 * not see a flash of the default theme before `ThemeProvider` runs `useLayoutEffect`.
 */
export function getMercuryThemeInitScript(options: MercuryThemeInitScriptOptions = {}): string {
  const defaultTheme = JSON.stringify(options.defaultTheme ?? 'system');
  const defaultAccent = JSON.stringify(options.defaultAccent ?? 'mint');
  const defaultDensity = JSON.stringify(options.defaultDensity ?? 'default');
  const defaultExpression = JSON.stringify(options.defaultExpression ?? 'expressive');

  return `(function(){try{${CUSTOM_ACCENT_INIT_SNIPPET}var safeAccent=${JSON.stringify(SAFE_ACCENT_COLOR_SOURCE)};var r=document.documentElement,ls=localStorage;var t=ls.getItem('mx-theme')||${defaultTheme};if(t==='dark'||t==='light')r.setAttribute('data-theme',t);else r.removeAttribute('data-theme');var valid={mint:1,tangerine:1,periwinkle:1,butter:1,pistachio:1,bubblegum:1,sky:1,sage:1,ink:1,indigo:1,emerald:1,amber:1,rose:1,violet:1,mono:1};var a=ls.getItem('mx-accent')||${defaultAccent};if(a&&a!=='mint'&&valid[a])r.setAttribute('data-accent',a);else r.removeAttribute('data-accent');var ca=(ls.getItem('mx-custom-accent')||'').trim();if(ca&&ca.length<64&&new RegExp(safeAccent).test(ca)){r.style.setProperty('--mx-color-accent',ca);r.style.setProperty('--mx-color-accent-hover','color-mix(in srgb, '+ca+' 84%, #0B0B0E)');r.style.setProperty('--mx-color-accent-contrast',mxAccent(ca));}var d=ls.getItem('mx-density')||${defaultDensity};if(d==='compact'||d==='comfortable')r.setAttribute('data-density',d);else r.removeAttribute('data-density');var e=ls.getItem('mx-expression')||(ls.getItem('mx-style-mode')==='restrained'?'essential':${defaultExpression});if(e==='essential'||e==='expressive'||e==='experimental'){r.setAttribute('data-expression',e);if(e==='essential')r.setAttribute('data-style','restrained');else r.removeAttribute('data-style');}var dark=t==='dark'||(t!=='light'&&typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme: dark)').matches);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',dark?'#08080A':'#F6F6F9');}catch(_){}})();`;
}

/**
 * Default inline theme bootstrap script using MercuryUI's standard defaults.
 */
export const MERCURY_THEME_INIT_SCRIPT: string = getMercuryThemeInitScript();

/**
 * Convenience React component that renders the inline pre-paint theme script inside `<head>`.
 */
export function MercuryThemeScript(props: MercuryThemeInitScriptOptions) {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: getMercuryThemeInitScript(props) }}
    />
  );
}
