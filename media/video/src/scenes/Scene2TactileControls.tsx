import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Button,
  DynamicIsland,
  ElasticSwitch,
  LiquidRange,
  SegmentedGauge,
  type DynamicIslandState,
} from '@mercuryui/ui';
import { FONTS, PALETTE, SPRINGS, Sfx } from '../palette';

const noop = () => {};

export const Scene2TactileControls: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame: frame - 4, fps, config: SPRINGS.snappy });
  const card1In = spring({ frame: frame - 12, fps, config: SPRINGS.fluid });
  const card2In = spring({ frame: frame - 20, fps, config: SPRINGS.fluid });
  const card3In = spring({ frame: frame - 28, fps, config: SPRINGS.fluid });

  // LiquidRange animation: sweep 24 -> 100 (overdrag stretch!) -> settle at 72
  const sweepUp = spring({ frame: frame - 52, fps, config: { damping: 14, stiffness: 120, mass: 0.9 } });
  const snapBack = spring({ frame: frame - 155, fps, config: SPRINGS.bouncy });
  const rangeVal = Math.round(
    24 + sweepUp * 76 - snapBack * 28,
  );
  // Subtle rubber-band stretch right around peak (frames 90..150)
  const overdragStretch = interpolate(frame, [85, 120, 155, 185], [1, 1.045, 1.045, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Kinetic pill bounce when tapped at frame 190
  const tapBounce = spring({ frame: frame - 190, fps, config: SPRINGS.bouncy });
  const pillScaleX = interpolate(tapBounce, [0, 0.28, 0.65, 1], [1, 1.14, 0.95, 1]);
  const pillScaleY = interpolate(tapBounce, [0, 0.28, 0.65, 1], [1, 0.86, 1.05, 1]);
  const kineticLabel = frame < 194 ? 'TOUCH' : frame < 260 ? 'SPRING' : 'MASS';

  // SegmentedGauge sweep: 48 -> 128 -> 174
  const gauge1 = spring({ frame: frame - 65, fps, config: { damping: 16, stiffness: 100, mass: 1 } });
  const gauge2 = spring({ frame: frame - 210, fps, config: SPRINGS.bouncy });
  const tempo = Math.round(48 + gauge1 * 80 + gauge2 * 46);

  // Squash button press at frame 135 and 245
  const press1 = interpolate(frame, [130, 136, 146], [1, 0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const press2 = interpolate(frame, [240, 246, 256], [1, 0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const btnScale = press1 * press2;
  const squishCount = frame < 136 ? 12 : frame < 246 ? 13 : 14;

  // Switches flipping on
  const switch1On = frame >= 165;
  const switch2On = frame >= 225;

  // DynamicIsland progression
  let islandState: DynamicIslandState = 'idle';
  let islandTitle = 'MercuryUI v0.1.0';
  let islandSub: string | undefined = 'Ready to ship';
  if (frame >= 95 && frame < 185) {
    islandState = 'loading';
    islandTitle = 'Publishing @mercuryui/ui…';
    islandSub = undefined;
  } else if (frame >= 185 && frame < 255) {
    islandState = 'success';
    islandTitle = 'Published to npm';
    islandSub = undefined;
  } else if (frame >= 255) {
    islandState = 'expanded';
    islandTitle = '246 exports live';
    islandSub = 'Analytical springs · WCAG AA+';
  }

  return (
    <AbsoluteFill
      data-theme="light"
      style={{
        backgroundColor: PALETTE.milk,
        color: PALETTE.ink,
        padding: '64px 96px',
        display: 'flex',
        flexDirection: 'column',
        gap: 36,
      }}
    >
      {/* Tactile SFX synced to control events */}
      <Sfx kind="pop" at={95} volume={0.6} />
      <Sfx kind="tick" at={80} volume={0.45} />
      <Sfx kind="tick" at={98} volume={0.45} />
      <Sfx kind="tick" at={116} volume={0.45} />
      <Sfx kind="tap" at={133} volume={0.7} />
      <Sfx kind="snap" at={155} volume={0.65} />
      <Sfx kind="snap" at={165} volume={0.75} />
      <Sfx kind="chime" at={185} volume={0.65} />
      <Sfx kind="pop" at={192} volume={0.7} />
      <Sfx kind="tick" at={218} volume={0.5} />
      <Sfx kind="snap" at={225} volume={0.75} />
      <Sfx kind="tap" at={243} volume={0.7} />
      <Sfx kind="pop" at={255} volume={0.65} />

      {/* Top row: section headline + live DynamicIsland */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity: interpolate(headerIn, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(headerIn, [0, 1], [24, 0])}px)`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#6B665F',
              marginBottom: 8,
            }}
          >
            01 · PHYSICAL CONTROLS
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: FONTS.display,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}
          >
            Controls with mass, stretch &amp; bounce.
          </h2>
        </div>

        <div style={{ transform: 'scale(1.28)', transformOrigin: 'right center' }}>
          <DynamicIsland state={islandState} title={islandTitle} subtitle={islandSub} />
        </div>
      </div>

      {/* Bento Grid */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1.18fr 0.82fr',
          gridTemplateRows: '1fr 0.72fr',
          gap: 28,
        }}
      >
        {/* Left tall Pistachio card: LiquidRange + Kinetic wordmark */}
        <div
          style={{
            gridRow: '1 / 3',
            borderRadius: 40,
            backgroundColor: PALETTE.pistachio,
            padding: '44px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateY(${interpolate(card1In, [0, 1], [40, 0])}px) scale(${interpolate(card1In, [0, 1], [0.96, 1])})`,
            opacity: interpolate(card1In, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 800, letterSpacing: '-0.03em' }}>
                LiquidRange
              </div>
              <div style={{ fontSize: 20, color: '#39402C', marginTop: 4 }}>
                Rubber-band overdrag past 100% with spring recoil
              </div>
            </div>
            <span
              style={{
                backgroundColor: PALETTE.ink,
                color: PALETTE.milk,
                borderRadius: 999,
                padding: '10px 20px',
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {tempo} BPM
            </span>
          </div>

          {/* Center tactile sculpture & kinetic type */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, margin: '12px 0' }}>
            <div
              style={{
                width: 220,
                height: 112,
                borderRadius: '54% 46% 52% 48% / 50% 50% 50% 50%',
                backgroundColor: PALETTE.tangerine,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.display,
                fontSize: 28,
                fontWeight: 800,
                color: PALETTE.ink,
                transform: `scale(${pillScaleX}, ${pillScaleY})`,
              }}
            >
              Tap me
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 96,
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: PALETTE.ink,
              }}
            >
              {kineticLabel}
            </div>
          </div>

          {/* Real LiquidRange components */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div
              style={{
                transform: `scaleX(${overdragStretch})`,
                transformOrigin: 'left center',
              }}
            >
              <LiquidRange
                value={rangeVal}
                onValueChange={noop}
                label="Squish Factor"
                formatValue={(v) => `${v}%`}
                fillColor={PALETTE.tangerine}
                trackColor="rgba(23,23,23,0.12)"
              />
            </div>
            <LiquidRange
              value={Math.round(42 + (rangeVal - 24) * 0.4)}
              onValueChange={noop}
              label="Organic Contour"
              formatValue={(v) => `${v}°`}
              fillColor={PALETTE.butter}
              trackColor="rgba(23,23,23,0.12)"
            />
          </div>
        </div>

        {/* Top right Ink card: SegmentedGauge */}
        <div
          style={{
            borderRadius: 40,
            backgroundColor: PALETTE.ink,
            color: PALETTE.milk,
            padding: '34px 40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateY(${interpolate(card2In, [0, 1], [40, 0])}px) scale(${interpolate(card2In, [0, 1], [0.96, 1])})`,
            opacity: interpolate(card2In, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: FONTS.display, fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em' }}>
                SegmentedGauge
              </div>
              <div style={{ fontSize: 17, color: '#A8A29E', marginTop: 2 }}>Scrubbable radial dial</div>
            </div>
            <span
              style={{
                backgroundColor: PALETTE.butter,
                color: PALETTE.ink,
                borderRadius: 999,
                padding: '6px 16px',
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              Dial
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '-6px 0' }}>
            <div style={{ transform: 'scale(1.18)' }}>
              <SegmentedGauge
                value={tempo}
                onValueChange={noop}
                min={40}
                max={220}
                segments={28}
                label="TEMPO"
                activeColor={PALETTE.tangerine}
                size={215}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            {[60, 128, 174, 210].map((preset) => {
              const active = Math.abs(tempo - preset) < 16;
              return (
                <span
                  key={preset}
                  style={{
                    padding: '8px 18px',
                    borderRadius: 999,
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    backgroundColor: active ? PALETTE.butter : PALETTE.periwinkle,
                    color: PALETTE.ink,
                  }}
                >
                  {preset}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom right Peach card: Squash Button + ElasticSwitches */}
        <div
          style={{
            borderRadius: 40,
            backgroundColor: PALETTE.peach,
            color: PALETTE.ink,
            padding: '32px 38px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateY(${interpolate(card3In, [0, 1], [40, 0])}px) scale(${interpolate(card3In, [0, 1], [0.96, 1])})`,
            opacity: interpolate(card3In, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em' }}>
                Squash &amp; ElasticSwitch
              </div>
              <div style={{ fontSize: 17, color: '#5A4336', marginTop: 2 }}>
                Immediate press recoil &amp; tactile snaps
              </div>
            </div>
            <div style={{ transform: `scale(${btnScale})` }}>
              <Button variant="primary" size="lg" style={{ fontSize: 19, padding: '14px 26px' }}>
                Squish{' '}
                <span
                  style={{
                    marginLeft: 8,
                    padding: '2px 10px',
                    borderRadius: 999,
                    backgroundColor: PALETTE.butter,
                    color: PALETTE.ink,
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                  }}
                >
                  {squishCount}
                </span>
              </Button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 18 }}>
            {[
              { title: 'Acoustic Clicks', sub: 'Web Audio micro-ticks', checked: switch1On },
              { title: 'Playful Tilt', sub: 'Organic asymmetry', checked: switch2On },
            ].map((row) => (
              <div
                key={row.title}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(23,23,23,0.065)',
                  borderRadius: 24,
                  padding: '18px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>{row.title}</div>
                  <div style={{ fontSize: 14, opacity: 0.72, marginTop: 2 }}>{row.sub}</div>
                </div>
                <div style={{ transform: 'scale(1.15)' }}>
                  <ElasticSwitch checked={row.checked} onCheckedChange={noop} aria-label={row.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
