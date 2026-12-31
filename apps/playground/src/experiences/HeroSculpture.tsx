import * as React from 'react';
import {
  useResolvedMotion,
  useTheme,
  ACCENT_PRESETS,
  type AccentPreset,
} from '@mercuryui/ui';
import styles from './Experiences.module.css';

interface SculptPiece {
  id: AccentPreset;
  label: string;
  hex: string;
  homeX: number;
  homeY: number;
  shape: 'orb' | 'capsule' | 'petal' | 'pebble';
  size: number;
}

const PIECES: SculptPiece[] = [
  { id: 'tangerine', label: 'Tangerine', hex: '#FF784F', homeX: -112, homeY: -76, shape: 'orb', size: 108 },
  { id: 'butter', label: 'Butter', hex: '#FFE58F', homeX: 112, homeY: -72, shape: 'capsule', size: 104 },
  { id: 'periwinkle', label: 'Periwinkle', hex: '#B8B8FF', homeX: -104, homeY: 80, shape: 'petal', size: 98 },
  { id: 'pistachio', label: 'Pistachio', hex: '#E5F5BC', homeX: 108, homeY: 78, shape: 'pebble', size: 100 },
];

/**
 * Original interactive Mercury hero centerpiece:
 * Four tactile geometric objects tethered to a magnetic center ring.
 * Drag, stretch, throw, or tap any sculpture to feel Mercury's spring physics and tint the system.
 */
export function HeroSculpture() {
  const { accent, setAccent } = useTheme();
  const resolvedMotion = useResolvedMotion();
  const [offsets, setOffsets] = React.useState<Record<string, { x: number; y: number }>>({
    tangerine: { x: 0, y: 0 },
    butter: { x: 0, y: 0 },
    periwinkle: { x: 0, y: 0 },
    pistachio: { x: 0, y: 0 },
  });
  const [draggingId, setDraggingId] = React.useState<string | null>(null);
  const [pulseCount, setPulseCount] = React.useState(0);
  const dragRef = React.useRef<{ id: string; sx: number; sy: number; moved: boolean } | null>(null);

  const preset = ACCENT_PRESETS.find(p => p.id === accent);
  const activePiece = PIECES.find(p => p.id === accent) ?? { label: preset?.label ?? 'Mint', hex: preset?.swatchLight ?? '#65EFBD' };

  const activatePiece = (id: AccentPreset) => {
    setAccent(id);
    setPulseCount((c) => c + 1);
  };

  return (
    <div className={styles.heroSculptureStage} aria-label="Interactive Mercury tactile sculpture">
      {/* Subtle connecting elastic tethers */}
      <svg
        viewBox="-220 -180 440 360"
        className={styles.heroTetherSvg}
        aria-hidden="true"
      >
        <circle
          cx="0"
          cy="0"
          r="128"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.08"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        {PIECES.map((p) => {
          const off = offsets[p.id] ?? { x: 0, y: 0 };
          const px = p.homeX + off.x;
          const py = p.homeY + off.y;
          const isDrag = draggingId === p.id;
          return (
            <line
              key={p.id}
              x1="0"
              y1="0"
              x2={px}
              y2={py}
              stroke="currentColor"
              strokeOpacity={isDrag ? 0.36 : 0.14}
              strokeWidth={isDrag ? 3 : 2}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Magnetic Central Emblem */}
      <div
        key={pulseCount}
        className={styles.heroCoreHub}
        style={{ background: activePiece.hex }}
        aria-live="polite"
      >
        <span className={styles.heroCoreDot} />
        <span className={styles.heroCoreLabel}>{activePiece.label}</span>
      </div>

      {/* Four Draggable / Throwable Tactile Mercury Objects */}
      {PIECES.map((piece) => {
        const off = offsets[piece.id] ?? { x: 0, y: 0 };
        const isDragging = draggingId === piece.id;
        const isSelected = accent === piece.id;
        const dist = Math.hypot(off.x, off.y);
        const stretch = isDragging && resolvedMotion !== 'reduced' ? 1 + Math.min(0.16, dist / 420) : 1;
        const squash = isDragging && resolvedMotion !== 'reduced' ? Math.max(0.86, 1 - dist / 520) : 1;
        const tilt = isDragging ? Math.max(-18, Math.min(18, off.x * 0.12)) : 0;

        return (
          <button
            key={piece.id}
            type="button"
            data-shape={piece.shape}
            data-selected={isSelected ? 'true' : undefined}
            data-dragging={isDragging ? 'true' : undefined}
            aria-label={`${piece.label} object, drag or press to tint Mercury`}
            aria-pressed={isSelected}
            className={styles.heroPiece}
            style={{
              background: piece.hex,
              width: piece.shape === 'capsule' ? piece.size + 26 : piece.size,
              height: piece.shape === 'capsule' ? piece.size - 26 : piece.size,
              transform: `translate3d(${(piece.homeX + off.x).toFixed(1)}px, ${(piece.homeY + off.y).toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${stretch.toFixed(3)}, ${squash.toFixed(3)})`,
              transition: isDragging ? 'none' : undefined,
            }}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              try {
                e.currentTarget.setPointerCapture(e.pointerId);
              } catch {
                // ignore
              }
              setDraggingId(piece.id);
              dragRef.current = { id: piece.id, sx: e.clientX, sy: e.clientY, moved: false };
            }}
            onPointerMove={(e) => {
              const d = dragRef.current;
              if (!d || d.id !== piece.id) return;
              const rawX = e.clientX - d.sx;
              const rawY = e.clientY - d.sy;
              if (Math.hypot(rawX, rawY) > 4) d.moved = true;
              // Elastic resistance as user pulls far away from home
              const mag = Math.hypot(rawX, rawY);
              const clamped = mag > 0 ? (mag * 96) / (mag + 96) : 0;
              const scale = mag > 0 ? clamped / mag : 0;
              setOffsets((prev) => ({
                ...prev,
                [piece.id]: { x: rawX * scale, y: rawY * scale },
              }));
            }}
            onPointerUp={() => {
              const d = dragRef.current;
              dragRef.current = null;
              setDraggingId(null);
              setOffsets((prev) => ({ ...prev, [piece.id]: { x: 0, y: 0 } }));
              if (d && d.id === piece.id) {
                activatePiece(piece.id);
              }
            }}
            onPointerCancel={() => {
              dragRef.current = null;
              setDraggingId(null);
              setOffsets((prev) => ({ ...prev, [piece.id]: { x: 0, y: 0 } }));
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activatePiece(piece.id);
              }
            }}
          >
            <span className={styles.heroPieceName}>{piece.label}</span>
            <span className={styles.heroPieceHex}>{piece.hex}</span>
          </button>
        );
      })}

      <span className={styles.heroSculptureHint}>Drag or tap any piece</span>
    </div>
  );
}
