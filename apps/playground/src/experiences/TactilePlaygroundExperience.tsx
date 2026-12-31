import * as React from 'react';
import {
  AnimatedNumber,
  ElasticAccordion,
  ElasticSwitch,
  KineticType,
  LiquidRange,
  MorphingFab,
  OrbitMenu,
  SegmentedGauge,
  StickerBadge,
  useTheme,
  type ExpressiveMaterial,
} from '@mercuryui/ui';
import styles from './Experiences.module.css';

const WORDS = ['TOUCH', 'SPRING', 'MERCURY', 'PLAY'];
const SWATCHES: Array<{ id: ExpressiveMaterial; name: string; hex: string }> = [
  { id: 'tangerine', name: 'Tangerine', hex: '#FF784F' },
  { id: 'butter', name: 'Butter', hex: '#FFE58F' },
  { id: 'pistachio', name: 'Pistachio', hex: '#E5F5BC' },
  { id: 'periwinkle', name: 'Periwinkle', hex: '#B8B8FF' },
  { id: 'bubblegum', name: 'Bubblegum', hex: '#FFC9D8' },
  { id: 'sky', name: 'Sky', hex: '#AFE4FF' },
];

function playSoftClick(enabled: boolean, pitch = 440) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.45, ctx.currentTime + 0.055);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.065);
    window.setTimeout(() => void ctx.close(), 120);
  } catch {
    // Ignore audio context restrictions.
  }
}

/**
 * Flagship Experience 03:
 * Expressive Touch-Responsive Control Playground ("The Tactile Studio").
 */
export function TactilePlaygroundExperience() {
  const { sound: soundOn, setSound: setSoundOn } = useTheme();
  const [squish, setSquish] = React.useState(68);
  const [roundness, setRoundness] = React.useState(52);
  const [tempo, setTempo] = React.useState(128);
  const [taps, setTaps] = React.useState(12);
  const [wordIdx, setWordIdx] = React.useState(0);
  const [blobColor, setBlobColor] = React.useState<ExpressiveMaterial>('tangerine');
  const [playfulTilt, setPlayfulTilt] = React.useState(true);
  const [stamps, setStamps] = React.useState<Array<{ id: string; label: string; mat: ExpressiveMaterial }>>([
    { id: 'init-1', label: 'Soft Mass', mat: 'butter' },
    { id: 'init-2', label: 'Bounce', mat: 'pistachio' },
  ]);

  const addStamp = (label: string, mat: ExpressiveMaterial) => {
    playSoftClick(soundOn, 520);
    setStamps((prev) => [...prev.slice(-5), { id: `${Date.now()}-${Math.random()}`, label, mat }]);
  };

  // Blob border-radius responds live to both sliders
  const rA = Math.round(28 + roundness * 0.46);
  const rB = Math.round(72 - roundness * 0.34);
  const rC = Math.round(36 + squish * 0.38);
  const rD = Math.round(64 - squish * 0.28);
  const blobScaleX = 0.88 + (squish / 100) * 0.44;
  const blobScaleY = 1.12 - (squish / 100) * 0.28;

  return (
    <section id="exp-tactile-studio" className={styles.exhibit} aria-labelledby="heading-tactile-studio">
      <div className={styles.exhibitHead}>
        <div>
          <div className={styles.exhibitKicker}>
            <span className={styles.exhibitNum}>03</span>
            <span>The Tactile Studio · Physical Controls</span>
          </div>
          <h2 id="heading-tactile-studio" className={styles.exhibitTitle}>
            Controls with mass, stretch &amp; bounce.
          </h2>
        </div>
        <p className={styles.exhibitSub}>
          Overdrag sliders past 100% to feel rubber-band tension, scrub the radial dial, unfurl
          the orbital menu, or glide across the variable-font typography.
        </p>
      </div>

      {/* Row 1: Living Kinetic Sculpture + Scrubbable SegmentedGauge */}
      <div className={styles.studioGrid}>
        <div
          className={styles.studioTile}
          style={{ background: 'var(--mx-palette-pistachio)', color: 'var(--mx-palette-ink)' }}
        >
          <div className={styles.studioTileHead}>
            <div>
              <h3 className={styles.studioTileTitle}>LiquidRange</h3>
              <p className={styles.studioTileCaption}>
                Drag past the ends to stretch the capsule. Tap the sculpture to cycle kinetic type.
              </p>
            </div>
            <StickerBadge material="ink" rotate={playfulTilt ? -3 : 0}>
              {tempo} BPM
            </StickerBadge>
          </div>

          <div className={styles.sculptureStage}>
            <button
              type="button"
              className={styles.livingBlob}
              aria-label={`Cycle kinetic word, currently ${WORDS[wordIdx]}`}
              onClick={() => {
                playSoftClick(soundOn, 390);
                setWordIdx((i) => (i + 1) % WORDS.length);
              }}
              style={{
                background: `var(--mx-palette-${blobColor})`,
                color: 'var(--mx-palette-ink)',
                borderRadius: `${rA}% ${rB}% ${rC}% ${rD}% / ${rC}% ${rA}% ${rD}% ${rB}%`,
                transform: `scale(${blobScaleX.toFixed(3)}, ${blobScaleY.toFixed(3)}) rotate(${playfulTilt ? ((roundness - 50) * 0.25).toFixed(1) : 0}deg)`,
              }}
            >
              Tap me
            </button>

            <KineticType text={WORDS[wordIdx]} size="clamp(44px, 6.2vw, 72px)" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <LiquidRange
              label="Squish Factor"
              value={squish}
              onValueChange={setSquish}
              formatValue={(v) => `${v}%`}
              fillColor="var(--mx-palette-tangerine)"
              trackColor="oklch(0.14 0.01 80 / 0.1)"
            />
            <LiquidRange
              label="Organic Contour"
              value={roundness}
              onValueChange={setRoundness}
              formatValue={(v) => `${v}°`}
              fillColor="var(--mx-palette-butter)"
              trackColor="oklch(0.14 0.01 80 / 0.1)"
            />
          </div>
        </div>

        {/* Radial Scrubbable Dial in Ink */}
        <div
          className={styles.studioTile}
          style={{
            background: 'var(--mx-surface-ink-card, var(--mx-palette-ink))',
            color: 'var(--mx-palette-milk)',
            alignItems: 'center',
          }}
        >
          <div className={styles.studioTileHead} style={{ width: '100%' }}>
            <div>
              <h3 className={styles.studioTileTitle}>SegmentedGauge</h3>
              <p className={styles.studioTileCaption}>Scrub the arc or tap arrow keys</p>
            </div>
            <StickerBadge material="butter" rotate={playfulTilt ? 4 : 0}>
              Dial
            </StickerBadge>
          </div>

          <SegmentedGauge
            value={tempo}
            onValueChange={(v) => {
              if (Math.abs(v - tempo) >= 4) playSoftClick(soundOn, 320 + v * 2);
              setTempo(v);
            }}
            min={40}
            max={240}
            segments={26}
            label="Tempo"
            activeColor="var(--mx-palette-tangerine)"
            size={232}
          />

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[60, 128, 174, 210].map((preset) => (
              <StickerBadge
                key={preset}
                material={tempo === preset ? 'butter' : 'periwinkle'}
                onClick={() => {
                  playSoftClick(soundOn, 480);
                  setTempo(preset);
                }}
              >
                {preset}
              </StickerBadge>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Squash Buttons & Elastic Switches | OrbitMenu & MorphingFab | ElasticAccordion */}
      <div className={styles.studioSubGrid}>
        {/* Squash & Elastic Switches */}
        <div
          className={styles.studioTile}
          style={{ background: 'var(--mx-palette-peach)', color: 'var(--mx-palette-ink)' }}
        >
          <div>
            <h3 className={styles.studioTileTitle}>Squash &amp; Stretch</h3>
            <p className={styles.studioTileCaption}>
              Hold a button or pull a switch to feel its elasticity.
            </p>
          </div>

          <div className={styles.squashPad}>
            <button
              type="button"
              className={styles.squashBtn}
              onClick={() => {
                playSoftClick(soundOn, 500);
                setTaps((n) => n + 1);
              }}
            >
              <span>Squish</span>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'var(--mx-palette-butter)',
                  color: 'var(--mx-palette-ink)',
                  fontSize: 14,
                }}
              >
                <AnimatedNumber value={taps} />
              </span>
            </button>
            <button
              type="button"
              className={styles.squashBtn}
              data-circle=""
              data-alt=""
              aria-label="Reset squish counter"
              title="Reset counter"
              onClick={() => {
                playSoftClick(soundOn, 300);
                setTaps(0);
              }}
            >
              ↺
            </button>
          </div>

          <div className={styles.switchStack}>
            <div className={styles.switchRow}>
              <div>
                <div style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 700, fontSize: 15 }}>
                  Acoustic Clicks
                </div>
                <div style={{ fontSize: 12.5, opacity: 0.72 }}>Subtle tactile audio ticks</div>
              </div>
              <ElasticSwitch
                checked={soundOn}
                onCheckedChange={(v) => {
                  setSoundOn(v);
                  if (v) playSoftClick(true, 620);
                }}
                aria-label="Acoustic clicks"
              />
            </div>

            <div className={styles.switchRow}>
              <div>
                <div style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 700, fontSize: 15 }}>
                  Playful Tilt
                </div>
                <div style={{ fontSize: 12.5, opacity: 0.72 }}>Organic sticker asymmetry</div>
              </div>
              <ElasticSwitch
                checked={playfulTilt}
                onCheckedChange={(v) => {
                  playSoftClick(soundOn, 460);
                  setPlayfulTilt(v);
                }}
                aria-label="Playful tilt"
              />
            </div>
          </div>
        </div>

        {/* OrbitMenu & MorphingFab */}
        <div
          className={styles.studioTile}
          style={{ background: 'var(--mx-palette-sky)', color: 'var(--mx-palette-ink)', alignItems: 'center' }}
        >
          <div style={{ width: '100%' }}>
            <h3 className={styles.studioTileTitle}>OrbitMenu &amp; MorphFab</h3>
            <p className={styles.studioTileCaption}>
              Unfold radial actions to stamp live stickers, or morph the surface below.
            </p>
          </div>

          <OrbitMenu
            label="Open sticker orbit menu"
            items={[
              {
                id: 'star',
                label: 'Star',
                icon: (
                  <svg viewBox="0 0 18 18" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M9 2l2.1 4.4 4.9.7-3.5 3.4.8 4.8L9 13l-4.3 2.3.8-4.8L2 7.1l4.9-.7z" />
                  </svg>
                ),
                material: 'butter',
                onSelect: () => addStamp('Star', 'butter'),
              },
              {
                id: 'spark',
                label: 'Spark',
                icon: (
                  <svg viewBox="0 0 18 18" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M9 1.5L11 7l5.5 2L11 11l-2 5.5L7 11 1.5 9 7 7z" />
                  </svg>
                ),
                material: 'pistachio',
                onSelect: () => addStamp('Spark', 'pistachio'),
              },
              {
                id: 'heart',
                label: 'Love',
                icon: (
                  <svg viewBox="0 0 18 18" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M9 15.2l-5.4-5.1A3.6 3.6 0 0 1 8.8 5l.2.2.2-.2a3.6 3.6 0 0 1 5.2 5.1z" />
                  </svg>
                ),
                material: 'bubblegum',
                onSelect: () => addStamp('Love', 'bubblegum'),
              },
              {
                id: 'wave',
                label: 'Wave',
                icon: (
                  <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M2 9c2-3 4-3 6 0s4 3 6 0 2-1.5 2-1.5" />
                  </svg>
                ),
                material: 'periwinkle',
                onSelect: () => addStamp('Wave', 'periwinkle'),
              },
              {
                id: 'sun',
                label: 'Sun',
                icon: (
                  <svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="9" cy="9" r="3.2" fill="currentColor" stroke="none" />
                    <path d="M9 2v1.8M9 14.2V16M2 9h1.8M14.2 9H16M4 4l1.3 1.3M12.7 12.7L14 14M14 4l-1.3 1.3M5.3 12.7L4 14" />
                  </svg>
                ),
                material: 'peach',
                onSelect: () => addStamp('Sun', 'peach'),
              },
            ]}
          />

          <div className={styles.stampBoard} aria-live="polite">
            {stamps.map((s, idx) => (
              <StickerBadge key={s.id} material={s.mat} rotate={playfulTilt ? (idx % 2 === 0 ? -3 : 3) : 0}>
                {s.label}
              </StickerBadge>
            ))}
          </div>

          <MorphingFab label="Tint Sculpture" material="ink">
            {(close) => (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {SWATCHES.map((sw) => (
                  <StickerBadge
                    key={sw.id}
                    material={sw.id}
                    onClick={() => {
                      playSoftClick(soundOn, 540);
                      setBlobColor(sw.id);
                      close();
                    }}
                  >
                    {sw.name}
                  </StickerBadge>
                ))}
              </div>
            )}
          </MorphingFab>
        </div>

        {/* Borderless ElasticAccordion */}
        <div
          className={styles.studioTile}
          style={{ background: 'var(--mx-color-surface-subtle)', color: 'var(--mx-color-text)' }}
        >
          <div>
            <h3 className={styles.studioTileTitle}>ElasticAccordion</h3>
            <p className={styles.studioTileCaption}>
              Borderless color-blocked drawers that unfold with spring ease.
            </p>
          </div>

          <ElasticAccordion
            defaultOpenId="touch"
            items={[
              {
                id: 'touch',
                title: 'Fingers first',
                material: 'butter',
                content:
                  'Every interactive target sits at 48–60px with forgiving hit zones, circular handles, and immediate physical compression.',
              },
              {
                id: 'color',
                title: 'Color as material',
                material: 'bubblegum',
                content:
                  'Whole blocks of Butter, Pistachio, Peach, Periwinkle, and Ink compose hierarchy without relying on gray card borders.',
              },
              {
                id: 'adapt',
                title: 'Configurable voice',
                material: 'sage',
                content:
                  'Switch between Essential, Expressive, and Experimental modes globally or per component.',
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
