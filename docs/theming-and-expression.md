# Theming & Expression

MercuryUI separates **theme polarity** (light/dark), **accent color**, **density**, and **expression level** into independent axes so you can configure each without duplicating components.

## Light and Dark Themes

`ThemeProvider` accepts `defaultTheme="light" | "dark" | "system"` and writes `data-theme="light"` or `data-theme="dark"` to `document.documentElement`.

- **Light (Milk & Ink)**: Cool neutral canvas (`#F6F6F9`) with deep ink typography (`#0B0B0E`).
- **Dark (Ink & Luminous Color-Block)**: Matte obsidian canvas (`#08080A`) with milk text (`#F6F6F9`) and high-contrast color-blocked cards.

Use `useTheme()` or `<ThemeToggle />` to switch themes at runtime:

```tsx
import { ThemeToggle, useTheme } from '@mercuryui/ui';

export function HeaderActions() {
  const { resolvedTheme, toggleTheme } = useTheme();
  return (
    <>
      <span>Current theme: {resolvedTheme}</span>
      <ThemeToggle />
    </>
  );
}
```

## Ten Compositional Palette Materials

Instead of tinting borders or relying on heavy shadows, MercuryUI uses flat matte materials as full-surface color blocks:

| Material | Token | Hex | On-Surface Text |
| --- | --- | --- | --- |
| Ink | `--mx-palette-ink` | `#0B0B0E` | `#F6F6F9` |
| Milk | `--mx-palette-milk` | `#F6F6F9` | `#0B0B0E` |
| Butter | `--mx-palette-butter` | `#FFE58F` | `#0B0B0E` |
| Pistachio | `--mx-palette-pistachio` | `#E5F5BC` | `#0B0B0E` |
| Peach | `--mx-palette-peach` | `#FFD9BD` | `#0B0B0E` |
| Bubblegum | `--mx-palette-bubblegum` | `#FFC9D8` | `#0B0B0E` |
| Periwinkle | `--mx-palette-periwinkle` | `#B8B8FF` | `#0B0B0E` |
| Tangerine | `--mx-palette-tangerine` | `#FF784F` | `#0B0B0E` |
| Sky | `--mx-palette-sky` | `#AFE4FF` | `#0B0B0E` |
| Sage | `--mx-palette-sage` | `#C9DCD1` | `#0B0B0E` |

Every pastel `Surface` and `Card` tone locally rebinds `--mx-color-text`, `--mx-color-text-muted`, and interactive surface tokens to Ink polarity, while `tone="ink"` rebinds them to Milk polarity. Nested controls inherit readable contrast automatically in both light and dark modes.

## Accent Presets & Custom Accents

MercuryUI defaults to mint. The nine presets in `ACCENT_PRESETS` are

`mint`, `tangerine`, `butter`, `pistachio`, `periwinkle`, `bubblegum`, `sky`, `sage`, and `ink`.

You can also set any valid CSS color dynamically using `setCustomAccent('#6D6DF2')` from `useTheme()`. Custom accents are persisted under `localStorage['mx-custom-accent']` and cleared when switching back to a preset via `setAccent()`.

## Persisted Preferences & Pre-Paint Script

`ThemeProvider` persists theme (`mx-theme`), accent (`mx-accent`), custom accent (`mx-custom-accent`), density (`mx-density`), and expression (`mx-expression`) to `localStorage`, restoring them inside `useLayoutEffect`. Opt-in sound cues are persisted under `mx-sound`.

To avoid a flash of the default theme before React mounts, render the exported `<MercuryThemeScript />` component inside `<head>` (or inject `getMercuryThemeInitScript()` / `MERCURY_THEME_INIT_SCRIPT` during SSR/HTML generation):

```tsx
import { MercuryThemeScript } from '@mercuryui/ui';

export function DocumentHead() {
  return (
    <head>
      <MercuryThemeScript
        defaultTheme="system"
        defaultAccent="mint"
        defaultDensity="default"
        defaultExpression="expressive"
      />
    </head>
  );
}
```

Or as a plain string (e.g., in Vite/Express HTML templates):

```ts
import { getMercuryThemeInitScript } from '@mercuryui/ui';

const inlineScript = getMercuryThemeInitScript({ defaultTheme: 'system' });
```

## Three Levels of Expression

MercuryUI supports three expression levels independent of theme, density, and reduced-motion settings:

| Level | Character | Best For |
| --- | --- | --- |
| `essential` | Quiet geometry, restrained motion amplitude, practical proportions. | Dense workflows, enterprise tools, data-heavy forms. |
| `expressive` (default) | Bold proportions, distinctive silhouettes, tactile spring response, color blocking. | Consumer apps, creative products, editorial interfaces. |
| `experimental` | Sculptural geometry, amplified elastic physics, kinetic typography. | Hero experiences, interactive showcases, playful toys. |

### Global, Scoped, and Per-Component Control

1. **Global**: pass `defaultExpression` to `ThemeProvider` or call `setExpression()` from `useTheme()`.
2. **Subtree override**: wrap a region in `<ExpressionScope level="essential">...</ExpressionScope>`.
3. **Component override**: pass `expression="experimental"` directly to supported components like `Button`, `Card`, `Switch`, or `StretchableButton`.

```tsx
import { Button, ExpressionScope } from '@mercuryui/ui';

export function MixedDensityForm() {
  return (
    <ExpressionScope level="essential">
      <Button variant="neutral">Quiet cancel</Button>
      <Button variant="accent" expression="experimental">
        Playful submit
      </Button>
    </ExpressionScope>
  );
}
```

## Touch Density

`ThemeProvider` supports `compact`, `default`, and `comfortable` density modes via `defaultDensity` and `setDensity()`. Density adjusts spacing and control heights while preserving accessible hit targets.
