import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import {
  Button,
  ElasticSwitch,
  ExpressionScope,
  LiquidRange,
  LiquidTabs,
  StickerBadge,
  type ExpressionLevel,
} from '@mercuryui/ui';
import { At, Fill } from '../components/Stage.tsx';
import { PointerTrack, VirtualPointer, track } from '../components/VirtualPointer.tsx';
import { usePulse } from '../components/AudioMaster.tsx';
import { beat, CUE } from '../timing/beatGrid.ts';
import { ACT3, CX, CY } from '../timing/layout.ts';
import { DARK_CANVAS, DARK_SURFACE, INK, MATERIALS, MILK, MINT } from '../palette.ts';
import {
  clamp,
  easeInOutQuart,
  easeOutExpo,
  lerp,
  pressSquish,
  prog,
  spr,
  springAt,
  SPR,
} from '../motion/springs.ts';

const NOOP = () => {};

const EXPR_LEVELS: readonly ExpressionLevel[] = ['essential', 'expressive', 'experimental'];
const EXPR_META: Record<ExpressionLevel, { title: string; token: string; cardRadius: number; tilt: number; scale: number; accent: string }> = {
  essential: {
    title: 'essential',
    token: 'radius 12px · tilt 0° · quiet',
    cardRadius: 16,
    tilt: 0,
    scale: 0.96,
    accent: '#AFE4FF',
  },
  expressive: {
    title: 'expressive',
    token: 'pill + asym · tilt 2° · tactile',
    cardRadius: 34,
    tilt: -0.9,
    scale: 1.0,
    accent: '#FFE58F',
  },
  experimental: {
    title: 'experimental',
    token: 'radius 42px · tilt 8.5° · elastic',
    cardRadius: 46,
    tilt: -2.4,
    scale: 1.05,
    accent: '#65EFBD',
  },
};

const CLUSTER_TABS = [
  { value: '0', label: 'Build' },
  { value: '1', label: 'Ship' },
  { value: '2', label: 'Feel' },
];

export const ACT3_POINTER: PointerTrack = track(
  [
    // Approach centered Theme Toggle during the 2-beat silent breath (53.8 -> 55.25)
    { frame: beat(53.5), x: CX + 220, y: CY + 190 },
    { frame: beat(53.9), x: CX, y: CY, cfg: { response: 0.45, dampingRatio: 0.92 } },
    // Hide during the drop explosion, return for unhurried Experimental taps at 65.5, 67.0, 68.5
    { frame: beat(64.5), x: 640, y: 620 },
    { frame: beat(64.9), x: 752, y: 526, cfg: { response: 0.3, dampingRatio: 0.88 } },
    { frame: beat(66.4), x: 894, y: 526, cfg: { response: 0.3, dampingRatio: 0.88 } },
    { frame: beat(67.8), x: 1348, y: 422, cfg: { response: 0.32, dampingRatio: 0.88 } },
  ],
  [
    { down: beat(CUE.togglePress), up: beat(CUE.drop) + 2 },
    { down: beat(CUE.expTab1), up: beat(CUE.expTab1) + 7 },
    { down: beat(CUE.expTab2), up: beat(CUE.expTab2) + 7 },
    { down: beat(CUE.expSwitch), up: beat(CUE.expSwitch) + 8 },
  ],
  [
    [beat(53.6), beat(56.3)],
    [beat(64.6), beat(69.7)],
  ],
);

function exprAt(frame: number): ExpressionLevel {
  if (frame < beat(CUE.expressive)) return 'essential';
  if (frame < beat(CUE.experimental)) return 'expressive';
  return 'experimental';
}

export const Act3ExpressionDrop: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = usePulse();

  // ── Phase A: 10 Matte Materials Diagonal Cascade (beats 40..49.5) ──
  const wipeIn = easeOutExpo(prog(frame, beat(CUE.cascade), beat(CUE.cascade + 0.7)));
  const cardsOut = easeInOutQuart(prog(frame, beat(CUE.cardsExit), beat(CUE.cardsExit + 1.4)));
  const showMaterials = frame < beat(CUE.toggleIn + 0.25);

  // ── Phase B: Centered Theme Toggle + 2-beat Breath (beats 50..56) ──
  const toggleEnter = spr(frame, 0, [{ frame: beat(CUE.toggleIn), target: 1, cfg: SPR.tactile }]);
  const toggleSq = pressSquish(frame, [{ down: beat(CUE.togglePress), up: beat(CUE.drop) + 2 }], 1.6);

  // ── Phase C: HARD DROP on Beat 56 into Ink Dark Mode + Live ExpressionScope Morph ──
  const dropP = easeOutExpo(prog(frame, beat(CUE.drop), beat(CUE.drop + 0.85)));
  const dropRadius = lerp(52, 1360, dropP);
  const isDark = frame >= beat(CUE.drop);

  const expr = exprAt(frame);
  const exprIdx = EXPR_LEVELS.indexOf(expr);
  const meta = EXPR_META[expr];

  // Bouncy spring amplitude grows with expression level!
  const exprIndexSpring = spr(
    frame,
    0,
    [
      { frame: beat(CUE.expressive), target: 1, cfg: SPR.tactile },
      { frame: beat(CUE.experimental), target: 2, cfg: SPR.boing },
    ],
    SPR.snappy,
  );
  const morphBounce =
    frame >= beat(CUE.experimental)
      ? spr(frame, 0.86, [{ frame: beat(CUE.experimental), target: 1, cfg: SPR.boing }])
      : frame >= beat(CUE.expressive)
        ? spr(frame, 0.92, [{ frame: beat(CUE.expressive), target: 1, cfg: SPR.tactile }])
        : spr(frame, 0.72, [{ frame: beat(CUE.drop), target: 1, cfg: SPR.snap }]);

  // Live taps inside Experimental mode (beats 65.5, 67.0, 68.5)
  const clusterTabIdx = frame >= beat(CUE.expTab2) ? 2 : frame >= beat(CUE.expTab1) ? 1 : 0;
  const clusterTabSpring = springAt(frame, 0, [
    { frame: beat(CUE.expTab1), target: 1, cfg: SPR.boing },
    { frame: beat(CUE.expTab2), target: 2, cfg: SPR.boing },
  ]);
  const tabsRef = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const el = tabsRef.current?.querySelector<HTMLElement>('[aria-hidden="true"]');
    if (!el) return;
    const left = 4 + clusterTabSpring.value * 142;
    const stretch = clamp(Math.abs(clusterTabSpring.velocity) * 0.03, 0, 0.18);
    el.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0) scaleX(${(1 + stretch).toFixed(3)})`;
    el.style.width = '140px';
  }, [clusterTabSpring.value, clusterTabSpring.velocity]);

  const swChecked = frame >= beat(CUE.expSwitch);
  const swTravel = spr(frame, 0, [{ frame: beat(CUE.expSwitch), target: 1, cfg: SPR.boing }]);
  const swRef = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const sw = swRef.current?.querySelector<HTMLElement>('[role="switch"]');
    const thumb = sw?.querySelector<HTMLElement>('span');
    if (!sw || !thumb) return;
    sw.style.background = swTravel > 0.5 ? '#2B2C36' : 'rgba(246,246,249,0.22)';
    const w = 28 + Math.abs(swTravel - Math.round(swTravel)) * 20;
    thumb.style.width = `${w.toFixed(1)}px`;
    thumb.style.transform = `translate3d(${(swTravel * (54 - w)).toFixed(1)}px, 0, 0)`;
    thumb.style.background = swTravel > 0.5 ? MINT : MILK;
  }, [swTravel]);

  // Collapse into circular OrbitMenu trigger on Beat 70.5 -> 72 (seamless match cut into Act IV!)
  const collapseP = easeInOutQuart(prog(frame, beat(CUE.orbitTrigger), beat(71.85)));
  const triggerPop = spr(frame, 0, [{ frame: beat(71.25), target: 1, cfg: SPR.snap }]);

  // Beat-synced pulse on dark drop
  const kickScale = isDark ? 1 + pulse.hit * 0.015 : 1;

  return (
    <Fill style={{ background: wipeIn >= 0.99 ? MILK : 'transparent', overflow: 'hidden' }}>
      {/* ── PHASE A: 10 Signature Matte Color-Block Materials (beats 20..25) ── */}
      {showMaterials && (
        <Fill
          style={{
            background: MILK,
            clipPath: `inset(0 ${(1 - wipeIn) * 100}% 0 0)`,
            zIndex: 10,
          }}
        >
          {/* Header */}
          <At
            x={CX}
            y={144}
            style={{
              opacity: clamp((1 - cardsOut * 1.4) * wipeIn),
              transform: `translate(-50%,-50%) translateY(${-cardsOut * 40}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <span className="film-title" style={{ fontSize: 54, color: INK, letterSpacing: '-0.036em' }}>
                Ten matte materials.
              </span>
              <span
                className="film-mono"
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  padding: '8px 16px',
                  borderRadius: 999,
                  background: INK,
                  color: MINT,
                }}
              >
                WCAG AA+
              </span>
            </div>
          </At>

          {/* 5 × 2 Color-block Grid */}
          {MATERIALS.map((m, idx) => {
            const col = idx % ACT3.grid.cols;
            const row = Math.floor(idx / ACT3.grid.cols);
            const diag = col + row; // 0..5
            const enter = spr(frame, 0, [{ frame: beat(CUE.cascade + 0.2 + diag * 0.42), target: 1, cfg: SPR.snap }]);
            const ratioIn = spr(frame, 0, [{ frame: beat(CUE.ratioWave + idx * 0.14), target: 1, cfg: SPR.tactile }]);
            const x = ACT3.grid.x0 + col * (ACT3.grid.cardW + ACT3.grid.gap) + ACT3.grid.cardW / 2;
            const y = ACT3.grid.y0 + 36 + row * (ACT3.grid.cardH + ACT3.grid.gap) + ACT3.grid.cardH / 2;
            const exitOff = cardsOut * (140 + diag * 95);
            return (
              <At
                key={m.id}
                x={x - exitOff * 1.1}
                y={y + exitOff * 0.55}
                w={ACT3.grid.cardW}
                h={ACT3.grid.cardH}
                style={{
                  borderRadius: 28,
                  background: m.hex,
                  color: m.on,
                  boxShadow: m.id === 'milk' ? 'inset 0 0 0 2px rgba(11,11,14,0.14)' : 'none',
                  padding: '22px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transform: `translate(-50%,-50%) scale(${lerp(0.68, 1, enter) * (1 - cardsOut * 0.12)}) rotate(${(1 - enter) * -5}deg)`,
                  opacity: clamp(enter * 1.6) * (1 - cardsOut),
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="film-mono"
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      opacity: 0.72,
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="film-mono"
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      padding: '4px 9px',
                      borderRadius: 999,
                      background: m.id === 'ink' ? 'rgba(246,246,249,0.16)' : 'rgba(11,11,14,0.1)',
                      transform: `scale(${lerp(0.5, 1, ratioIn)})`,
                      opacity: clamp(ratioIn * 1.4),
                    }}
                  >
                    {m.ratio}:1
                  </span>
                </div>

                <div>
                  <div style={{ fontSize: 27, fontWeight: 750, letterSpacing: '-0.025em', lineHeight: 1.05 }}>
                    {m.name}
                  </div>
                  <div className="film-mono" style={{ fontSize: 15, opacity: 0.76, marginTop: 6 }}>
                    {m.hex}
                  </div>
                </div>
              </At>
            );
          })}
        </Fill>
      )}

      {/* ── PHASE B: Single Centered Theme Toggle during the 2-Beat Breath (beats 50..56) ── */}
      {frame >= beat(49.4) && !isDark && (
        <Fill style={{ background: MILK, zIndex: 20 }}>
          <At
            x={CX}
            y={CY - 160}
            style={{
              opacity: clamp(toggleEnter * 1.5),
              transform: `translate(-50%,-50%) translateY(${(1 - toggleEnter) * 20}px)`,
            }}
          >
            <span className="film-title" style={{ fontSize: 48, color: INK, letterSpacing: '-0.032em' }}>
              Milk &amp; Ink.
            </span>
          </At>

          <At
            x={CX}
            y={CY}
            w={148}
            h={148}
            style={{
              borderRadius: '50%',
              background: INK,
              color: MILK,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 0 14px #EDEEF3, 0 24px 48px -18px rgba(11,11,14,0.35)',
              transform: `translate(-50%,-50%) scale(${toggleEnter * toggleSq.sx}, ${toggleEnter * toggleSq.sy})`,
            }}
          >
            {/* Sun Icon */}
            <svg width={58} height={58} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <circle cx="10" cy="10" r="3.6" fill="currentColor" stroke="none" />
              <path d="M10 2.3v2M10 15.7v2M2.3 10h2M15.7 10h2M4.6 4.6l1.4 1.4M14 14l1.4 1.4M15.4 4.6L14 6M6 14l-1.4 1.4" />
            </svg>
          </At>

          <At
            x={CX}
            y={CY + 148}
            style={{
              opacity: clamp(toggleEnter * 1.2) * (frame >= beat(CUE.restStart) ? 1 : 0.6),
            }}
          >
            <span className="film-mono" style={{ fontSize: 18, color: '#50515D', letterSpacing: '0.02em' }}>
              {frame >= beat(CUE.restStart) ? 'tap → #08080A' : 'Light / Dark'}
            </span>
          </At>
        </Fill>
      )}

      {/* ── PHASE C: HARD DROP on Beat 28 into Ink Dark Mode (#08080A) + Live ExpressionScope Morph ── */}
      {isDark && (
        <Fill
          className="mx-ink"
          style={{
            background: DARK_CANVAS,
            clipPath: `circle(${dropRadius}px at ${CX}px ${CY}px)`,
            zIndex: 30,
          }}
        >
          {/* Ambient wide-frame luminous matte slabs on dark canvas */}
          <At
            x={160}
            y={220}
            w={400}
            h={400}
            style={{
              borderRadius: meta.cardRadius * 2,
              background: '#FF784F',
              opacity: 0.16 * (1 - collapseP),
              transform: `translate(-50%,-50%) rotate(${meta.tilt * 2}deg) scale(${1 + pulse.bass * 0.08})`,
            }}
          />
          <At
            x={1780}
            y={860}
            w={440}
            h={440}
            style={{
              borderRadius: '50%',
              background: '#65EFBD',
              opacity: 0.14 * (1 - collapseP),
              transform: `translate(-50%,-50%) scale(${1 + pulse.bass * 0.08})`,
            }}
          />

          {/* Main Morphing Expression Cluster (collapses into center Orbit trigger on beat 35) */}
          <Fill
            style={{
              transform: `scale(${kickScale * (1 - collapseP * 0.88)}) rotate(${collapseP * 14}deg)`,
              opacity: 1 - clamp((collapseP - 0.55) / 0.45),
              transformOrigin: '50% 50%',
            }}
          >
            {/* Top title + Theme pill */}
            <At x={CX} y={134}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    className="film-mono"
                    style={{
                      fontSize: 15,
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: DARK_SURFACE,
                      color: MINT,
                      boxShadow: 'inset 0 0 0 1px rgba(246,246,249,0.12)',
                    }}
                  >
                    Ink Dark · #08080A
                  </span>
                  <span
                    className="film-mono"
                    style={{
                      fontSize: 15,
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: meta.accent,
                      color: INK,
                      fontWeight: 600,
                    }}
                  >
                    {meta.token}
                  </span>
                </div>
                <span className="film-title" style={{ fontSize: 56, color: MILK, letterSpacing: '-0.036em' }}>
                  Three expression levels.
                </span>
              </div>
            </At>

            {/* Real ExpressionScope wrapping real @mercuryui/ui components! */}
            <ExpressionScope level={expr}>
              <At
                x={CX}
                y={530}
                w={960}
                style={{
                  borderRadius: meta.cardRadius,
                  background: DARK_SURFACE,
                  boxShadow: 'inset 0 0 0 1px rgba(246,246,249,0.1)',
                  padding: '38px 42px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 28,
                  transform: `translate(-50%,-50%) scale(${meta.scale * morphBounce}) rotate(${meta.tilt}deg)`,
                }}
              >
                {/* Row 1: Asymmetric Buttons + StickerBadges + ElasticSwitch */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ transform: `scale(1.16) rotate(${expr === 'experimental' ? -2.5 : 0}deg)` }}>
                      <Button material="tangerine" shape="asymmetric" size="lg">
                        Deploy
                      </Button>
                    </div>
                    <div style={{ transform: `scale(1.16) rotate(${expr === 'experimental' ? 2 : 0}deg)`, marginLeft: 10 }}>
                      <Button material="butter" shape="pill" size="lg">
                        Preview
                      </Button>
                    </div>
                    <div style={{ marginLeft: 8, transform: `scale(1.15) rotate(${expr === 'experimental' ? -4 : expr === 'expressive' ? -1.5 : 0}deg)` }}>
                      <StickerBadge material="periwinkle">
                        {expr}
                      </StickerBadge>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 38 }}>
                    <span className="film-mono" style={{ fontSize: 15, color: '#A5A6B4' }}>
                      {swChecked ? 'LIVE' : 'STANDBY'}
                    </span>
                    <div ref={swRef} style={{ transform: 'scale(1.42)', transformOrigin: 'right center' }}>
                      <ElasticSwitch checked={swChecked} onCheckedChange={NOOP} />
                    </div>
                  </div>
                </div>

                {/* Row 2: Real LiquidTabs (tapped live on beats 32.5 and 33.5) + Matte Swatch Pill */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
                  <div
                    ref={tabsRef}
                    className="film-tabs"
                    style={{
                      padding: 6,
                      borderRadius: expr === 'essential' ? 14 : 999,
                      background: '#22222A',
                    }}
                  >
                    <LiquidTabs
                      options={CLUSTER_TABS}
                      value={String(clusterTabIdx)}
                      onValueChange={NOOP}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: 12 }}>
                    <StickerBadge material="pistachio" rotate={expr === 'experimental' ? 4 : 0}>
                      48px touch
                    </StickerBadge>
                    <StickerBadge material="bubblegum" rotate={expr === 'experimental' ? -3.5 : 0}>
                      Base UI
                    </StickerBadge>
                  </div>
                </div>

                {/* Row 3: Real LiquidRange whose height & feel mutate with ExpressionScope tokens */}
                <div style={{ paddingTop: 4 }}>
                  <LiquidRange
                    label="Spring amplitude"
                    value={expr === 'essential' ? 35 : expr === 'expressive' ? 68 : 94}
                    onValueChange={NOOP}
                    min={0}
                    max={100}
                    fillColor={meta.accent}
                    trackColor="#262630"
                    ticks={11}
                    formatValue={(v) => `${v}%`}
                    formatThumb={(v) => `${v}`}
                  />
                </div>
              </At>
            </ExpressionScope>

            {/* Bottom Expression Mode Selector Pill (locks onto essential -> expressive -> experimental) */}
            <At x={CX} y={918}>
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  padding: 8,
                  borderRadius: 999,
                  background: DARK_SURFACE,
                  boxShadow: 'inset 0 0 0 1px rgba(246,246,249,0.12)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 8 + exprIndexSpring * 214,
                    top: 8,
                    width: 214,
                    height: 56,
                    borderRadius: 999,
                    background: MINT,
                  }}
                />
                {EXPR_LEVELS.map((lv, idx) => {
                  const active = idx === exprIdx;
                  return (
                    <div
                      key={lv}
                      style={{
                        position: 'relative',
                        zIndex: 2,
                        width: 214,
                        height: 56,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 22,
                        fontWeight: 750,
                        letterSpacing: '-0.02em',
                        color: active ? INK : '#B6B7C4',
                      }}
                    >
                      {lv}
                    </div>
                  );
                })}
              </div>
            </At>
          </Fill>

          {/* Radial collapse -> OrbitMenu round trigger at exact center for Beat 36 match cut */}
          {frame >= beat(CUE.orbitTrigger) && (
            <At
              x={CX}
              y={CY + 20}
              w={124}
              h={124}
              style={{
                borderRadius: '50%',
                background: MINT,
                color: INK,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 54,
                fontWeight: 600,
                boxShadow: '0 0 0 14px rgba(101,239,189,0.16)',
                transform: `translate(-50%,-50%) scale(${triggerPop * (1 + pulse.hit * 0.06)})`,
                zIndex: 50,
              }}
            >
              +
            </At>
          )}
        </Fill>
      )}

      <VirtualPointer track={ACT3_POINTER} frame={frame} tone={isDark ? 'milk' : 'ink'} />
    </Fill>
  );
};
