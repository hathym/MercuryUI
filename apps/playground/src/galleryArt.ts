import type { GalleryImage } from '@mercuryui/ui';

function art(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Offline-safe editorial SVG artworks tuned for Mercury's dark charcoal palette.
 * Zero external network dependencies, crisp at any DPR, instant PWA loading.
 */
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'horizon',
    title: 'Blue Hour',
    caption: 'Calm atmosphere · 01',
    alt: 'Minimal blue hour horizon with glowing orb over layered dusk hills',
    aspect: '4 / 5',
    src: art(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0b1220"/>
          <stop offset="55%" stop-color="#1e3a5f"/>
          <stop offset="100%" stop-color="#60a5fa"/>
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="48%" r="28%">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95"/>
          <stop offset="45%" stop-color="#7dd3fc" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#sky)"/>
      <circle cx="400" cy="480" r="240" fill="url(#sun)"/>
      <circle cx="400" cy="480" r="76" fill="#e0f2fe" opacity="0.9"/>
      <path d="M0 640 Q220 560 440 620 T800 590 V1000 H0 Z" fill="#132238"/>
      <path d="M0 740 Q260 670 500 730 T800 710 V1000 H0 Z" fill="#0d1726"/>
      <path d="M0 845 Q300 800 560 850 T800 830 V1000 H0 Z" fill="#080d14"/>
    </svg>`),
  },
  {
    id: 'obsidian',
    title: 'Obsidian Dune',
    caption: 'Warm amber study · 02',
    alt: 'Dark sand dunes lit by a warm amber sunset rim',
    aspect: '1 / 1',
    src: art(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1c1412"/>
          <stop offset="60%" stop-color="#45271a"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
        <linearGradient id="d1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d97706" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#1c120d"/>
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#bg)"/>
      <circle cx="590" cy="210" r="88" fill="#fde68a" opacity="0.82"/>
      <path d="M-40 480 Q240 310 470 430 T860 390 V820 H-40 Z" fill="url(#d1)"/>
      <path d="M-40 590 Q260 440 560 560 T860 510 V820 H-40 Z" fill="#1d130e"/>
      <path d="M-40 690 Q320 600 620 690 T860 660 V820 H-40 Z" fill="#0d0907"/>
    </svg>`),
  },
  {
    id: 'mint',
    title: 'Glacier Mist',
    caption: 'Cool refraction · 03',
    alt: 'Soft mint-green layered arcs inspired by liquid glass',
    aspect: '3 / 4',
    src: art(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
      <defs>
        <linearGradient id="mbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#071a18"/>
          <stop offset="100%" stop-color="#115e59"/>
        </linearGradient>
        <radialGradient id="mglow" cx="35%" cy="40%" r="55%">
          <stop offset="0%" stop-color="#6ee7b7" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#0f766e" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#mbg)"/>
      <rect width="800" height="1000" fill="url(#mglow)"/>
      <circle cx="290" cy="410" r="210" fill="#a7f3d0" opacity="0.22"/>
      <circle cx="520" cy="590" r="280" fill="#042f2e" opacity="0.65"/>
      <circle cx="400" cy="520" r="140" fill="#6ee7b7" opacity="0.32"/>
      <path d="M0 780 C240 680 560 880 800 720 V1000 H0 Z" fill="#04211f" opacity="0.85"/>
    </svg>`),
  },
  {
    id: 'iris',
    title: 'Violet Tide',
    caption: 'Soft radial light · 04',
    alt: 'Luminous iris and lavender overlapping spheres on deep charcoal',
    aspect: '4 / 3',
    src: art(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 720">
      <defs>
        <linearGradient id="vbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#120c1f"/>
          <stop offset="100%" stop-color="#2e1065"/>
        </linearGradient>
        <radialGradient id="v1" cx="40%" cy="45%" r="45%">
          <stop offset="0%" stop-color="#c4b5fd" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#7c3aed" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="v2" cx="68%" cy="58%" r="40%">
          <stop offset="0%" stop-color="#f472b6" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#7c3aed" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="960" height="720" fill="url(#vbg)"/>
      <rect width="960" height="720" fill="url(#v1)"/>
      <rect width="960" height="720" fill="url(#v2)"/>
      <circle cx="480" cy="360" r="170" fill="none" stroke="#e9d5ff" stroke-opacity="0.28" stroke-width="2"/>
      <circle cx="480" cy="360" r="240" fill="none" stroke="#e9d5ff" stroke-opacity="0.14" stroke-width="1.5"/>
    </svg>`),
  },
  {
    id: 'mercury',
    title: 'Silver Drop',
    caption: 'Surface tension · 05',
    alt: 'Minimal metallic mercury sphere suspended on dark matte canvas',
    aspect: '5 / 6',
    src: art(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 960">
      <defs>
        <radialGradient id="mb" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="100%" stop-color="#09090b"/>
        </radialGradient>
        <radialGradient id="drop" cx="38%" cy="32%" r="62%">
          <stop offset="0%" stop-color="#fafafa"/>
          <stop offset="35%" stop-color="#a1a1aa"/>
          <stop offset="78%" stop-color="#27272a"/>
          <stop offset="100%" stop-color="#09090b"/>
        </radialGradient>
      </defs>
      <rect width="800" height="960" fill="url(#mb)"/>
      <ellipse cx="400" cy="690" rx="170" ry="26" fill="#000" opacity="0.65"/>
      <circle cx="400" cy="460" r="185" fill="url(#drop)"/>
    </svg>`),
  },
  {
    id: 'coral',
    title: 'Solar Flare',
    caption: 'Afterglow gradient · 06',
    alt: 'Warm coral and crimson sunset arc over calm silhouette sea',
    aspect: '1 / 1',
    src: art(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
      <defs>
        <linearGradient id="cbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#190c10"/>
          <stop offset="52%" stop-color="#7f1d1d"/>
          <stop offset="100%" stop-color="#fb7185"/>
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#cbg)"/>
      <circle cx="400" cy="460" r="170" fill="#fecdd3" opacity="0.88"/>
      <rect y="460" width="800" height="340" fill="#180a0e" opacity="0.82"/>
      <rect x="220" y="486" width="360" height="5" rx="2.5" fill="#fda4af" opacity="0.65"/>
      <rect x="280" y="512" width="240" height="4" rx="2" fill="#fda4af" opacity="0.4"/>
      <rect x="330" y="536" width="140" height="3" rx="1.5" fill="#fda4af" opacity="0.24"/>
    </svg>`),
  },
];
