/**
 * Design-space geometry (1920×1080) shared by the scenes and by the foley cue sheet, so a sound's
 * stereo position is the on-screen X of the thing that was touched.
 *
 * Everything that matters lives inside the centre 1080×1080 "stage" (x 420 → 1500) so the square
 * composition is a clean centre crop of the wide one; the wide frame extends the colour fields,
 * ambient parallax and soft overlays beyond the stage.
 */
export const W = 1920;
export const H = 1080;
export const CX = W / 2;
export const CY = H / 2;
export const STAGE = { x0: 420, x1: 1500, w: 1080 } as const;

/* Act I — HeroSculpture (offsets from centre) */
export const HERO = {
  tangerine: { dx: -290, dy: -205, size: 270, shape: 'orb' },
  butter: { dx: 290, dy: -190, size: 280, shape: 'capsule' },
  periwinkle: { dx: -270, dy: 215, size: 255, shape: 'petal' },
  pistachio: { dx: 280, dy: 205, size: 260, shape: 'pebble' },
} as const;
/** Where the grabbing touch drags the tangerine orb (radially away from the hub => tether goes taut). */
export const HERO_PULL = { dx: -500, dy: -340 } as const;

/* Act II — bento stage */
export const ACT2 = {
  island: { x: CX, y: 196 },
  tabs: { cy: 372, w: 140, x: [750, 890, 1030, 1170] as const, labels: ['Spring', 'Touch', 'Tint', 'Flow'] as const },
  button: { x: 700, y: 640 },
  popover: { w: 400, h: 232, x: 520, y: 370 },
  switch: { x: 1222, y: 628 },
  range: { x0: 540, x1: 1380, y: 862 },
} as const;

/** Rising 8th-note arpeggio that the LiquidRange scrub plays (value = % of range, 8 notes). */
export const ARP_VALUES = [8, 22, 35, 49, 62, 76, 89, 100] as const;
/** Semitone offsets of the arp (A minor pentatonic-ish, matches generate-music.mjs). */
export const ARP_SEMITONES = [0, 3, 7, 10, 12, 15, 19, 22] as const;

/** x of the LiquidRange thumb for a 0-100 value (matches the component's 6% + 88% inset). */
export const rangeThumbX = (value: number): number => {
  const w = ACT2.range.x1 - ACT2.range.x0;
  return ACT2.range.x0 + w * (0.06 + 0.88 * (value / 100));
};

/* Act III */
export const ACT3 = {
  grid: { cols: 5, rows: 2, cardW: 190, cardH: 270, gap: 18, x0: 960 - (5 * 190 + 4 * 18) / 2, y0: 540 - (2 * 270 + 18) / 2 },
  toggle: { x: CX, y: CY },
} as const;

/* Act IV — Meridian (all inside the stage) */
export const MERIDIAN = {
  hero: { x: 420, y: 96, w: 690, h: 560 },
  drums: { hourX: 1222, minuteX: 1398, y: 380 },
  strip: { x: 420, y: 716, w: 1080, h: 220, tileW: 168, gap: 14.4 },
  arc: { x: 452, y: 470, w: 626, h: 152 },
} as const;
export const ORBIT = { x: CX, y: CY + 20, radius: 290 } as const;

/* Act V */
export const ACT5 = {
  term: { x: CX, y: 330 },
  badge: { x: CX, y: CY },
} as const;

/** Stereo pan (-1…1) for a design-space x. Gentle law: edges sit at ±0.62, never hard-panned. */
export const panFromX = (x: number): number => Math.max(-1, Math.min(1, ((x - CX) / (W / 2)) * 0.9)) * 0.69;
