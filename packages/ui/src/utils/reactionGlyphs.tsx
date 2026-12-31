export interface GlyphDef {
  id: string;
  label: string;
  d: string;
  dots?: ReadonlyArray<readonly [number, number]>;
}

export const GLYPH_DEFS: readonly GlyphDef[] = [
  // Row 1 — Reactions & signals
  {
    id: 'thumbs-up',
    label: 'Approve',
    d: 'M4 9.5h2.5v7H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zM6.5 9.5l2.7-5.4a1.55 1.55 0 0 1 2.7 1.15V8h3.3a1.6 1.6 0 0 1 1.58 1.9l-.85 4.8a2 2 0 0 1-1.97 1.8H6.5',
  },
  {
    id: 'heart',
    label: 'Love',
    d: 'M10 16.4l-5.6-5.4A3.75 3.75 0 0 1 9.7 5.7l.3.35.3-.35a3.75 3.75 0 0 1 5.3 5.3L10 16.4z',
  },
  {
    id: 'flame',
    label: 'Momentum',
    d: 'M10.2 2.8c.45 2.2-1.15 3.6-1.15 5.1 0 .95.65 1.55 1.45 1.55 1 0 1.7-.95 1.8-2.05 1.65 1.15 2.7 3 2.7 5.1a5 5 0 1 1-10 0c0-3.1 2-5.4 5.2-9.7z',
  },
  {
    id: 'bolt',
    label: 'Fast',
    d: 'M11 2.8L4.8 11h4.6l-.4 6.2L15.2 9h-4.6l.4-6.2z',
  },
  {
    id: 'star',
    label: 'Star',
    d: 'M10 3.2l2.05 4.18 4.6.67-3.33 3.25.79 4.58L10 13.72l-4.11 2.16.79-4.58-3.33-3.25 4.6-.67L10 3.2z',
  },
  {
    id: 'trophy',
    label: 'Milestone',
    d: 'M6.4 3.5h7.2v4.1a3.6 3.6 0 0 1-7.2 0V3.5zM6.4 5H4.2A1.2 1.2 0 0 0 3 6.2v.5A2.3 2.3 0 0 0 5.3 9h1.1M13.6 5h2.2A1.2 1.2 0 0 1 17 6.2v.5A2.3 2.3 0 0 1 14.7 9h-1.1M10 11.2v4.3M7 16.5h6',
  },
  {
    id: 'eye',
    label: 'Watching',
    d: 'M2.6 10s2.7-4.8 7.4-4.8 7.4 4.8 7.4 4.8-2.7 4.8-7.4 4.8S2.6 10 2.6 10zM10 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z',
  },
  // Row 2 — Minimal geometric expressions
  {
    id: 'smile',
    label: 'Happy',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.2 11.8c.7 1.2 1.7 1.8 2.8 1.8s2.1-.6 2.8-1.8',
    dots: [[7.6, 8.5], [12.4, 8.5]],
  },
  {
    id: 'laugh',
    label: 'Delighted',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM6.8 11.2h6.4a3.2 3.2 0 0 1-6.4 0zM6.7 8.4c.4-.6 1.2-.6 1.6 0M11.7 8.4c.4-.6 1.2-.6 1.6 0',
  },
  {
    id: 'wink',
    label: 'Playful',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.2 11.8c.7 1.2 1.7 1.8 2.8 1.8s2.1-.6 2.8-1.8M11.4 8.5h2.2',
    dots: [[7.6, 8.5]],
  },
  {
    id: 'neutral',
    label: 'Neutral',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.5 12.6h5',
    dots: [[7.6, 8.5], [12.4, 8.5]],
  },
  {
    id: 'surprised',
    label: 'Surprised',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM10 13.9a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z',
    dots: [[7.6, 8.2], [12.4, 8.2]],
  },
  {
    id: 'thinking',
    label: 'Curious',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.6 13c1.4-.4 3.2-.5 4.8-.1M11.2 6.5l2.2-.4',
    dots: [[7.6, 8.9], [12.4, 9.1]],
  },
  {
    id: 'cool',
    label: 'Confident',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.8 12.9c.9.7 2.2.8 3.6.1M5.4 8.1h3.4v1.6a1.4 1.4 0 0 1-1.4 1.4H6.8a1.4 1.4 0 0 1-1.4-1.4V8.1zm5.8 0h3.4v1.6a1.4 1.4 0 0 1-1.4 1.4h-.6a1.4 1.4 0 0 1-1.4-1.4V8.1zm-2.4.5h2.4',
  },
  // Row 3 — Actions & collaboration
  {
    id: 'check',
    label: 'Verified',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM7.1 10.2l2 2 4-4.2',
  },
  {
    id: 'pin',
    label: 'Pinned',
    d: 'M7 4h6M8 4v4.2L6 10.5v1.5h8v-1.5l-2-2.3V4M10 12v4.8',
  },
  {
    id: 'bookmark',
    label: 'Saved',
    d: 'M5.8 3.5h8.4a1 1 0 0 1 1 1v12.2L10 13.5l-5.2 3.2V4.5a1 1 0 0 1 1-1z',
  },
  {
    id: 'comment',
    label: 'Comment',
    d: 'M4.5 4h11A1.5 1.5 0 0 1 17 5.5v6a1.5 1.5 0 0 1-1.5 1.5H8.8L5.2 16v-3H4.5A1.5 1.5 0 0 1 3 11.5v-6A1.5 1.5 0 0 1 4.5 4z',
  },
  {
    id: 'bell',
    label: 'Notify',
    d: 'M14.5 12.5V8.8a4.5 4.5 0 1 0-9 0v3.7L4 14.5h12l-1.5-2zM8.5 16.5a1.7 1.7 0 0 0 3 0',
  },
  {
    id: 'flag',
    label: 'Flagged',
    d: 'M5 16.8V3.8M5 4.5h9.5l-1.8 3.2 1.8 3.3H5',
  },
  {
    id: 'link',
    label: 'Link',
    d: 'M8.2 13H6.5a3 3 0 0 1 0-6h1.7M11.8 7h1.7a3 3 0 0 1 0 6h-1.7M7.5 10h5',
  },
  // Row 4 — Craft, code & time
  {
    id: 'search',
    label: 'Inspect',
    d: 'M9.2 14.4a5.2 5.2 0 1 0 0-10.4 5.2 5.2 0 0 0 0 10.4zM13.2 13.2L16.5 16.5',
  },
  {
    id: 'code',
    label: 'Code',
    d: 'M6.5 7L3.5 10l3 3M13.5 7l3 3-3 3M11.2 5.5l-2.4 9',
  },
  {
    id: 'sliders',
    label: 'Tune',
    d: 'M4 6h12M4 10h12M4 14h12M7.5 4.5v3M12.5 8.5v3M8.5 12.5v3',
  },
  {
    id: 'layers',
    label: 'Design',
    d: 'M10 3.5L3.5 7 10 10.5 16.5 7 10 3.5zM3.5 10.5L10 14l6.5-3.5M3.5 13.8L10 17l6.5-3.2',
  },
  {
    id: 'compass',
    label: 'Explore',
    d: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM12.8 7.2l-1.5 4.1-4.1 1.5 1.5-4.1 4.1-1.5z',
  },
  {
    id: 'sun',
    label: 'Light',
    d: 'M10 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM10 3v1.6M10 15.4V17M3 10h1.6M15.4 10H17M5.1 5.1l1.1 1.1M13.8 13.8l1.1 1.1M14.9 5.1l-1.1 1.1M6.2 13.8l-1.1 1.1',
  },
  {
    id: 'moon',
    label: 'Night',
    d: 'M15.4 12.6A5.8 5.8 0 0 1 7.4 4.6a5.8 5.8 0 1 0 8 8z',
  },
];

export const GLYPH_MAP = new Map<string, GlyphDef>(GLYPH_DEFS.map((g) => [g.id, g]));

export function GlyphSvg({ def, size = 18 }: { def: GlyphDef; size?: number }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={def.d} />
      {def.dots?.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="0.95" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
