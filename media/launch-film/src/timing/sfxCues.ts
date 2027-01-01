/**
 * Foley cue sheet for the 60-second (124-beat) natural-speed cut.
 * Every sound lands on the exact attack frame of its visual gesture with stereo panning
 * matching the touched element's X coordinate.
 */
import { beat, CUE, FRAMES_PER_BEAT } from './beatGrid.ts';
import {
  ACT2, ACT3, ARP_VALUES, CX, HERO, HERO_PULL, MERIDIAN, ORBIT, panFromX, rangeThumbX,
} from './layout.ts';
import { meridianMinutes, MERIDIAN_SCRUB, arcOrbX } from './meridianPath.ts';

export type SfxKind =
  | 'tap'
  | 'squish'
  | 'snap'
  | 'tick'
  | 'whoosh'
  | 'chime'
  | 'tension'
  | 'key'
  | 'thud'
  | 'bloom';

export interface SfxCue {
  frame: number;
  kind: SfxKind;
  x: number;
  gainDb: number;
  rate: number;
  note: string;
}

const cues: SfxCue[] = [];
const add = (b: number, kind: SfxKind, x: number, gainDb: number, rate = 1, note = ''): void => {
  cues.push({ frame: beat(b), kind, x, gainDb, rate, note });
};
const addFrame = (frame: number, kind: SfxKind, x: number, gainDb: number, rate = 1, note = ''): void => {
  cues.push({ frame: Math.round(frame), kind, x, gainDb, rate, note });
};

/* ── Act I — Tactile hook (beats 0..16) ──────────────────────────────── */
add(CUE.hero.tangerine, 'snap', CX + HERO.tangerine.dx, -3, 0.94, 'tangerine orb snaps in');
add(CUE.hero.butter, 'whoosh', CX + HERO.butter.dx, -15, 1.15, 'butter sweep');
add(CUE.hero.butter, 'snap', CX + HERO.butter.dx, -5, 1.0, 'butter capsule snaps in');
add(CUE.hero.periwinkle, 'snap', CX + HERO.periwinkle.dx, -5, 1.07, 'periwinkle petal snaps in');
add(CUE.hero.pistachio, 'whoosh', CX + HERO.pistachio.dx, -15, 1.2, 'pistachio sweep');
add(CUE.hero.pistachio, 'snap', CX + HERO.pistachio.dx, -5, 1.14, 'pistachio pebble snaps in');
add(CUE.grab, 'squish', CX + HERO.tangerine.dx, -4, 0.95, 'touch grabs tangerine orb');
add(CUE.grab, 'tension', CX + HERO.tangerine.dx - 60, -10, 1.0, 'elastic tether tension swell');
add(CUE.pullPeak + 0.1, 'squish', CX + HERO_PULL.dx * 0.8, -8, 1.3, 'release orb');
add(CUE.snapCenter, 'snap', CX, -1, 0.88, 'orb snaps magnetically to center');
add(CUE.tagline, 'whoosh', CX, -8, 0.78, 'tangerine flood peak');
add(CUE.tagline, 'thud', CX, -4, 0.96, 'Hold the interface. lands');
add(CUE.tagline, 'chime', CX, -14, 1.0, 'tagline resolve');

/* ── Act II — Interruptible springs (beats 16..40) ───────────────────── */
add(CUE.morphIn, 'snap', CX, -4, 0.9, 'tangerine collapses into LiquidRange');
add(CUE.morphIn, 'whoosh', CX, -16, 1.25, 'morph air');
add(16.75, 'tap', CX, -16, 1.3, 'island settles');
add(17.25, 'tap', CX, -17, 1.5, 'tabs settle');
const tabHits = [1, 2, 0, 3, 1];
CUE.tabTaps.forEach((b, i) => {
  add(b, 'tap', ACT2.tabs.x[tabHits[i]], -5.5, [1, 1.05, 0.94, 1.1, 1.02][i], `tab ${tabHits[i]} tap`);
});
add(CUE.buttonPress, 'squish', ACT2.button.x, -6, 1.0, 'butter button press');
add(CUE.popoverOpen, 'bloom', ACT2.button.x, -5, 1.0, 'origin-aware popover blooms');
add(CUE.popoverClose, 'tap', ACT2.button.x + 110, -8, 0.88, 'Done tapped');
add(CUE.popoverClose + 0.15, 'bloom', ACT2.button.x, -13, 0.78, 'popover folds back');
add(CUE.switchFlick, 'snap', ACT2.switch.x, -4, 1.12, 'ElasticSwitch flick');
ARP_VALUES.forEach((v, i) => {
  add(CUE.scrubStart + i * CUE.scrubStep, 'tick', rangeThumbX(v), -11, 0.98 + i * 0.065, `range scrub detent ${v}`);
});
add(CUE.scrubEnd, 'snap', CX, -7, 0.85, 'range launches material cascade');

/* ── Act III — Materials, the drop, expression (beats 40..72) ────────── */
const diagX = (d: number): number =>
  ACT3.grid.x0 + (d / 5) * (ACT3.grid.cols * ACT3.grid.cardW + 4 * ACT3.grid.gap) * 0.95 + 70;
for (let d = 0; d < 6; d++) {
  add(40.25 + d * 0.42, 'tap', diagX(d), -13, 1.0 + d * 0.07, `cascade diagonal ${d}`);
}
add(CUE.ratioWave, 'chime', CX, -15, 1.12, 'WCAG contrast ratios resolve');
add(CUE.cardsExit + 0.25, 'whoosh', CX, -9, 0.92, 'cards sweep out');
add(CUE.toggleIn, 'tap', CX, -12, 0.9, 'theme toggle enters');
// 2-beat breath silence (54..56): pure tap on 55.25
add(CUE.togglePress, 'tap', CX, -10.5, 0.82, 'toggle pressed in pure silence');
add(CUE.drop, 'thud', CX, -1.5, 0.52, 'HARD DROP sub impact');
add(CUE.drop, 'snap', CX, -3, 0.8, 'Ink Dark mode drop');
add(CUE.drop + 0.08, 'tick', CX, -9, 1.0, 'essential locked');
add(CUE.expressive, 'squish', CX, -6, 1.0, 'morph -> expressive');
add(CUE.expressive + 0.08, 'tick', CX, -8, 1.25, 'expressive locked');
add(CUE.experimental, 'squish', CX, -5, 0.86, 'morph -> experimental');
add(CUE.experimental + 0.08, 'tick', CX, -7, 1.5, 'experimental locked');
add(CUE.expTab1, 'tap', 752, -10.5, 1.02, 'experimental tab 1');
add(CUE.expTab2, 'tap', 894, -10.5, 1.12, 'experimental tab 2');
add(CUE.expSwitch, 'snap', 1348, -7.5, 1.1, 'experimental switch flick');
add(CUE.orbitTrigger, 'whoosh', CX, -10, 0.95, 'cluster collapses to orbit trigger');
add(71.9, 'snap', CX, -6, 1.0, 'trigger locks');

/* ── Act IV — Flagship craft (beats 72..106) ─────────────────────────── */
add(CUE.orbitOpen, 'bloom', CX, -6, 1.15, 'OrbitMenu blooms');
for (let i = 0; i < 5; i++) {
  const a = (-90 + i * 72) * (Math.PI / 180);
  add(72.25 + i * 0.32, 'tap', CX + Math.cos(a) * ORBIT.radius, -12, 1.18 + i * 0.08, `orbit satellite ${i}`);
}
add(CUE.orbitPick, 'tap', CX, -6, 1.0, 'Meridian satellite picked');
add(CUE.meridianCut, 'whoosh', CX, -6, 0.95, 'match cut iris into Meridian');
add(CUE.meridianCut, 'snap', CX, -5, 0.95, 'Meridian locks in');
addFrame(beat(CUE.meridianGrab), 'squish', arcOrbX(MERIDIAN_SCRUB.fromMin), -6, 1.0, 'solar orb grabbed');
{
  // One weighted stereo tick per hour boundary crossed on the solar arc
  const f0 = beat(MERIDIAN_SCRUB.startBeat);
  const f1 = beat(MERIDIAN_SCRUB.endBeat);
  let lastHour = Math.floor(meridianMinutes(f0) / 60);
  for (let f = f0 + 1; f <= f1; f++) {
    const h = Math.floor(meridianMinutes(f) / 60);
    if (h !== lastHour) {
      lastHour = h;
      addFrame(f, 'tick', MERIDIAN.drums.hourX, -11.5, 0.96 + (h % 3) * 0.03, `hour drum -> ${h}:00`);
      if (h % 2 === 0) addFrame(f + 3, 'tick', MERIDIAN.drums.minuteX, -15.5, 0.82, 'minute drum rolls');
    }
  }
}
add(CUE.meridianRelease, 'tap', arcOrbX(MERIDIAN_SCRUB.toMin), -8, 0.9, 'solar orb released');

// Tactile Studio montage — 4 beats (~1.94s) each
// 1. SegmentedGauge (86..90)
add(86, 'whoosh', CX, -9, 1.05, 'wipe into SegmentedGauge');
add(86, 'snap', CX, -6, 1.0, 'gauge locks');
[86.6, 87.2, 87.8, 88.4, 89.0].forEach((b, i) => add(b, 'tick', CX + (i - 2) * 32, -12, 0.98 + i * 0.07, `gauge step ${i}`));
// 2. MorphingFab (90..94)
add(90, 'whoosh', CX, -9, 1.12, 'wipe into MorphingFab');
add(91.0, 'squish', CX, -5, 1.08, 'MorphingFab pressed');
add(91.5, 'bloom', CX, -5, 1.12, 'MorphingFab blooms open');
// 3. SwipeableCardWallet (94..98)
add(94, 'whoosh', CX, -9, 1.0, 'wipe into SwipeableCardWallet');
add(95.0, 'snap', CX + 80, -5, 1.05, 'wallet card flicked');
add(96.0, 'tap', CX - 70, -9, 1.0, 'next card settles');
// 4. InteractiveRadialDial (98..102)
add(98, 'whoosh', CX, -9, 1.2, 'wipe into InteractiveRadialDial');
[98.5, 99.0, 99.5, 100.0, 100.5, 101.0].forEach((b, i) => add(b, 'tick', CX, -12, 0.98 + i * 0.06, `dial detent ${i}`));
// 5. DraggableColorMixer (102..106)
add(102, 'whoosh', CX, -9, 1.1, 'wipe into DraggableColorMixer');
add(102.6, 'squish', CX - 120, -6, 0.96, 'mixer grabbed');
add(103.8, 'squish', CX, -9, 1.18, 'pigments blend');
add(105.0, 'tick', CX + 120, -9, 0.92, 'mix applied');

/* ── Act V — Developer ergonomics & payoff (beats 106..124) ──────────── */
{
  const text = 'npm install @mercuryui/ui';
  const charW = 26.4;
  const x0 = CX - (text.length * charW) / 2;
  for (let i = 0; i < text.length; i++) {
    const b = CUE.typeStart + i * CUE.typeStep;
    const space = text[i] === ' ';
    addFrame(beat(b), 'key', x0 + i * charW, space ? -10 : -13, space ? 0.82 : 0.94 + ((i * 37) % 11) * 0.012, `key ${JSON.stringify(text[i])}`);
  }
}
add(CUE.typeEnter, 'thud', CX, -7, 0.9, 'Enter');
add(CUE.typeEnter, 'tick', CX, -9, 1.2, 'installed');
add(CUE.snippet1, 'tap', CX - 160, -13, 1.2, 'snippet line 1');
add(CUE.snippet2, 'tap', CX, -13, 1.1, 'snippet line 2');
add(CUE.snippet3, 'tap', CX - 100, -13, 1.0, 'snippet line 3');
add(CUE.collapse + 0.8, 'whoosh', CX, -8, 0.95, 'code collapses into badge bar');
add(CUE.badge, 'snap', CX, -3, 0.9, '246 components badge locks');
add(CUE.wipe, 'whoosh', CX, -10, 0.82, 'Ink -> Milk radial wipe');
add(CUE.lockup, 'chime', CX, -8, 1.0, 'MercuryUI lockup resolve');

export const SFX_CUES: readonly SfxCue[] = cues.sort((a, b) => a.frame - b.frame);
export const SFX_PAN = (cue: SfxCue): number => panFromX(cue.x);
export const FRAMES_PER_BEAT_EXPORT = FRAMES_PER_BEAT;
