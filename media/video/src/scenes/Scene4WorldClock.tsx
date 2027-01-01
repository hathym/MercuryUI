import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS, PALETTE, SPRINGS, Sfx } from '../palette';

const CITIES = [
  { code: 'PAR', name: 'Paris', offset: 1 },
  { code: 'TYO', name: 'Tokyo', offset: 9 },
  { code: 'NYC', name: 'New York', offset: -5 },
  { code: 'REK', name: 'Reykjavík', offset: 0 },
  { code: 'GRU', name: 'São Paulo', offset: -3 },
  { code: 'SYD', name: 'Sydney', offset: 11 },
] as const;

function pad2(n: number) {
  return String(((Math.floor(n) % 60) + 60) % 60).padStart(2, '0');
}

function cityTime(parisMinutes: number, offsetFromUtc: number) {
  const utc = parisMinutes - 60;
  const total = utc + offsetFromUtc * 60;
  const dayShift = Math.floor(total / 1440);
  const minsInDay = ((total % 1440) + 1440) % 1440;
  const hh = Math.floor(minsInDay / 60);
  const mm = Math.floor(minsInDay % 60);
  const dayLabel = dayShift > 0 ? 'Tomorrow' : dayShift < 0 ? 'Yesterday' : 'Today';
  return { hh, mm, minsInDay, dayLabel };
}

function skyColor(hour: number): { bg: string; darkText: boolean; phase: string } {
  if (hour >= 6 && hour < 10) return { bg: PALETTE.peach, darkText: true, phase: 'Dawn' };
  if (hour >= 10 && hour < 14) return { bg: PALETTE.butter, darkText: true, phase: 'Midday' };
  if (hour >= 14 && hour < 17) return { bg: PALETTE.sky, darkText: true, phase: 'Afternoon' };
  if (hour >= 17 && hour < 20) return { bg: PALETTE.tangerine, darkText: true, phase: 'Golden Hour' };
  return { bg: '#1E1D1B', darkText: false, phase: 'Night' };
}

export const Scene4WorldClock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame: frame - 4, fps, config: SPRINGS.snappy });
  const panelIn = spring({ frame: frame - 12, fps, config: SPRINGS.fluid });

  // Scrub Paris time smoothly: 14:15 (855m) -> 18:15 (1095m) -> 17:04 (1024m)
  const scrub1 = spring({ frame: frame - 45, fps, config: { damping: 20, stiffness: 52, mass: 1.2 } });
  const scrub2 = spring({ frame: frame - 195, fps, config: { damping: 18, stiffness: 80, mass: 1 } });
  const parisMins = 855 + scrub1 * 240 - scrub2 * 71;

  const paris = cityTime(parisMins, 1);
  const parisSky = skyColor(paris.hh);
  const ratio = paris.minsInDay / 1440;

  // Solar arc SVG position (quadratic curve M 60 120 Q 380 -10 700 120)
  const t = Math.max(0.04, Math.min(0.96, ratio));
  const orbX = (1 - t) * (1 - t) * 60 + 2 * (1 - t) * t * 380 + t * t * 700;
  const orbY = (1 - t) * (1 - t) * 120 + 2 * (1 - t) * t * -10 + t * t * 120;

  const prevHour = (paris.hh + 23) % 24;
  const nextHour = (paris.hh + 1) % 24;
  const prevMin = (paris.mm + 59) % 60;
  const nextMin = (paris.mm + 1) % 60;

  return (
    <AbsoluteFill
      data-theme="dark"
      style={{
        backgroundColor: PALETTE.ink,
        color: PALETTE.milk,
        padding: '62px 96px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 28,
      }}
    >
      <Sfx kind="tick" at={60} volume={0.4} />
      <Sfx kind="tick" at={84} volume={0.4} />
      <Sfx kind="tick" at={108} volume={0.4} />
      <Sfx kind="tick" at={132} volume={0.4} />
      <Sfx kind="snap" at={195} volume={0.65} />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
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
              color: '#A8A29E',
              marginBottom: 8,
            }}
          >
            03 · MERIDIAN WORLD CLOCK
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
            Touch the sky to shift the world.
          </h2>
        </div>

        <span
          style={{
            fontSize: 21,
            color: '#A8A29E',
            maxWidth: 480,
            textAlign: 'right',
            lineHeight: 1.35,
          }}
        >
          Weighted rolling drums, parabolic solar scrubbing, and synchronized daylight across six cities.
        </span>
      </div>

      {/* Main row: Paris hero card + Tactile Time Dial */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.95fr',
          gap: 28,
          transform: `translateY(${interpolate(panelIn, [0, 1], [32, 0])}px)`,
          opacity: interpolate(panelIn, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        {/* Left: Paris Tangerine / Sky Hero Card */}
        <div
          style={{
            borderRadius: 42,
            backgroundColor: PALETTE.tangerine,
            color: PALETTE.ink,
            padding: '40px 46px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span
                style={{
                  backgroundColor: PALETTE.ink,
                  color: PALETTE.tangerine,
                  padding: '8px 18px',
                  borderRadius: 999,
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                PAR
              </span>
              <div>
                <div style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 800, lineHeight: 1.05 }}>
                  Paris
                </div>
                <div style={{ fontSize: 18, opacity: 0.78 }}>{parisSky.phase} · UTC+1</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <span
                style={{
                  backgroundColor: PALETTE.ink,
                  color: PALETTE.milk,
                  borderRadius: 999,
                  padding: '10px 20px',
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                24H
              </span>
              <span
                style={{
                  backgroundColor: PALETTE.ink,
                  color: PALETTE.milk,
                  borderRadius: 999,
                  padding: '10px 20px',
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                ● Scrubbing
              </span>
            </div>
          </div>

          {/* Giant Time Display */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              margin: '6px 0',
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 162,
                fontWeight: 800,
                letterSpacing: '-0.055em',
                lineHeight: 0.9,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {String(paris.hh).padStart(2, '0')}:{pad2(paris.mm)}
            </div>
            <span
              style={{
                backgroundColor: 'rgba(23,23,23,0.12)',
                borderRadius: 14,
                padding: '10px 18px',
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              :{pad2(Math.floor(frame / 2))}
            </span>
          </div>

          {/* Solar Arc */}
          <div>
            <svg width="100%" height="140" viewBox="0 0 760 140" style={{ overflow: 'visible' }}>
              <line
                x1="60"
                y1="120"
                x2="700"
                y2="120"
                stroke="rgba(23,23,23,0.28)"
                strokeWidth="3"
                strokeDasharray="8 8"
              />
              <path
                d="M 60 120 Q 380 -10 700 120"
                fill="none"
                stroke="rgba(23,23,23,0.45)"
                strokeWidth="4"
              />
              {/* Orb glow */}
              <circle cx={orbX} cy={orbY} r="32" fill="rgba(255, 229, 143, 0.35)" />
              <circle cx={orbX} cy={orbY} r="20" fill={PALETTE.butter} stroke={PALETTE.ink} strokeWidth="4.5" />
            </svg>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: FONTS.mono,
                fontSize: 16,
                opacity: 0.78,
                marginTop: -6,
              }}
            >
              <span>00:00</span>
              <span style={{ fontFamily: FONTS.sans, fontWeight: 600 }}>Drag orb to time-travel</span>
              <span>23:59</span>
            </div>
          </div>
        </div>

        {/* Right: Tactile Time Dial */}
        <div
          style={{
            borderRadius: 42,
            backgroundColor: '#22211F',
            color: PALETTE.milk,
            padding: '36px 38px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 800 }}>Tactile Time Dial</div>

          {/* Rolling Drums */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, flex: 1 }}>
            {[
              { label: 'HOUR', bg: PALETTE.butter, prev: String(prevHour).padStart(2, '0'), cur: String(paris.hh).padStart(2, '0'), next: String(nextHour).padStart(2, '0') },
              { label: 'MINUTE', bg: PALETTE.pistachio, prev: pad2(prevMin), cur: pad2(paris.mm), next: pad2(nextMin) },
            ].map((drum) => (
              <div
                key={drum.label}
                style={{
                  backgroundColor: drum.bg,
                  color: PALETTE.ink,
                  borderRadius: 28,
                  padding: '20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 700, opacity: 0.68 }}>
                  {drum.label}
                </span>
                <span style={{ fontFamily: FONTS.display, fontSize: 30, fontWeight: 700, opacity: 0.4 }}>
                  {drum.prev}
                </span>
                <div
                  style={{
                    width: '100%',
                    textAlign: 'center',
                    padding: '12px 0',
                    borderRadius: 18,
                    backgroundColor: 'rgba(23,23,23,0.1)',
                    fontFamily: FONTS.display,
                    fontSize: 48,
                    fontWeight: 800,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {drum.cur}
                </div>
                <span style={{ fontFamily: FONTS.display, fontSize: 30, fontWeight: 700, opacity: 0.4 }}>
                  {drum.next}
                </span>
              </div>
            ))}
          </div>

          {/* 24h Scrubber */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 18, fontWeight: 700 }}>
              <span>Scrub 24h Day</span>
              <span style={{ fontFamily: FONTS.mono }}>
                {String(paris.hh).padStart(2, '0')}:{pad2(paris.mm)}
              </span>
            </div>
            <div
              style={{
                height: 54,
                borderRadius: 999,
                backgroundColor: '#312F2C',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: `${Math.round(ratio * 100)}%`,
                  backgroundColor: PALETTE.periwinkle,
                  borderRadius: 999,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingRight: 8,
                }}
              >
                <span
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 999,
                    backgroundColor: PALETTE.ink,
                    color: PALETTE.milk,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 800,
                  }}
                >
                  {paris.hh}h
                </span>
              </div>
            </div>
          </div>

          {/* Presets */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {[
              { label: 'Dawn 06:30', bg: PALETTE.peach },
              { label: 'Noon 12:00', bg: PALETTE.butter },
              { label: 'Golden 18:15', bg: PALETTE.tangerine },
            ].map((p) => (
              <span
                key={p.label}
                style={{
                  backgroundColor: p.bg,
                  color: PALETTE.ink,
                  borderRadius: 999,
                  padding: '9px 18px',
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                {p.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 6 city cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 18 }}>
        {CITIES.map((city, i) => {
          const ct = cityTime(parisMins, city.offset);
          const sky = skyColor(ct.hh);
          const isSelected = i === 0;
          return (
            <div
              key={city.code}
              style={{
                borderRadius: 28,
                backgroundColor: isSelected ? PALETTE.tangerine : sky.bg,
                color: isSelected || sky.darkText ? PALETTE.ink : PALETTE.milk,
                padding: '20px 22px',
                border: isSelected ? `3px solid ${PALETTE.milk}` : '2px solid rgba(255,255,255,0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 800, opacity: 0.78 }}>
                  {city.code}
                </span>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: ct.hh >= 6 && ct.hh < 20 ? PALETTE.butter : '#FFE58F',
                    opacity: ct.hh >= 6 && ct.hh < 20 ? 1 : 0.65,
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 34,
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    fontVariantNumeric: 'tabular-nums',
                    lineHeight: 1.05,
                  }}
                >
                  {String(ct.hh).padStart(2, '0')}:{pad2(ct.mm)}
                </div>
                <div style={{ fontSize: 15, opacity: 0.76, marginTop: 4 }}>
                  {city.name} · {ct.dayLabel}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
