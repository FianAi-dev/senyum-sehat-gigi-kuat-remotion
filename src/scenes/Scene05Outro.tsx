import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BimaCharacter } from '../components/characters/BimaCharacter';
import { KikiToothbrush } from '../components/characters/KikiToothbrush';

interface Scene05OutroProps {
  mode?: 'chorus3' | 'outro';
}

export const Scene05Outro: React.FC<Scene05OutroProps> = ({ mode = 'chorus3' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isOutro = mode === 'outro';

  const outroZoom = interpolate(frame, [0, 300], [1, 1.24], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const titleSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 13, stiffness: 150 },
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeOut = isOutro
    ? interpolate(frame, [880, 960], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const bubbleRise = (frame * 5) % 900;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isOutro ? '#E0F2FE' : '#FCE7F3',
        opacity: fadeOut,
      }}
    >
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <rect x="0" y="0" width="1080" height="1300" fill="#BAE6FD" />
        <rect x="0" y="1280" width="1080" height="640" fill="#86EFAC" />

        <g transform="translate(540, 880)" fill="none" strokeWidth="26" opacity="0.85">
          <path d="M -460 0 A 460 460 0 0 1 460 0" stroke="#F87171" />
          <path d="M -434 0 A 434 434 0 0 1 434 0" stroke="#FBBF24" />
          <path d="M -408 0 A 408 408 0 0 1 408 0" stroke="#4ADE80" />
          <path d="M -382 0 A 382 382 0 0 1 382 0" stroke="#38BDF8" />
        </g>

        <g fill="rgba(255,255,255,0.65)" stroke="#38BDF8" strokeWidth="3">
          <circle cx="190" cy={1180 - bubbleRise * 0.6} r="28" />
          <circle cx="880" cy={1120 - bubbleRise * 0.7} r="34" />
          <circle cx="310" cy={960 - bubbleRise * 0.5} r="18" />
          <circle cx="770" cy={920 - bubbleRise * 0.55} r="22" />
        </g>

        <g
          style={{
            transformOrigin: '540px 1040px',
            transform: isOutro ? `scale(${outroZoom})` : 'scale(1)',
          }}
        >
          <BimaCharacter
            x={isOutro ? 540 : 420}
            y={isOutro ? 1020 : 1120}
            scale={2.4}
            expression="wide-smile"
            waveArm={!isOutro}
            sparkleTeeth
          />

          {!isOutro && (
            <KikiToothbrush
              x={770}
              y={1040}
              scale={1.65}
              motion="jump"
              showFoam
            />
          )}
        </g>

        {isOutro && (
          <g transform={`translate(540, 360) scale(${titleScale})`}>
            <rect
              x="-440"
              y="-110"
              width="880"
              height="200"
              rx="42"
              fill="#FFFFFF"
              stroke="#0284C7"
              strokeWidth="8"
            />
            <text
              x="0"
              y="-10"
              textAnchor="middle"
              fontSize="64"
              fontWeight="900"
              fill="#0F172A"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              Senyum Sehat Gigi Kuat
            </text>
            <text
              x="0"
              y="54"
              textAnchor="middle"
              fontSize="34"
              fontWeight="700"
              fill="#0284C7"
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              Sehat Selalu, Ceria Terus!
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
