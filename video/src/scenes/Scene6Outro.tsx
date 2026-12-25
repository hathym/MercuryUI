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
import { FONTS, PALETTE, SPRINGS, Sfx } from '../palette';

const FLOATING_PILLS = [
  { text: 'Butter', bg: PALETTE.butter, x: -640, y: -310, rot: -8 },
  { text: 'Periwinkle', bg: PALETTE.periwinkle, x: 640, y: -280, rot: 7 },
  { text: 'Pistachio', bg: PALETTE.pistachio, x: -680, y: 290, rot: 6 },
  { text: 'Peach', bg: PALETTE.peach, x: 650, y: 310, rot: -7 },
  { text: 'Sky', bg: PALETTE.sky, x: -490, y: -400, rot: 4 },
  { text: 'Bubblegum', bg: PALETTE.bubblegum, x: 520, y: 390, rot: 5 },
] as const;

export const Scene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoIn = spring({ frame: frame - 8, fps, config: SPRINGS.bouncy });
  const titleIn = spring({ frame: frame - 20, fps, config: SPRINGS.snappy });
  const cmdIn = spring({ frame: frame - 38, fps, config: SPRINGS.bouncy });
  const urlIn = spring({ frame: frame - 56, fps, config: SPRINGS.fluid });

  return (
    <AbsoluteFill
      data-theme="light"
      style={{
        backgroundColor: PALETTE.milk,
        color: PALETTE.ink,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <Sfx kind="pop" at={10} volume={0.65} />
      <Sfx kind="snap" at={38} volume={0.7} />
      <Sfx kind="chime" at={58} volume={0.85} />

      {/* Subtle framing material pills */}
      {FLOATING_PILLS.map((p, idx) => {
        const pIn = spring({ frame: frame - (16 + idx * 5), fps, config: SPRINGS.bouncy });
        const bob = Math.sin(frame * 0.05 + idx * 1.3) * 8;
        return (
          <div
            key={p.text}
            style={{
              position: 'absolute',
              backgroundColor: p.bg,
              color: PALETTE.ink,
              borderRadius: 999,
              padding: '14px 28px',
              fontFamily: FONTS.display,
              fontSize: 22,
              fontWeight: 800,
              transform: `translate(${p.x}px, ${p.y + bob}px) rotate(${p.rot}deg) scale(${interpolate(pIn, [0, 1], [0.3, 1])})`,
              opacity: interpolate(pIn, [0, 0.5], [0, 0.95], { extrapolateRight: 'clamp' }),
            }}
          >
            {p.text}
          </div>
        );
      })}

      {/* Center Lockup */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 38,
            backgroundColor: '#FFFFFF',
            boxShadow: '0 20px 50px rgba(23,23,23,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${interpolate(logoIn, [0, 1], [0.4, 1])})`,
            opacity: interpolate(logoIn, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <Img src={staticFile('mercury-logo.png')} style={{ width: 96, height: 96, objectFit: 'contain' }} />
        </div>

        <div
          style={{
            textAlign: 'center',
            opacity: interpolate(titleIn, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(titleIn, [0, 1], [28, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 108,
              fontWeight: 800,
              letterSpacing: '-0.048em',
              lineHeight: 0.96,
            }}
          >
            MercuryUI
          </div>
          <div
            style={{
              fontSize: 30,
              color: '#57534E',
              marginTop: 14,
              fontWeight: 500,
            }}
          >
            Hold the interface. Open source · Apache 2.0
          </div>
        </div>

        {/* npm install command pill */}
        <div
          style={{
            backgroundColor: PALETTE.ink,
            color: PALETTE.milk,
            borderRadius: 999,
            padding: '22px 44px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontFamily: FONTS.mono,
            fontSize: 30,
            fontWeight: 700,
            marginTop: 12,
            boxShadow: '0 18px 42px rgba(23,23,23,0.16)',
            transform: `scale(${interpolate(cmdIn, [0, 1], [0.8, 1])}) translateY(${interpolate(cmdIn, [0, 1], [20, 0])}px)`,
            opacity: interpolate(cmdIn, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <span style={{ color: PALETTE.tangerine }}>$</span>
          <span>npm install @mercuryui/ui</span>
        </div>

        {/* Live playground URL */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontFamily: FONTS.mono,
            fontSize: 22,
            color: '#4A4742',
            opacity: interpolate(urlIn, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(urlIn, [0, 1], [14, 0])}px)`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: PALETTE.tangerine,
            }}
          />
          <span>mercuryui.hathym-com.workers.dev</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
