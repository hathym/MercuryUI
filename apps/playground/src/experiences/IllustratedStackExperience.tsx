import * as React from 'react';
import {
  CardStack,
  PeelCard,
  StickerBadge,
  type CardStackItem,
  type ExpressiveMaterial,
} from '@mercuryui/ui';
import styles from './Experiences.module.css';

interface IllustratedDeckCard {
  id: string;
  number: string;
  title: string;
  body: string;
  material: ExpressiveMaterial;
  hex: string;
  principle: string;
  springSpec: string;
  illustration: React.ReactNode;
}

const DECK_CARDS: IllustratedDeckCard[] = [
  {
    id: 'mass',
    number: '01 / 06',
    title: 'Weight & Recoil',
    body: 'Every tap compresses like soft rubber and rebounds with honest physical inertia.',
    material: 'butter',
    hex: '#FFE58F',
    principle: 'Squash-and-stretch press feedback',
    springSpec: 'response 0.24s · ζ 0.62',
    illustration: (
      <svg viewBox="0 0 260 200" width="240" height="184" aria-hidden="true">
        <ellipse cx="130" cy="170" rx="74" ry="13" fill="#171717" fillOpacity="0.14" />
        <path
          d="M 48 156 Q 130 98 212 156"
          fill="none"
          stroke="#171717"
          strokeWidth="3.5"
          strokeDasharray="6 9"
          strokeLinecap="round"
        />
        <circle cx="130" cy="82" r="52" fill="#FF784F" />
        <path
          d="M 96 68 Q 112 48 136 52"
          fill="none"
          stroke="#FAF9F6"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="198" cy="54" r="18" fill="#171717" />
        <circle cx="62" cy="96" r="11" fill="#FAF9F6" />
      </svg>
    ),
  },
  {
    id: 'tension',
    number: '02 / 06',
    title: 'Rubber & Tension',
    body: 'Pulling past a boundary stretches cleanly instead of slamming into a dead wall.',
    material: 'periwinkle',
    hex: '#B8B8FF',
    principle: 'Asymptotic rubber-band resistance',
    springSpec: 'response 0.34s · ζ 0.58',
    illustration: (
      <svg viewBox="0 0 260 200" width="240" height="184" aria-hidden="true">
        <rect x="26" y="76" width="208" height="48" rx="24" fill="#171717" />
        <path
          d="M 48 100 C 90 100, 102 44, 146 44 C 186 44, 186 156, 214 100"
          fill="none"
          stroke="#E5F5BC"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <circle cx="52" cy="100" r="18" fill="#FFE58F" />
        <circle cx="208" cy="100" r="18" fill="#FF784F" />
      </svg>
    ),
  },
  {
    id: 'botanical',
    number: '03 / 06',
    title: 'Soft Silhouettes',
    body: 'Generous organic corners and circular touch targets made for thumbs first.',
    material: 'pistachio',
    hex: '#E5F5BC',
    principle: '48px+ oversized tactile silhouettes',
    springSpec: 'radius 28–42px · pill controls',
    illustration: (
      <svg viewBox="0 0 260 200" width="240" height="184" aria-hidden="true">
        <circle cx="176" cy="64" r="40" fill="#FFD9BD" />
        <path
          d="M 122 174 C 122 104, 62 110, 56 54 C 110 48, 128 90, 128 174 Z"
          fill="#171717"
        />
        <path
          d="M 128 174 C 132 112, 184 114, 206 78 C 194 134, 152 146, 134 174 Z"
          fill="#171717"
        />
        <circle cx="88" cy="138" r="16" fill="#FF784F" />
      </svg>
    ),
  },
  {
    id: 'rhythm',
    number: '04 / 06',
    title: 'Kinetic Rhythm',
    body: 'Interrupted gestures inherit velocity without snapping or fighting your hand.',
    material: 'bubblegum',
    hex: '#FFC9D8',
    principle: 'Velocity-preserving analytical springs',
    springSpec: '60 / 120 / 240 Hz invariant',
    illustration: (
      <svg viewBox="0 0 260 200" width="240" height="184" aria-hidden="true">
        <circle cx="96" cy="104" r="56" fill="#AFE4FF" />
        <circle cx="158" cy="96" r="48" fill="#171717" />
        <circle cx="158" cy="96" r="18" fill="#FFE58F" />
        <path
          d="M 42 52 Q 86 24 128 48"
          fill="none"
          stroke="#171717"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 136 164 Q 180 182 220 150"
          fill="none"
          stroke="#171717"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'material',
    number: '05 / 06',
    title: 'Color as Space',
    body: 'Warm pastels and bold ink compose the layout directly, eliminating noisy borders.',
    material: 'tangerine',
    hex: '#FF784F',
    principle: 'Borderless surface color-blocking',
    springSpec: 'WCAG AA+ Ink-on-Color (>= 6:1)',
    illustration: (
      <svg viewBox="0 0 260 200" width="240" height="184" aria-hidden="true">
        <rect x="44" y="102" width="172" height="58" rx="29" fill="#171717" />
        <rect x="64" y="54" width="132" height="54" rx="27" fill="#FAF9F6" />
        <circle cx="130" cy="48" r="24" fill="#FFE58F" />
        <circle cx="88" cy="131" r="12" fill="#E5F5BC" />
        <circle cx="172" cy="131" r="12" fill="#B8B8FF" />
      </svg>
    ),
  },
  {
    id: 'calm',
    number: '06 / 06',
    title: 'Alive at Rest',
    body: 'Zero distracting ambient loops. The craft wakes up the instant you reach for it.',
    material: 'sky',
    hex: '#AFE4FF',
    principle: 'Purposeful, interruptible motion',
    springSpec: 'Full prefers-reduced-motion support',
    illustration: (
      <svg viewBox="0 0 260 200" width="240" height="184" aria-hidden="true">
        <line x1="34" y1="158" x2="226" y2="158" stroke="#171717" strokeWidth="4" strokeLinecap="round" />
        <rect x="74" y="118" width="112" height="36" rx="18" fill="#C9DCD1" stroke="#171717" strokeWidth="3.5" />
        <rect x="92" y="80" width="76" height="34" rx="17" fill="#FFE58F" stroke="#171717" strokeWidth="3.5" />
        <circle cx="130" cy="54" r="20" fill="#171717" />
      </svg>
    ),
  },
];

/**
 * Flagship Experience 02:
 * Colorful Stack of Swipeable Illustrated Cards with live kept-sticker tray & peel recipe.
 */
export function IllustratedStackExperience() {
  const [kept, setKept] = React.useState<IllustratedDeckCard[]>([]);
  const [activeIdx, setActiveIdx] = React.useState(0);

  const currentCard = DECK_CARDS[Math.min(activeIdx, DECK_CARDS.length - 1)];

  const stackItems: CardStackItem[] = React.useMemo(
    () =>
      DECK_CARDS.map((card) => ({
        id: card.id,
        title: card.title,
        render: () => (
          <article
            className={styles.artCard}
            style={{
              background: `var(--mx-palette-${card.material})`,
              color: 'var(--mx-palette-ink)',
            }}
          >
            <div className={styles.artCardTop}>
              <span className={styles.artCardIndex}>{card.number}</span>
              <span style={{ fontFamily: 'var(--mx-font-mono)', fontSize: 12, fontWeight: 700, opacity: 0.7 }}>
                {card.hex}
              </span>
            </div>

            <div className={styles.artCardCanvas}>{card.illustration}</div>

            <div className={styles.artCardBottom}>
              <h3 className={styles.artCardTitle}>{card.title}</h3>
              <p className={styles.artCardBody}>{card.body}</p>
            </div>
          </article>
        ),
      })),
    [],
  );

  return (
    <section id="exp-card-stack" className={styles.exhibit} aria-labelledby="heading-card-stack">
      <div className={styles.exhibitHead}>
        <div>
          <div className={styles.exhibitKicker}>
            <span className={styles.exhibitNum}>02</span>
            <span>Card Stack</span>
          </div>
          <h2 id="heading-card-stack" className={styles.exhibitTitle}>
            Drag, tilt, and fling.
          </h2>
        </div>
        <p className={styles.exhibitSub}>
          Each card tilts around where your finger catches it and launches with real release
          velocity. Swipe right to stamp a principle into your studio tray, or use arrow keys.
        </p>
      </div>

      <div className={styles.deckLayout}>
        <CardStack
          cards={stackItems}
          keepLabel="Keep"
          passLabel="Next"
          onSwipe={(item, dir) => {
            setActiveIdx((i) => i + 1);
            if (dir === 'right') {
              const found = DECK_CARDS.find((c) => c.id === item.id);
              if (found) {
                setKept((prev) => (prev.some((k) => k.id === found.id) ? prev : [...prev, found]));
              }
            }
          }}
          onReset={() => setActiveIdx(0)}
        />

        <div className={styles.deckSidebar}>
          <PeelCard
            frontMaterial="peach"
            backMaterial="ink"
            peelLabel="Peel spec ↗"
            closeLabel="Fold back ↙"
            front={
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 13, fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', opacity: 0.7 }}>
                    On Top Now
                  </span>
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 999,
                      background: currentCard.hex,
                      border: '2px solid #171717',
                    }}
                    aria-hidden="true"
                  />
                </div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 28, fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.05 }}>
                    {currentCard.title}
                  </div>
                  <p style={{ margin: '8px 0 0', fontSize: 14.5, opacity: 0.82 }}>
                    {currentCard.principle}
                  </p>
                </div>
              </>
            }
            back={
              <>
                <div style={{ fontFamily: 'var(--mx-font-mono)', fontSize: 12, color: 'var(--mx-palette-butter)' }}>
                  STUDIO PHYSICS SPEC
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--mx-font-display)', fontSize: 22, fontWeight: 750 }}>
                    {currentCard.springSpec}
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: 13.5, opacity: 0.78 }}>
                    Grab near an edge for more tilt. Pause before releasing to stop the fling.
                  </p>
                </div>
              </>
            }
          />

          <div className={styles.keptTray}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <span style={{ fontFamily: 'var(--mx-font-display)', fontSize: 18, fontWeight: 750 }}>
                Kept Collection ({kept.length})
              </span>
              {kept.length > 0 && (
                <button
                  type="button"
                  onClick={() => setKept([])}
                  style={{
                    appearance: 'none',
                    border: 0,
                    background: 'oklch(1 0 0 / 0.14)',
                    color: 'var(--mx-palette-milk)',
                    borderRadius: 999,
                    padding: '6px 12px',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Clear tray
                </button>
              )}
            </div>

            {kept.length === 0 ? (
              <p style={{ margin: 0, fontSize: 14, opacity: 0.68 }}>
                Swipe right or press <strong>Keep</strong> to collect cards here as stickers.
              </p>
            ) : (
              <div className={styles.keptGrid}>
                {kept.map((card, i) => (
                  <StickerBadge
                    key={card.id}
                    material={card.material}
                    rotate={i % 2 === 0 ? -2.5 : 2.5}
                    shape={i % 3 === 0 ? 'ticket' : 'pill'}
                  >
                    {card.title}
                  </StickerBadge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
