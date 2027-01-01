import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Button, LiquidButton, Sparkline } from '@mercuryui/ui';
import { FONTS, PALETTE, SPRINGS, Sfx, TEN_MATERIALS } from '../palette';

const SPARK_DATA = [18, 24, 22, 31, 29, 38, 42, 40, 48, 52, 59, 64];
const TAB_LABELS = ['Overview', 'Tokens', 'Motion', 'A11y'] as const;

const DashboardSurface: React.FC<{
  theme: 'light' | 'dark';
  tabPos: number;
  revenue: number;
}> = ({ theme, tabPos, revenue }) => {
  const isDark = theme === 'dark';
  const bg = isDark ? PALETTE.ink : PALETTE.milk;
  const cardBg = isDark ? '#201F1D' : '#F3F0EA';
  const innerBg = isDark ? '#161514' : '#FAF9F6';
  const text = isDark ? PALETTE.milk : PALETTE.ink;
  const muted = isDark ? '#A8A29E' : '#6B665F';

  const tabWidth = 132;
  const activeIdx = Math.round(tabPos);

  return (
    <div
      data-theme={theme}
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: bg,
        color: text,
        padding: '64px 96px',
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: muted,
              marginBottom: 8,
            }}
          >
            02 · TEN MATTE MATERIALS &amp; DUAL POLARITY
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
            {isDark ? 'Ink & Luminous Color-Block.' : 'Milk & Ink, auto contrast.'}
          </h2>
        </div>

        <span
          style={{
            padding: '10px 22px',
            borderRadius: 999,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            backgroundColor: isDark ? PALETTE.butter : PALETTE.ink,
            color: isDark ? PALETTE.ink : PALETTE.milk,
          }}
        >
          data-theme=&quot;{theme}&quot;
        </span>
      </div>

      {/* 10 Material Swatch Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 12 }}>
        {TEN_MATERIALS.map((m) => (
          <div
            key={m.name}
            style={{
              backgroundColor: m.hex,
              color: m.darkText ? PALETTE.ink : PALETTE.milk,
              borderRadius: 22,
              padding: '22px 15px',
              border:
                (m.name === 'Milk' && !isDark) || (m.name === 'Ink' && isDark)
                  ? `2px solid ${isDark ? 'rgba(255,255,255,0.22)' : 'rgba(23,23,23,0.14)'}`
                  : '2px solid transparent',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <span style={{ fontFamily: FONTS.display, fontSize: 18, fontWeight: 800 }}>{m.name}</span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 13, opacity: 0.72 }}>{m.hex}</span>
          </div>
        ))}
      </div>

      {/* Live UI Cards showcasing light/dark polarity */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 28 }}>
        {/* Left card: Liquid Actions + Spring Tabs */}
        <div
          style={{
            backgroundColor: cardBg,
            borderRadius: 38,
            padding: '40px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 800, letterSpacing: '-0.025em' }}>
              Signature surfaces
            </span>
            <span style={{ fontSize: 18, color: muted }}>Interruptible spring indicator</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <LiquidButton variant="accent" size="lg" style={{ fontSize: 20, padding: '16px 30px' }}>
              Publish release
            </LiquidButton>
            <Button material="bubblegum" size="lg" style={{ fontSize: 20, padding: '16px 28px' }}>
              Retry sync
            </Button>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 700,
                padding: '16px 28px',
                borderRadius: 999,
                backgroundColor: isDark ? '#2D2B28' : '#E7E2D9',
                color: text,
              }}
            >
              Morphing Popover
            </span>
          </div>

          {/* Deterministic Spring LiquidTabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div
              style={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                position: 'relative',
                padding: 6,
                borderRadius: 999,
                backgroundColor: innerBg,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 6,
                  left: 6,
                  width: tabWidth,
                  height: 48,
                  borderRadius: 999,
                  backgroundColor: isDark ? PALETTE.butter : PALETTE.ink,
                  transform: `translateX(${tabPos * tabWidth}px)`,
                }}
              />
              {TAB_LABELS.map((label, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={label}
                    style={{
                      width: tabWidth,
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      zIndex: 1,
                      fontSize: 19,
                      fontWeight: 700,
                      color: isActive ? (isDark ? PALETTE.ink : PALETTE.milk) : muted,
                    }}
                  >
                    {label}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: innerBg,
                borderRadius: 26,
                padding: '28px 30px',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 20,
              }}
            >
              {[
                { k: 'Frame avg', v: '16.1 ms' },
                { k: 'Size budgets', v: '11 / 11' },
                { k: 'Contrast', v: 'WCAG AA+' },
              ].map((stat) => (
                <div key={stat.k}>
                  <div style={{ fontSize: 16, color: muted }}>{stat.k}</div>
                  <div style={{ fontFamily: FONTS.display, fontSize: 30, fontWeight: 800, marginTop: 6 }}>
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right card: Revenue Stat Card + Sparkline */}
        <div
          style={{
            backgroundColor: cardBg,
            borderRadius: 38,
            padding: '40px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 800, letterSpacing: '-0.025em' }}>
              Monthly revenue
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {['1W', '1M', '1Y'].map((p) => (
                <span
                  key={p}
                  style={{
                    padding: '9px 18px',
                    borderRadius: 999,
                    fontSize: 16,
                    fontWeight: 700,
                    backgroundColor: p === '1M' ? (isDark ? PALETTE.butter : PALETTE.ink) : 'transparent',
                    color: p === '1M' ? (isDark ? PALETTE.ink : PALETTE.milk) : muted,
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 76,
                    fontWeight: 800,
                    letterSpacing: '-0.04em',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  ${revenue.toLocaleString('en-US')}
                </span>
                <span
                  style={{
                    backgroundColor: PALETTE.pistachio,
                    color: PALETTE.ink,
                    padding: '7px 16px',
                    borderRadius: 999,
                    fontWeight: 800,
                    fontSize: 19,
                  }}
                >
                  +14.2%
                </span>
              </div>
              <div style={{ fontSize: 20, color: muted, marginTop: 6 }}>Live net revenue · USD</div>
            </div>

            <div style={{ width: 185 }}>
              <Sparkline data={SPARK_DATA} color={PALETTE.tangerine} height={82} />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: 24,
              borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(23,23,23,0.08)'}`,
            }}
          >
            <div style={{ display: 'flex', gap: 40 }}>
              <div>
                <div style={{ fontSize: 16, color: muted }}>Run rate</div>
                <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 800, marginTop: 2 }}>$587K</div>
              </div>
              <div>
                <div style={{ fontSize: 16, color: muted }}>Active seats</div>
                <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 800, marginTop: 2 }}>1,318</div>
              </div>
            </div>
            <span
              style={{
                padding: '12px 22px',
                borderRadius: 999,
                backgroundColor: innerBg,
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
              }}
            >
              -1,250 &nbsp;&nbsp; +1,250
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Scene3MaterialsAndTheme: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth circular reveal from Light to Dark at frame 118
  const wipe = spring({
    frame: frame - 118,
    fps,
    config: { damping: 24, stiffness: 95, mass: 1.1 },
  });
  const radiusPct = interpolate(wipe, [0, 1], [0, 155]);

  // Smooth spring glide across tabs: 0 (Overview) -> 1 (Tokens) -> 2 (Motion)
  const step1 = spring({ frame: frame - 72, fps, config: SPRINGS.bouncy });
  const step2 = spring({ frame: frame - 178, fps, config: SPRINGS.bouncy });
  const tabPos = step1 + step2;

  const revBoost = spring({ frame: frame - 178, fps, config: SPRINGS.snappy });
  const revenue = Math.round(48920 + revBoost * 1250);

  return (
    <AbsoluteFill>
      <Sfx kind="tap" at={72} volume={0.65} />
      <Sfx kind="whoosh" at={118} volume={0.8} />
      <Sfx kind="snap" at={122} volume={0.7} />
      <Sfx kind="tap" at={178} volume={0.65} />

      {/* Base Layer: Milk Light Mode */}
      <AbsoluteFill style={{ zIndex: 1, isolation: 'isolate' }}>
        <DashboardSurface theme="light" tabPos={tabPos} revenue={revenue} />
      </AbsoluteFill>

      {/* Revealed Layer: Ink Dark Mode */}
      <AbsoluteFill
        style={{
          zIndex: 2,
          isolation: 'isolate',
          clipPath: `circle(${radiusPct}% at 90% 12%)`,
        }}
      >
        <DashboardSurface theme="dark" tabPos={tabPos} revenue={revenue} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
