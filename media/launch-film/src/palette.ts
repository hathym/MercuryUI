/** Exact Mercury design tokens used by the film (mirrors packages/ui/src/tokens/tokens.css). */
export const INK = '#0B0B0E';
export const MILK = '#F6F6F9';
export const DARK_CANVAS = '#08080A';
export const DARK_SURFACE = '#16161B';
export const MINT = '#65EFBD';

export interface Material {
  id: string;
  name: string;
  hex: string;
  /** text colour token that pairs with this surface */
  on: string;
  /** contrast ratio of `on` over `hex` (WCAG 2.x) */
  ratio: string;
}

export const MATERIALS: readonly Material[] = [
  { id: 'ink', name: 'Ink', hex: '#0B0B0E', on: '#F6F6F9', ratio: '18.2' },
  { id: 'milk', name: 'Milk', hex: '#F6F6F9', on: '#0B0B0E', ratio: '18.2' },
  { id: 'butter', name: 'Butter', hex: '#FFE58F', on: '#0B0B0E', ratio: '16.4' },
  { id: 'pistachio', name: 'Pistachio', hex: '#E5F5BC', on: '#0B0B0E', ratio: '17.0' },
  { id: 'peach', name: 'Peach', hex: '#FFD9BD', on: '#0B0B0E', ratio: '15.6' },
  { id: 'bubblegum', name: 'Bubblegum', hex: '#FFC9D8', on: '#0B0B0E', ratio: '14.4' },
  { id: 'periwinkle', name: 'Periwinkle', hex: '#B8B8FF', on: '#0B0B0E', ratio: '11.5' },
  { id: 'tangerine', name: 'Tangerine', hex: '#FF784F', on: '#0B0B0E', ratio: '8.2' },
  { id: 'sky', name: 'Sky', hex: '#AFE4FF', on: '#0B0B0E', ratio: '14.6' },
  { id: 'sage', name: 'Sage', hex: '#C9DCD1', on: '#0B0B0E', ratio: '14.0' },
] as const;

export const mat = (id: string): Material => MATERIALS.find((m) => m.id === id) ?? MATERIALS[0];

/** Relative luminance / WCAG contrast, used to verify the ratios printed in the film. */
export function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  };
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
