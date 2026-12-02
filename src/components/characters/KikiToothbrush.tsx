import React from 'react';
import { useCurrentFrame } from 'remotion';

export type BrushMotion = 'idle' | 'circular' | 'up-down' | 'jump';

interface KikiToothbrushProps {
  motion?: BrushMotion;
  showFoam?: boolean;
  scale?: number;
  x?: number;
  y?: number;
}

const BEAT_PERIOD = 15; // 120 BPM @ 30fps -> 1 beat = 15 frame
const BEAT_OMEGA = (Math.PI * 2) / BEAT_PERIOD;

export const KikiToothbrush: React.FC<KikiToothbrushProps> = ({
  motion = 'idle',
  showFoam = true,
  scale = 1,
  x = 0,
  y = 0,
}) => {
  const frame = useCurrentFrame();

  const beatAngle = frame * BEAT_OMEGA;
  const halfBeatAngle = frame * BEAT_OMEGA * 2;

  let offsetX = 0;
  let offsetY = 0;
  let rotation = 0;

  if (motion === 'idle') {
    offsetY = -Math.abs(Math.sin(beatAngle * 0.5)) * 8;
    rotation = Math.sin(beatAngle) * 6;
  } else if (motion === 'circular') {
    offsetX = Math.cos(halfBeatAngle) * 18;
    offsetY = Math.sin(halfBeatAngle) * 18;
    rotation = Math.sin(halfBeatAngle) * 12;
  } else if (motion === 'up-down') {
    offsetY = Math.sin(halfBeatAngle) * 24;
    rotation = -10;
  } else if (motion === 'jump') {
    offsetY = -Math.abs(Math.sin(beatAngle * 0.5)) * 36;
    rotation = Math.sin(beatAngle) * 14;
  }

  return (
    <g transform={`translate(${x + offsetX}, ${y + offsetY}) rotate(${rotation}) scale(${scale})`}>
      <path d="M -22 20 Q -48 10 -44 -8" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="-44" cy="-10" r="7" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />

      <path d="M 22 20 Q 48 10 44 -8" fill="none" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="44" cy="-10" r="7" fill="#38BDF8" stroke="#1E293B" strokeWidth="3" />

      <rect
        x="-22"
        y="-40"
        width="44"
        height="165"
        rx="22"
        fill="#0EA5E9"
        stroke="#1E293B"
        strokeWidth="4"
      />
      <rect x="-12" y="45" width="24" height="62" rx="12" fill="#E0F2FE" />

      <rect
        x="-28"
        y="-115"
        width="56"
        height="82"
        rx="24"
        fill="#38BDF8"
        stroke="#1E293B"
        strokeWidth="4"
      />

      <g fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5">
        <rect x="24" y="-105" width="26" height="12" rx="6" />
        <rect x="24" y="-89" width="28" height="12" rx="6" />
        <rect x="24" y="-73" width="28" height="12" rx="6" />
        <rect x="24" y="-57" width="26" height="12" rx="6" />
      </g>

      {showFoam && (
        <g>
          <path
            d="M 44 -105 C 62 -105, 64 -86, 48 -82 C 66 -78, 64 -58, 44 -56"
            fill="#5EEAD4"
            stroke="#1E293B"
            strokeWidth="2.5"
          />
          <circle cx="58" cy="-96" r="6" fill="#FFFFFF" opacity="0.9" />
          <circle cx="62" cy="-70" r="5" fill="#FFFFFF" opacity="0.9" />
        </g>
      )}

      <g transform="translate(0, -10)">
        <circle cx="-11" cy="0" r="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        <circle cx="11" cy="0" r="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
        <circle cx="-9" cy="-1" r="5" fill="#1E293B" />
        <circle cx="13" cy="-1" r="5" fill="#1E293B" />
        <circle cx="-11" cy="-3" r="2" fill="#FFFFFF" />
        <circle cx="11" cy="-3" r="2" fill="#FFFFFF" />
      </g>

      <path
        d="M -12 12 Q 0 26 12 12 Z"
        fill="#F43F5E"
        stroke="#1E293B"
        strokeWidth="2.5"
      />
    </g>
  );
};
