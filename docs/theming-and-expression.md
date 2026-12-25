# Theming & Expression

MercuryUI separates **theme polarity** (light/dark), **accent color**, **density**, and **expression level** into independent axes so you can configure each without duplicating components.

## Light and Dark Themes

`ThemeProvider` accepts `defaultTheme="light" | "dark" | "system"` and writes `data-theme="light"` or `data-theme="dark"` to `document.documentElement`.

- **Light (Milk & Ink)**: Warm paper canvas (`#FAF9F6`) with deep ink typography (`#171717`).
- **Dark (Ink & Luminous Color-Block)**: Matte charcoal canvas (`#171717`) with milk text (`#FAF9F6`) and high-contrast color-blocked cards.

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
| Ink | `--mx-palette-ink` | `#171717` | `#FAF9F6` |
| Milk | `--mx-palette-milk` | `#FAF9F6` | `#171717` |
| Butter | `--mx-palette-butter` | `#FFE58F` | `#171717` |
| Pistachio | `--mx-palette-pistachio` | `#E5F5BC` | `#171717` |
| Peach | `--mx-palette-peach` | `#FFD9BD` | `#171717` |
| Bubblegum | `--mx-palette-bubblegum` | `#FFC9D8` | `#171717` |
| Periwinkle | `--mx-palette-periwinkle` | `#B8B8FF` | `#171717` |
| Tangerine | `--mx-palette-tangerine` | `#FF784F` | `#171717` |
| Sky | `--mx-palette-sky` | `#AFE4FF` | `#171717` |
| Sage | `--mx-palette-sage` | `#C9DCD1` | `#171717` |

Every pastel `Surface` and `Card` tone locally rebinds `--mx-color-text`, `--mx-color-text-muted`, and interactive surface tokens to Ink polarity, while `tone="ink"` rebinds them to Milk polarity. Nested controls inherit readable contrast automatically in both light and dark modes.

## Accent Presets & Custom Accents

Eight built-in presets are exported via `ACCENT_PRESETS`:

`tangerine`, `butter`, `pistachio`, `periwinkle`, `bubblegum`, `sky`, `sage`, and `ink`.

You can also set any valid CSS color dynamically using `setCustomAccent('#6D6DF2')` from `useTheme()`.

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
