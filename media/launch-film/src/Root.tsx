import * as React from 'react';
import { Composition } from 'remotion';
import { LaunchFilm } from './LaunchFilm.tsx';
import { DURATION_FRAMES, FPS } from './timing/beatGrid.ts';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="LaunchVideo16x9"
      component={LaunchFilm}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="LaunchVideoSquare"
      component={LaunchFilm}
      durationInFrames={DURATION_FRAMES}
      fps={FPS}
      width={1080}
      height={1080}
    />
  </>
);
