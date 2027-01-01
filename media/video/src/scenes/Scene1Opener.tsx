import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { StickerBadge } from '@mercuryui/ui';
import { FONTS, PALETTE, SPRINGS, Sfx } from '../palette';

const ORBIT_PIECES = [
  { name: 'Tangerine', hex: '#FF784F', x: -165, y: -115, w: 166, h: 166, radius: '999px', border: true, delay: 48 },
  { name: 'Butter', hex: '#FFE58F', x: 165, y: -110, w: 190, h: 120, radius: '999px', border: false, delay: 56 },
  { name: 'Periwinkle', hex: '#B8B8FF', x: -160, y: 120, w: 146, h: 166, radius: '52px 18px 52px 18px', border: false, delay: 64 },
  { name: 'Pistachio', hex: '#E5F5BC', x: 160, y: 118, w: 150, h: 150, radius: '50% 50% 50% 22%', border: false, delay: 72 },
] as const;

export const Scene1Opener: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({ frame: frame - 6, fps, config: SPRINGS.bouncy });
  const squash = interpolate(logoIn, [0, 0.55, 1], [1.18, 0.92, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const word1 = spring({ frame: frame - 22, fps, config: SPRINGS.snappy });
  const word2 = spring({ frame: frame - 32, fps, config: SPRINGS.snappy });
  const word3 = spring({ frame: frame - 42, fps, config: SPRINGS.bouncy });
  const subIn = spring({ frame: frame - 60, fps, config: SPRINGS.fluid });

  const pill1 = spring({ frame: frame - 78, fps, config: SPRINGS.bouncy });
  const pill2 = spring({ frame: frame - 88, fps, config: SPRINGS.bouncy });
  const pill3 = spring({ frame: frame - 98, fps, config: SPRINGS.bouncy });

  const sculptureBoxIn = spring({ frame: frame - 36, fps, config: SPRINGS.fluid });
  const floatAngle = interpolate(frame, [0, 210], [0, Math.PI * 1.4]);
  const hubPulse = spring({ frame: frame - 115, fps, config: SPRINGS.bouncy });

  return (
    <AbsoluteFill
      data-theme="light"
      style={{
        backgroundColor: PALETTE.milk,
        color: PALETTE.ink,
        padding: '90px 110px',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 80,
      }}
    >
      <Sfx kind="thud" at={8} volume={0.7} />
      <Sfx kind="pop" at={42} volume={0.65} />
      <Sfx kind="pop" at={78} volume={0.55} />
      <Sfx kind="pop" at={88} volume={0.55} />
      <Sfx kind="pop" at={98} volume={0.55} />
      <Sfx kind="tap" at={115} volume={0.5} />

      {/* Left editorial poster column */}
      <div style={{ flex: '1 1 56%', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Brand row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            opacity: interpolate(logoIn, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(logoIn, [0, 1], [28, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              backgroundColor: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(23,23,23,0.06)',
              transform: `scale(${squash}, ${(2 - squash).toFixed(3)})`,
            }}
          >
            <Img src={staticFile('mercury-logo.png')} style={{ width: 54, height: 54, objectFit: 'contain' }} />
          </div>
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: '-0.03em',
            }}
          >
            MercuryUI
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 600,
              padding: '6px 14px',
              borderRadius: 999,
              backgroundColor: PALETTE.milkCard,
              color: '#57534E',
            }}
          >
            v0.1.0
          </span>
        </div>

        {/* Display headline */}
        <h1
          style={{
            margin: 0,
            fontFamily: FONTS.display,
            fontSize: 132,
            lineHeight: 0.94,
            fontWeight: 800,
            letterSpacing: '-0.048em',
            color: PALETTE.ink,
          }}
        >
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: 6 }}>
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${interpolate(word1, [0, 1], [130, 0])}px)`,
                opacity: interpolate(word1, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
                marginRight: 24,
              }}
            >
              Hold
            </span>
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${interpolate(word2, [0, 1], [130, 0])}px)`,
                opacity: interpolate(word2, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              }}
            >
              the
            </span>
          </span>
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: 12 }}>
            <span
              style={{
                display: 'inline-block',
                transform: `translateY(${interpolate(word3, [0, 1], [140, 0])}px)`,
                opacity: interpolate(word3, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
              }}
            >
              interface<span style={{ color: PALETTE.tangerine }}>.</span>
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            margin: 0,
            fontSize: 30,
            lineHeight: 1.4,
            color: '#4A4742',
            maxWidth: 740,
            fontWeight: 450,
            opacity: interpolate(subIn, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(subIn, [0, 1], [24, 0])}px)`,
          }}
        >
          Tactile React 19 components with flat matte surfaces, analytical springs, and touch-first controls.
        </p>

        {/* Floating StickerBadges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, marginTop: 18 }}>
          {[
            { label: 'React 19', material: 'butter' as const, rot: -2.2, p: pill1 },
            { label: 'Base UI primitives', material: 'periwinkle' as const, rot: 1.6, p: pill2 },
            { label: '246 exports', material: 'pistachio' as const, rot: -1.4, p: pill3 },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                transformOrigin: 'left center',
                transform: `scale(${interpolate(item.p, [0, 1], [0.5, 1.32])}) translateY(${interpolate(item.p, [0, 1], [26, 0])}px)`,
                opacity: interpolate(item.p, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
                marginRight: 28,
              }}
            >
              <StickerBadge material={item.material} rotate={item.rot}>
                {item.label}
              </StickerBadge>
            </div>
          ))}
        </div>
      </div>

      {/* Right kinetic sculpture centerpiece */}
      <div
        style={{
          flex: '0 0 650px',
          height: 620,
          borderRadius: 48,
          backgroundColor: PALETTE.milkCard,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${interpolate(sculptureBoxIn, [0, 1], [0.9, 1])})`,
          opacity: interpolate(sculptureBoxIn, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        {/* Dashed orbit guide */}
        <svg
          width="500"
          height="500"
          viewBox="0 0 500 500"
          style={{ position: 'absolute', opacity: 0.45 }}
        >
          <circle
            cx="250"
            cy="250"
            r="175"
            fill="none"
            stroke="#C7C1B7"
            strokeWidth="2.5"
            strokeDasharray="10 10"
          />
          <line x1="115" y1="140" x2="385" y2="360" stroke="#D5CFC5" strokeWidth="2.5" />
          <line x1="385" y1="140" x2="115" y2="360" stroke="#D5CFC5" strokeWidth="2.5" />
        </svg>

        {/* Orbiting material shapes */}
        {ORBIT_PIECES.map((piece, idx) => {
          const pIn = spring({ frame: frame - piece.delay, fps, config: SPRINGS.bouncy });
          const driftX = Math.sin(floatAngle + idx * 1.4) * 7;
          const driftY = Math.cos(floatAngle + idx * 1.2) * 8;
          return (
            <div
              key={piece.name}
              style={{
                position: 'absolute',
                width: piece.w,
                height: piece.h,
                borderRadius: piece.radius,
                backgroundColor: piece.hex,
                border: piece.border ? `4px solid ${PALETTE.ink}` : 'none',
                boxShadow: piece.border ? `0 0 0 4px ${PALETTE.milkCard} inset` : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: PALETTE.ink,
                transform: `translate(${piece.x + driftX}px, ${piece.y + driftY}px) scale(${interpolate(pIn, [0, 1], [0.2, 1])})`,
                opacity: interpolate(pIn, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
              }}
            >
              <span style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 800 }}>
                {piece.name}
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 15, opacity: 0.72, marginTop: 2 }}>
                {piece.hex}
              </span>
            </div>
          );
        })}

        {/* Central Tangerine hub */}
        <div
          style={{
            width: 118,
            height: 118,
            borderRadius: 999,
            backgroundColor: PALETTE.tangerine,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            color: PALETTE.ink,
            zIndex: 2,
            transform: `scale(${interpolate(hubPulse, [0, 0.5, 1], [1, 1.12, 1])})`,
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: PALETTE.ink }} />
          <span style={{ fontFamily: FONTS.display, fontSize: 16, fontWeight: 800 }}>Tangerine</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
