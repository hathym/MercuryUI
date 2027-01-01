/**
 * Single source of truth for the film's musical clock (60-second natural-speed cut).
 *
 *   BPM = 124, FPS = 60  ->  one beat = 29.032258… frames, one bar (4/4) = 116.129… frames.
 *   60.000 s = 3,600 frames = EXACTLY 124 beats = 31 bars.
 *
 * Every visual motion, scene transition, foley transient, and generated musical note reads
 * from this single file so picture and sound stay locked to the exact frame.
 */

export const BPM = 124;
export const FPS = 60;
export const BEATS_PER_BAR = 4;

export const FRAMES_PER_BEAT = (FPS * 60) / BPM; // 29.032258…
export const FRAMES_PER_BAR = FRAMES_PER_BEAT * BEATS_PER_BAR; // 116.129…
export const SECONDS_PER_BEAT = 60 / BPM; // 0.483871…

export const DURATION_FRAMES = 3600;
export const DURATION_SECONDS = DURATION_FRAMES / FPS; // 60.000 s

/** Beat index (0-based, fractional ok) -> integer frame. */
export const beat = (n: number): number => Math.round(n * FRAMES_PER_BEAT);
/** Bar number (1-based) [+ beat within bar, 1-based] -> integer frame. */
export const bar = (n: number, beatInBar = 1): number =>
  beat((n - 1) * BEATS_PER_BAR + (beatInBar - 1));
export const beatF = (n: number): number => n * FRAMES_PER_BEAT;
export const beatAt = (frame: number): number => frame / FRAMES_PER_BEAT;
export const frameToSeconds = (frame: number): number => frame / FPS;
export const secondsToFrame = (s: number): number => Math.round(s * FPS);

/* ───────────────────────────── Acts (beat ranges, 0-based) ───────────────────────────── */

export const ACTS = {
  act1: { from: beat(0), to: beat(16) }, //   bars 1–4    0.0s –  7.7s  Tactile Hook (Milk)
  act2: { from: beat(16), to: beat(40) }, //  bars 5–10   7.7s – 19.4s  Springs & Origin-Aware Controls
  act3: { from: beat(40), to: beat(72) }, //  bars 11–18 19.4s – 34.8s  10 Materials, Dark Drop, ExpressionScope
  act4: { from: beat(72), to: beat(106) }, // bars 19–27 34.8s – 51.3s  OrbitMenu, Meridian & Tactile Studio
  act5: { from: beat(106), to: DURATION_FRAMES }, // bars 27–31 51.3s – 60.0s Code → Hero Lockup
} as const;

/** Frames the outgoing act stays mounted underneath the incoming one (for match cuts / wipes). */
export const HANDOFF_OVERLAP = 36;

/* ───────────────────────────── Scene cues (all in beats) ───────────────────────────── */

export const CUE = {
  /* Act I — Tactile Hook (0..16) */
  hero: { tangerine: 0, butter: 2, periwinkle: 4, pistachio: 6 },
  cursorIn: 7.0,
  grab: 8.0, //          touch grabs Tangerine orb — deliberate elastic pull
  pullPeak: 11.4, //     tether fully taut (~1.65s pull)
  snapCenter: 12.0, //   orb snaps magnetically into centre
  tintFlood: 12.0, //    tangerine floods the canvas (12 -> 13.5)
  tagline: 13.5, //      "Hold the interface." lands with ~1.2s clean reading hold

  /* Act II — Interruptible Springs & Origin-Aware Controls (16..40) */
  morphIn: 16.0, //      tangerine collapses cleanly into the LiquidRange pill
  // Natural first two taps, then crisp mid-flight triple redirection!
  tabTaps: [18.0, 19.5, 20.75, 21.5, 22.25] as const,
  buttonPress: 24.5,
  popoverOpen: 25.0, //  origin-aware popover blooms out, holds ~1.5s to read
  popoverClose: 28.0,
  switchFlick: 30.5, //  ElasticSwitch flick + clean settle beat
  scrubStart: 33.0, //   LiquidRange scrub synced to 8-note arpeggio (0.75 beat step: 33 -> 38.25)
  scrubStep: 0.75,
  scrubEnd: 40.0,

  /* Act III — The Drop: 10 Matte Materials, Dark Mode & 3 Expression Levels (40..72) */
  cascade: 40.0, //      10 matte cards enter in a relaxed diagonal wave
  ratioWave: 44.0, //    WCAG contrast ratio badges wave in; clean reading hold to 48
  cardsExit: 48.0,
  toggleIn: 50.0, //     centered Theme Toggle enters cleanly
  restStart: 54.0, //    2-beat (~1.0s) dramatic musical breath/silence
  togglePress: 55.25, // soft ceramic tap in pure silence
  drop: 56.0, //         HARD DROP on Bar 15 -> Ink Dark Mode (#08080A) + 'essential'
  expressive: 60.0, //   4 beats later -> live morph to 'expressive'
  experimental: 64.0, // 4 beats later -> live morph to 'experimental'
  expTab1: 65.5,
  expTab2: 67.0,
  expSwitch: 68.5,
  orbitTrigger: 70.5, // cluster collapses into centered OrbitMenu '+' trigger

  /* Act IV — Flagship Craft Showcase (72..106) */
  orbitOpen: 72.0,
  orbitPick: 75.0,
  meridianCut: 76.0, //  match-cut iris into Meridian World Clock (10 beats = 4.8s!)
  meridianGrab: 77.5,
  meridianRelease: 84.5,
  // Tactile Studio montage: 4 full beats (~1.94s) each so every control breathes naturally!
  montage: [86, 90, 94, 98, 102] as const,
  montageStep: 4,

  /* Act V — Developer Ergonomics & Hero Payoff (106..124) */
  typeStart: 106.0,
  typeStep: 0.24, //     25 chars -> finishes at beat 112.0 (~3.0s natural typing)
  typeEnter: 112.25,
  snippet1: 113.0,
  snippet2: 113.6,
  snippet3: 114.2,
  collapse: 116.5, //    code collapses into glowing "246 components · React 19 · Base UI" pill
  badge: 117.75,
  finalChord: 119.5,
  wipe: 119.5, //        Ink -> Milk radial wipe on final Fmaj9 chord
  lockup: 120.3,
  still: 121.0, //       100% static crisp still finish (3 beats = 1.45s hold to 60.0s)
} as const;

/* ───────────────────────────── Score map (shared with generate-music.mjs) ───────────────────────────── */

export const SCORE = {
  sections: [
    { name: 'hook', from: 0, to: 16 },
    { name: 'groove', from: 16, to: 40 },
    { name: 'build', from: 40, to: 54 },
    { name: 'breath', from: 54, to: 56 }, // exact 2-beat silence before the dark drop
    { name: 'drop', from: 56, to: 72 },
    { name: 'flagship', from: 72, to: 86 },
    { name: 'montage', from: 86, to: 106 },
    { name: 'payoff', from: 106, to: 119.5 },
    { name: 'tail', from: 119.5, to: 124 },
  ],
  arpStart: CUE.scrubStart,
  arpStep: CUE.scrubStep,
  breathBeat: CUE.restStart,
  dropBeat: CUE.drop,
  finalChordBeat: CUE.finalChord,
} as const;

export const frameToSample = (frame: number, sampleRate = 48000): number =>
  Math.round((frame / FPS) * sampleRate);
