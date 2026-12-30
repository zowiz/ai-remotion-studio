import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type FundRow = {
  rank: string;
  name: string;
  cagr: string;
  corpusLakhs: number;
  barRatio: number;
};

const FUNDS: FundRow[] = [
  {rank: '05', name: "HDFC Children's Gift Fund", cagr: '14.1%', corpusLakhs: 8.91, barRatio: 0.61},
  {rank: '04', name: 'Mirae Asset Large & Midcap', cagr: '15.2%', corpusLakhs: 10.04, barRatio: 0.69},
  {rank: '03', name: 'Nippon India Growth Fund', cagr: '16.5%', corpusLakhs: 11.57, barRatio: 0.79},
  {rank: '02', name: 'Parag Parikh Flexi Cap Fund', cagr: '17.8%', corpusLakhs: 13.34, barRatio: 0.92},
  {rank: '01', name: 'Motilal Oswal Midcap Fund', cagr: '18.6%', corpusLakhs: 14.56, barRatio: 1},
];

const STARTS = [24, 60, 96, 132, 168];
const CARD_HEIGHT = 124;
const CARD_GAP = 12;
const STACK_CENTER_Y = 570;

const getStackTop = (visibleCount: number) =>
  STACK_CENTER_Y - (visibleCount * CARD_HEIGHT + (visibleCount - 1) * CARD_GAP) / 2;

const getCardY = (index: number, frame: number) => {
  const arrival = STARTS[index];
  if (frame < arrival) return getStackTop(1) + 180;
  let y = getStackTop(index + 1);
  for (let count = index + 1; count < STARTS.length; count++) {
    const shiftStart = STARTS[count];
    if (frame < shiftStart) break;
    const previousY = getStackTop(count) + (count - 1 - index) * (CARD_HEIGHT + CARD_GAP);
    const nextY = getStackTop(count + 1) + (count - index) * (CARD_HEIGHT + CARD_GAP);
    const progress = interpolate(frame, [shiftStart, shiftStart + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
    y = previousY + (nextY - previousY) * progress;
  }
  return y;
};

const FundCard: React.FC<{fund: FundRow; index: number; frame: number}> = ({fund, index, frame}) => {
  const localFrame = frame - STARTS[index];
  const entrance = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const fill = interpolate(localFrame, [20, 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const corpus = (fund.corpusLakhs * fill).toFixed(2);
  const y = getCardY(index, frame);
  const slideFromTop = interpolate(localFrame, [0, 20], [-220, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <div style={{
      position: 'absolute', left: 58, top: y, width: 964, height: CARD_HEIGHT,
      boxSizing: 'border-box', padding: '17px 22px 14px',
      backgroundColor: '#FFFFFF', border: '2px solid #DDE2E7', borderRadius: 22,
      opacity: entrance, transform: `translateY(${slideFromTop}px)`,
    }}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, minWidth: 0, flex: 1}}>
          <div style={{width: 52, height: 48, flexShrink: 0, borderRadius: 12, backgroundColor: '#E9EEF3', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.brandBlack, fontSize: 23, fontWeight: 700}}>{fund.rank}</div>
          <div style={{fontFamily: FONT_FAMILIES.english, fontSize: 27, fontWeight: 700, color: COLORS.brandBlack, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{fund.name}</div>
        </div>
        <div style={{width: 190, flexShrink: 0, textAlign: 'right'}}>
          <div style={{fontSize: 31, lineHeight: '36px', fontWeight: 700, color: COLORS.brandGreen}}>₹{corpus}L</div>
          <div style={{fontSize: 19, lineHeight: '25px', color: COLORS.muted}}>CAGR: {fund.cagr}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 90, right: 22, bottom: 15, height: 10, borderRadius: 8, overflow: 'hidden', backgroundColor: '#E9EDF0'}}>
        <div style={{width: `${fund.barRatio * fill * 100}%`, height: '100%', borderRadius: 8, backgroundColor: COLORS.brandGreen}}/>
      </div>
    </div>
  );
};

export const MainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const titleProgress = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: 'clamp'});
  const subtitleProgress = interpolate(frame, [8, 25], [0, 1], {extrapolateRight: 'clamp'});
  const payoffProgress = interpolate(frame - 210, [0, 36], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.bounce)});
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.paper, color: COLORS.brandBlack, fontFamily: FONT_FAMILIES.english}}>
      <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
      {STARTS.map((start, i) => (
        <React.Fragment key={i}>
          <Sequence from={start}><Audio src={staticFile('sfx/retention-card-click.mp3')} volume={0.18}/></Sequence>
          <Sequence from={start + 20}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={0.18}/></Sequence>
        </React.Fragment>
      ))}
      <Sequence from={210}><Audio src={staticFile('sfx/soft-chime.wav')} volume={0.24}/></Sequence>
      <div style={{position: 'absolute', left: 58, top: 54, width: 964, opacity: titleProgress, transform: `translateY(${interpolate(titleProgress, [0, 1], [12, 0])}px)`, fontSize: 45, lineHeight: '56px', fontWeight: 700, letterSpacing: -0.7}}>
        सिर्फ ₹1,000/माह SIP से 18 साल में बच्चे के लिए कितना पैसा बन सकता है?
      </div>
      <div style={{position: 'absolute', left: 60, top: 166, width: 960, opacity: subtitleProgress, fontSize: 24, lineHeight: '34px', fontWeight: 500, color: COLORS.muted}}>
        ₹2.16 Lakh Total Investment · Historical Trailing CAGR
      </div>
      {FUNDS.map((fund, index) => <FundCard key={fund.rank} fund={fund} index={index} frame={frame}/>)}
      <div style={{
        position: 'absolute', left: 58, top: 925, width: 964, height: 118, boxSizing: 'border-box',
        padding: '18px 24px', borderRadius: 20, border: `2px solid ${COLORS.dataRed}`,
        backgroundColor: COLORS.dataRed,
        opacity: payoffProgress, transform: `translateY(${interpolate(frame - 210, [0, 18, 27, 36], [230, -12, 5, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)})}px)`,
        display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 7,
      }}>
        <div style={{fontSize: 30, lineHeight: '39px', fontWeight: 700, color: '#FFFFFF'}}>18 साल में अनुमानित Corpus: ₹8.91L से ₹14.56L तक</div>
        <div style={{fontSize: 21, lineHeight: '28px', fontWeight: 500, color: '#E5E7EB'}}>₹1,000 की SIP · हर महीने · 18 साल</div>
      </div>
      <div style={{position: 'absolute', left: 58, top: 1080, width: 964, textAlign: 'center', fontSize: 18, lineHeight: '28px', color: COLORS.muted}}>
        Illustrative projection based on historical CAGR · Not investment advice
      </div>
    </AbsoluteFill>
  );
};
