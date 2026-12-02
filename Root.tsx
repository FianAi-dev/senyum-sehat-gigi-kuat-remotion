import React from 'react';
import { Composition } from 'remotion';
import { MainComposition } from './MainComposition';

export const FPS = 30;
export const BPM = 120;
export const FRAMES_PER_BEAT = (FPS * 60) / BPM; // 15 frame per ketukan
export const TOTAL_DURATION_IN_FRAMES = 160 * FPS; // 4800 frame (160 detik @ 30fps)

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SenyumSehatGigiKuat"
      component={MainComposition}
      durationInFrames={TOTAL_DURATION_IN_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
