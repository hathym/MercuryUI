import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Button } from '@mercuryui/ui';
import { FONTS, PALETTE, SPRINGS, Sfx } from '../palette';

const CODE_LINES = [
  { tokens: [{ t: 'import', c: PALETTE.bubblegum }, { t: " { Button, Popover } ", c: PALETTE.milk }, { t: 'from', c: PALETTE.bubblegum }, { t: " '@mercuryui/ui';", c: PALETTE.pistachio }] },
  { tokens: [{ t: 'import', c: PALETTE.bubblegum }, { t: " '@mercuryui/ui/tokens.css';", c: PALETTE.pistachio }] },
  { tokens: [{ t: 'import', c: PALETTE.bubblegum }, { t: " '@mercuryui/ui/styles.css';", c: PALETTE.pistachio }] },
  { tokens: [{ t: '\u00A0', c: PALETTE.milk }] },
  { tokens: [{ t: '<', c: '#A8A29E' }, { t: 'Popover.Root', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '  <', c: '#A8A29E' }, { t: 'Popover.Trigger', c: PALETTE.butter }, { t: ' render={', c: PALETTE.milk }, { t: '<Button>Field notes</Button>', c: PALETTE.sky }, { t: '} />', c: PALETTE.milk }] },
  { tokens: [{ t: '  <', c: '#A8A29E' }, { t: 'Popover.Portal', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '    <', c: '#A8A29E' }, { t: 'Popover.Positioner', c: PALETTE.butter }, { t: ' sideOffset={12}>', c: PALETTE.periwinkle }] },
  { tokens: [{ t: '      <', c: '#A8A29E' }, { t: 'Popover.Popup', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '        <', c: '#A8A29E' }, { t: 'Popover.Title', c: PALETTE.butter }, { t: '>Field notes</', c: PALETTE.milk }, { t: 'Popover.Title', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '        <', c: '#A8A29E' }, { t: 'Popover.Description', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '          Keep your observations close to the work.', c: '#D6D3CD' }] },
  { tokens: [{ t: '        </', c: '#A8A29E' }, { t: 'Popover.Description', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '      </', c: '#A8A29E' }, { t: 'Popover.Popup', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '    </', c: '#A8A29E' }, { t: 'Popover.Positioner', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '  </', c: '#A8A29E' }, { t: 'Popover.Portal', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
  { tokens: [{ t: '</', c: '#A8A29E' }, { t: 'Popover.Root', c: PALETTE.butter }, { t: '>', c: '#A8A29E' }] },
];

export const Scene5CodeToUI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame: frame - 4, fps, config: SPRINGS.snappy });
  const leftIn = spring({ frame: frame - 10, fps, config: SPRINGS.fluid });
  const rightIn = spring({ frame: frame - 18, fps, config: SPRINGS.fluid });

  // Button click at frame 92 -> Popover morphs out from trigger at frame 98!
  const btnPress = interpolate(frame, [88, 94, 102], [1, 0.91, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const popOpen = spring({ frame: frame - 98, fps, config: SPRINGS.bouncy });

  // Simulated cursor glides smoothly onto the button
  const cursorIn = spring({ frame: frame - 48, fps, config: SPRINGS.fluid });
  const cursorX = interpolate(cursorIn, [0, 1], [170, 0]);
  const cursorY = interpolate(cursorIn, [0, 1], [140, 0]);
  const cursorOpacity = interpolate(frame, [45, 58, 125, 145], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      data-theme="light"
      style={{
        backgroundColor: PALETTE.milk,
        color: PALETTE.ink,
        padding: '68px 96px',
        display: 'flex',
        flexDirection: 'column',
        gap: 36,
      }}
    >
      <Sfx kind="tap" at={91} volume={0.75} />
      <Sfx kind="pop" at={99} volume={0.8} />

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
              color: '#6B665F',
              marginBottom: 8,
            }}
          >
            04 · BUILT ON BASE UI · ZERO LOCK-IN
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
            Clean JSX. Origin-aware motion.
          </h2>
        </div>

        <span
          style={{
            padding: '10px 22px',
            borderRadius: 999,
            backgroundColor: PALETTE.butter,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          @layer mx.components
        </span>
      </div>

      {/* Split panel */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 32 }}>
        {/* Left: Code card */}
        <div
          style={{
            backgroundColor: PALETTE.ink,
            color: PALETTE.milk,
            borderRadius: 40,
            padding: '38px 44px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translateY(${interpolate(leftIn, [0, 1], [32, 0])}px)`,
            opacity: interpolate(leftIn, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ width: 13, height: 13, borderRadius: 999, backgroundColor: PALETTE.tangerine }} />
              <span style={{ width: 13, height: 13, borderRadius: 999, backgroundColor: PALETTE.butter }} />
              <span style={{ width: 13, height: 13, borderRadius: 999, backgroundColor: PALETTE.pistachio }} />
            </div>
            <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: '#A8A29E' }}>Example.tsx</span>
          </div>

          <pre
            style={{
              margin: 0,
              flex: 1,
              fontFamily: FONTS.mono,
              fontSize: 21,
              lineHeight: 1.62,
              whiteSpace: 'pre',
              overflow: 'hidden',
            }}
          >
            {CODE_LINES.map((line, i) => {
              const lineReveal = interpolate(frame, [14 + i * 2.5, 22 + i * 2.5], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div key={i} style={{ opacity: lineReveal }}>
                  {line.tokens.map((tok, j) => (
                    <span key={j} style={{ color: tok.c }}>
                      {tok.t}
                    </span>
                  ))}
                </div>
              );
            })}
          </pre>
        </div>

        {/* Right: Live Preview Stage */}
        <div
          style={{
            backgroundColor: PALETTE.milkCard,
            borderRadius: 40,
            padding: '44px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            transform: `translateY(${interpolate(rightIn, [0, 1], [32, 0])}px)`,
            opacity: interpolate(rightIn, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 28,
              left: 34,
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 700,
              color: '#6B665F',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Live Output
          </span>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
              marginTop: -40,
            }}
          >
            {/* Trigger Button */}
            <div style={{ position: 'relative', transform: `scale(${btnPress})` }}>
              <Button
                variant="primary"
                size="lg"
                style={{ fontSize: 24, padding: '18px 36px' }}
              >
                Field notes
              </Button>

              {/* Pointer cursor */}
              <svg
                width="34"
                height="34"
                viewBox="0 0 24 24"
                style={{
                  position: 'absolute',
                  right: -8,
                  bottom: -18,
                  opacity: cursorOpacity,
                  transform: `translate(${cursorX}px, ${cursorY}px) scale(${btnPress < 0.96 ? 0.88 : 1})`,
                  filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.22))',
                }}
              >
                <path
                  d="M4 2l15 10.5-6.6 1.4 3.4 6.7-2.6 1.3-3.4-6.7L4 20V2z"
                  fill={PALETTE.ink}
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Origin-aware Popover emerging directly from button */}
            <div
              style={{
                width: 440,
                borderRadius: 30,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(23,23,23,0.08)',
                boxShadow: '0 24px 60px rgba(23,23,23,0.12)',
                padding: '30px 32px',
                transformOrigin: 'top center',
                transform: `scale(${interpolate(popOpen, [0, 1], [0.55, 1])}) translateY(${interpolate(popOpen, [0, 1], [-36, 0])}px)`,
                opacity: interpolate(popOpen, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
              }}
            >
              <div style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 800, color: PALETTE.ink }}>
                Field notes
              </div>
              <p style={{ margin: '10px 0 24px', fontSize: 20, lineHeight: 1.45, color: '#57534E' }}>
                Keep your observations close to the work. Opens from its trigger, closes on Escape.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                <Button material="butter" size="md" style={{ fontSize: 18, padding: '11px 24px' }}>
                  Done
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
