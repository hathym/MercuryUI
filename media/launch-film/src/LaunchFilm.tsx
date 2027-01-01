import * as React from 'react';
import { useCurrentFrame } from 'remotion';
import { AudioMaster, PulseProvider } from './components/AudioMaster.tsx';
import { DesignCanvas, Fill, MercuryShell } from './components/Stage.tsx';
import { ACTS, beat, CUE, HANDOFF_OVERLAP } from './timing/beatGrid.ts';
import { DARK_CANVAS, MILK } from './palette.ts';
import type { ExpressionLevel, ThemeMode } from '@mercuryui/ui';
import { Act1Hook } from './scenes/Act1Hook.tsx';
import { Act2Springs } from './scenes/Act2Springs.tsx';
import { Act3ExpressionDrop } from './scenes/Act3ExpressionDrop.tsx';
import { Act4CraftShowcase } from './scenes/Act4CraftShowcase.tsx';
import { Act5Payoff } from './scenes/Act5Payoff.tsx';

/** Theme timeline: Light ("Milk & Ink") and Dark ("Ink & Luminous Color-Block"), switched on musical cues. */
export function themeAt(frame: number): ThemeMode {
  if (frame < beat(CUE.drop)) return 'light'; //            Act I–III: Milk & Ink
  if (frame < beat(CUE.meridianCut)) return 'dark'; //      The drop → OrbitMenu
  if (frame < beat(CUE.typeStart)) return 'light'; //       Meridian + Tactile Studio
  if (frame < beat(CUE.wipe) + 8) return 'dark'; //         Code stage
  return 'light'; //                                         Final lockup on Milk
}

export function expressionAt(frame: number): ExpressionLevel {
  if (frame < beat(CUE.drop)) return 'expressive';
  if (frame < beat(CUE.expressive)) return 'essential';
  if (frame < beat(CUE.experimental)) return 'expressive';
  if (frame < beat(CUE.meridianCut)) return 'experimental';
  return 'expressive';
}

const within = (f: number, a: number, b: number) => f >= a && f < b;

export const LaunchFilm: React.FC = () => {
  const frame = useCurrentFrame();
  const o = HANDOFF_OVERLAP;
  const theme = themeAt(frame);
  const expr = expressionAt(frame);
  return (
    <PulseProvider>
      <DesignCanvas background={theme === 'dark' ? DARK_CANVAS : MILK}>
        <MercuryShell theme={theme} expression={expr}>
          <Fill>
            {within(frame, ACTS.act1.from, ACTS.act1.to + o) && <Act1Hook />}
            {within(frame, ACTS.act2.from, ACTS.act2.to + o) && <Act2Springs />}
            {within(frame, ACTS.act3.from, ACTS.act3.to + o) && <Act3ExpressionDrop />}
            {within(frame, ACTS.act4.from, ACTS.act4.to + o) && <Act4CraftShowcase />}
            {within(frame, ACTS.act5.from, ACTS.act5.to) && <Act5Payoff />}
          </Fill>
        </MercuryShell>
      </DesignCanvas>
      <AudioMaster />
    </PulseProvider>
  );
};
