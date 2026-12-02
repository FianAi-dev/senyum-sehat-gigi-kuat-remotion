import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export type BimaExpression = 'happy' | 'wide-smile' | 'surprised' | 'brushing';

interface BimaCharacterProps {
  expression?: BimaExpression;
  waveArm?: boolean;
  sparkleTeeth?: boolean;
  scale?: number;
  x?: number;
  y?: number;
}

const BEAT_PERIOD = 15; // 120 BPM @ 30fps -> 1 beat = 15 frame
const BEAT_OMEGA = (Math.PI * 2) / BEAT_PERIOD;

export const BimaCharacter: React.FC<BimaCharacterProps> = ({
  expression = 'happy',
  waveArm = false,
  sparkleTeeth = false,
  scale = 1,
  x = 0,
  y = 0,
}) => {
  const frame = useCurrentFrame();

  const beatAngle = frame * BEAT_OMEGA;
  const beatProgress = (frame % BEAT_PERIOD) / BEAT_PERIOD;

  const idleBounce = -Math.abs(Math.sin(beatAngle * 0.5)) * 8;

  const blinkCycle = frame % 90;
  const eyeScaleY =
    blinkCycle >= 84 && blinkCycle <= 88
      ? interpolate(blinkCycle, [84, 86, 88], [1, 0.1, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  const armAngle = waveArm ? Math.sin(beatAngle) * 30 - 35 : 8;

  const sparkleScale = sparkleTeeth
    ? 0.75 + Math.sin(beatProgress * Math.PI) * 0.4
    : 0;

  return (
    <g transform={`translate(${x}, ${y + idleBounce}) scale(${scale})`}>
      {/* Bayangan lantai */}
      <ellipse cx="0" cy="185" rx="68" ry="14" fill="rgba(0,0,0,0.12)" />

      {/* Kaki & Sepatu */}
      <rect x="-34" y="120" width="22" height="52" rx="10" fill="#2563EB" />
      <rect x="12" y="120" width="22" height="52" rx="10" fill="#2563EB" />
      <rect x="-42" y="162" width="34" height="20" rx="10" fill="#F97316" stroke="#1E293B" strokeWidth="3" />
      <rect x="8" y="162" width="34" height="20" rx="10" fill="#F97316" stroke="#1E293B" strokeWidth="3" />

      {/* Tangan Kiri */}
      <g transform="translate(-52, 48) rotate(12)">
        <rect x="-10" y="0" width="20" height="54" rx="10" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
      </g>

      {/* Tangan Kanan */}
      <g
        style={{
          transformOrigin: '52px 48px',
          transform: `rotate(${armAngle}deg)`,
        }}
      >
        <rect x="42" y="48" width="20" height="54" rx="10" fill="#FDBA74" stroke="#1E293B" strokeWidth="3" />
      </g>

      {/* Badan / Kaos Kuning Cerah */}
      <rect
        x="-48"
        y="36"
        width="96"
        height="92"
        rx="28"
        fill="#FACC15"
        stroke="#1E293B"
        strokeWidth="4"
      />
      {/* Aksen Bintang di Kaos */}
      <polygon
        points="0,62 6,75 20,77 10,87 12,100 0,93 -12,100 -10,87 -20,77 -6,75"
        fill="#FFFFFF"
      />

      {/* Kepala */}
      <g transform="translate(0, -32)">
        <circle cx="-64" cy="4" r="14" fill="#FDBA74" stroke="#1E293B" strokeWidth="3.5" />
        <circle cx="64" cy="4" r="14" fill="#FDBA74" stroke="#1E293B" strokeWidth="3.5" />

        <circle cx="0" cy="0" r="64" fill="#FDBA74" stroke="#1E293B" strokeWidth="4" />

        {/* Rambut Ikal Ceria */}
        <g fill="#1E293B">
          <circle cx="-46" cy="-42" r="22" />
          <circle cx="-18" cy="-58" r="25" />
          <circle cx="16" cy="-58" r="25" />
          <circle cx="46" cy="-42" r="22" />
          <circle cx="0" cy="-44" r="24" />
        </g>

        {/* Pipi Merona */}
        <ellipse cx="-38" cy="18" rx="11" ry="7" fill="#FB7185" opacity="0.6" />
        <ellipse cx="38" cy="18" rx="11" ry="7" fill="#FB7185" opacity="0.6" />

        {/* Alis */}
        <path d="M -34 -22 Q -22 -28 -12 -22" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 12 -22 Q 22 -28 34 -22" fill="none" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />

        {/* Mata */}
        <g transform={`translate(-22, -4) scale(1, ${eyeScaleY})`}>
          <circle cx="0" cy="0" r="10" fill="#1E293B" />
          <circle cx="-3" cy="-3" r="3.5" fill="#FFFFFF" />
        </g>
        <g transform={`translate(22, -4) scale(1, ${eyeScaleY})`}>
          <circle cx="0" cy="0" r="10" fill="#1E293B" />
          <circle cx="-3" cy="-3" r="3.5" fill="#FFFFFF" />
        </g>

        {/* Mulut & Gigi */}
        {expression === 'happy' && (
          <path
            d="M -20 22 Q 0 40 20 22"
            fill="none"
            stroke="#1E293B"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}

        {(expression === 'wide-smile' || expression === 'brushing') && (
          <g transform="translate(0, 20)">
            <path
              d="M -28 0 Q 0 36 28 0 Z"
              fill="#E11D48"
              stroke="#1E293B"
              strokeWidth="3.5"
            />
            <path
              d="M -23 2 Q 0 14 23 2 L 20 11 Q 0 18 -20 11 Z"
              fill="#FFFFFF"
            />
            <line x1="0" y1="4" x2="0" y2="14" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="-11" y1="3" x2="-10" y2="12" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="11" y1="3" x2="10" y2="12" stroke="#CBD5E1" strokeWidth="1.5" />
          </g>
        )}

        {expression === 'surprised' && (
          <ellipse
            cx="0"
            cy="28"
            rx="12"
            ry="15"
            fill="#E11D48"
            stroke="#1E293B"
            strokeWidth="3.5"
          />
        )}

        {sparkleTeeth && (
          <g transform={`translate(26, 22) scale(${sparkleScale})`}>
            <polygon
              points="0,-14 4,-4 14,0 4,4 0,14 -4,4 -14,0 -4,-4"
              fill="#FEF08A"
              stroke="#EAB308"
              strokeWidth="1.5"
            />
          </g>
        )}
      </g>
    </g>
  );
};
