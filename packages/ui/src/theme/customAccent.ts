const CUSTOM_ACCENT_VARS = [
  '--mx-color-accent',
  '--mx-color-accent-hover',
  '--mx-color-accent-contrast',
] as const;

export const SAFE_ACCENT_COLOR_SOURCE =
  '^(#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|rgba?\\(\\s*[\\d.]+\\s*,\\s*[\\d.]+\\s*,\\s*[\\d.]+(?:\\s*,\\s*[\\d.]+)?\\s*\\)|hsla?\\(\\s*[\\d.]+\\s*,\\s*[\\d.]+%\\s*,\\s*[\\d.]+%(?:\\s*,\\s*[\\d.]+)?\\s*\\)|oklch\\(\\s*[\\d.]+%?\\s+[\\d.]+\\s+[\\d.]+(?:\\s*\\/\\s*[\\d.]+%?)?\\s*\\))$';

const SAFE_ACCENT_COLOR = new RegExp(SAFE_ACCENT_COLOR_SOURCE);

export function isSafeAccentColor(color: string): boolean {
  return SAFE_ACCENT_COLOR.test(color.trim());
}

function parseRgb(color: string): [number, number, number] | null {
  const raw = color.trim();
  const hex = raw.startsWith('#') ? raw.slice(1) : raw;
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16),
    ];
  }
  if (/^[0-9a-fA-F]{6}$/.test(hex) || /^[0-9a-fA-F]{8}$/.test(hex)) {
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  }
  const rgb = raw.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return null;
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(rgb: [number, number, number]): number {
  return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
}

export function contrastOnAccent(color: string): string {
  const rgb = parseRgb(color);
  if (!rgb) return '#071A15';
  return relativeLuminance(rgb) > 0.42 ? '#071A15' : '#F6F6F9';
}

export function applyCustomAccentTokens(root: HTMLElement, color: string | null): void {
  if (!color || !isSafeAccentColor(color)) {
    for (const token of CUSTOM_ACCENT_VARS) root.style.removeProperty(token);
    return;
  }
  const safe = color.trim();
  root.style.setProperty('--mx-color-accent', safe);
  root.style.setProperty('--mx-color-accent-hover', `color-mix(in srgb, ${safe} 84%, #0B0B0E)`);
  root.style.setProperty('--mx-color-accent-contrast', contrastOnAccent(safe));
}

export const CUSTOM_ACCENT_INIT_SNIPPET =
  `function mxAccent(c){var h=String(c||'').trim(),m=h.charAt(0)==='#'?h.slice(1):h,r,g,b,rgb;if(/^[0-9a-fA-F]{3}$/.test(m)){r=parseInt(m[0]+m[0],16);g=parseInt(m[1]+m[1],16);b=parseInt(m[2]+m[2],16);}else if(/^[0-9a-fA-F]{6}$/.test(m)||/^[0-9a-fA-F]{8}$/.test(m)){r=parseInt(m.slice(0,2),16);g=parseInt(m.slice(2,4),16);b=parseInt(m.slice(4,6),16);}else if((rgb=h.match(/^rgba?\\(\\s*([\\d.]+)\\s*,\\s*([\\d.]+)\\s*,\\s*([\\d.]+)/i))){r=Number(rgb[1]);g=Number(rgb[2]);b=Number(rgb[3]);}else{return '#071A15';}function ch(v){v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4);}var L=0.2126*ch(r)+0.7152*ch(g)+0.0722*ch(b);return L>0.42?'#071A15':'#F6F6F9';}`;
