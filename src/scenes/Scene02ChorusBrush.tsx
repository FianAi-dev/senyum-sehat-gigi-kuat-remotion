import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { BimaCharacter } from '../components/characters/BimaCharacter';
import { KikiToothbrush } from '../components/characters/KikiToothbrush';
import { NaughtyGerm } from '../components/characters/NaughtyGerm';

export const Scene02ChorusBrush: React.FC = () => {
  const frame = useCurrentFrame();

  const brushMotion = frame < 240 ? 'circular' : 'up-down';

  const shrinkProgress = interpolate(frame, [260, 380], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const germState =
    frame < 150 ? 'sneaky' : frame < 260 ? 'scared' : 'shrinking';

  const bubbleOffset = (frame * 4) % 900;

  return (
    <AbsoluteFill style={{ backgroundColor: '#E0F2FE' }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        {/* Gelembung Sabun Latar */}
        <g fill="rgba(255,255,255,0.65)" stroke="#38BDF8" strokeWidth="3">
          <circle cx="180" cy={1400 - bubbleOffset * 0.8} r="32" />
          <circle cx="880" cy={1300 - bubbleOffset * 0.9} r="40" />
          <circle cx="320" cy={1000 - bubbleOffset * 0.6} r="22" />
          <circle cx="760" cy={950 - bubbleOffset * 0.7} r="26" />
        </g>

        <BimaCharacter
          x={420}
          y={1120}
          scale={2.4}
          expression="wide-smile"
          sparkleTeeth={frame > 320}
        />

        <KikiToothbrush
          x={770}
          y={1000}
          scale={1.8}
          motion={brushMotion}
          showFoam
        />

        <NaughtyGerm
          variant="purple"
          x={250}
          y={760}
          scale={1.4}
          state={germState}
          shrinkProgress={shrinkProgress}
        />
        <NaughtyGerm
          variant="green"
          x={820}
          y={1300}
          scale={1.3}
          state={germState}
          shrinkProgress={shrinkProgress}
        />
      </svg>
    </AbsoluteFill>
  );
};
