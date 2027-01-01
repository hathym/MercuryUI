import * as React from 'react';
import { spr, springAt, SPR, type SpringConfig, type SpringKey } from '../motion/springs.ts';

/**
 * A scripted touch: the pointer is spring-guided (interruptible — every waypoint retargets the
 * spring in flight, keeping its velocity), presses squash the disc and shed a ripple.
 * Pure function of the frame.
 */
export interface PointerWaypoint {
  frame: number;
  x: number;
  y: number;
  cfg?: SpringConfig;
}
export interface PointerTrack {
  moves: readonly PointerWaypoint[];
  presses: ReadonlyArray<{ down: number; up: number }>;
  /** [from, to] frame windows in which the pointer is on screen. */
  visible: ReadonlyArray<readonly [number, number]>;
}

const TRAVEL: SpringConfig = { response: 0.34, dampingRatio: 0.88 };

export interface PointerState {
  x: number;
  y: number;
  press: number; // 0..1 (spring)
  pressed: boolean;
  opacity: number;
  ripples: { age: number; strength: number }[];
}

export function pointerAt(track: PointerTrack, frame: number): PointerState {
  const kx: SpringKey[] = track.moves.map((m) => ({ frame: m.frame, target: m.x, cfg: m.cfg ?? TRAVEL }));
  const ky: SpringKey[] = track.moves.map((m) => ({ frame: m.frame, target: m.y, cfg: m.cfg ?? TRAVEL }));
  const first = track.moves[0];
  const x = springAt(frame, first.x, kx, TRAVEL).value;
  const y = springAt(frame, first.y, ky, TRAVEL).value;

  const pk: SpringKey[] = [];
  let pressed = false;
  const ripples: PointerState['ripples'] = [];
  for (const p of track.presses) {
    pk.push({ frame: p.down, target: 1, cfg: SPR.snap });
    pk.push({ frame: p.up, target: 0, cfg: SPR.squish });
    if (frame >= p.down && frame < p.up) pressed = true;
    if (frame >= p.down && frame - p.down < 26) ripples.push({ age: frame - p.down, strength: 1 });
    if (frame >= p.up && frame - p.up < 20) ripples.push({ age: frame - p.up, strength: 0.55 });
  }
  const press = spr(frame, 0, pk, SPR.snap);

  let opacity = 0;
  for (const [a, b] of track.visible) {
    const inK = Math.min(1, Math.max(0, (frame - a) / 8));
    const outK = Math.min(1, Math.max(0, (b - frame) / 8));
    opacity = Math.max(opacity, Math.min(inK, outK));
  }
  return { x, y, press, pressed, opacity, ripples };
}

export const VirtualPointer: React.FC<{
  track: PointerTrack;
  frame: number;
  /** 'ink' disc on light surfaces, 'milk' on dark. */
  tone?: 'ink' | 'milk';
}> = ({ track, frame, tone = 'ink' }) => {
  const s = pointerAt(track, frame);
  if (s.opacity <= 0.001) return null;
  const disc = tone === 'ink' ? '#0B0B0E' : '#F6F6F9';
  const ringInner = tone === 'ink' ? '#F6F6F9' : '#0B0B0E';
  const size = 58;
  const scale = 1 - 0.16 * s.press;
  return (
    <div
      style={{
        position: 'absolute',
        left: s.x,
        top: s.y,
        width: 0,
        height: 0,
        opacity: s.opacity,
        pointerEvents: 'none',
        zIndex: 900,
      }}
    >
      {s.ripples.map((r, i) => {
        const t = r.age / (r.strength === 1 ? 26 : 20);
        const e = 1 - Math.pow(1 - t, 3);
        const d = size * (0.9 + e * (r.strength === 1 ? 2.1 : 1.5));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: -d / 2,
              top: -d / 2,
              width: d,
              height: d,
              borderRadius: '50%',
              border: `${3 * (1 - t) + 1}px solid #65EFBD`,
              opacity: (1 - t) * 0.9 * r.strength,
            }}
          />
        );
      })}
      <div
        style={{
          position: 'absolute',
          left: -size / 2,
          top: -size / 2,
          width: size,
          height: size,
          borderRadius: '50%',
          background: disc,
          boxShadow: `0 0 0 4px ${ringInner}, 0 0 0 7px #65EFBD, 0 14px 30px -8px rgba(8,8,10,0.45)`,
          transform: `scale(${scale * (1 + 0.04 * s.press)}, ${scale * (1 - 0.06 * s.press)})`,
        }}
      />
    </div>
  );
};

/** Builds a track from beat-times (already converted to frames). */
export const track = (
  moves: PointerWaypoint[],
  presses: Array<{ down: number; up: number }>,
  visible: Array<readonly [number, number]>,
): PointerTrack => ({ moves, presses, visible });
