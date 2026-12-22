import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type RankItem = {
  rank: string;
  icon: string;
  label: string;
  value: string;
  returnText: string;
  multiple: number;
  color: string;
};

const ITEMS: RankItem[] = [
  {rank: '01', icon: '▥', label: 'Small Cap Mutual Funds', value: '₹2.70 Lakh', returnText: '22.0% · 2.70x', multiple: 2.7, color: COLORS.dataRed},
  {rank: '02', icon: '▥', label: 'Mid Cap Mutual Funds', value: '₹2.54 Lakh', returnText: '20.5% · 2.54x', multiple: 2.54, color: COLORS.dataOrange},
  {rank: '03', icon: '▱', label: 'Silver', value: '₹2.22 Lakh', returnText: '17.3% · 2.22x', multiple: 2.22, color: COLORS.dataOrange},
  {rank: '04', icon: '◆', label: 'Gold', value: '₹2.08 Lakh', returnText: '15.8% · 2.08x', multiple: 2.08, color: COLORS.dataBlue},
  {rank: '05', icon: '▥', label: 'Nifty 50 Index', value: '₹1.98 Lakh', returnText: '14.6% · 1.98x', multiple: 1.98, color: COLORS.dataBlue},
  {rank: '06', icon: '▥', label: 'Large Cap Mutual Funds', value: '₹1.94 Lakh', returnText: '14.2% · 1.94x', multiple: 1.94, color: COLORS.dataBlue},
  {rank: '07', icon: '▤', label: 'Bank FD (Pre-Tax)', value: '₹1.40 Lakh', returnText: '7.0% · 1.40x', multiple: 1.4, color: COLORS.dataBlue},
];

const CARD_X = 40;
const CARD_WIDTH = 1000;
const CARD_HEIGHT = 128;
const FIRST_CARD_Y = 332;
const CARD_GAP = 16;
const BAR_MAX_WIDTH = 820;

const RankCard: React.FC<{item: RankItem; index: number; frame: number}> = ({item, index, frame}) => {
  const start = 18 + index * 11;
  const progress = interpolate(frame, [start, start + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const entrance = interpolate(frame, [start, start + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const y = interpolate(entrance, [0, 1], [18, 0]);
  const opacity = entrance;

  return (
    <div
      style={{
        position: 'absolute',
        left: CARD_X,
        top: FIRST_CARD_Y + index * (CARD_HEIGHT + CARD_GAP),
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        boxSizing: 'border-box',
        borderRadius: 58,
        border: '2px solid #DDE2E7',
        backgroundColor: '#FFFFFF',
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div style={{position: 'absolute', left: 30, top: 28, width: 48, fontFamily: FONT_FAMILIES.english, fontSize: 30, fontWeight: 700, color: '#536171'}}>
        {item.rank}
      </div>
      <div style={{position: 'absolute', left: 92, top: 25, width: 38, fontSize: 30, lineHeight: '34px', color: '#8290A0', textAlign: 'center'}}>
        {item.icon}
      </div>
      <div style={{position: 'absolute', left: 145, top: 25, width: 425, fontFamily: FONT_FAMILIES.english, fontSize: 27, lineHeight: '36px', color: COLORS.brandBlack, whiteSpace: 'nowrap'}}>
        {item.label}
      </div>
      <div style={{position: 'absolute', right: 34, top: 25, width: 390, textAlign: 'right', fontFamily: FONT_FAMILIES.english, fontSize: 27, lineHeight: '36px', fontWeight: 700, color: COLORS.brandBlack, whiteSpace: 'nowrap'}}>
        {item.value} ({item.returnText})
      </div>
      <div style={{position: 'absolute', left: 96, top: 83, width: BAR_MAX_WIDTH, height: 18, borderRadius: 12, backgroundColor: '#E5E7EB', overflow: 'hidden'}}>
        <div style={{width: BAR_MAX_WIDTH * (item.multiple / 2.7) * progress, height: '100%', borderRadius: 12, backgroundColor: item.color}} />
      </div>
    </div>
  );
};

export const MainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const subtitleOpacity = interpolate(frame, [8, 24], [0, 1], {extrapolateRight: 'clamp'});
  const footerOpacity = interpolate(frame, [118, 140], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const footerY = interpolate(footerOpacity, [0, 1], [10, 0]);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.paper, fontFamily: FONT_FAMILIES.english}}>
      <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper} />
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 58, top: 78, width: 964, opacity: titleOpacity, color: COLORS.brandBlack, fontSize: 54, lineHeight: '66px', fontWeight: 700, letterSpacing: -1.2}}>
          5 Saal Mein ₹1 Lakh Ki Value (भारत में)
        </div>
        <div style={{position: 'absolute', left: 60, top: 158, width: 960, opacity: subtitleOpacity, color: COLORS.muted, fontSize: 27, lineHeight: '38px', fontWeight: 500}}>
          5Y Lumpsum · Direct/Benchmark · Dec 2026
        </div>

        {ITEMS.map((item, index) => (
          <RankCard key={item.rank} item={item} index={index} frame={frame} />
        ))}

        <div style={{position: 'absolute', left: 58, top: 1388, width: 964, height: 82, boxSizing: 'border-box', border: '2px solid #DDE2E7', borderRadius: 16, backgroundColor: '#F8FAFB', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: footerOpacity, transform: `translateY(${footerY}px)`, color: '#253142', fontSize: 27, fontWeight: 500, whiteSpace: 'nowrap'}}>
          Top vs FD Gap: +₹1.30 Lakh · Base: ₹1,00,000
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
