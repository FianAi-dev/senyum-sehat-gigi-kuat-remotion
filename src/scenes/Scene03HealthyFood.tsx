import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BimaCharacter } from '../components/characters/BimaCharacter';
import { NaughtyGerm } from '../components/characters/NaughtyGerm';

export const Scene03HealthyFood: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const foodPop = spring({
    frame: frame - 30,
    fps,
    config: { damping: 13, stiffness: 150 },
  });
  const foodScale = interpolate(foodPop, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isHealthyBoost = frame >= 200;
  const tossProgress = interpolate(frame, [200, 380], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const purpleX = interpolate(tossProgress, [0, 1], [660, 140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const purpleArc = Math.sin(tossProgress * Math.PI) * -220;
  const purpleY =
    interpolate(tossProgress, [0, 1], [960, 560], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) + purpleArc;

  const greenX = interpolate(tossProgress, [0, 1], [820, 960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const greenArc = Math.sin(tossProgress * Math.PI) * -240;
  const greenY =
    interpolate(tossProgress, [0, 1], [1080, 520], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) + greenArc;

  const shrinkProgress = interpolate(frame, [280, 410], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#FFEDD5' }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <rect x="0" y="0" width="1080" height="1260" fill="#FFF7ED" />
        <rect
          x="0"
          y="1240"
          width="1080"
          height="680"
          fill="#FDBA74"
          stroke="#9A3412"
          strokeWidth="6"
        />

        {/* Permen & Es Jeruk */}
        <g transform={`translate(170, 1210) scale(${foodScale})`}>
          <circle cx="-40" cy="0" r="24" fill="#F43F5E" stroke="#1E293B" strokeWidth="3" />
          <polygon points="-62,0 -82,-14 -82,14" fill="#FB7185" stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="-18,0 2,-14 2,14" fill="#FB7185" stroke="#1E293B" strokeWidth="2.5" />

          <rect
            x="28"
            y="-64"
            width="58"
            height="76"
            rx="12"
            fill="#FACC15"
            stroke="#1E293B"
            strokeWidth="3.5"
          />
          <line x1="68" y1="-64" x2="84" y2="-96" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Air Putih, Apel, Wortel & Brokoli */}
        <g transform={`translate(760, 1210) scale(${foodScale})`}>
          <rect
            x="-150"
            y="-72"
            width="56"
            height="84"
            rx="10"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="3.5"
          />
          <rect x="-145" y="-44" width="46" height="50" rx="6" fill="#38BDF8" opacity="0.7" />

          <circle cx="-54" cy="-24" r="32" fill="#EF4444" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M -54 -56 Q -46 -74 -34 -70" fill="none" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="-63" cy="-26" r="3.5" fill="#1E293B" />
          <circle cx="-45" cy="-26" r="3.5" fill="#1E293B" />
          <path d="M -60 -16 Q -54 -10 -48 -16" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />

          <polygon
            points="10,-62 34,-62 22,12"
            fill="#F97316"
            stroke="#1E293B"
            strokeWidth="3.5"
          />
          <path d="M 22 -62 L 16 -80 M 22 -62 L 22 -84 M 22 -62 L 28 -80" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />

          <rect x="68" y="-22" width="16" height="34" rx="6" fill="#86EFAC" stroke="#1E293B" strokeWidth="3" />
          <circle cx="62" cy="-38" r="22" fill="#16A34A" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="90" cy="-38" r="22" fill="#16A34A" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="76" cy="-54" r="24" fill="#22C55E" stroke="#1E293B" strokeWidth="3.5" />
        </g>

        <BimaCharacter
          x={400}
          y={1140}
          scale={2.35}
          expression={isHealthyBoost ? 'wide-smile' : 'happy'}
          sparkleTeeth={isHealthyBoost}
        />

        <NaughtyGerm
          variant="purple"
          x={purpleX}
          y={purpleY}
          scale={1.35}
          state={isHealthyBoost ? 'shrinking' : 'sneaky'}
          shrinkProgress={shrinkProgress}
        />
        <NaughtyGerm
          variant="green"
          x={greenX}
          y={greenY}
          scale={1.25}
          state={isHealthyBoost ? 'shrinking' : 'sneaky'}
          shrinkProgress={shrinkProgress}
        />
      </svg>
    </AbsoluteFill>
  );
};
