import * as React from 'react';
export type ThemeMode = 'dark' | 'light' | 'system';
export type ResolvedTheme = 'dark' | 'light';
export type AccentPreset = 'mint' | 'tangerine' | 'periwinkle' | 'butter' | 'pistachio' | 'bubblegum' | 'sky' | 'sage' | 'ink' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'mono';
export type DensityMode = 'compact' | 'default' | 'comfortable';
export type StyleMode = 'expressive' | 'restrained';
export type ExpressionLevel = 'essential' | 'expressive' | 'experimental';
export declare const ACCENT_PRESETS: ReadonlyArray<{
    id: AccentPreset;
    label: string;
    swatchDark: string;
    swatchLight: string;
}>;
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
export declare function ThemeProvider({ defaultTheme, defaultAccent, defaultDensity, defaultExpression, defaultStyleMode, children, }: {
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
}): React.JSX.Element;
export declare function useTheme(): ThemeContextValue;
/**
 * Resolves the effective ExpressionLevel for a component:
 * explicit component prop > nearest ExpressionScope > global ThemeProvider expression.
 */
export declare function useExpression(override?: ExpressionLevel): ExpressionLevel;
export interface ExpressionScopeProps extends React.HTMLAttributes<HTMLDivElement> {
    level: ExpressionLevel;
    children: React.ReactNode;
}
/**
 * Overrides Mercury's expression level (`essential` | `expressive` | `experimental`)
 * for a subtree without duplicating component implementations.
 */
export declare function ExpressionScope({ level, children, style, ...rest }: ExpressionScopeProps): React.JSX.Element;
/**
 * Circular tactile button that morphs between Sun and Moon to toggle light / dark theme.
 */
export declare function ThemeToggle({ className }: {
    className?: string;
}): React.JSX.Element;
export {};
