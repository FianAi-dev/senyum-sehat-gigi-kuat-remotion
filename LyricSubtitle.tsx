import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface LyricLine {
  id: string;
  startFrame: number;
  endFrame: number;
  sectionLabel: string;
  text: string;
}

export const SENYUM_SEHAT_LYRICS: LyricLine[] = [
  // Intro (0:00 - 0:16 => 0 - 480)
  {
    id: 'intro-1',
    startFrame: 120,
    endFrame: 450,
    sectionLabel: 'Intro',
    text: 'Ayo adik-adik, kita jaga senyum ceria kita!',
  },

  // Bait 1 (0:16 - 0:32 => 480 - 960)
  {
    id: 'b1-1',
    startFrame: 485,
    endFrame: 595,
    sectionLabel: 'Bait 1',
    text: 'Pagi hari bangun tidur, buka mata lebar-lebar',
  },
  {
    id: 'b1-2',
    startFrame: 605,
    endFrame: 715,
    sectionLabel: 'Bait 1',
    text: 'Ambil sikat dan pasta gigi, jangan lupa berkumur',
  },
  {
    id: 'b1-3',
    startFrame: 725,
    endFrame: 835,
    sectionLabel: 'Bait 1',
    text: 'Gigi putih, napas segar, hati pun jadi riang',
  },
  {
    id: 'b1-4',
    startFrame: 845,
    endFrame: 955,
    sectionLabel: 'Bait 1',
    text: 'Siap sekolah bermain ceria sepanjang siang',
  },

  // Chorus 1 (0:32 - 0:48 => 960 - 1440)
  {
    id: 'c1-1',
    startFrame: 965,
    endFrame: 1075,
    sectionLabel: 'Chorus',
    text: 'Sikat gigi dua kali sehari, pagi dan malam hari',
  },
  {
    id: 'c1-2',
    startFrame: 1085,
    endFrame: 1195,
    sectionLabel: 'Chorus',
    text: 'Gerakan memutar atas ke bawah, bersih sampai ke hati',
  },
  {
    id: 'c1-3',
    startFrame: 1205,
    endFrame: 1315,
    sectionLabel: 'Chorus',
    text: 'Gigi kuat, mulut pun sehat, senyum mengembang luas',
  },
  {
    id: 'c1-4',
    startFrame: 1325,
    endFrame: 1435,
    sectionLabel: 'Chorus',
    text: 'Kuman nakal pergi menjauh, kita bebas dan puas!',
  },

  // Bait 2 (0:48 - 1:04 => 1440 - 1920)
  {
    id: 'b2-1',
    startFrame: 1445,
    endFrame: 1555,
    sectionLabel: 'Bait 2',
    text: 'Habis makan permen manis, atau minum es jeruk',
  },
  {
    id: 'b2-2',
    startFrame: 1565,
    endFrame: 1675,
    sectionLabel: 'Bait 2',
    text: 'Jangan malas minum air putih, supaya tidak busuk',
  },
  {
    id: 'b2-3',
    startFrame: 1685,
    endFrame: 1795,
    sectionLabel: 'Bait 2',
    text: 'Sayur hijau, buah segar, bikin gigi makin kuat',
  },
  {
    id: 'b2-4',
    startFrame: 1805,
    endFrame: 1915,
    sectionLabel: 'Bait 2',
    text: 'Camilan sehat setiap hari, tubuh makin bersemangat',
  },

  // Chorus 2 (1:04 - 1:20 => 1920 - 2400)
  {
    id: 'c2-1',
    startFrame: 1925,
    endFrame: 2035,
    sectionLabel: 'Chorus',
    text: 'Sikat gigi dua kali sehari, pagi dan malam hari',
  },
  {
    id: 'c2-2',
    startFrame: 2045,
    endFrame: 2155,
    sectionLabel: 'Chorus',
    text: 'Gerakan memutar atas ke bawah, bersih sampai ke hati',
  },
  {
    id: 'c2-3',
    startFrame: 2165,
    endFrame: 2275,
    sectionLabel: 'Chorus',
    text: 'Gigi kuat, mulut pun sehat, senyum mengembang luas',
  },
  {
    id: 'c2-4',
    startFrame: 2285,
    endFrame: 2395,
    sectionLabel: 'Chorus',
    text: 'Kuman nakal pergi menjauh, kita bebas dan puas!',
  },

  // Bridge (1:20 - 1:36 => 2400 - 2880)
  {
    id: 'br-1',
    startFrame: 2405,
    endFrame: 2515,
    sectionLabel: 'Bridge',
    text: 'Lidah juga ikut disikat, pelan-pelan saja ya',
  },
  {
    id: 'br-2',
    startFrame: 2525,
    endFrame: 2635,
    sectionLabel: 'Bridge',
    text: 'Ke dokter gigi tiap enam bulan, tidak perlu takut, ha-ha!',
  },
  {
    id: 'br-3',
    startFrame: 2645,
    endFrame: 2755,
    sectionLabel: 'Bridge',
    text: 'Gigi sehat teman setia, tertawa makin lepas',
  },
  {
    id: 'br-4',
    startFrame: 2765,
    endFrame: 2875,
    sectionLabel: 'Bridge',
    text: 'Ayo jaga kesehatan mulut, biar selalu cerdas!',
  },

  // Chorus 3 (1:36 - 2:08 => 2880 - 3840)
  {
    id: 'c3-1',
    startFrame: 2885,
    endFrame: 3115,
    sectionLabel: 'Chorus',
    text: 'Sikat gigi dua kali sehari, pagi dan malam hari',
  },
  {
    id: 'c3-2',
    startFrame: 3125,
    endFrame: 3355,
    sectionLabel: 'Chorus',
    text: 'Gerakan memutar atas ke bawah, bersih sampai ke hati',
  },
  {
    id: 'c3-3',
    startFrame: 3365,
    endFrame: 3595,
    sectionLabel: 'Chorus',
    text: 'Gigi kuat, mulut pun sehat, senyum mengembang luas',
  },
  {
    id: 'c3-4',
    startFrame: 3605,
    endFrame: 3835,
    sectionLabel: 'Chorus',
    text: 'Kuman nakal pergi menjauh, kita bebas dan puas!',
  },

  // Outro (2:08 - 2:40 => 3840 - 4800)
  {
    id: 'out-1',
    startFrame: 3850,
    endFrame: 4250,
    sectionLabel: 'Outro',
    text: 'Gigi bersih, senyum manis...',
  },
  {
    id: 'out-2',
    startFrame: 4265,
    endFrame: 4720,
    sectionLabel: 'Outro',
    text: 'Sehat selalu, ceria terus!',
  },
];

interface LyricSubtitleProps {
  lines?: LyricLine[];
}

export const LyricSubtitle: React.FC<LyricSubtitleProps> = ({
  lines = SENYUM_SEHAT_LYRICS,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeLine = lines.find(
    (line) => frame >= line.startFrame && line.endFrame >= frame
  );

  if (!activeLine) {
    return null;
  }

  const localFrame = frame - activeLine.startFrame;

  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const fadeOut = interpolate(
    frame,
    [activeLine.endFrame - 10, activeLine.endFrame],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(pop, [0, 1], [24, 0]);
  const scale = interpolate(pop, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 180,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          width: '88%',
          padding: '20px 32px',
          borderRadius: 32,
          backgroundColor: 'rgba(15, 23, 42, 0.86)',
          border: '5px solid #FACC15',
          boxShadow: '0 12px 30px rgba(15, 23, 42, 0.3)',
          transform: `translateY(${translateY}px) scale(${scale})`,
          textAlign: 'center',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: '#38BDF8',
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            marginBottom: 8,
          }}
        >
          {activeLine.sectionLabel}
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 1.28,
            color: '#FFFFFF',
          }}
        >
          {activeLine.text}
        </div>
      </div>
    </div>
  );
};
