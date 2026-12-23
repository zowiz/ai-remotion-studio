import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, interpolateColors, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type RankItem = {
  rank: string;
  icon: 'fund' | 'silver' | 'gold' | 'index' | 'bank';
  label: string;
  value: string;
  returnText: string;
  multiple: number;
  color: string;
};

const ITEMS: RankItem[] = [
  {rank: '01', icon: 'fund', label: 'Small Cap Mutual Funds', value: '₹2.70 Lakh', returnText: '22.0% · 2.70x', multiple: 2.7, color: COLORS.dataRed},
  {rank: '02', icon: 'fund', label: 'Mid Cap Mutual Funds', value: '₹2.54 Lakh', returnText: '20.5% · 2.54x', multiple: 2.54, color: COLORS.dataOrange},
  {rank: '03', icon: 'silver', label: 'Silver', value: '₹2.22 Lakh', returnText: '17.3% · 2.22x', multiple: 2.22, color: COLORS.dataOrange},
  {rank: '04', icon: 'gold', label: 'Gold', value: '₹2.08 Lakh', returnText: '15.8% · 2.08x', multiple: 2.08, color: COLORS.dataBlue},
  {rank: '05', icon: 'index', label: 'Nifty 50 Index', value: '₹1.98 Lakh', returnText: '14.6% · 1.98x', multiple: 1.98, color: COLORS.dataBlue},
  {rank: '06', icon: 'fund', label: 'Large Cap Mutual Funds', value: '₹1.94 Lakh', returnText: '14.2% · 1.94x', multiple: 1.94, color: COLORS.dataBlue},
  {rank: '07', icon: 'bank', label: 'Bank FD (Pre-Tax)', value: '₹1.40 Lakh', returnText: '7.0% · 1.40x', multiple: 1.4, color: COLORS.dataBlue},
];

const CategoryIcon: React.FC<{kind: RankItem['icon']; color: string}> = ({kind, color}) => {
  const common = {fill: 'none', stroke: color, strokeWidth: 2.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={34} height={34} viewBox="0 0 40 40" aria-hidden="true">
      {kind === 'fund' && <g {...common}><path d="M7 33V20h7v13M17 33V12h7v21M27 33V6h7v27"/><path d="M5 35h30"/></g>}
      {kind === 'silver' && <g {...common}><path d="M7 25 13 11h18l6 14-7 8H14z"/><path d="m13 11 7 22m11-22-7 22M7 25h30"/></g>}
      {kind === 'gold' && <g {...common}><path d="M8 15h24l5 18H3z"/><path d="M13 15 17 7h10l4 8M8 15l9 18m15-18-8 18"/></g>}
      {kind === 'index' && <g {...common}><path d="M6 34V7M6 34h29"/><path d="m10 27 7-8 6 4 10-13"/><path d="M27 10h6v6"/></g>}
      {kind === 'bank' && <g {...common}><path d="m4 14 16-9 16 9zM7 34h26M5 37h30M10 16v16m7-16v16m6-16v16m7-16v16"/></g>}
    </svg>
  );
};

const CARD_X = 40;
const CARD_WIDTH = 1000;
const CARD_HEIGHT = 128;
const FIRST_CARD_Y = 332;
const CARD_GAP = 16;
const BAR_MAX_WIDTH = 820;

const emphasisFor = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, start + 12, end - 12, end], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

const RankCard: React.FC<{item: RankItem; index: number; frame: number}> = ({item, index, frame}) => {
  const start = 18 + index * 11;
  const progress = interpolate(frame, [start, start + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const entrance = progress;
  const y = interpolate(entrance, [0, 1], [18, 0]);
  const emphasis = index === 0
    ? emphasisFor(frame, 255, 360)
    : index === 6
      ? emphasisFor(frame, 360, 465)
      : 0;
  const cardBackground = interpolateColors(emphasis, [0, 1], ['#FFFFFF', '#EFF8F3']);
  const cardBorder = interpolateColors(emphasis, [0, 1], ['#DDE2E7', COLORS.brandGreen]);
  const valueColor = interpolateColors(emphasis, [0, 1], [COLORS.brandBlack, COLORS.deepGreen]);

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
        border: `2px solid ${cardBorder}`,
        backgroundColor: cardBackground,
        opacity: entrance,
        transform: `translateY(${y}px) scale(${1 + emphasis * 0.012})`,
        transformOrigin: 'center center',
      }}
    >
      <div style={{position: 'absolute', left: 30, top: 28, width: 48, fontFamily: FONT_FAMILIES.english, fontSize: 30, fontWeight: 700, color: '#536171'}}>
        {item.rank}
      </div>
      <div style={{position: 'absolute', left: 94, top: 25, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <CategoryIcon kind={item.icon} color="#8290A0" />
      </div>
      <div style={{position: 'absolute', left: 145, top: 25, width: 425, fontFamily: FONT_FAMILIES.english, fontSize: 27, lineHeight: '36px', color: COLORS.brandBlack, whiteSpace: 'nowrap'}}>
        {item.label}
      </div>
      <div style={{position: 'absolute', right: 34, top: 25, width: 390, textAlign: 'right', fontFamily: FONT_FAMILIES.english, fontSize: 27, lineHeight: '36px', fontWeight: 700, color: valueColor, whiteSpace: 'nowrap', transform: `scale(${1 + emphasis * 0.035})`, transformOrigin: 'right center'}}>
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
  const comparisonEmphasis = emphasisFor(frame, 465, 570);
  const comparisonBackground = interpolateColors(comparisonEmphasis, [0, 1], ['#F8FAFB', '#EFF8F3']);
  const comparisonBorder = interpolateColors(comparisonEmphasis, [0, 1], ['#DDE2E7', COLORS.brandGreen]);
  const comparisonScale = 1 + comparisonEmphasis * 0.012;
  const accentWidth = interpolate(frame, [465, 525, 570], [0, 520, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.paper, fontFamily: FONT_FAMILIES.english}}>
      <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper} />
      <Sequence from={18}>
        <Audio src={staticFile('sfx/soft-whoosh.wav')} volume={0.10} />
      </Sequence>
      {ITEMS.map((item, index) => (
        <Sequence key={item.rank} from={18 + index * 11}>
          <Audio src={staticFile('sfx/notification.mp3')} volume={0.13} />
        </Sequence>
      ))}
      <Sequence from={118}>
        <Audio src={staticFile('sfx/soft-chime.wav')} volume={0.14} />
      </Sequence>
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

        <div style={{position: 'absolute', left: 58, top: 1354, width: 964, height: 66, boxSizing: 'border-box', border: `2px solid ${comparisonBorder}`, borderRadius: 16, backgroundColor: comparisonBackground, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: footerOpacity, transform: `translateY(${footerY}px) scale(${comparisonScale})`, transformOrigin: 'center center', color: '#253142', fontSize: 25, fontWeight: 500, whiteSpace: 'nowrap'}}>
          Top vs FD Gap: +₹1.30 Lakh · Base: ₹1,00,000
          <div style={{position: 'absolute', left: '50%', bottom: 0, width: accentWidth, height: 4, borderRadius: 4, backgroundColor: COLORS.brandGreen, transform: 'translateX(-50%)'}} />
        </div>
        <div style={{position: 'absolute', left: 58, top: 1440, width: 964, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: footerOpacity, transform: `translateY(${footerY}px)`, color: '#6B7280', fontSize: 20, fontWeight: 500, textAlign: 'center', whiteSpace: 'nowrap'}}>
          Past performance, future returns की guarantee नहीं होती है
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
