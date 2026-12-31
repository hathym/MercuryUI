import * as React from 'react';
import {
  Button,
  Checkbox,
  DraggableColorMixer,
  ElasticBottomNavigation,
  ElasticNumberPad,
  ExpressionScope,
  InteractiveRadialDial,
  KineticCalendar,
  LiquidProgress,
  MagneticSegmentedControl,
  MorphingCheckbox,
  MorphingNotification,
  PullToReveal,
  RollingTimePicker,
  Slider,
  StickerReactions,
  StretchableButton,
  SwipeableCardWallet,
  Switch,
  useTheme,
  type ExpressionLevel,
} from '@mercuryui/ui';
import { DemoUsage } from '../sections/DemoUsage';
import styles from './Experiences.module.css';

function NavDotIcon({ kind }: { kind: 'grid' | 'play' | 'box' }) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === 'grid' && (
        <>
          <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1.2" />
          <rect x="9" y="2.5" width="4.5" height="4.5" rx="1.2" />
          <rect x="2.5" y="9" width="4.5" height="4.5" rx="1.2" />
          <rect x="9" y="9" width="4.5" height="4.5" rx="1.2" />
        </>
      )}
      {kind === 'play' && <path d="M5 3.5l7.5 4.5L5 12.5z" fill="currentColor" stroke="none" />}
      {kind === 'box' && <path d="M2.5 5.5L8 2.5l5.5 3v5L8 13.5l-5.5-3z" />}
    </svg>
  );
}

/**
 * Exhibit 04: Experimental Lab and Expression Modes.
 * Showcases all 14 experimental components and side-by-side Essential / Expressive / Experimental scopes.
 */
export function ExperimentalLabExperience({
  notify,
  embedded = false,
}: {
  notify: (title: string, tone?: 'accent' | 'danger') => void;
  embedded?: boolean;
}) {
  const { setCustomAccent, expression, setExpression } = useTheme();
  const [padVal, setPadVal] = React.useState('48');
  const [prog, setProg] = React.useState(72);
  const [dial, setDial] = React.useState(35);
  const [seg, setSeg] = React.useState('elastic');
  const [bottomNav, setBottomNav] = React.useState('studio');
  const [time, setTime] = React.useState({ hour: 9, minute: 30 });
  const [calDate, setCalDate] = React.useState(() => new Date(2026, 11, 24));
  const [checks, setChecks] = React.useState([true, false, true]);

  return (
    <section id="exp-lab" className={styles.exhibit} aria-labelledby="heading-exp-lab">
      <div className={styles.exhibitHead}>
        <div>
          {!embedded && (
            <div className={styles.exhibitKicker}>
              <span className={styles.exhibitNum}>04</span>
              <span>Experimental Lab</span>
            </div>
          )}
          <h2 id="heading-exp-lab" className={embedded ? styles.embeddedTitle : styles.exhibitTitle}>
            Experimental controls.
          </h2>
        </div>

        <MagneticSegmentedControl
          aria-label="Global expression voice"
          value={expression}
          onValueChange={(v) => setExpression(v as ExpressionLevel)}
          options={[
            { value: 'essential', label: 'Essential' },
            { value: 'expressive', label: 'Expressive' },
            { value: 'experimental', label: 'Experimental' },
          ]}
        />
      </div>

      {/* Live 3-Column Expression Level Comparison (Component-Level Overrides) */}
      <div className={styles.expressionCompare}>
        {(
          [
            { id: 'essential', title: 'Essential', note: 'Quiet, minimal, precise' },
            { id: 'expressive', title: 'Expressive (Default)', note: 'Bold proportions, spring motion' },
            { id: 'experimental', title: 'Experimental', note: 'Asymmetric shapes, higher recoil' },
          ] as const
        ).map((tier) => (
          <ExpressionScope key={tier.id} level={tier.id}>
            <div className={styles.expressionCard} data-active={expression === tier.id ? 'true' : undefined}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 800, fontSize: 17 }}>
                  {tier.title}
                </span>
                <span style={{ fontSize: 12, color: 'var(--mx-color-text-muted)' }}>{tier.note}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <Button variant="accent" size="sm" expression={tier.id} onClick={() => setExpression(tier.id)}>
                  Try {tier.id}
                </Button>
                <Switch defaultChecked aria-label={`${tier.title} switch`} expression={tier.id} />
                <Checkbox defaultChecked aria-label={`${tier.title} checkbox`} expression={tier.id} />
              </div>
              <Slider defaultValue={64} aria-label={`${tier.title} slider`} expression={tier.id} />
            </div>
          </ExpressionScope>
        ))}
      </div>

      {/* Experimental Components Grid */}
      <div className={styles.labGrid}>
        {/* StretchableButton, MorphingNotification, StickerReactions */}
        <div className={styles.studioTile} style={{ background: 'var(--mx-palette-butter)', color: 'var(--mx-palette-ink)', justifyContent: 'flex-start' }}>
          <h3 className={styles.studioTileTitle}>Stretch, Morph &amp; Stamp</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <StretchableButton
              material="ink"
              onClick={() => notify('Released', 'accent')}
            >
              Pull &amp; Snap
            </StretchableButton>
            <StretchableButton
              material="tangerine"
              onClick={() => setProg((p) => (p >= 96 ? 24 : Math.min(100, p + 18)))}
            >
              Fill Liquid +
            </StretchableButton>
          </div>
          <LiquidProgress value={prog} label="LiquidProgress" material="tangerine" />
          <StickerReactions
            items={[
              { id: 'joy', emoji: '+', label: 'Tactile', count: 24, active: true, material: 'pistachio' },
              { id: 'pop', emoji: '+', label: 'Juicy', count: 15, material: 'periwinkle' },
              { id: 'love', emoji: '+', label: 'Bold', count: 9, material: 'bubblegum' },
            ]}
          />
          <MorphingNotification
            title="MorphingNotification"
            summary="Tap to expand live action surface"
            tone="pistachio"
          >
            <div style={{ display: 'flex', gap: 8 }}>
              <Button size="sm" material="butter" onClick={() => notify('Accepted from MorphingNotification', 'accent')}>
                Approve
              </Button>
              <Button size="sm" variant="ghost" onClick={() => notify('Snoozed 15m')}>
                Snooze
              </Button>
            </div>
          </MorphingNotification>
        </div>

        {/* ElasticNumberPad + SwipeableCardWallet */}
        <div className={styles.studioTile} style={{ background: 'var(--mx-color-surface-subtle)', color: 'var(--mx-color-text)' }}>
          <h3 className={styles.studioTileTitle}>ElasticNumberPad</h3>
          <ElasticNumberPad
            value={padVal}
            onValueChange={setPadVal}
            onConfirm={(v) => notify(`Transferred $${v}`, 'accent')}
          />
        </div>

        {/* SwipeableCardWallet + PullToReveal */}
        <div className={styles.studioTile} style={{ background: 'var(--mx-palette-periwinkle)', color: 'var(--mx-palette-ink)' }}>
          <h3 className={styles.studioTileTitle}>SwipeableCardWallet</h3>
          <SwipeableCardWallet
            cards={[
              { id: 'c1', title: 'Studio Reserve', subtitle: 'Everyday spending', amount: '$4,280', last4: '4092', material: 'ink' },
              { id: 'c2', title: 'Travel Butter', subtitle: 'Tokyo & Kyoto', amount: '$1,940', last4: '8814', material: 'butter' },
              { id: 'c3', title: 'Craft Vault', subtitle: 'Hardware & books', amount: '$860', last4: '2201', material: 'pistachio' },
            ]}
          />
          <PullToReveal revealContent="Release further down to increase spring rebound.">
            <div style={{ fontFamily: 'var(--mx-font-display)', fontWeight: 700, fontSize: 15 }}>
              PullToReveal Surface
            </div>
            <div style={{ fontSize: 13, color: 'var(--mx-color-text-muted)', marginTop: 2 }}>
              Drag downward with rubber-band stretch or tap Pull down.
            </div>
          </PullToReveal>
        </div>

        {/* MorphingCheckbox + MagneticSegmentedControl + ElasticBottomNavigation */}
        <div className={styles.studioTile} style={{ background: 'var(--mx-palette-peach)', color: 'var(--mx-palette-ink)' }}>
          <h3 className={styles.studioTileTitle}>MorphingCheckbox &amp; Nav</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {['Sketch organic silhouettes', 'Tune velocity recoil', 'Ship playful motion'].map((txt, idx) => (
              <MorphingCheckbox
                key={txt}
                label={txt}
                material={idx === 0 ? 'pistachio' : idx === 1 ? 'butter' : 'sky'}
                checked={checks[idx]}
                onCheckedChange={(v) => setChecks((prev) => prev.map((c, i) => (i === idx ? v : c)))}
              />
            ))}
          </div>
          <MagneticSegmentedControl
            aria-label="Motion feel"
            value={seg}
            onValueChange={setSeg}
            options={[
              { value: 'crisp', label: 'Crisp' },
              { value: 'elastic', label: 'Elastic' },
              { value: 'liquid', label: 'Liquid' },
            ]}
          />
          <ElasticBottomNavigation
            value={bottomNav}
            onValueChange={setBottomNav}
            items={[
              { id: 'studio', label: 'Studio', icon: <NavDotIcon kind="grid" /> },
              { id: 'play', label: 'Play', icon: <NavDotIcon kind="play" /> },
              { id: 'vault', label: 'Vault', icon: <NavDotIcon kind="box" /> },
            ]}
          />
        </div>

        {/* KineticCalendar + RollingTimePicker */}
        <div className={styles.studioTile} style={{ background: 'var(--mx-color-surface-subtle)', color: 'var(--mx-color-text)' }}>
          <h3 className={styles.studioTileTitle}>KineticCalendar</h3>
          <KineticCalendar value={calDate} onValueChange={setCalDate} />
        </div>

        {/* InteractiveRadialDial + RollingTimePicker + DraggableColorMixer */}
        <div className={styles.studioTile} style={{ background: 'var(--mx-palette-sage)', color: 'var(--mx-palette-ink)' }}>
          <h3 className={styles.studioTileTitle}>Dial, Drums &amp; Pigment Mixer</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-around' }}>
            <InteractiveRadialDial value={dial} onValueChange={setDial} size={196} label="Minutes" unit="m" />
            <div style={{ flex: '1 1 180px' }}>
              <RollingTimePicker hour={time.hour} minute={time.minute} onChange={setTime} />
            </div>
          </div>
          <DraggableColorMixer
            onApplyColor={(hex) => {
              setCustomAccent(hex);
              notify(`Tinted Mercury to ${hex}`, 'accent');
            }}
          />
        </div>
      </div>
      <DemoUsage demoId="exp-lab" />
    </section>
  );
}
