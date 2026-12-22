import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Background} from '../shared/Background';
import {COLORS} from '../theme/colors';
import {FONT_FAMILIES} from '../theme/typography';

export const StudioSample: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, 18], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <Background asset="backgrounds/studio-background.webp" />
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: 96,
          opacity,
          transform: `translateY(${translateY}px)`,
          color: COLORS.brandBlack,
          fontFamily: FONT_FAMILIES.english,
          textAlign: 'center',
        }}
      >
        <div style={{fontSize: 66, fontWeight: 700}}>Studio foundation</div>
        <div style={{fontSize: 30, marginTop: 24, color: COLORS.deepGreen}}>
          1080 × 1520 · 30 FPS · Flat 2D
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
