import React from 'react';
import { Composition } from 'remotion';
import { FPS, LaunchVideo, TOTAL_DURATION_FRAMES } from './LaunchVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LaunchVideo"
        component={LaunchVideo}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
