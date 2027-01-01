import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';

export const PALETTE = {
  ink: '#171717',
  inkSoft: '#22211F',
  inkCard: '#1F1E1C',
  milk: '#FAF9F6',
  milkCard: '#F2EFE9',
  milkSubtle: '#EAE6DE',
  butter: '#FFE58F',
  pistachio: '#E5F5BC',
  peach: '#FFD9BD',
  bubblegum: '#FFC9D8',
  periwinkle: '#B8B8FF',
  tangerine: '#FF784F',
  sky: '#AFE4FF',
  sage: '#C9DCD1',
} as const;

export const TEN_MATERIALS = [
  { name: 'Ink', hex: '#171717', darkText: false },
  { name: 'Milk', hex: '#FAF9F6', darkText: true },
  { name: 'Butter', hex: '#FFE58F', darkText: true },
  { name: 'Pistachio', hex: '#E5F5BC', darkText: true },
  { name: 'Peach', hex: '#FFD9BD', darkText: true },
  { name: 'Bubblegum', hex: '#FFC9D8', darkText: true },
  { name: 'Periwinkle', hex: '#B8B8FF', darkText: true },
  { name: 'Tangerine', hex: '#FF784F', darkText: true },
  { name: 'Sky', hex: '#AFE4FF', darkText: true },
  { name: 'Sage', hex: '#C9DCD1', darkText: true },
] as const;

export const FONTS = {
  display: "'Bricolage Grotesque Variable', 'Bricolage Grotesque', system-ui, sans-serif",
  sans: "'DM Sans Variable', 'DM Sans', system-ui, sans-serif",
  mono: "'Cascadia Code', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace",
} as const;

export const SPRINGS = {
  snappy: { damping: 18, stiffness: 260, mass: 0.7 },
  bouncy: { damping: 12, stiffness: 210, mass: 0.8 },
  fluid: { damping: 20, stiffness: 150, mass: 0.9 },
  gentle: { damping: 22, stiffness: 110, mass: 1.0 },
} as const;

export type SfxKind = 'tap' | 'pop' | 'snap' | 'tick' | 'thud' | 'chime' | 'whoosh';

export const Sfx: React.FC<{
  kind: SfxKind;
  at: number;
  volume?: number;
}> = ({ kind, at, volume = 0.85 }) => {
  return (
    <Sequence from={Math.max(0, Math.round(at))} durationInFrames={36}>
      <Audio src={staticFile(`sfx/${kind}.wav`)} volume={volume} />
    </Sequence>
  );
};
