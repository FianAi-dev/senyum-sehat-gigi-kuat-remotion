import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BimaCharacter } from '../components/characters/BimaCharacter';
import { KikiToothbrush } from '../components/characters/KikiToothbrush';

export const Scene04DentistBridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDentistPhase = frame >= 240;
  const localFrame = isDentistPhase ? frame - 240 : frame;

  const panelPop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 150 },
  });
  const dentistScale = interpolate(panelPop, [0, 1], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const beatAngle = frame * ((Math.PI * 2) / 15);
  const tongueBrushX = 560 + Math.sin(beatAngle) * 14;
  const tongueBrushY = 1090 + Math.cos(beatAngle) * 6;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isDentistPhase ? '#E0E7FF' : '#EDE9FE',
      }}
    >
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <rect
          x="0"
          y="0"
          width="1080"
          height="1340"
          fill={isDentistPhase ? '#EEF2FF' : '#F5F3FF'}
        />
        <rect
          x="0"
          y="1320"
          width="1080"
          height="600"
          fill={isDentistPhase ? '#C7D2FE' : '#DDD6FE'}
        />

        <g transform="translate(220, 260)">
          <rect
            x="-120"
            y="-90"
            width="240"
            height="180"
            rx="24"
            fill="#FFFFFF"
            stroke="#6366F1"
            strokeWidth="6"
          />
          <circle cx="0" cy="-10" r="46" fill="#FDE047" stroke="#1E293B" strokeWidth="4" />
          <circle cx="-15" cy="-18" r="5" fill="#1E293B" />
          <circle cx="15" cy="-18" r="5" fill="#1E293B" />
          <path
            d="M -20 6 Q 0 24 20 6"
            fill="none"
            stroke="#1E293B"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        <g transform="translate(820, 310)">
          <line x1="-50" y1="36" x2="-70" y2="150" stroke="#64748B" strokeWidth="3" />
          <line x1="40" y1="42" x2="55" y2="150" stroke="#64748B" strokeWidth="3" />
          <ellipse cx="-50" cy="0" rx="34" ry="42" fill="#F472B6" stroke="#1E293B" strokeWidth="3.5" />
          <ellipse cx="40" cy="6" rx="32" ry="40" fill="#38BDF8" stroke="#1E293B" strokeWidth="3.5" />
        </g>

        {isDentistPhase && (
          <g transform={`translate(760, 1090) scale(${dentistScale})`}>
            <rect
              x="-52"
              y="32"
              width="104"
              height="104"
              rx="28"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="4"
            />
            <rect x="-14" y="54" width="28" height="10" rx="4" fill="#EF4444" />
            <rect x="-4" y="45" width="10" height="28" rx="4" fill="#EF4444" />

            <circle cx="0" cy="-34" r="62" fill="#FED7AA" stroke="#1E293B" strokeWidth="4" />
            <circle cx="0" cy="-76" r="18" fill="#BAE6FD" stroke="#1E293B" strokeWidth="3.5" />
            <circle cx="-18" cy="-38" r="7" fill="#1E293B" />
            <circle cx="18" cy="-38" r="7" fill="#1E293B" />
            <path
              d="M -22 -14 Q 0 8 22 -14"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <g transform="translate(-85, 20)">
              <path
                d="M -28 -24 C -36 -42, -8 -48, 0 -30 C 8 -48, 36 -42, 28 -24 C 24 -4, 18 24, 10 24 C 4 24, 2 4, 0 4 C -2 4, -4 24, -10 24 C -18 24, -24 -4, -28 -24 Z"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="3.5"
              />
            </g>
          </g>
        )}

        <BimaCharacter
          x={isDentistPhase ? 390 : 430}
          y={1140}
          scale={2.35}
          expression="wide-smile"
          sparkleTeeth={isDentistPhase}
        />

        {!isDentistPhase && (
          <KikiToothbrush
            x={tongueBrushX}
            y={tongueBrushY}
            scale={1.45}
            motion="idle"
            showFoam={false}
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
