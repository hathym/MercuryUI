# Motion, Theme & Sound

Providers, spring physics, tactile press hooks, expression scopes, and Web Audio cues.

[Back to Component Index](./README.md) | [Getting Started](../getting-started.md)

## Contents

- [`MERCURY_VERSION`](#mercury_version) (constant)
- [`GooeyLayer`](#gooeylayer) (component)
- [`GlidingHighlight`](#glidinghighlight) (component)
- [`MotionProvider`](#motionprovider) (provider)
- [`useMotionSettings`](#usemotionsettings) (hook)
- [`useResolvedMotion`](#useresolvedmotion) (hook)
- [`defaultMotion`](#defaultmotion) (utility)
- [`resolveMotion`](#resolvemotion) (utility)
- [`stepSpring`](#stepspring) (utility)
- [`rubberBand`](#rubberband) (utility)
- [`MOTION_SPRINGS`](#motion_springs) (constant)
- [`MOTION_DURATIONS`](#motion_durations) (constant)
- [`MOTION_EASING`](#motion_easing) (constant)
- [`useSpringAnimation`](#usespringanimation) (hook)
- [`createVelocityTracker`](#createvelocitytracker) (utility)
- [`projectInertia`](#projectinertia) (utility)
- [`snapToNearest`](#snaptonearest) (utility)
- [`elasticClamp`](#elasticclamp) (utility)
- [`expressionAmplitude`](#expressionamplitude) (utility)
- [`useTactilePress`](#usetactilepress) (hook)
- [`useMagneticPull`](#usemagneticpull) (hook)
- [`playTactile`](#playtactile) (utility)
- [`isMercurySoundEnabled`](#ismercurysoundenabled) (utility)
- [`setMercurySoundEnabled`](#setmercurysoundenabled) (utility)
- [`subscribeMercurySound`](#subscribemercurysound) (utility)
- [`ThemeProvider`](#themeprovider) (provider)
- [`useTheme`](#usetheme) (hook)
- [`useExpression`](#useexpression) (hook)
- [`ExpressionScope`](#expressionscope) (provider)
- [`ThemeToggle`](#themetoggle) (component)
- [`ACCENT_PRESETS`](#accent_presets) (constant)
- [`getMercuryThemeInitScript`](#getmercurythemeinitscript) (utility)
- [`MERCURY_THEME_INIT_SCRIPT`](#mercury_theme_init_script) (constant)
- [`MercuryThemeScript`](#mercurythemescript) (component)

---

## MERCURY_VERSION

Exported library constant (MERCURY_VERSION).

- **Kind**: `constant`
- **Source**: `packages/ui/src/version.ts`

```tsx
import { MERCURY_VERSION } from '@mercuryui/ui';

console.log(MERCURY_VERSION); // "0.4.6"
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## GooeyLayer

Renders the lightweight vector silhouette bridge connecting a trigger and its popup. Updated imperatively from the morph rAF loop (zero React re-renders per frame).

- **Kind**: `component`
- **Source**: `packages/ui/src/goo/GooeyLayer.tsx`

```tsx
import { GooeyLayer } from '@mercuryui/ui';

export function Example() {
  return <GooeyLayer />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## GlidingHighlight

Observes Base UI's `[data-highlighted]` (plus keyboard focus & pointerdown) inside `containerRef` and smoothly glides a soft pill highlight between items. Zero React re-renders per highlight move; works with keyboard, touch, and mouse.

- **Kind**: `component`
- **Source**: `packages/ui/src/highlight/GlidingHighlight.tsx`

```tsx
import { GlidingHighlight } from '@mercuryui/ui';

export function Example() {
  return <GlidingHighlight containerRef="Gliding Highlight" />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `containerRef` * | `React.RefObject<HTMLElement \| null>` | - | - |
| `selector` | `string` | `'[data-highlighted]'` | - |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## MotionProvider

MotionProvider is a MercuryUI motion, theme & sound provider with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `provider`
- **Source**: `packages/ui/src/motion/MotionProvider.tsx`

```tsx
import { MotionProvider } from '@mercuryui/ui';

export function Example() {
  return <MotionProvider>Motion Provider</MotionProvider>;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## useMotionSettings

useMotionSettings is a React hook for motion, theme & sound state in MercuryUI applications.

- **Kind**: `hook`
- **Source**: `packages/ui/src/motion/MotionProvider.tsx`

```tsx
import { useMotionSettings } from '@mercuryui/ui';

function Example() {
  const result = useMotionSettings();
  return null;
}
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## useResolvedMotion

Reactive resolved motion mode (tracks OS preference and per-provider performance downgrade).

- **Kind**: `hook`
- **Source**: `packages/ui/src/motion/MotionProvider.tsx`

```tsx
import { useResolvedMotion } from '@mercuryui/ui';

function Example() {
  const result = useResolvedMotion();
  return null;
}
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## defaultMotion

defaultMotion is a MercuryUI helper for motion, theme & sound workflows.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/MotionProvider.tsx`

```tsx
import { defaultMotion } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## resolveMotion

Pure-ish resolution helper for call sites outside React. Respects the current OS preference and an optional slow-morph count; components should use `useResolvedMotion()`.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/MotionProvider.tsx`

```tsx
import { resolveMotion } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## stepSpring

stepSpring is a MercuryUI helper for motion, theme & sound workflows.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/spring.ts`

```tsx
import { stepSpring } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## rubberBand

Apple-style rubber-band resistance for overscroll and elastic drag past limits. Returns a damped displacement that smoothly approaches `dimension` asymptotically.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/spring.ts`

```tsx
import { rubberBand } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## MOTION_SPRINGS

Exported library constant (MOTION_SPRINGS).

- **Kind**: `constant`
- **Source**: `packages/ui/src/motion/spring.ts`

```tsx
import { MOTION_SPRINGS } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## MOTION_DURATIONS

Exported library constant (MOTION_DURATIONS).

- **Kind**: `constant`
- **Source**: `packages/ui/src/motion/spring.ts`

```tsx
import { MOTION_DURATIONS } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## MOTION_EASING

Exported library constant (MOTION_EASING).

- **Kind**: `constant`
- **Source**: `packages/ui/src/motion/spring.ts`

```tsx
import { MOTION_EASING } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## useSpringAnimation

Imperative, zero-rerender interruptible spring runner. Calls `onUpdate(value)` on every animation frame with velocity preserved across retargets.

- **Kind**: `hook`
- **Source**: `packages/ui/src/motion/useSpring.ts`

```tsx
import { useSpringAnimation } from '@mercuryui/ui';

function Example() {
  const result = useSpringAnimation();
  return null;
}
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## createVelocityTracker

Velocity in units/s, with smoothing specified per 60 Hz frame regardless of input rate.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/physics.ts`

```tsx
import { createVelocityTracker } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## projectInertia

Projects a resting position from an initial coordinate + velocity using natural friction.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/physics.ts`

```tsx
import { projectInertia } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## snapToNearest

Snaps a projected coordinate to the nearest magnetic anchor point.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/physics.ts`

```tsx
import { snapToNearest } from '@mercuryui/ui';
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `overscroll` * | `number` | - | - |

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## elasticClamp

Clamps a coordinate to `[min, max]` while applying asymptotic rubber-band stretch beyond edges.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/physics.ts`

```tsx
import { elasticClamp } from '@mercuryui/ui';
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` * | `number` | - | Controlled value. |
| `overscroll` * | `number` | - | - |

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## expressionAmplitude

Multiplier for motion amplitude by expression level.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/physics.ts`

```tsx
import { expressionAmplitude } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## useTactilePress

Imperative, zero-rerender directional compression & press physics hook. Writes `--mx-press-x`, `--mx-press-y`, `--mx-press-dx`, `--mx-press-dy`, `--mx-press-rx`, `--mx-press-ry`, and `data-pressing` directly to the DOM.

- **Kind**: `hook`
- **Source**: `packages/ui/src/motion/physics.ts`

```tsx
import { useTactilePress } from '@mercuryui/ui';

function Example() {
  const result = useTactilePress();
  return null;
}
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## useMagneticPull

Imperative magnetic hover attraction hook (zero React re-renders). Pulls the target slightly toward pointer coordinates via `--mx-mag-x` / `--mx-mag-y`.

- **Kind**: `hook`
- **Source**: `packages/ui/src/motion/physics.ts`

```tsx
import { useMagneticPull } from '@mercuryui/ui';

function Example() {
  const result = useMagneticPull();
  return null;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `strength` | `number` | - | - |
| `expression` | `ExpressionLevel` | - | Component-level expression override (essential, expressive, or experimental). |

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## playTactile

Plays a micro-synthesized tactile sound and optional subtle mobile vibration. Automatically no-ops when sound is off or unavailable.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/sound.ts`

```tsx
import { playTactile } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## isMercurySoundEnabled

isMercurySoundEnabled is a MercuryUI helper for motion, theme & sound workflows.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/sound.ts`

```tsx
import { isMercurySoundEnabled } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## setMercurySoundEnabled

setMercurySoundEnabled is a MercuryUI helper for motion, theme & sound workflows.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/sound.ts`

```tsx
import { setMercurySoundEnabled } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## subscribeMercurySound

subscribeMercurySound is a MercuryUI helper for motion, theme & sound workflows.

- **Kind**: `utility`
- **Source**: `packages/ui/src/motion/sound.ts`

```tsx
import { subscribeMercurySound } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## ThemeProvider

ThemeProvider is a MercuryUI motion, theme & sound provider with token-driven styling, visible focus, and reduced-motion support.

- **Kind**: `provider`
- **Source**: `packages/ui/src/theme/Theme.tsx`

```tsx
import { ThemeProvider } from '@mercuryui/ui';

export function Example() {
  return <ThemeProvider>Theme Provider</ThemeProvider>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultTheme` | `ThemeMode` | `'system'` | Theme used before stored preferences are read. Defaults to `'system'`. |
| `defaultAccent` | `AccentPreset` | `'mint'` | Default accent preset. |
| `defaultDensity` | `DensityMode` | `'default'` | Default spacing/control density. |
| `defaultExpression` | `ExpressionLevel` | - | Three-tier expression level: `'essential'`, `'expressive'` (default), or `'experimental'`. |
| `defaultStyleMode` | `StyleMode` | `'expressive'` | Legacy alias for expression (`'restrained'` -> `'essential'`). |
| `children` * | `React.ReactNode` | - | Component content. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## useTheme

useTheme is a React hook for motion, theme & sound state in MercuryUI applications.

- **Kind**: `hook`
- **Source**: `packages/ui/src/theme/Theme.tsx`

```tsx
import { useTheme } from '@mercuryui/ui';

function Example() {
  const result = useTheme();
  return null;
}
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## useExpression

Resolves the effective ExpressionLevel for a component: explicit component prop > nearest ExpressionScope > global ThemeProvider expression.

- **Kind**: `hook`
- **Source**: `packages/ui/src/theme/Theme.tsx`

```tsx
import { useExpression } from '@mercuryui/ui';

function Example() {
  const result = useExpression();
  return null;
}
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## ExpressionScope

Overrides Mercury's expression level (`essential` | `expressive` | `experimental`) for a subtree without duplicating component implementations.

- **Kind**: `provider`
- **Source**: `packages/ui/src/theme/Theme.tsx`
- **Extends**: `React.HTMLAttributes<HTMLDivElement>`

```tsx
import { ExpressionScope } from '@mercuryui/ui';

export function Example() {
  return <ExpressionScope level="Expression Scope">Expression Scope</ExpressionScope>;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` * | `ExpressionLevel` | - | - |
| `children` * | `React.ReactNode` | - | Component content. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ThemeToggle

Circular tactile button that morphs between Sun and Moon to toggle light / dark theme.

- **Kind**: `component`
- **Source**: `packages/ui/src/theme/Theme.tsx`

```tsx
import { ThemeToggle } from '@mercuryui/ui';

export function Example() {
  return <ThemeToggle />;
}
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` | - | Additional CSS class name applied to the root element. |

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.

---

## ACCENT_PRESETS

Exported library constant (ACCENT_PRESETS).

- **Kind**: `constant`
- **Source**: `packages/ui/src/theme/Theme.tsx`

```tsx
import { ACCENT_PRESETS } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## getMercuryThemeInitScript

Generates an inline script body that applies persisted MercuryUI theme, accent, custom accent, density, expression, and `theme-color` meta values before first paint. Safe to inject in `<head>` during SSR or static HTML builds so returning users do not see a flash of the default theme before `ThemeProvider` runs `useLayoutEffect`.

- **Kind**: `utility`
- **Source**: `packages/ui/src/theme/initScript.tsx`

```tsx
import { getMercuryThemeInitScript } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## MERCURY_THEME_INIT_SCRIPT

Default inline theme bootstrap script using MercuryUI's standard defaults.

- **Kind**: `constant`
- **Source**: `packages/ui/src/theme/initScript.tsx`

```tsx
import { MERCURY_THEME_INIT_SCRIPT } from '@mercuryui/ui';
```

**Accessibility**: Respects user reduced-motion preferences when paired with MotionProvider.

---

## MercuryThemeScript

Convenience React component that renders the inline pre-paint theme script inside `<head>`.

- **Kind**: `component`
- **Source**: `packages/ui/src/theme/initScript.tsx`

```tsx
import { MercuryThemeScript } from '@mercuryui/ui';

export function Example() {
  return <MercuryThemeScript />;
}
```

**Accessibility**: Keyboard accessible with WCAG AA+ contrast across light, dark, and pastel material surfaces, plus prefers-reduced-motion support.
