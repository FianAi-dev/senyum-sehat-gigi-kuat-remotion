import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type GermState = 'sneaky' | 'scared' | 'shrinking';

interface NaughtyGermProps {
  variant?: 'purple' | 'green';
  state?: GermState;
  shrinkProgress?: number;
  scale?: number;
  x?: number;
  y?: number;
}

const BEAT_PERIOD = 15; // 120 BPM @ 30fps -> 1 beat = 15 frame
const BEAT_OMEGA = (Math.PI * 2) / BEAT_PERIOD;

export const NaughtyGerm: React.FC<NaughtyGermProps> = ({
  variant = 'purple',
  state = 'sneaky',
  shrinkProgress = 0,
  scale = 1,
  x = 0,
  y = 0,
}) => {
  const frame = useCurrentFrame();

  const bodyColor = variant === 'purple' ? '#9333EA' : '#22C55E';
  const spotColor = variant === 'purple' ? '#6B21A8' : '#15803D';

  const beatAngle = frame * BEAT_OMEGA;
  const panicAngle = frame * BEAT_OMEGA * 3;

  const shakeX =
    state === 'scared' || state === 'shrinking'
      ? Math.sin(panicAngle) * 6
      : Math.sin(beatAngle) * 4;

  const hoverY = -Math.abs(Math.sin(beatAngle * 0.5)) * 7;

  const dynamicScale = interpolate(shrinkProgress, [0, 1], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const spinAngle = state === 'shrinking' ? shrinkProgress * 360 : 0;

  return (
    <g
      transform={`translate(${x + shakeX}, ${y + hoverY}) rotate(${spinAngle}) scale(${scale * dynamicScale})`}
    >
      <line x1="-22" y1="-36" x2="-34" y2="-56" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="-36" cy="-58" r="7" fill={bodyColor} stroke="#1E293B" strokeWidth="3" />

      <line x1="22" y1="-36" x2="34" y2="-56" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
      <circle cx="36" cy="-58" r="7" fill={bodyColor} stroke="#1E293B" strokeWidth="3" />

      <path
        d="M -45 0 C -50 -28, -28 -48, 0 -46 C 28 -48, 50 -28, 45 0 C 52 24, 32 46, 0 44 C -32 46, -52 24, -45 0 Z"
        fill={bodyColor}
        stroke="#1E293B"
        strokeWidth="4"
      />

      <circle cx="-26" cy="20" r="6" fill={spotColor} />
      <circle cx="28" cy="18" r="7" fill={spotColor} />
      <circle cx="0" cy="-30" r="5" fill={spotColor} />

      <g transform="translate(0, -8)">
        <circle cx="-15" cy="0" r="12" fill="#FEF08A" stroke="#1E293B" strokeWidth="3" />
        <circle cx="15" cy="0" r="12" fill="#FEF08A" stroke="#1E293B" strokeWidth="3" />
        <circle cx="-13" cy="0" r={state === 'sneaky' ? 5 : 3} fill="#1E293B" />
        <circle cx="13" cy="0" r={state === 'sneaky' ? 5 : 3} fill="#1E293B" />

        {state === 'sneaky' ? (
          <>
            <line x1="-26" y1="-14" x2="-6" y2="-8" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="26" y1="-14" x2="6" y2="-8" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <line x1="-26" y1="-8" x2="-6" y2="-16" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="26" y1="-8" x2="6" y2="-16" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
      </g>

      {state === 'sneaky' ? (
        <g transform="translate(0, 18)">
          <path d="M -22 -4 Q 0 16 22 -4 Z" fill="#1E293B" />
          <polygon points="-14,-3 -9,6 -4,-3" fill="#FFFFFF" />
          <polygon points="4,-3 9,6 14,-3" fill="#FFFFFF" />
        </g>
      ) : (
        <ellipse
          cx="0"
          cy="20"
          rx="14"
          ry="11"
          fill="#1E293B"
          stroke="#FEF08A"
          strokeWidth="2"
        />
      )}
    </g>
  );
};
