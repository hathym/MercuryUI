import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { MotionProvider, ThemeProvider } from '@mercuryui/ui';
import { Scene1Opener } from './scenes/Scene1Opener';
import { Scene2TactileControls } from './scenes/Scene2TactileControls';
import { Scene3MaterialsAndTheme } from './scenes/Scene3MaterialsAndTheme';
import { Scene4WorldClock } from './scenes/Scene4WorldClock';
import { Scene5CodeToUI } from './scenes/Scene5CodeToUI';
import { Scene6Outro } from './scenes/Scene6Outro';

export const FPS = 60;
const TRANSITION = 12;

// Total frames = sum(scenes) - 5 * TRANSITION
// 210 + 340 + 280 + 330 + 230 + 220 - 60 = 1550 frames (~25.8s @ 60fps)
export const TOTAL_DURATION_FRAMES = 210 + 340 + 280 + 330 + 230 + 220 - 5 * TRANSITION;

export const LaunchVideo: React.FC = () => {
  return (
    <ThemeProvider defaultTheme="light" defaultExpression="expressive">
      <MotionProvider mode="liquid">
        <AbsoluteFill className="mx-root">
          <Audio src={staticFile('sfx/music.wav')} volume={0.5} />
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={210}>
              <Scene1Opener />
            </TransitionSeries.Sequence>

            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION })}
            />

            <TransitionSeries.Sequence durationInFrames={340}>
              <Scene2TactileControls />
            </TransitionSeries.Sequence>

            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION })}
            />

            <TransitionSeries.Sequence durationInFrames={280}>
              <Scene3MaterialsAndTheme />
            </TransitionSeries.Sequence>

            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION })}
            />

            <TransitionSeries.Sequence durationInFrames={330}>
              <Scene4WorldClock />
            </TransitionSeries.Sequence>

            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION })}
            />

            <TransitionSeries.Sequence durationInFrames={230}>
              <Scene5CodeToUI />
            </TransitionSeries.Sequence>

            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION })}
            />

            <TransitionSeries.Sequence durationInFrames={220}>
              <Scene6Outro />
            </TransitionSeries.Sequence>
          </TransitionSeries>
        </AbsoluteFill>
      </MotionProvider>
    </ThemeProvider>
  );
};
