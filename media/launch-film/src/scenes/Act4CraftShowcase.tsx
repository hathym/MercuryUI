import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import {
  DraggableColorMixer,
  InteractiveRadialDial,
  MorphingFab,
  RollingPicker,
  SegmentedGauge,
  StickerBadge,
  SwipeableCardWallet,
  type ExpressiveMaterial,
  type WalletCardItem,
} from '@mercuryui/ui';
import { At, Fill } from '../components/Stage.tsx';
import { PointerTrack, VirtualPointer, track } from '../components/VirtualPointer.tsx';
import { usePulse } from '../components/AudioMaster.tsx';
import { beat, CUE } from '../timing/beatGrid.ts';
import { CX, CY, MERIDIAN, ORBIT } from '../timing/layout.ts';
import { arcOrbX, meridianMinutes, MERIDIAN_SCRUB } from '../timing/meridianPath.ts';
import { DARK_CANVAS, DARK_SURFACE, INK, MILK, MINT } from '../palette.ts';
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

/* ── OrbitMenu satellites (beats 36..38) ── */
const ORBIT_ITEMS = [
  { id: 'clock', label: 'Meridian', hex: '#FFE58F', icon: '☀' },
  { id: 'gauge', label: 'Gauge', hex: '#FF784F', icon: '◔' },
  { id: 'wallet', label: 'Wallet', hex: '#E5F5BC', icon: '▤' },
  { id: 'dial', label: 'Dial', hex: '#B8B8FF', icon: '◎' },
  { id: 'mixer', label: 'Mixer', hex: '#FFC9D8', icon: '◐' },
] as const;

/* ── Meridian World Clock data (mirrors apps/playground/src/experiences/WorldClockExperience.tsx) ── */
const WORLD_CITIES = [
  { code: 'PAR', name: 'Paris', offsetMinutes: 60 },
  { code: 'TYO', name: 'Tokyo', offsetMinutes: 540 },
  { code: 'NYC', name: 'New York', offsetMinutes: -300 },
  { code: 'REK', name: 'Reykjavík', offsetMinutes: 0 },
  { code: 'GRU', name: 'São Paulo', offsetMinutes: -180 },
  { code: 'SYD', name: 'Sydney', offsetMinutes: 660 },
] as const;

function getSkyTheme(hourFloat: number) {
  const h = ((hourFloat % 24) + 24) % 24;
  if (h >= 5 && h < 8) return { label: 'First Light · Dawn', bg: '#FFD9BD', fg: INK, orb: '#FF784F', isNight: false };
  if (h >= 8 && h < 12) return { label: 'Crisp Morning', bg: '#FFE58F', fg: INK, orb: '#FF784F', isNight: false };
  if (h >= 12 && h < 17) return { label: 'High Afternoon', bg: '#AFE4FF', fg: INK, orb: '#FFE58F', isNight: false };
  if (h >= 17 && h < 20) return { label: 'Golden Hour', bg: '#FF784F', fg: INK, orb: '#FFE58F', isNight: false };
  if (h >= 20 && h < 22) return { label: 'Blue Twilight', bg: '#B8B8FF', fg: INK, orb: MILK, isNight: false };
  return { label: 'Deep Night', bg: DARK_SURFACE, fg: MILK, orb: '#FFE58F', isNight: true };
}

const pad2 = (n: number) => String(Math.floor(n)).padStart(2, '0');
const HOUR_ITEMS = Array.from({ length: 24 }, (_, h) => ({ value: h, label: pad2(h) }));
const MIN_ITEMS = Array.from({ length: 60 }, (_, m) => ({ value: m, label: pad2(m) }));

function cityTime(utcMin: number, offsetMinutes: number) {
  const raw = utcMin + offsetMinutes;
  const mod = ((raw % 1440) + 1440) % 1440;
  return { hours: Math.floor(mod / 60), mins: Math.floor(mod % 60), totalMins: mod };
}

function arcOrbY(minutes: number): number {
  const f = (((minutes % 1440) + 1440) % 1440) / 1440;
  const vbY = 66 - Math.sin(f * Math.PI) * 46;
  return MERIDIAN.arc.y + (vbY / 84) * MERIDIAN.arc.h;
}

const WALLET_CARDS: WalletCardItem[] = [
  { id: 'c1', title: 'Mercury Mint', subtitle: 'Studio Operating', amount: '$24,800', last4: '4096', material: 'pistachio' as ExpressiveMaterial },
  { id: 'c2', title: 'Tangerine Reserve', subtitle: 'Hardware Lab', amount: '$12,450', last4: '8821', material: 'tangerine' as ExpressiveMaterial },
  { id: 'c3', title: 'Sky Vault', subtitle: 'Design Systems', amount: '$48,920', last4: '1904', material: 'sky' as ExpressiveMaterial },
  { id: 'c4', title: 'Ink Black', subtitle: 'Executive', amount: '$96,100', last4: '0001', material: 'ink' as ExpressiveMaterial },
];

/* ── Scripted pointer for Act IV (60s natural speed: Orbit pick + Meridian solar drag + Tactile Studio) ── */
const meridianWaypoints = Array.from({ length: 16 }, (_, i) => {
  const p = i / 15;
  const b = lerp(MERIDIAN_SCRUB.startBeat, MERIDIAN_SCRUB.endBeat, p);
  const f = beat(b);
  const mins = meridianMinutes(f);
  return { frame: f, x: arcOrbX(mins), y: arcOrbY(mins), cfg: { response: 0.16, dampingRatio: 0.96 } };
});

export const ACT4_POINTER: PointerTrack = track(
  [
    // 1. Click top OrbitMenu item ("Meridian")
    { frame: beat(73.7), x: CX + 130, y: ORBIT.y - 120 },
    { frame: beat(74.2), x: CX, y: ORBIT.y - ORBIT.radius, cfg: { response: 0.32, dampingRatio: 0.9 } },
    // 2. Grab Meridian solar orb at Dawn (06:30) and drag smoothly across to Deep Night (22:15)
    { frame: beat(76.6), x: arcOrbX(MERIDIAN_SCRUB.fromMin), y: arcOrbY(MERIDIAN_SCRUB.fromMin), cfg: { response: 0.3, dampingRatio: 0.92 } },
    ...meridianWaypoints,
    // 3. Montage gestures (4 beats per control: 86, 90, 94, 98, 102)
    { frame: beat(90.5), x: CX, y: CY + 130, cfg: { response: 0.28, dampingRatio: 0.9 } },
    { frame: beat(94.5), x: CX + 90, y: CY + 30, cfg: { response: 0.28, dampingRatio: 0.9 } },
    { frame: beat(95.05), x: CX - 190, y: CY + 18, cfg: { response: 0.36, dampingRatio: 0.86 } },
    { frame: beat(102.4), x: CX - 165, y: CY - 10, cfg: { response: 0.26, dampingRatio: 0.9 } },
    { frame: beat(102.75), x: CX + 165, y: CY - 10, cfg: { response: 0.85, dampingRatio: 0.94 } },
  ],
  [
    { down: beat(CUE.orbitPick), up: beat(CUE.orbitPick) + 7 },
    { down: beat(CUE.meridianGrab), up: beat(CUE.meridianRelease) },
    { down: beat(91.0), up: beat(91.5) },
    { down: beat(95.0), up: beat(95.7) },
    { down: beat(102.6), up: beat(105.0) },
  ],
  [
    [beat(73.8), beat(75.8)],
    [beat(76.65), beat(85.2)],
    [beat(90.4), beat(92.4)],
    [beat(94.5), beat(96.6)],
    [beat(102.4), beat(105.6)],
  ],
);

function blendHex(a: readonly [number, number, number], b: readonly [number, number, number], ratio: number): string {
  const r = Math.round(a[0] * (1 - ratio) + b[0] * ratio);
  const g = Math.round(a[1] * (1 - ratio) + b[1] * ratio);
  const bl = Math.round(a[2] * (1 - ratio) + b[2] * ratio);
  return `#${[r, g, bl].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

export const Act4CraftShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = usePulse();

  // ── Phase A: OrbitMenu (beats 72..76) ──
  const inOrbit = frame < beat(CUE.meridianCut + 0.7);
  const orbitExpand = spr(frame, 0, [{ frame: beat(CUE.orbitOpen), target: 1, cfg: SPR.tactile }]);
  const pickSq = pressSquish(frame, [{ down: beat(CUE.orbitPick), up: beat(CUE.orbitPick) + 7 }], 1.3);

  // Match cut on Beat 76: OrbitMenu circular ring expands straight into Meridian World Clock!
  const meridianWipe = easeOutExpo(prog(frame, beat(CUE.meridianCut), beat(CUE.meridianCut + 0.75)));
  const inMeridian = frame >= beat(CUE.meridianCut) && frame < beat(86.8);

  // Meridian solar state (Paris = UTC+60)
  const parMin = meridianMinutes(frame);
  const utcMin = parMin - 60;
  const parHours = Math.floor(parMin / 60);
  const parMins = Math.floor(parMin % 60);
  const parSky = getSkyTheme(parMin / 60);
  const dayFrac = (((parMin % 1440) + 1440) % 1440) / 1440;
  const svgOrbX = 20 + dayFrac * 360;
  const svgOrbY = 66 - Math.sin(dayFrac * Math.PI) * 46;

  // ── Phase C: Tactile Studio Kinetic Montage (beats 86..106, 4 full beats = ~1.94s each!) ──
  const inMontage = frame >= beat(86);
  const slotIdx = Math.min(4, Math.max(0, Math.floor((frame - beat(86)) / (beat(90) - beat(86)))));

  // 1. SegmentedGauge (beats 86..90)
  const gaugeVal = Math.round(
    springAt(frame, 18, [
      { frame: beat(86.6), target: 42, cfg: SPR.snap },
      { frame: beat(87.2), target: 64, cfg: SPR.snap },
      { frame: beat(87.8), target: 81, cfg: SPR.snap },
      { frame: beat(88.4), target: 92, cfg: SPR.tactile },
      { frame: beat(89.0), target: 98, cfg: SPR.boing },
    ]).value,
  );

  // 2. MorphingFab (beats 90..94)
  const fabOpen = frame >= beat(91.5);
  const fabSq = pressSquish(frame, [{ down: beat(91.0), up: beat(91.5) }], 1.35);

  // 3. SwipeableCardWallet (beats 94..98)
  const walletSwiped = frame >= beat(95.6);
  const walletFlick = spr(frame, 0, [
    { frame: beat(95.0), target: -1, cfg: SPR.throw },
    { frame: beat(95.6), target: 0, cfg: SPR.tactile },
  ]);

  // 4. InteractiveRadialDial (beats 98..102)
  const dialVal = Math.round(
    springAt(frame, 15, [
      { frame: beat(98.5), target: 30, cfg: SPR.snap },
      { frame: beat(99.0), target: 45, cfg: SPR.snap },
      { frame: beat(99.5), target: 60, cfg: SPR.snap },
      { frame: beat(100.0), target: 75, cfg: SPR.snap },
      { frame: beat(100.5), target: 85, cfg: SPR.boing },
    ]).value,
  );

  // 5. DraggableColorMixer (beats 102..106)
  const mixRatio = clamp(prog(frame, beat(102.7), beat(105.0)), 0.12, 0.88);
  const mixedHex = blendHex([255, 120, 79], [184, 184, 255], mixRatio);
  const mixerRef = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const bowl = mixerRef.current?.querySelector<HTMLElement>('[role="slider"]');
    if (!bowl) return;
    bowl.style.background = mixedHex;
    const spans = bowl.querySelectorAll('span');
    if (spans[0]) {
      spans[0].textContent = `Tangerine ${Math.round((1 - mixRatio) * 100)}% + Periwinkle ${Math.round(mixRatio * 100)}%`;
    }
    for (const s of spans) {
      if (s.textContent?.startsWith('#')) s.textContent = mixedHex;
    }
  }, [mixRatio, mixedHex]);

  const montageWipe = (startBeat: number) => easeOutExpo(prog(frame, beat(startBeat), beat(startBeat + 0.65)));
  const kickBump = 1 + pulse.hit * 0.016;

  return (
    <Fill style={{ background: DARK_CANVAS, overflow: 'hidden' }}>
      {/* ── PHASE A: Circular OrbitMenu on Ink Dark Canvas (beats 36..38) ── */}
      {inOrbit && (
        <Fill className="mx-ink" style={{ background: DARK_CANVAS, zIndex: 10 }}>
          <At x={CX} y={156}>
            <span className="film-title" style={{ fontSize: 52, color: MILK, letterSpacing: '-0.036em' }}>
              OrbitMenu.
            </span>
          </At>

          {/* Dashed orbital ring that will match-cut into Meridian's sky circle */}
          <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
            <circle
              cx={CX}
              cy={ORBIT.y}
              r={ORBIT.radius * orbitExpand}
              fill="none"
              stroke={MINT}
              strokeOpacity={0.32}
              strokeWidth={3}
              strokeDasharray="10 14"
            />
          </svg>

          {/* 5 Matte Material Orbit Satellites */}
          {ORBIT_ITEMS.map((item, idx) => {
            const angle = ((-90 + idx * 72) * Math.PI) / 180;
            const itemK = spr(frame, 0, [{ frame: beat(CUE.orbitOpen + 0.1 + idx * 0.32), target: 1, cfg: SPR.boing }]);
            const x = CX + Math.cos(angle) * ORBIT.radius * itemK;
            const y = ORBIT.y + Math.sin(angle) * ORBIT.radius * itemK;
            const isPicked = idx === 0;
            const sq = isPicked ? pickSq : { sx: 1, sy: 1 };
            return (
              <At
                key={item.id}
                x={x}
                y={y}
                w={144}
                h={144}
                style={{
                  borderRadius: '50%',
                  background: item.hex,
                  color: INK,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 4,
                  boxShadow: isPicked && frame >= beat(CUE.orbitPick) ? `0 0 0 8px ${MINT}` : 'none',
                  transform: `translate(-50%,-50%) scale(${itemK * sq.sx}, ${itemK * sq.sy})`,
                }}
              >
                <span style={{ fontSize: 36, lineHeight: 1 }}>{item.icon}</span>
                <span style={{ fontSize: 20, fontWeight: 750, letterSpacing: '-0.02em' }}>{item.label}</span>
              </At>
            );
          })}

          {/* Center Trigger Button (exact continuation from Act III collapse) */}
          <At
            x={CX}
            y={ORBIT.y}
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
              transform: `translate(-50%,-50%) rotate(${orbitExpand * 45}deg)`,
            }}
          >
            +
          </At>
        </Fill>
      )}

      {/* ── PHASE B: Match-Cut Circular Iris -> Meridian World Clock (beats 38..42) ── */}
      {inMeridian && (
        <Fill
          style={{
            background: MILK,
            clipPath: `circle(${lerp(90, 1400, meridianWipe)}px at ${CX}px ${ORBIT.y - ORBIT.radius * (1 - meridianWipe)}px)`,
            zIndex: 20,
          }}
        >
          {/* Subtle wide-frame matte colour bars echoing active sky */}
          <At
            x={165}
            y={540}
            w={290}
            h={880}
            style={{ borderRadius: 44, background: parSky.bg, opacity: 0.4 }}
          />
          <At
            x={1755}
            y={540}
            w={290}
            h={880}
            style={{ borderRadius: 44, background: parSky.orb, opacity: 0.35 }}
          />

          <Fill style={{ transform: `scale(${0.94 + pulse.hit * 0.008})`, transformOrigin: '50% 50%' }}>
            {/* Top-left Hero Clock Card */}
            <div
              style={{
                position: 'absolute',
                left: MERIDIAN.hero.x,
                top: MERIDIAN.hero.y,
                width: MERIDIAN.hero.w,
                height: MERIDIAN.hero.h,
                borderRadius: 40,
                background: parSky.bg,
                color: parSky.fg,
                padding: '34px 38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: parSky.isNight ? 'inset 0 0 0 1px rgba(246,246,249,0.12)' : 'none',
              }}
            >
              {/* City meta header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span
                    style={{
                      padding: '8px 16px',
                      borderRadius: 999,
                      background: parSky.isNight ? MILK : INK,
                      color: parSky.isNight ? INK : MILK,
                      fontWeight: 800,
                      fontSize: 18,
                      letterSpacing: '0.04em',
                    }}
                  >
                    PAR
                  </span>
                  <div>
                    <div style={{ fontSize: 28, fontWeight: 750, letterSpacing: '-0.025em', lineHeight: 1.05 }}>Paris</div>
                    <div style={{ fontSize: 16, fontWeight: 600, opacity: 0.78 }}>{parSky.label} · UTC+1</div>
                  </div>
                </div>
                <span
                  className="film-mono"
                  style={{
                    padding: '8px 16px',
                    borderRadius: 999,
                    background: parSky.isNight ? 'rgba(246,246,249,0.14)' : 'rgba(11,11,14,0.1)',
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  Meridian
                </span>
              </div>

              {/* Monumental Numerals */}
              <div
                className="film-display"
                style={{
                  fontSize: 146,
                  lineHeight: 0.92,
                  letterSpacing: '-0.046em',
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 6,
                }}
              >
                <span>{pad2(parHours)}</span>
                <span style={{ opacity: 0.55 }}>:</span>
                <span>{pad2(parMins)}</span>
              </div>

              {/* Draggable Celestial Solar Arc */}
              <div>
                <svg viewBox="0 0 400 84" style={{ width: '100%', height: 150, overflow: 'visible' }}>
                  <line
                    x1="20"
                    y1="66"
                    x2="380"
                    y2="66"
                    stroke="currentColor"
                    strokeOpacity="0.26"
                    strokeWidth="2.5"
                    strokeDasharray="5 7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 66 Q 200 -24 380 66"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.32"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx={svgOrbX} cy={svgOrbY} r="24" fill={parSky.orb} fillOpacity="0.3" />
                  <circle cx={svgOrbX} cy={svgOrbY} r="14" fill={parSky.orb} stroke={parSky.fg} strokeWidth="3" />
                </svg>
                <div
                  className="film-mono"
                  style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, opacity: 0.72, marginTop: -8 }}
                >
                  <span>00:00</span>
                  <span>Solar arc scrub</span>
                  <span>23:59</span>
                </div>
              </div>
            </div>

            {/* Right Column: Real Weighted RollingPicker Hour & Minute Drums */}
            <div
              style={{
                position: 'absolute',
                left: MERIDIAN.hero.x + MERIDIAN.hero.w + 24,
                top: MERIDIAN.hero.y,
                width: 366,
                height: MERIDIAN.hero.h,
                borderRadius: 40,
                background: '#FFFFFF',
                boxShadow: 'inset 0 0 0 1px rgba(11,11,14,0.08)',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 22, fontWeight: 750, color: INK, letterSpacing: '-0.025em' }}>
                  RollingPicker
                </span>
                <StickerBadge material="pistachio" rotate={2}>
                  weighted
                </StickerBadge>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <RollingPicker
                  label="Hour"
                  material="butter"
                  loop
                  items={HOUR_ITEMS}
                  value={parHours}
                  onValueChange={NOOP}
                />
                <RollingPicker
                  label="Minute"
                  material="pistachio"
                  loop
                  items={MIN_ITEMS}
                  value={parMins}
                  onValueChange={NOOP}
                />
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <StickerBadge material="peach" rotate={-2}>Dawn</StickerBadge>
                <StickerBadge material="sky" rotate={1.5}>Noon</StickerBadge>
                <StickerBadge material="tangerine" rotate={-1}>Golden</StickerBadge>
                <StickerBadge material="ink" rotate={2}>Night</StickerBadge>
              </div>
            </div>

            {/* Bottom 6-City Matte Color-Blocked Strip (shifting daylight <-> night live!) */}
            <div
              style={{
                position: 'absolute',
                left: MERIDIAN.strip.x,
                top: MERIDIAN.strip.y,
                width: MERIDIAN.strip.w,
                height: MERIDIAN.strip.h,
                display: 'grid',
                gridTemplateColumns: 'repeat(6, 1fr)',
                gap: 14,
              }}
            >
              {WORLD_CITIES.map((city) => {
                const ct = cityTime(utcMin, city.offsetMinutes);
                const cSky = getSkyTheme(ct.totalMins / 60);
                const selected = city.code === 'PAR';
                return (
                  <div
                    key={city.code}
                    style={{
                      borderRadius: 30,
                      background: cSky.bg,
                      color: cSky.fg,
                      padding: '20px 18px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: selected ? `0 0 0 4px ${INK}` : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="film-mono" style={{ fontSize: 16, fontWeight: 700 }}>{city.code}</span>
                      <span style={{ width: 14, height: 14, borderRadius: 99, background: cSky.orb }} />
                    </div>
                    <div>
                      <div className="film-title" style={{ fontSize: 38, letterSpacing: '-0.03em' }}>
                        {pad2(ct.hours)}:{pad2(ct.mins)}
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 600, opacity: 0.78, marginTop: 4 }}>{city.name}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Fill>
        </Fill>
      )}

      {/* ── PHASE C: Tactile Studio Kinetic Montage (beats 42..52 — 2 beats per flagship control) ── */}
      {inMontage && (
        <Fill style={{ zIndex: 30 }}>
          {/* 1. Beats 86..90 — SegmentedGauge (Butter & Ink) — stays underneath during beat 90 wipe */}
          {(slotIdx === 0 || (slotIdx === 1 && frame < beat(90.75))) && (
            <Fill
              style={{
                background: '#FFE58F',
                clipPath: slotIdx === 0 ? `inset(0 ${(1 - montageWipe(86)) * 100}% 0 0)` : undefined,
              }}
            >
              <At x={CX} y={156}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <StickerBadge material="ink">01 · Tactile Studio</StickerBadge>
                  <span className="film-title" style={{ fontSize: 54, color: INK }}>SegmentedGauge</span>
                </div>
              </At>
              <At x={CX} y={CY + 44} style={{ transform: `translate(-50%,-50%) scale(${1.78 * kickBump})` }}>
                <div
                  style={{
                    padding: 36,
                    borderRadius: 48,
                    background: MILK,
                    boxShadow: '0 26px 56px -22px rgba(11,11,14,0.28)',
                  }}
                >
                  <SegmentedGauge
                    value={gaugeVal}
                    onValueChange={NOOP}
                    min={0}
                    max={100}
                    segments={24}
                    unit="%"
                    label="Momentum"
                    activeColor="#FF784F"
                    size={260}
                  />
                </div>
              </At>
            </Fill>
          )}

          {/* 2. Beats 90..94 — MorphingFab (Periwinkle & Ink) — stays underneath during beat 94 wipe */}
          {(slotIdx === 1 || (slotIdx === 2 && frame < beat(94.75))) && (
            <Fill
              style={{
                background: '#B8B8FF',
                clipPath: slotIdx === 1 ? `inset(${(1 - montageWipe(90)) * 100}% 0 0 0)` : undefined,
              }}
            >
              <At x={CX} y={156}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <StickerBadge material="ink">02 · Tactile Studio</StickerBadge>
                  <span className="film-title" style={{ fontSize: 54, color: INK }}>MorphingFab</span>
                </div>
              </At>
              <At
                x={CX}
                y={CY + 90}
                style={{
                  transform: `translate(-50%,-50%) scale(${1.55 * fabSq.sx * kickBump}, ${1.55 * fabSq.sy * kickBump})`,
                }}
              >
                <MorphingFab
                  label="Quick Actions"
                  material="ink"
                  open={fabOpen}
                  onOpenChange={NOOP}
                  placement="up"
                  align="center"
                >
                  {() => (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 240 }}>
                      <div style={{ fontWeight: 750, fontSize: 16, marginBottom: 4 }}>New Canvas</div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <StickerBadge material="butter">Component</StickerBadge>
                        <StickerBadge material="pistachio">Token</StickerBadge>
                        <StickerBadge material="peach">Spring</StickerBadge>
                      </div>
                    </div>
                  )}
                </MorphingFab>
              </At>
            </Fill>
          )}

          {/* 3. Beats 94..98 — SwipeableCardWallet (Pistachio & Matte Cards) — stays underneath during beat 98 wipe */}
          {(slotIdx === 2 || (slotIdx === 3 && frame < beat(98.75))) && (
            <Fill
              style={{
                background: '#E5F5BC',
                clipPath: slotIdx === 2 ? `inset(0 0 0 ${(1 - montageWipe(94)) * 100}%)` : undefined,
              }}
            >
              <At x={CX} y={156}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <StickerBadge material="ink">03 · Tactile Studio</StickerBadge>
                  <span className="film-title" style={{ fontSize: 54, color: INK }}>SwipeableCardWallet</span>
                </div>
              </At>
              <At
                x={CX}
                y={CY + 45}
                w={460}
                style={{
                  transform: `translate(-50%,-50%) translateX(${walletFlick * 54}px) rotate(${walletFlick * 4.5}deg) scale(${1.48 * kickBump})`,
                }}
              >
                <SwipeableCardWallet
                  cards={WALLET_CARDS}
                  activeId={walletSwiped ? 'c2' : 'c1'}
                  onActiveChange={NOOP}
                />
              </At>
            </Fill>
          )}

          {/* 4. Beats 98..102 — InteractiveRadialDial (Peach & Tangerine) — stays underneath during beat 102 wipe */}
          {(slotIdx === 3 || (slotIdx === 4 && frame < beat(102.75))) && (
            <Fill
              style={{
                background: '#FFD9BD',
                clipPath: slotIdx === 3 ? `circle(${lerp(80, 1400, montageWipe(98))}px at ${CX}px ${CY}px)` : undefined,
              }}
            >
              <At x={CX} y={156}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <StickerBadge material="ink">04 · Tactile Studio</StickerBadge>
                  <span className="film-title" style={{ fontSize: 54, color: INK }}>InteractiveRadialDial</span>
                </div>
              </At>
              <At x={CX} y={CY + 44} style={{ transform: `translate(-50%,-50%) scale(${1.75 * kickBump})` }}>
                <div
                  style={{
                    padding: 36,
                    borderRadius: 48,
                    background: INK,
                    color: MILK,
                    boxShadow: '0 28px 60px -20px rgba(11,11,14,0.38)',
                  }}
                >
                  <InteractiveRadialDial
                    value={dialVal}
                    onValueChange={NOOP}
                    min={5}
                    max={90}
                    unit="m"
                    label="Focus"
                    color={MINT}
                    size={256}
                  />
                </div>
              </At>
            </Fill>
          )}

          {/* 5. Beats 102..106 — DraggableColorMixer (Sky & Live Pigment Blend) */}
          {slotIdx === 4 && (
            <Fill
              style={{
                background: '#AFE4FF',
                clipPath: `inset(0 0 ${(1 - montageWipe(102)) * 100}% 0)`,
              }}
            >
              <At x={CX} y={156}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <StickerBadge material="ink">05 · Tactile Studio</StickerBadge>
                  <span className="film-title" style={{ fontSize: 54, color: INK }}>DraggableColorMixer</span>
                </div>
              </At>
              <At x={CX} y={CY + 48} w={460} style={{ transform: `translate(-50%,-50%) scale(${1.52 * kickBump})` }}>
                <div
                  ref={mixerRef}
                  style={{
                    padding: 26,
                    borderRadius: 36,
                    background: MILK,
                    boxShadow: '0 26px 56px -22px rgba(11,11,14,0.28)',
                  }}
                >
                  <DraggableColorMixer onApplyColor={NOOP} />
                </div>
              </At>
            </Fill>
          )}
        </Fill>
      )}

      <VirtualPointer track={ACT4_POINTER} frame={frame} tone={inOrbit && !inMeridian ? 'milk' : 'ink'} />
    </Fill>
  );
};
