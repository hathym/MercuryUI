import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { MercuryMark } from '@mercuryui/ui';
import { At, Fill } from '../components/Stage.tsx';
import { PointerTrack, VirtualPointer, pointerAt, track } from '../components/VirtualPointer.tsx';
import { usePulse } from '../components/AudioMaster.tsx';
import { beat, beatF, CUE } from '../timing/beatGrid.ts';
import { CX, CY, HERO, HERO_PULL } from '../timing/layout.ts';
import { INK, MILK, MINT } from '../palette.ts';
import { clamp, easeInOutQuart, lerp, prog, spr, springAt, SPR } from '../motion/springs.ts';

type PieceId = keyof typeof HERO;
const PIECES: ReadonlyArray<{ id: PieceId; name: string; hex: string }> = [
  { id: 'tangerine', name: 'Tangerine', hex: '#FF784F' },
  { id: 'butter', name: 'Butter', hex: '#FFE58F' },
  { id: 'periwinkle', name: 'Periwinkle', hex: '#B8B8FF' },
  { id: 'pistachio', name: 'Pistachio', hex: '#E5F5BC' },
];

const SHAPE_RADIUS: Record<string, string> = {
  orb: '50%',
  capsule: '999px',
  petal: '96px 32px 96px 32px',
  pebble: '44% 56% 52% 48% / 50% 42% 58% 50%',
};

const home = (id: PieceId) => ({ x: CX + HERO[id].dx, y: CY + HERO[id].dy });

/* The scripted touch that grabs the tangerine orb (natural 60s pacing). */
const grab = beat(CUE.grab);
const release = beat(CUE.pullPeak + 0.1);
const orbHome = home('tangerine');
export const ACT1_POINTER: PointerTrack = track(
  [
    { frame: beat(CUE.cursorIn), x: 1090, y: 860 },
    { frame: beat(CUE.cursorIn) + 2, x: 1090, y: 860 },
    { frame: beat(CUE.cursorIn + 0.3), x: orbHome.x + 6, y: orbHome.y + 8, cfg: { response: 0.38, dampingRatio: 0.9 } },
    { frame: grab + 3, x: orbHome.x, y: orbHome.y, cfg: { response: 0.14, dampingRatio: 1 } },
    // deliberate, taut rubber-band pull radially away from the hub (~1.6s)
    { frame: grab + 6, x: CX + HERO_PULL.dx, y: CY + HERO_PULL.dy, cfg: { response: 1.45, dampingRatio: 0.98 } },
    { frame: release, x: CX + HERO_PULL.dx * 1.02, y: CY + HERO_PULL.dy * 1.02, cfg: { response: 0.5, dampingRatio: 1 } },
    { frame: release + 3, x: 1160, y: 900, cfg: { response: 0.55, dampingRatio: 0.9 } },
  ],
  [{ down: grab, up: release }],
  [[beat(CUE.cursorIn), beat(CUE.snapCenter + 0.8)]],
);

const RUBBER = 330;
function rubber(dx: number, dy: number) {
  const mag = Math.hypot(dx, dy);
  if (mag < 0.001) return { x: 0, y: 0, mag: 0, ang: 0 };
  const clamped = (mag * RUBBER) / (mag + RUBBER);
  return { x: (dx / mag) * clamped, y: (dy / mag) * clamped, mag: clamped, ang: Math.atan2(dy, dx) };
}

/** Where the dragged tangerine orb is at `frame` (absolute design px) + stretch data. */
function orbState(frame: number) {
  const down = pointerAt(ACT1_POINTER, grab);
  const cursor = pointerAt(ACT1_POINTER, frame);
  const disp = (f: number) => {
    const c = pointerAt(ACT1_POINTER, f);
    return rubber(c.x - down.x, c.y - down.y);
  };
  if (frame < grab) return { x: orbHome.x, y: orbHome.y, stretch: 0, ang: 0, held: false, vx: 0 };
  if (frame < release) {
    const d = disp(frame);
    return { x: orbHome.x + d.x, y: orbHome.y + d.y, stretch: d.mag / 140, ang: d.ang, held: true, vx: 0 };
  }
  const d0 = disp(release);
  const rx = orbHome.x + d0.x;
  const ry = orbHome.y + d0.y;
  // magnetic snap into the hub: critically-ish damped with a small overshoot
  const u = springAt(frame, 0, [{ frame: release, target: 1, cfg: { response: 0.4, dampingRatio: 0.72 } }]);
  const ang = Math.atan2(CY - ry, CX - rx);
  const speed = Math.abs(u.velocity);
  void cursor;
  return { x: lerp(rx, CX, u.value), y: lerp(ry, CY, u.value), stretch: clamp(speed / 5) * 0.5, ang, held: false, vx: u.velocity, u: u.value, rx, ry };
}

const impact = (frame: number, hit: number): number =>
  frame < hit ? 0 : spr(frame, 1, [{ frame: hit, target: 0, cfg: SPR.squish }]);

export const Act1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = usePulse();
  const orb = orbState(frame);
  const flood = prog(frame, beat(CUE.tintFlood), beat(CUE.tagline));
  const R = lerp(138, 1300, easeInOutQuart(flood));

  // camera push-in
  const camScale = 1 + 0.045 * prog(frame, 0, beat(16));
  const driftX = Math.sin(frame / 61) * 5;
  const driftY = Math.cos(frame / 83) * 4;

  const hub = 1 + 0.06 * impact(frame, beat(CUE.snapCenter)) * -1 + 0.02 * pulse.bass;

  // tether wobble after release
  const tRel = Math.max(0, frame - release);
  const wobble = frame >= release ? Math.sin(tRel * 0.55) * Math.exp(-tRel / 9) * 46 : 0;

  return (
    <Fill style={{ background: MILK, transform: `translate(${driftX}px, ${driftY}px) scale(${camScale})`, transformOrigin: '50% 50%' }}>
      {/* matte colour blocks that extend the wide frame (cropped away in the square) */}
      <At x={150} y={930} w={760} h={760} style={{ borderRadius: '50%', background: '#AFE4FF', transform: `translate(-50%,-50%) scale(${spr(frame, 0, [{ frame: beat(0.5), target: 1, cfg: SPR.glide }])})` }} />
      <At x={1800} y={150} w={620} h={620} style={{ borderRadius: '44% 56% 52% 48% / 50% 42% 58% 50%', background: '#FFD9BD', transform: `translate(-50%,-50%) scale(${spr(frame, 0, [{ frame: beat(1.5), target: 1, cfg: SPR.glide }])})` }} />

      <svg width={1920} height={1080} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}>
        <circle cx={CX} cy={CY} r={372} fill="none" stroke={INK} strokeOpacity={0.09} strokeWidth={3} strokeDasharray="12 16" />
        {PIECES.map((p) => {
          if (p.id === 'tangerine') return null;
          const h = home(p.id);
          const k = spr(frame, 0, [{ frame: beat(CUE.hero[p.id]) - 6, target: 1, cfg: SPR.snap }]);
          return (
            <line key={p.id} x1={CX} y1={CY} x2={lerp(CX, h.x, k)} y2={lerp(CY, h.y, k)} stroke={INK} strokeOpacity={0.14} strokeWidth={4} strokeLinecap="round" />
          );
        })}
        {(() => {
          const k = spr(frame, 0, [{ frame: beat(CUE.hero.tangerine) - 7, target: 1, cfg: SPR.snap }]);
          const dist = Math.hypot(orb.x - CX, orb.y - CY);
          const base = Math.hypot(HERO.tangerine.dx, HERO.tangerine.dy);
          const taut = clamp((dist / base - 1) / 0.4);
          const nx = -(orb.y - CY) / (dist || 1);
          const ny = (orb.x - CX) / (dist || 1);
          const sag = (1 - taut) * 10 + wobble * (frame >= release ? 1 : 0);
          const mx = (CX + orb.x) / 2 + nx * sag;
          const my = (CY + orb.y) / 2 + ny * sag;
          return (
            <path
              d={`M ${CX} ${CY} Q ${mx} ${my} ${lerp(CX, orb.x, k)} ${lerp(CY, orb.y, k)}`}
              stroke={INK}
              strokeOpacity={0.14 + 0.36 * taut}
              strokeWidth={4 - 1.6 * taut}
              strokeLinecap="round"
              fill="none"
            />
          );
        })()}
      </svg>

      {/* core hub */}
      <At x={CX} y={CY} w={156} h={156} style={{ borderRadius: '50%', background: MINT, boxShadow: `0 0 0 14px #EDEEF3`, transform: `translate(-50%,-50%) scale(${hub})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8, color: INK }}>
        <span style={{ width: 26, height: 26, borderRadius: 99, background: INK }} />
        <span style={{ fontWeight: 800, fontSize: 24, letterSpacing: '0.01em' }}>Mint</span>
      </At>

      {PIECES.map((p) => {
        const spec = HERO[p.id];
        const hit = beat(CUE.hero[p.id]);
        const isOrb = p.id === 'tangerine';
        const k = spr(frame, 0, [{ frame: hit - (isOrb ? 7 : 6), target: 1, cfg: SPR.snap }]);
        const h = home(p.id);
        const norm = Math.hypot(spec.dx, spec.dy);
        const off = (1 - k) * 1150;
        let x = h.x + (spec.dx / norm) * off;
        let y = h.y + (spec.dy / norm) * off;
        let sx = 1;
        let sy = 1;
        let rot = 0;
        if (isOrb) {
          x = orb.x + (spec.dx / norm) * off;
          y = orb.y + (spec.dy / norm) * off;
          if (frame >= grab) {
            const s = orb.stretch;
            rot = (orb.ang * 180) / Math.PI;
            sx = 1 + 0.2 * s;
            sy = 1 - 0.13 * s;
          }
        } else {
          y += Math.sin((frame + spec.dx) / 33) * 5 * k;
        }
        const sq = impact(frame, hit);
        const w = spec.shape === 'capsule' ? spec.size * 1.26 : spec.size;
        const hh = spec.shape === 'capsule' ? spec.size * 0.74 : spec.size;
        const dragging = isOrb && orb.held;
        const landSq = isOrb ? impact(frame, beat(CUE.snapCenter)) : 0;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: x - w / 2,
              top: y - hh / 2,
              width: w,
              height: hh,
              borderRadius: SHAPE_RADIUS[spec.shape],
              background: p.hex,
              color: INK,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              zIndex: isOrb ? 5 : 2,
              boxShadow: dragging ? '0 36px 64px -26px rgba(11,11,14,0.45)' : 'none',
              transform: `rotate(${rot}deg) scale(${sx * (1 - 0.12 * sq - 0.1 * landSq)}, ${sy * (1 + 0.09 * sq + 0.08 * landSq)})`,
              opacity: k < 0.02 ? 0 : 1,
            }}
          >
            <div style={{ transform: `rotate(${-rot}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontWeight: 800, fontSize: 34, letterSpacing: '-0.02em' }}>{p.name}</span>
              <span className="film-mono" style={{ fontWeight: 500, fontSize: 20, opacity: 0.8 }}>{p.hex}</span>
            </div>
          </div>
        );
      })}

      <VirtualPointer track={ACT1_POINTER} frame={frame} tone="ink" />

      {/* tangerine flood: the orb's colour takes the whole screen */}
      {flood > 0 && (
        <Fill
          style={{
            background: '#FF784F',
            clipPath: `circle(${R}px at ${CX}px ${CY}px)`,
            zIndex: 20,
          }}
        />
      )}

      <Tagline frame={frame} />
    </Fill>
  );
};

/** "Hold the interface." — three words that slam in on the downbeat (1-based beat 8), with an ink underline that stretches into Act II's LiquidRange. */
export const Tagline: React.FC<{ frame: number; scale?: number; opacity?: number }> = ({ frame, scale = 1, opacity = 1 }) => {
  const land = beat(CUE.tagline);
  const words = ['Hold', 'the', 'interface.'];
  const underlineP = spr(frame, 0, [{ frame: land + 4, target: 1, cfg: SPR.snap }]);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: CY - 70,
        width: 1920,
        height: 140,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 28 * scale,
        zIndex: 30,
        color: INK,
        opacity,
      }}
    >
      {words.map((w, i) => {
        const t0 = land - 2 + i * 2;
        const k = spr(frame, 0, [{ frame: t0, target: 1, cfg: { response: 0.26, dampingRatio: 0.66 } }]);
        const vis = frame >= t0 ? 1 : 0;
        const isLast = i === 2;
        return (
          <span
            key={w}
            className="film-title"
            style={{
              position: 'relative',
              fontSize: 104 * scale,
              display: 'inline-block',
              opacity: vis * clamp(k * 1.6),
              transform: `translateY(${(1 - k) * 34}px) scale(${0.9 + 0.1 * k})`,
              filter: `blur(${Math.max(0, (1 - k) * 12)}px)`,
            }}
          >
            {w}
            {isLast && (
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 8,
                  bottom: -10,
                  height: 10,
                  borderRadius: 999,
                  background: INK,
                  transformOrigin: 'left center',
                  transform: `scaleX(${clamp(underlineP)})`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};

export const MarkFloat: React.FC = () => <MercuryMark size={64} />;
