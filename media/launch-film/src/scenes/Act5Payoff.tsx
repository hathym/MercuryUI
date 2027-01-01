import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { MercuryMark } from '@mercuryui/ui';
import { At, Fill } from '../components/Stage.tsx';
import { usePulse } from '../components/AudioMaster.tsx';
import { beat, CUE } from '../timing/beatGrid.ts';
import { CX, CY } from '../timing/layout.ts';
import { DARK_CANVAS, DARK_SURFACE, INK, MATERIALS, MILK, MINT } from '../palette.ts';
import { clamp, easeInOutQuart, easeOutCubic, easeOutExpo, lerp, prog, spr, SPR } from '../motion/springs.ts';

const CMD = 'npm install @mercuryui/ui';

export const Act5Payoff: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = usePulse();

  // Occlusion wipe into Dark Ink code stage on Beat 106
  const wipeIn = easeOutExpo(prog(frame, beat(CUE.typeStart), beat(CUE.typeStart + 0.7)));

  // Character-by-character typing synced 1:1 to mechanical key ticks in sfxCues.ts (0.24 beats/char)
  let typedCount = 0;
  for (let i = 0; i < CMD.length; i++) {
    if (frame >= beat(CUE.typeStart + i * CUE.typeStep)) typedCount = i + 1;
  }
  const typed = CMD.slice(0, typedCount);
  const installed = frame >= beat(CUE.typeEnter);
  const installPop = spr(frame, 0, [{ frame: beat(CUE.typeEnter), target: 1, cfg: SPR.snap }]);

  // 3-line JSX snippet pops in cleanly on beats 113.0, 113.6, 114.2
  const l1 = spr(frame, 0, [{ frame: beat(CUE.snippet1), target: 1, cfg: SPR.snap }]);
  const l2 = spr(frame, 0, [{ frame: beat(CUE.snippet2), target: 1, cfg: SPR.snap }]);
  const l3 = spr(frame, 0, [{ frame: beat(CUE.snippet3), target: 1, cfg: SPR.snap }]);

  // Code-to-UI physical collapse into glowing "246 components · React 19 · Base UI" badge bar (116.5..117.75)
  const collapseP = easeInOutQuart(prog(frame, beat(CUE.collapse), beat(CUE.badge)));
  const badgePop = spr(frame, 0, [{ frame: beat(CUE.badge), target: 1, cfg: SPR.tactile }]);

  // Beat 119.5: Clean radial wipe from Ink Dark to Milk Light on the final warm Fmaj9 chord
  const lockWipe = easeOutExpo(prog(frame, beat(CUE.wipe), beat(CUE.lockup)));
  const showLockup = frame >= beat(CUE.wipe);

  // Final lockup settles completely by Beat 121 (frame 3513) -> crisp 1.45s STILL hold to frame 3600!
  const isStill = frame >= beat(CUE.still);
  const lockMark = isStill ? 1 : easeOutCubic(prog(frame, beat(CUE.wipe + 0.25), beat(CUE.still - 0.3)));
  const lockTag = isStill ? 1 : easeOutCubic(prog(frame, beat(CUE.wipe + 0.55), beat(CUE.still - 0.12)));
  const lockUrl = isStill ? 1 : easeOutCubic(prog(frame, beat(CUE.wipe + 0.78), beat(CUE.still)));

  return (
    <Fill style={{ overflow: 'hidden' }}>
      {/* ── PHASE A: Ink Dark Code Stage -> Physical Collapse to Glowing Badge Bar (beats 52..58.5) ── */}
      {frame < beat(CUE.lockup + 0.1) && (
        <Fill
          className="mx-ink"
          style={{
            background: DARK_CANVAS,
            clipPath: `inset(0 0 0 ${(1 - wipeIn) * 100}%)`,
            zIndex: 10,
          }}
        >
          {/* Morphing Code Editor Box that physically collapses into the 246-component pill bar */}
          <At
            x={CX}
            y={CY}
            w={lerp(960, 820, collapseP)}
            h={lerp(560, 108, collapseP)}
            style={{
              borderRadius: lerp(36, 999, collapseP),
              background: collapseP > 0.72 ? DARK_SURFACE : DARK_SURFACE,
              boxShadow:
                collapseP > 0.55
                  ? `0 0 0 2.5px ${MINT}, 0 0 64px -8px rgba(101,239,189,0.42)`
                  : 'inset 0 0 0 1px rgba(246,246,249,0.12), 0 32px 64px -20px rgba(0,0,0,0.6)',
              overflow: 'hidden',
              transform: `translate(-50%,-50%) scale(${collapseP > 0.75 ? lerp(0.92, 1.0, badgePop) : 1 + pulse.hit * 0.008})`,
            }}
          >
            {/* Code contents (fade swiftly as box collapses) */}
            {collapseP < 0.75 && (
              <div
                style={{
                  padding: '38px 46px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  opacity: 1 - clamp(collapseP * 2.2),
                  transform: `scale(${1 - collapseP * 0.12})`,
                }}
              >
                {/* Terminal header dots (Mercury matte swatches!) */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <span style={{ width: 14, height: 14, borderRadius: 99, background: '#FF784F' }} />
                    <span style={{ width: 14, height: 14, borderRadius: 99, background: '#FFE58F' }} />
                    <span style={{ width: 14, height: 14, borderRadius: 99, background: '#65EFBD' }} />
                  </div>
                  <span className="film-mono" style={{ fontSize: 16, color: '#7D7F8E' }}>
                    React 19 · @base-ui/react
                  </span>
                </div>

                {/* CLI command typing */}
                <div
                  className="film-mono"
                  style={{
                    fontSize: 42,
                    fontWeight: 500,
                    color: MILK,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '22px 28px',
                    borderRadius: 22,
                    background: '#0D0D12',
                    boxShadow: 'inset 0 0 0 1px rgba(246,246,249,0.08)',
                  }}
                >
                  <span style={{ color: MINT }}>$</span>
                  <span>{typed}</span>
                  {!installed && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: 18,
                        height: 40,
                        borderRadius: 4,
                        background: MINT,
                        opacity: Math.floor(frame / 10) % 2 === 0 ? 1 : 0.2,
                      }}
                    />
                  )}
                </div>

                {/* Install confirmation */}
                <div
                  className="film-mono"
                  style={{
                    fontSize: 20,
                    color: MINT,
                    height: 28,
                    opacity: installed ? clamp(installPop * 1.6) : 0,
                    transform: `translateY(${(1 - installPop) * 10}px)`,
                  }}
                >
                  ✓ installed @mercuryui/ui · 246 components, hooks &amp; utilities
                </div>

                {/* Clean 3-line JSX Provider Snippet */}
                <div
                  className="film-mono"
                  style={{
                    fontSize: 26,
                    lineHeight: 1.55,
                    padding: '22px 28px',
                    borderRadius: 22,
                    background: '#111117',
                    boxShadow: 'inset 0 0 0 1px rgba(246,246,249,0.07)',
                  }}
                >
                  <div style={{ opacity: clamp(l1 * 1.5), transform: `translateY(${(1 - l1) * 12}px)` }}>
                    <span style={{ color: '#8A8C9E' }}>&lt;</span>
                    <span style={{ color: '#65EFBD' }}>ThemeProvider</span>{' '}
                    <span style={{ color: '#FFE58F' }}>defaultTheme</span>
                    <span style={{ color: '#8A8C9E' }}>=</span>
                    <span style={{ color: '#FFD9BD' }}>&quot;system&quot;</span>
                    <span style={{ color: '#8A8C9E' }}>&gt;</span>
                  </div>
                  <div style={{ paddingLeft: 32, opacity: clamp(l2 * 1.5), transform: `translateY(${(1 - l2) * 12}px)` }}>
                    <span style={{ color: '#8A8C9E' }}>&lt;</span>
                    <span style={{ color: '#B8B8FF' }}>MotionProvider</span>{' '}
                    <span style={{ color: '#FFE58F' }}>mode</span>
                    <span style={{ color: '#8A8C9E' }}>=</span>
                    <span style={{ color: '#FFD9BD' }}>&quot;liquid&quot;</span>
                    <span style={{ color: '#8A8C9E' }}>&gt;</span>
                  </div>
                  <div style={{ paddingLeft: 64, opacity: clamp(l3 * 1.5), transform: `translateY(${(1 - l3) * 12}px)` }}>
                    <span style={{ color: '#8A8C9E' }}>&lt;</span>
                    <span style={{ color: '#FF784F' }}>App</span>{' '}
                    <span style={{ color: '#8A8C9E' }}>/&gt;</span>
                  </div>
                </div>
              </div>
            )}

            {/* Collapsed Glowing Badge Bar: "246 components · React 19 · Base UI" */}
            {collapseP > 0.45 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 20,
                  opacity: clamp((collapseP - 0.5) * 2.4),
                  color: MILK,
                }}
              >
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 99,
                    background: MINT,
                    boxShadow: `0 0 18px ${MINT}`,
                  }}
                />
                <span className="film-title" style={{ fontSize: 34, letterSpacing: '-0.025em' }}>
                  246 components
                </span>
                <span style={{ color: '#616270', fontSize: 28 }}>·</span>
                <span className="film-title" style={{ fontSize: 34, color: '#FFE58F', letterSpacing: '-0.025em' }}>
                  React 19
                </span>
                <span style={{ color: '#616270', fontSize: 28 }}>·</span>
                <span className="film-title" style={{ fontSize: 34, color: '#B8B8FF', letterSpacing: '-0.025em' }}>
                  Base UI
                </span>
              </div>
            )}
          </At>
        </Fill>
      )}

      {/* ── PHASE B: Final Beat-Locked Hero Lockup on Milk Light (beats 58..62, crisp 1.45s still hold!) ── */}
      {showLockup && (
        <Fill
          style={{
            background: MILK,
            clipPath: `circle(${lerp(80, 1450, lockWipe)}px at ${CX}px ${CY}px)`,
            zIndex: 20,
          }}
        >
          {/* Quiet wide-frame signature matte corner pebbles (cropped cleanly in 1:1 square) */}
          <At
            x={135}
            y={180}
            w={290}
            h={290}
            style={{ borderRadius: '50%', background: '#FF784F', opacity: 0.92 }}
          />
          <At
            x={1785}
            y={900}
            w={340}
            h={340}
            style={{ borderRadius: '44% 56% 52% 48% / 50% 42% 58% 50%', background: '#E5F5BC', opacity: 0.95 }}
          />
          <At
            x={1785}
            y={185}
            w={220}
            h={220}
            style={{ borderRadius: '64px 22px 64px 22px', background: '#B8B8FF', opacity: 0.92 }}
          />
          <At
            x={135}
            y={905}
            w={260}
            h={168}
            style={{ borderRadius: 999, background: '#FFE58F', opacity: 0.95 }}
          />

          {/* Optically Centered Hero Lockup (100% static from beat 59 / frame 1713 -> 1800) */}
          <At x={CX} y={CY - 12}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30 }}>
              {/* Emblem + Wordmark */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  opacity: lockMark,
                  transform: `translateY(${(1 - lockMark) * 24}px) scale(${lerp(0.94, 1, lockMark)})`,
                }}
              >
                <div
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 34,
                    background: INK,
                    color: MINT,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MercuryMark size={74} />
                </div>
                <span
                  className="film-display"
                  style={{
                    fontSize: 120,
                    color: INK,
                    letterSpacing: '-0.044em',
                    lineHeight: 0.95,
                  }}
                >
                  MercuryUI
                </span>
              </div>

              {/* Core Tagline */}
              <div
                className="film-title"
                style={{
                  fontSize: 48,
                  color: INK,
                  letterSpacing: '-0.032em',
                  opacity: lockTag,
                  transform: `translateY(${(1 - lockTag) * 16}px)`,
                }}
              >
                Hold the interface.
              </div>

              {/* Clean URL + 10 signature matte dots */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 22,
                  marginTop: 6,
                  opacity: lockUrl,
                  transform: `translateY(${(1 - lockUrl) * 14}px)`,
                }}
              >
                <div
                  className="film-mono"
                  style={{
                    fontSize: 24,
                    fontWeight: 500,
                    padding: '14px 32px',
                    borderRadius: 999,
                    background: INK,
                    color: MILK,
                    letterSpacing: '-0.01em',
                  }}
                >
                  mercuryui.hathym-com.workers.dev
                </div>

                {/* Subtle matte 10-material bar */}
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  {MATERIALS.map((m) => (
                    <span
                      key={m.id}
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 99,
                        background: m.hex,
                        boxShadow: m.id === 'milk' ? 'inset 0 0 0 1.5px rgba(11,11,14,0.22)' : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </At>
        </Fill>
      )}
    </Fill>
  );
};
