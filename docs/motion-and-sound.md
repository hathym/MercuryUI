# Motion & Sound

Motion in MercuryUI is physics-driven rather than duration-only. Interactions follow three phases: **anticipation** (immediate contact acknowledgment), **response** (direct manipulation), and **resolution** (spring settlement that preserves gesture velocity).

## MotionProvider

Wrap your app with `MotionProvider` to configure how motion resolves:

```tsx
import { MotionProvider } from '@mercuryui/ui';

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider mode="system" timeScale={1}>
      {children}
    </MotionProvider>
  );
}
```

| Mode | Behavior |
| --- | --- |
| `system` (default) | Uses liquid spring motion unless the OS reports `prefers-reduced-motion: reduce`. |
| `liquid` | Forces full spring and morph animations (useful for demos and testing). |
| `plain` | Disables morphing deformations while keeping simple transitions. |
| `reduced` | Forces reduced-motion fallbacks globally. |

Pass `timeScale={0.5}` or `timeScale={0.25}` during development to inspect spring trajectories in slow motion, and `onStats` to capture `MorphStats` frame timings.

## Analytical Spring Presets

`MOTION_SPRINGS` exports named spring configurations used across the library:

- `snappy`: Crisp tactile clicks, checkboxes, segmented indicators
- `expressive`: Buttons, switches, card settle
- `fluid`: Popovers, dialogs, bottom sheets, tabs
- `bouncy`: Playful stickers and experimental controls
- `gentle`: Ambient drifts and background shifts

Low-level helpers exported from `@mercuryui/ui`:

- `stepSpring(state, target, config, dt)`: Advances a 1D spring analytically.
- `useSpringAnimation(target, config)`: Drives a React or DOM animation from spring physics.
- `rubberBand(offset, limit, resistance)`: Computes elastic resistance beyond track or sheet bounds.
- `elasticClamp(value, min, max, resistance)`: Clamps values with soft overscroll.
- `projectInertia(position, velocity, deceleration)`: Predicts natural resting position after a fling.
- `snapToNearest(value, points)`: Resolves the nearest snap point after momentum projection.
- `createVelocityTracker()`: Tracks pointer velocity over recent samples for velocity-aware dismissal.

## Tactile Interaction Hooks

### `useTactilePress`

Adds directional press compression and elastic release to custom interactive elements:

```tsx
import { useTactilePress } from '@mercuryui/ui';

export function CustomTile() {
  const { handlers, style } = useTactilePress({ scale: 0.96, tilt: 4 });
  return (
    <button type="button" style={style} {...handlers}>
      Press me
    </button>
  );
}
```

### `useMagneticPull`

Creates subtle pointer attraction within a bounded radius, respecting reduced motion and expression amplitude (`expressionAmplitude`).

## Opt-In Web Audio Tactile Sound

MercuryUI includes a zero-asset Web Audio synthesizer (`packages/ui/src/motion/sound.ts`) that generates subtle tactile clicks, pops, snaps, and ticks with optional mobile `navigator.vibrate` haptics.

Sound is **off by default** and never plays until explicitly enabled by the user or application:

```tsx
import { playTactile, useTheme } from '@mercuryui/ui';

export function SoundToggle() {
  const { sound, setSound } = useTheme();
  return (
    <button
      type="button"
      onClick={() => {
        const next = !sound;
        setSound(next);
        if (next) playTactile('pop');
      }}
    >
      Sound: {sound ? 'On' : 'Off'}
    </button>
  );
}
```

Available cues in `playTactile(kind)`: `'tap'`, `'pop'`, `'snap'`, `'tick'`, `'chime'`, `'thud'`.
