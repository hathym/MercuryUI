import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import {
  Button,
  DynamicIsland,
  ElasticSwitch,
  LiquidRange,
  LiquidTabs,
  StickerBadge,
} from '@mercuryui/ui';
import { At, Fill } from '../components/Stage.tsx';
import { PointerTrack, VirtualPointer, track } from '../components/VirtualPointer.tsx';
import { usePulse } from '../components/AudioMaster.tsx';
import { beat, CUE } from '../timing/beatGrid.ts';
import { ACT2, ARP_VALUES, CX } from '../timing/layout.ts';
import { INK, MILK, MINT } from '../palette.ts';
import {
  clamp,
  easeInOutQuart,
  easeOutCubic,
  lerp,
  pressSquish,
  prog,
  spr,
  springAt,
  SPR,
  type SpringKey,
} from '../motion/springs.ts';

const TAB_OPTIONS = ACT2.tabs.labels.map((label, i) => ({
  value: String(i),
  label,
}));
const TAB_HITS = [1, 2, 0, 3, 1] as const;
const NOOP = () => {};

// Exact design-space centres of interactive targets in Act II
const TAB_Y = 406;
const TAB_X = [747, 889, 1031, 1173] as const;
const BTN_POS = { x: 640, y: 668 };
const DONE_POS = { x: 804, y: 556 };
const SW_POS = { x: 1358, y: 668 };
const RANGE_Y = 880;
const rangeX = (val: number) => 516 + 888 * (0.06 + 0.88 * (val / 100));

/* ── Scripted pointer choreography across Act II (beats 16..40, natural human speed) ── */
const tabMoves = CUE.tabTaps.map((b, i) => ({
  frame: beat(b) - 10,
  x: TAB_X[TAB_HITS[i]],
  y: TAB_Y,
  cfg: { response: 0.26, dampingRatio: 0.88 },
}));
const tabPresses = CUE.tabTaps.map((b) => ({ down: beat(b), up: beat(b) + 7 }));

const rangeMoves = ARP_VALUES.map((v, i) => ({
  frame: beat(CUE.scrubStart + i * CUE.scrubStep) - 3,
  x: rangeX(v) + (i === ARP_VALUES.length - 1 ? 56 : 0),
  y: RANGE_Y,
  cfg: { response: 0.28, dampingRatio: 0.92 },
}));

export const ACT2_POINTER: PointerTrack = track(
  [
    { frame: beat(16.9), x: TAB_X[0], y: 520 },
    ...tabMoves,
    { frame: beat(23.5), x: BTN_POS.x, y: BTN_POS.y, cfg: { response: 0.34, dampingRatio: 0.9 } },
    { frame: beat(27.0), x: DONE_POS.x, y: DONE_POS.y, cfg: { response: 0.34, dampingRatio: 0.9 } },
    { frame: beat(29.3), x: SW_POS.x, y: SW_POS.y, cfg: { response: 0.34, dampingRatio: 0.9 } },
    { frame: beat(31.8), x: rangeX(ARP_VALUES[0]), y: RANGE_Y, cfg: { response: 0.36, dampingRatio: 0.92 } },
    ...rangeMoves,
  ],
  [
    ...tabPresses,
    { down: beat(CUE.buttonPress), up: beat(CUE.popoverOpen) + 2 },
    { down: beat(CUE.popoverClose), up: beat(CUE.popoverClose) + 7 },
    { down: beat(CUE.switchFlick) - 2, up: beat(CUE.switchFlick) + 8 },
    { down: beat(CUE.scrubStart) - 2, up: beat(39.65) },
  ],
  [[beat(16.95), beat(39.85)]],
);

/* ── Deterministic interruptible spring for LiquidTabs pill (velocity preserved across 8th-note retargets!) ── */
const TAB_SPRING_KEYS: SpringKey[] = CUE.tabTaps.map((b, i) => ({
  frame: beat(b),
  target: TAB_HITS[i],
  cfg: { response: 0.44, dampingRatio: 0.72 },
}));

function activeTabIndexAt(frame: number): number {
  let active = 0;
  for (let i = 0; i < CUE.tabTaps.length; i++) {
    if (frame >= beat(CUE.tabTaps[i])) active = TAB_HITS[i];
  }
  return active;
}

function rangeValueAt(frame: number): { value: number; overdrag: number } {
  const keys: SpringKey[] = ARP_VALUES.map((v, i) => ({
    frame: beat(CUE.scrubStart + i * CUE.scrubStep),
    target: v,
    cfg: { response: 0.3, dampingRatio: 0.86 },
  }));
  const sample = springAt(frame, ARP_VALUES[0], keys, SPR.snappy);
  const overIn = prog(frame, beat(38.6), beat(39.45));
  const overOut = prog(frame, beat(39.45), beat(40.0));
  return {
    value: clamp(sample.value, 0, 100),
    overdrag: overIn * (1 - overOut) * 32,
  };
}

export const Act2Springs: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = usePulse();

  // Act I → Act II Morph Handoff (beats 16.0 → 17.15):
  const morphP = easeInOutQuart(prog(frame, beat(CUE.morphIn), beat(CUE.morphIn + 1.15)));
  const cardIn = (delayBeats: number) =>
    spr(frame, 0, [{ frame: beat(CUE.morphIn + delayBeats * 1.4), target: 1, cfg: SPR.tactile }]);

  // Interruptible tab spring sample (index space 0..3)
  const tabSample = springAt(frame, 0, TAB_SPRING_KEYS);
  const activeTabIdx = activeTabIndexAt(frame);
  const activeTabLabel = ACT2.tabs.labels[activeTabIdx];
  const tabVelPx = tabSample.velocity * 142;
  const isRedirecting = frame >= beat(20.6) && frame < beat(23.5) && Math.abs(tabVelPx) > 100;

  // Drive the REAL LiquidTabs pill indicator DOM node deterministically from our analytical spring
  const tabsWrapRef = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const root = tabsWrapRef.current;
    if (!root) return;
    const indicator = root.querySelector<HTMLElement>('[aria-hidden="true"]');
    if (!indicator) return;
    const leftPx = 4 + tabSample.value * 142;
    const stretch = clamp(Math.abs(tabSample.velocity) * 0.032, 0, 0.16);
    indicator.style.transform = `translate3d(${leftPx.toFixed(2)}px, 0, 0) scaleX(${(1 + stretch).toFixed(4)}) scaleY(${(1 - stretch * 0.45).toFixed(4)})`;
    indicator.style.width = '140px';
    indicator.style.transformOrigin = 'center center';
  }, [tabSample.value, tabSample.velocity]);

  // Real ElasticSwitch deterministic thumb physics
  const switchChecked = frame >= beat(CUE.switchFlick);
  const switchPress = pressSquish(frame, [{ down: beat(CUE.switchFlick) - 2, up: beat(CUE.switchFlick) + 7 }], 1.3);
  const switchTravel = spr(frame, 0, [{ frame: beat(CUE.switchFlick), target: 1, cfg: SPR.elastic }]);
  const switchWrapRef = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const root = switchWrapRef.current;
    if (!root) return;
    const thumb = root.querySelector<HTMLElement>('[role="switch"] > span');
    if (!thumb) return;
    const extraW = switchPress.pressed ? 10 : Math.abs(switchTravel - Math.round(switchTravel)) * 18;
    const w = 28 + extraW;
    const tx = switchTravel * (54 - w);
    thumb.style.width = `${w.toFixed(1)}px`;
    thumb.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;
    thumb.style.background = switchTravel > 0.5 ? MINT : MILK;
  }, [switchTravel, switchPress.pressed]);

  // Origin-aware Popover bloom out of Butter Button
  const btnSq = pressSquish(frame, [{ down: beat(CUE.buttonPress), up: beat(CUE.popoverOpen) + 2 }], 1.3);
  const popOpen = spr(frame, 0, [
    { frame: beat(CUE.popoverOpen), target: 1, cfg: SPR.popoverOpen },
    { frame: beat(CUE.popoverClose), target: 0, cfg: SPR.popoverClose },
  ]);
  const doneSq = pressSquish(frame, [{ down: beat(CUE.popoverClose), up: beat(CUE.popoverClose) + 6 }], 1.15);

  // LiquidRange scrub
  const range = rangeValueAt(frame);
  const rangeSqX = 1 + clamp(range.overdrag / 400, 0, 0.068);
  const rangeSqY = 1 - clamp(range.overdrag / 520, 0, 0.052);

  // DynamicIsland morph from pill badge + live waveform
  const islandK = cardIn(0.3);
  const islandTitle =
    frame < beat(24.0)
      ? activeTabLabel
      : frame < beat(29.2)
        ? 'Popover'
        : frame < beat(32.5)
          ? 'Switch'
          : `Range ${Math.round(range.value)}%`;
  const islandSub = isRedirecting
    ? `${tabVelPx >= 0 ? '+' : ''}${Math.round(tabVelPx)} px/s`
    : frame >= beat(CUE.scrubStart)
      ? `${Math.round(range.value)}%`
      : switchChecked
        ? 'Active'
        : '124 BPM';

  const camScale = 1 + 0.024 * prog(frame, beat(16), beat(40)) + 0.008 * pulse.hit;
  const driftX = Math.sin(frame / 83) * 4;
  const driftY = Math.cos(frame / 101) * 3;
  const exitP = prog(frame, beat(39.6), beat(40.1));

  return (
    <Fill style={{ background: MILK, overflow: 'hidden' }}>
      {/* Soft wide-frame matte parallax shapes */}
      <At
        x={170 + driftX * 2.2}
        y={240 + driftY * 2}
        w={460}
        h={460}
        style={{
          borderRadius: '50%',
          background: '#E5F5BC',
          opacity: 0.72 * morphP,
          transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * morphP + pulse.bass * 0.04})`,
        }}
      />
      <At
        x={1760 - driftX * 2.2}
        y={840 - driftY * 2}
        w={520}
        h={520}
        style={{
          borderRadius: '38% 62% 54% 46% / 46% 38% 62% 54%',
          background: '#B8B8FF',
          opacity: 0.68 * morphP,
          transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * morphP + pulse.bass * 0.04})`,
        }}
      />

      <Fill style={{ transform: `translate(${driftX}px, ${driftY}px) scale(${camScale})`, transformOrigin: '50% 50%' }}>
        {/* ── 1. DynamicIsland (Real @mercuryui/ui component) + Audio-Reactive Waveform ── */}
        <At
          x={ACT2.island.x}
          y={176}
          style={{
            transform: `translate(-50%,-50%) scale(${1.32 * lerp(0.55, 1, islandK)})`,
            opacity: clamp(islandK * 1.6),
            zIndex: 40,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 356 }}>
              <DynamicIsland
                state={switchChecked && frame < beat(32.5) ? 'success' : 'idle'}
                title={islandTitle}
                subtitle={islandSub}
              />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                height: 18,
                padding: '0 14px',
                borderRadius: 999,
                background: '#EDEEF3',
              }}
            >
              {pulse.bars.slice(0, 14).map((v, idx) => (
                <span
                  key={idx}
                  style={{
                    width: 4,
                    height: `${Math.max(4, Math.round(4 + v * 13))}px`,
                    borderRadius: 99,
                    background: idx % 3 === 0 ? '#FF784F' : INK,
                    opacity: 0.35 + v * 0.65,
                  }}
                />
              ))}
            </div>
          </div>
        </At>

        {/* ── 2. LiquidTabs heading + Real LiquidTabs with mid-flight redirection ── */}
        <At
          x={CX}
          y={330}
          style={{
            opacity: clamp(cardIn(0.42) * 1.6),
            transform: `translate(-50%,-50%) translateY(${(1 - cardIn(0.42)) * 22}px)`,
            zIndex: 25,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, whiteSpace: 'nowrap' }}>
            <span className="film-title" style={{ fontSize: 38, color: INK, letterSpacing: '-0.032em' }}>
              Interruptible springs.
            </span>
            {isRedirecting && (
              <StickerBadge material="pistachio" rotate={-2}>
                Mid-flight redirect
              </StickerBadge>
            )}
          </div>
        </At>

        <At
          x={CX}
          y={TAB_Y}
          style={{
            transform: `translate(-50%,-50%) translateY(${(1 - cardIn(0.48)) * 26}px)`,
            opacity: clamp(cardIn(0.48) * 1.6),
            zIndex: 25,
          }}
        >
          <div
            ref={tabsWrapRef}
            className="film-tabs"
            style={{
              padding: 8,
              borderRadius: 999,
              background: '#FFFFFF',
              boxShadow: 'inset 0 0 0 1px rgba(11,11,14,0.08)',
            }}
          >
            <LiquidTabs
              options={TAB_OPTIONS}
              value={String(activeTabIdx)}
              onValueChange={NOOP}
              aria-label="Mercury spring demo tabs"
            />
          </div>
        </At>

        {/* ── 3. Bento Row: Left = Butter Asymmetric Button + Origin-Aware Popover | Right = ElasticSwitch ── */}
        <At
          x={700}
          y={624}
          w={456}
          h={224}
          style={{
            borderRadius: 34,
            background: '#FFFFFF',
            boxShadow: 'inset 0 0 0 1px rgba(11,11,14,0.07)',
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translate(-50%,-50%) translateY(${(1 - cardIn(0.55)) * 34}px) scale(${lerp(0.92, 1, cardIn(0.55))})`,
            opacity: clamp(cardIn(0.55) * 1.6),
            zIndex: 35,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 19, fontWeight: 700, color: '#50515D', letterSpacing: '-0.015em' }}>
              Origin-aware
            </span>
            <StickerBadge material="peach" rotate={2}>
              asymmetric
            </StickerBadge>
          </div>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
            <div style={{ transform: `scale(${btnSq.sx * 1.15}, ${btnSq.sy * 1.15})`, transformOrigin: 'left center' }}>
              <Button material="butter" shape="asymmetric" size="lg">
                Field notes
              </Button>
            </div>

            {popOpen > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  left: -8,
                  bottom: 72,
                  width: 390,
                  borderRadius: 28,
                  background: INK,
                  color: MILK,
                  padding: '24px 26px',
                  boxShadow: '0 26px 56px -16px rgba(11,11,14,0.45)',
                  transformOrigin: '80px 100%',
                  transform: `translateY(${(1 - popOpen) * 22}px) scale(${lerp(0.28, 1, popOpen)})`,
                  opacity: clamp(popOpen * 1.4),
                  zIndex: 70,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>Field notes</span>
                  <span style={{ width: 12, height: 12, borderRadius: 99, background: '#FFE58F' }} />
                </div>
                <div style={{ fontSize: 16, color: '#C6C7D1', lineHeight: 1.4, marginBottom: 18 }}>
                  Blooms directly from the trigger geometry.
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div
                    style={{
                      padding: '10px 24px',
                      borderRadius: 999,
                      background: MINT,
                      color: INK,
                      fontWeight: 700,
                      fontSize: 15,
                      transform: `scale(${doneSq.sx}, ${doneSq.sy})`,
                    }}
                  >
                    Done
                  </div>
                </div>
              </div>
            )}
          </div>
        </At>

        {/* Right Card: Real ElasticSwitch */}
        <At
          x={1220}
          y={624}
          w={456}
          h={224}
          style={{
            borderRadius: 34,
            background: switchChecked ? '#E5F5BC' : '#FFFFFF',
            boxShadow: 'inset 0 0 0 1px rgba(11,11,14,0.07)',
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            transform: `translate(-50%,-50%) translateY(${(1 - cardIn(0.62)) * 34}px) scale(${lerp(0.92, 1, cardIn(0.62))})`,
            opacity: clamp(cardIn(0.62) * 1.6),
            zIndex: 20,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 19, fontWeight: 700, color: INK, opacity: 0.72 }}>
              Tactile feedback
            </span>
            <span className="film-mono" style={{ fontSize: 16, fontWeight: 600, color: INK }}>
              {switchChecked ? 'ON · 48px' : 'OFF'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 28, fontWeight: 750, color: INK, letterSpacing: '-0.025em' }}>
              ElasticSwitch
            </div>
            <div
              ref={switchWrapRef}
              style={{
                transform: `scale(${1.55 * switchPress.sx}, ${1.55 * switchPress.sy})`,
                transformOrigin: 'right center',
              }}
            >
              <ElasticSwitch
                checked={switchChecked}
                onCheckedChange={NOOP}
                aria-label="Tactile feedback switch"
              />
            </div>
          </div>
        </At>

        {/* ── 4. Bottom Bento Card: Real LiquidRange (Tangerine fill morphs in from Act I!) ── */}
        <At
          x={CX}
          y={862}
          w={976}
          style={{
            borderRadius: 34,
            background: '#FFFFFF',
            boxShadow: 'inset 0 0 0 1px rgba(11,11,14,0.07)',
            padding: '22px 44px 26px',
            transform: `translate(-50%,-50%) scale(${rangeSqX * (1 + exitP * 0.14)}, ${rangeSqY * (1 + exitP * 0.14)})`,
            opacity: clamp(cardIn(0.22) * 1.8),
            zIndex: 28,
          }}
        >
          <LiquidRange
            label="LiquidRange · Rubber-band scrub"
            value={Math.round(range.value)}
            onValueChange={NOOP}
            min={0}
            max={100}
            fillColor="#FF784F"
            trackColor="#EDEEF3"
            ticks={11}
            formatValue={(v) => `${v}%`}
            formatThumb={(v) => `${v}`}
          />
        </At>

        {/* ── Act I → Act II Tangerine Flood Morph Shell (shrinks from full canvas into the LiquidRange pill) ── */}
        {morphP < 0.995 && (
          <div
            style={{
              position: 'absolute',
              left: lerp(0, 516, morphP),
              top: lerp(0, RANGE_Y - 30, morphP),
              width: lerp(1920, 888, morphP),
              height: lerp(1080, 60, morphP),
              borderRadius: lerp(0, 999, easeOutCubic(morphP)),
              background: '#FF784F',
              zIndex: 80,
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              opacity: morphP > 0.82 ? 1 - (morphP - 0.82) / 0.18 : 1,
            }}
          >
            {morphP < 0.45 && (
              <span
                className="film-title"
                style={{
                  fontSize: 104,
                  color: INK,
                  whiteSpace: 'nowrap',
                  opacity: 1 - clamp(morphP / 0.32),
                  transform: `scale(${1 - morphP * 0.45})`,
                }}
              >
                Hold the interface.
              </span>
            )}
          </div>
        )}

        <VirtualPointer track={ACT2_POINTER} frame={frame} tone="ink" />
      </Fill>
    </Fill>
  );
};
