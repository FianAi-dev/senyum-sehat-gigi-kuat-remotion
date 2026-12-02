import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { LyricSubtitle } from './components/LyricSubtitle';
import { Scene01Morning } from './scenes/Scene01Morning';
import { Scene02ChorusBrush } from './scenes/Scene02ChorusBrush';
import { Scene03HealthyFood } from './scenes/Scene03HealthyFood';
import { Scene04DentistBridge } from './scenes/Scene04DentistBridge';
import { Scene05Outro } from './scenes/Scene05Outro';

export const SCENE_DURATIONS_160S = {
  intro: 480,      // 0:00 - 0:16 (0 - 480)
  bait1: 480,      // 0:16 - 0:32 (480 - 960)
  chorus1: 480,    // 0:32 - 0:48 (960 - 1440)
  bait2: 480,      // 0:48 - 1:04 (1440 - 1920)
  chorus2: 480,    // 1:04 - 1:20 (1920 - 2400)
  bridge: 480,     // 1:20 - 1:36 (2400 - 2880)
  chorus3: 960,    // 1:36 - 2:08 (2880 - 3840)
  outro: 960,      // 2:08 - 2:40 (3840 - 4800)
} as const;

const BeatPulseOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  // Pada 120 BPM @ 30fps, 1 beat = 15 frame
  const beatPhase = frame % 15;
  const pulseOpacity = beatPhase < 4 ? (4 - beatPhase) * 0.035 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        backgroundColor: '#FFFFFF',
        opacity: pulseOpacity,
      }}
    />
  );
};

export const MainComposition: React.FC = () => {
  const fromIntro = 0;
  const fromBait1 = fromIntro + SCENE_DURATIONS_160S.intro;
  const fromChorus1 = fromBait1 + SCENE_DURATIONS_160S.bait1;
  const fromBait2 = fromChorus1 + SCENE_DURATIONS_160S.chorus1;
  const fromChorus2 = fromBait2 + SCENE_DURATIONS_160S.bait2;
  const fromBridge = fromChorus2 + SCENE_DURATIONS_160S.chorus2;
  const fromChorus3 = fromBridge + SCENE_DURATIONS_160S.bridge;
  const fromOutro = fromChorus3 + SCENE_DURATIONS_160S.chorus3;

  return (
    <AbsoluteFill style={{ backgroundColor: '#FEF9C3' }}>
      <Audio src={staticFile('senyum-sehat-gigi-kuat.mp3')} />

      {/* Intro (0:00 - 0:16) */}
      <Sequence from={fromIntro} durationInFrames={SCENE_DURATIONS_160S.intro}>
        <Scene01Morning mode="intro" />
      </Sequence>

      {/* Bait 1 (0:16 - 0:32) */}
      <Sequence from={fromBait1} durationInFrames={SCENE_DURATIONS_160S.bait1}>
        <Scene01Morning mode="bait1" />
      </Sequence>

      {/* Chorus 1 (0:32 - 0:48) */}
      <Sequence from={fromChorus1} durationInFrames={SCENE_DURATIONS_160S.chorus1}>
        <Scene02ChorusBrush />
      </Sequence>

      {/* Bait 2 (0:48 - 1:04) */}
      <Sequence from={fromBait2} durationInFrames={SCENE_DURATIONS_160S.bait2}>
        <Scene03HealthyFood />
      </Sequence>

      {/* Chorus 2 (1:04 - 1:20) */}
      <Sequence from={fromChorus2} durationInFrames={SCENE_DURATIONS_160S.chorus2}>
        <Scene02ChorusBrush />
      </Sequence>

      {/* Bridge (1:20 - 1:36) */}
      <Sequence from={fromBridge} durationInFrames={SCENE_DURATIONS_160S.bridge}>
        <Scene04DentistBridge />
      </Sequence>

      {/* Chorus 3 (1:36 - 2:08) */}
      <Sequence from={fromChorus3} durationInFrames={SCENE_DURATIONS_160S.chorus3}>
        <Scene05Outro mode="chorus3" />
      </Sequence>

      {/* Outro (2:08 - 2:40) */}
      <Sequence from={fromOutro} durationInFrames={SCENE_DURATIONS_160S.outro}>
        <Scene05Outro mode="outro" />
      </Sequence>

      <BeatPulseOverlay />
      <LyricSubtitle />
    </AbsoluteFill>
  );
};
