import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BimaCharacter } from '../components/characters/BimaCharacter';
import { KikiToothbrush } from '../components/characters/KikiToothbrush';

interface Scene01MorningProps {
  mode?: 'intro' | 'bait1';
}

export const Scene01Morning: React.FC<Scene01MorningProps> = ({ mode = 'intro' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isRinsePhase = mode === 'bait1' && frame >= 240;
  const localFrame = isRinsePhase ? frame - 240 : frame;

  const sunY = interpolate(frame, [0, 120], [220, 40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sunSpin = frame * 0.6;

  const kikiPop = spring({
    frame: mode === 'intro' ? frame - 90 : frame,
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const kikiScale = interpolate(kikiPop, [0, 1], [0, 1.55], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const breezeProgress = interpolate(localFrame, [20, 220], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const breezeX = interpolate(breezeProgress, [0, 1], [540, 960]);
  const breezeOpacity = interpolate(
    localFrame,
    [20, 50, 190, 220],
    [0, 0.85, 0.85, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const splashPulse = 0.75 + Math.sin(localFrame * ((Math.PI * 2) / 15)) * 0.25;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isRinsePhase ? '#DCFCE7' : '#FEF3C7',
      }}
    >
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <rect
          x="0"
          y="0"
          width="1080"
          height="1360"
          fill={isRinsePhase ? '#E0F2FE' : '#BAE6FD'}
        />
        <rect
          x="0"
          y="1340"
          width="1080"
          height="580"
          fill={isRinsePhase ? '#A7F3D0' : '#FDE68A'}
        />

        {!isRinsePhase && (
          <g transform={`translate(840, ${220 - sunY})`}>
            <g transform={`rotate(${sunSpin})`}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <rect
                  key={deg}
                  x="-8"
                  y="-115"
                  width="16"
                  height="32"
                  rx="8"
                  fill="#FBBF24"
                  transform={`rotate(${deg})`}
                />
              ))}
            </g>
            <circle
              cx="0"
              cy="0"
              r="76"
              fill="#FACC15"
              stroke="#1E293B"
              strokeWidth="4"
            />
            <circle cx="-24" cy="-10" r="8" fill="#1E293B" />
            <circle cx="24" cy="-10" r="8" fill="#1E293B" />
            <path
              d="M -26 16 Q 0 38 26 16"
              fill="none"
              stroke="#1E293B"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        )}

        {isRinsePhase && (
          <g>
            <rect
              x="290"
              y="220"
              width="500"
              height="360"
              rx="42"
              fill="#FFFFFF"
              stroke="#0284C7"
              strokeWidth="12"
            />
            <path
              d="M 350 280 L 450 520 M 400 280 L 480 470"
              stroke="#E0F2FE"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <polygon
              points="720,1180 860,1180 840,1340 740,1340"
              fill="#7DD3FC"
              stroke="#1E293B"
              strokeWidth="4"
            />
          </g>
        )}

        {isRinsePhase && (
          <g transform={`translate(${breezeX}, 840)`} opacity={breezeOpacity}>
            <path
              d="M -90 -20 Q 10 -45 90 -15 Q 125 -2 110 20 Q 95 36 72 22"
              fill="none"
              stroke="#22C55E"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M -70 35 Q 20 15 105 42"
              fill="none"
              stroke="#4ADE80"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="128" cy="-12" r="9" fill="#86EFAC" />
            <circle cx="145" cy="18" r="7" fill="#4ADE80" />
          </g>
        )}

        <BimaCharacter
          x={isRinsePhase ? 430 : 450}
          y={1140}
          scale={2.35}
          expression={isRinsePhase ? 'wide-smile' : mode === 'bait1' && frame < 90 ? 'surprised' : 'happy'}
          waveArm={!isRinsePhase}
          sparkleTeeth={isRinsePhase}
        />

        {isRinsePhase && (
          <g
            transform={`translate(560, 1040) scale(${splashPulse})`}
            fill="#38BDF8"
            stroke="#1E293B"
            strokeWidth="2.5"
          >
            <circle cx="0" cy="-24" r="10" />
            <circle cx="34" cy="-8" r="8" />
            <circle cx="24" cy="24" r="7" />
          </g>
        )}

        {(mode === 'bait1' || frame >= 90) && (
          <KikiToothbrush
            x={isRinsePhase ? 790 : 770}
            y={isRinsePhase ? 1050 : 1080}
            scale={kikiScale}
            motion={isRinsePhase ? 'idle' : 'jump'}
            showFoam
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};
