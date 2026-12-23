import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type SipItem = {
  rank: string;
  amount: string;
  years: string;
  invested: string;
  multiple: string;
  bar: number;
  color: string;
  icon: 'stopwatch' | 'chart' | 'target' | 'calendar';
};

const ITEMS: SipItem[] = [
  {rank: '01', amount: '₹50,000 / Month SIP', years: '9.1 Years', invested: '₹55.0L', multiple: '1.82x', bar: 1, color: COLORS.dataRed, icon: 'stopwatch'},
  {rank: '02', amount: '₹25,000 / Month SIP', years: '13.4 Years', invested: '₹40.3L', multiple: '2.48x', bar: 0.82, color: '#E85A0C', icon: 'stopwatch'},
  {rank: '03', amount: '₹15,000 / Month SIP', years: '17.0 Years', invested: '₹30.6L', multiple: '3.27x', bar: 0.67, color: COLORS.dataAmber, icon: 'chart'},
  {rank: '04', amount: '₹10,000 / Month SIP', years: '20.0 Years', invested: '₹24.0L', multiple: '4.17x', bar: 0.50, color: '#0786B9', icon: 'target'},
  {rank: '05', amount: '₹5,000 / Month SIP', years: '25.4 Years', invested: '₹15.3L', multiple: '6.56x', bar: 0.38, color: '#0786B9', icon: 'calendar'},
];

const CARD_X = 58;
const CARD_WIDTH = 964;
const CARD_HEIGHT = 130;
const FIRST_CARD_Y = 270;
const CARD_GAP = 14;
const BAR_WIDTH = 788;

const SipIcon: React.FC<{kind: SipItem['icon']}> = ({kind}) => {
  const common = {fill: 'none', stroke: '#425466', strokeWidth: 2.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={66} height={66} viewBox="0 0 64 64" aria-hidden="true">
      {kind === 'stopwatch' && <g {...common}><circle cx="34" cy="35" r="18"/><path d="M29 7h10M34 7v9M46 19l5-5M34 35l8-9M13 26H4m12 8H2m14 8H7"/><path d="M34 23v12l-8 5"/></g>}
      {kind === 'chart' && <g {...common}><circle cx="25" cy="25" r="18"/><path d="M25 12v14l10 7M40 42h5v12h-5zM49 35h5v19h-5zM31 47h5v7h-5zM33 38l8-8 6 5 9-12"/></g>}
      {kind === 'target' && <g {...common}><rect x="7" y="13" width="37" height="35" rx="5"/><path d="M15 7v12m21-12v12M14 29h12M14 36h8"/><circle cx="43" cy="43" r="13"/><circle cx="43" cy="43" r="6"/><path d="m43 43 14-14m-7 0h7v7"/></g>}
      {kind === 'calendar' && <g {...common}><rect x="7" y="10" width="43" height="43" rx="5"/><path d="M17 5v11m23-11v11M7 22h43M16 31h5m7 0h5m-17 9h5m7 0h5"/><circle cx="47" cy="47" r="12" fill="#fff"/><path d="M47 40v8l5 3"/></g>}
    </svg>
  );
};

const SipCard: React.FC<{item: SipItem; index: number; frame: number}> = ({item, index, frame}) => {
  const start = 18 + index * 13;
  const progress = interpolate(frame, [start, start + 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const y = interpolate(progress, [0, 1], [18, 0]);
  return (
    <div style={{
      position: 'absolute', left: CARD_X, top: FIRST_CARD_Y + index * (CARD_HEIGHT + CARD_GAP),
      width: CARD_WIDTH, height: CARD_HEIGHT, boxSizing: 'border-box',
      border: `2px solid ${frame >= 180 + index * 30 ? item.color : '#DDE2E7'}`, borderRadius: 30, backgroundColor: '#FFFFFF',
      opacity: progress, transform: `translateY(${y}px)`,
      boxShadow: '0 3px 12px rgba(25, 35, 45, 0.07)',
    }}>
      <div style={{position: 'absolute', left: 28, top: 27, width: 54, height: 54, borderRadius: 14, backgroundColor: '#E9EEF3', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#172B3A', fontSize: 30, fontWeight: 700}}>
        {item.rank}
      </div>
      <div style={{position: 'absolute', left: 100, top: 27, width: 60, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <SipIcon kind={item.icon}/>
      </div>
      <div style={{position: 'absolute', left: 180, top: 34, width: 440, fontFamily: FONT_FAMILIES.english, fontSize: 30, lineHeight: '40px', fontWeight: 700, color: COLORS.brandBlack, whiteSpace: 'nowrap'}}>
        {item.amount}
      </div>
      <div style={{position: 'absolute', right: 26, top: 20, width: 300, textAlign: 'right', fontFamily: FONT_FAMILIES.english, color: '#172B3A'}}>
        <div style={{fontSize: 30, lineHeight: '38px', fontWeight: 700}}>{item.years}</div>
        <div style={{fontSize: 21, lineHeight: '29px', color: '#4B5563'}}>Inv: {item.invested} · {item.multiple}</div>
      </div>
      <div style={{position: 'absolute', left: 115, top: 94, width: BAR_WIDTH, height: 18, borderRadius: 14, backgroundColor: '#E5E9ED', overflow: 'hidden'}}>
        <div style={{width: BAR_WIDTH * item.bar * progress, height: '100%', borderRadius: 14, backgroundColor: item.color}}/>
      </div>
    </div>
  );
};

export const MainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const subtitleOpacity = interpolate(frame, [8, 25], [0, 1], {extrapolateRight: 'clamp'});
  const footerOpacity = interpolate(frame, [96, 118], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const footerY = interpolate(footerOpacity, [0, 1], [12, 0]);
  const comparisonIsRed = frame >= 330;
  const comparisonBackground = comparisonIsRed ? '#D92D32' : '#F8FAFB';
  const comparisonBorder = comparisonIsRed ? '#D92D32' : '#DDE2E7';
  const comparisonTextColor = comparisonIsRed ? '#FFFFFF' : '#253142';
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.paper, fontFamily: FONT_FAMILIES.english}}>
      <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
      <Sequence from={18}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={0.10}/></Sequence>
      {ITEMS.map((item, index) => (
        <Sequence key={item.rank} from={18 + index * 13}>
          <Audio src={staticFile('sfx/soft-pop.wav')} volume={0.12}/>
        </Sequence>
      ))}
      {ITEMS.map((item, index) => (
        <Sequence key={`border-chime-${item.rank}`} from={180 + index * 30}>
          <Audio src={staticFile('sfx/soft-chime.wav')} volume={0.20}/>
        </Sequence>
      ))}
      <Sequence from={330}>
        <Audio src={staticFile('sfx/soft-whoosh.wav')} volume={0.18}/>
        <Audio src={staticFile('sfx/soft-chime.wav')} volume={0.28}/>
        <Audio src={staticFile('sfx/soft-pop.wav')} volume={0.16}/>
      </Sequence>
      <AbsoluteFill>
        <div style={{position: 'absolute', left: 58, top: 64, width: 964, opacity: titleOpacity, color: COLORS.brandBlack, fontSize: 52, lineHeight: '62px', fontWeight: 700, letterSpacing: -1.1}}>
          SIP से ₹1 Crore तक पहुँचने में कितना समय लगेगा?
        </div>
        <div style={{position: 'absolute', left: 60, top: 190, width: 960, opacity: subtitleOpacity, color: COLORS.muted, fontSize: 28, lineHeight: '40px', fontWeight: 500}}>
          Monthly SIP Milestones @ 12% p.a. · Illustrative
        </div>
        {ITEMS.map((item, index) => <SipCard key={item.rank} item={item} index={index} frame={frame}/>)}
        <div style={{position: 'absolute', left: 58, top: 1000, width: 964, height: 78, boxSizing: 'border-box', border: `2px solid ${comparisonBorder}`, borderRadius: 18, backgroundColor: comparisonBackground, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: footerOpacity, transform: `translateY(${footerY}px)`, color: comparisonTextColor, fontSize: 29, fontWeight: comparisonIsRed ? 700 : 500, whiteSpace: 'nowrap'}}>
          Fastest vs ₹5k SIP: 16.3 Yrs Faster · Target: ₹1,00,00,000
        </div>
        <div style={{position: 'absolute', left: 58, top: 1090, width: 964, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: footerOpacity, transform: `translateY(${footerY}px)`, color: '#6B7280', fontSize: 20, fontWeight: 500, textAlign: 'center', whiteSpace: 'nowrap'}}>
          Illustrative benchmark @ 12% CAGR · Past performance ≠ Future returns
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
