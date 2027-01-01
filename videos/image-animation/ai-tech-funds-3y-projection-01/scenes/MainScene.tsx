import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Fund = {rank:string;name:string;cagr:string;value:string;multiple:string;accent:string};
const FUNDS: Fund[] = [
  {rank:'01',name:'Mirae Asset NYSE FANG+ ETF Fund of Fund Direct',cagr:'45.08%',value:'₹3.05 Lakh',multiple:'3.05×',accent:'#DC2626'},
  {rank:'02',name:'Mirae Asset S&P 500 Top 50 ETF Fund of Fund Direct',cagr:'33.65%',value:'₹2.39 Lakh',multiple:'2.39×',accent:'#EA580C'},
  {rank:'03',name:'Motilal Oswal Nasdaq 100 Fund of Fund Direct',cagr:'26.77%',value:'₹2.04 Lakh',multiple:'2.04×',accent:'#D97706'},
];
const PAGE_FRAMES=120;
const Page:React.FC<{start:number;children:React.ReactNode}>=({start,children})=>{
  const frame=useCurrentFrame();
  const local=frame-start;
  const opacity=interpolate(local,[0,10,PAGE_FRAMES-10,PAGE_FRAMES],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const y=interpolate(local,[0,18],[34,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{opacity,transform:`translateY(${y}px)`}}><Sequence from={start} durationInFrames={30}><Audio src={staticFile('sfx/retention-card-click.mp3')} volume={0.55}/></Sequence>{children}</AbsoluteFill>;
};
const Shell:React.FC<{children:React.ReactNode}>=({children})=><AbsoluteFill style={{backgroundColor:COLORS.paper,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.english,overflow:'hidden'}}><Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>{children}</AbsoluteFill>;

const FundPage:React.FC<{fund:Fund;start:number}>=({fund,start})=>{
  const frame=useCurrentFrame();
  const local=frame-start;
  const reveal=interpolate(local,[8,28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  return <Page start={start}><Shell>
    <div style={{position:'absolute',left:72,right:72,top:192,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:30,fontWeight:700,color:COLORS.muted}}>3 साल में 2X से ज्यादा</div>
    <div style={{position:'absolute',left:72,right:72,top:375,textAlign:'center',fontFamily:FONT_FAMILIES.english,fontSize:50,lineHeight:'67px',fontWeight:800,opacity:reveal}}>{fund.name}</div>
    <div style={{position:'absolute',left:72,right:72,top:620,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:30,color:COLORS.muted}}>3-Year CAGR</div>
    <div style={{position:'absolute',left:72,right:72,top:675,textAlign:'center',fontSize:92,lineHeight:'108px',fontWeight:800,color:fund.accent,opacity:reveal}}>{fund.cagr}</div>
    <div style={{position:'absolute',left:92,right:92,top:830,height:250,borderRadius:30,background:'#FFFFFF',border:'2px solid #DDE2E7',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:14,opacity:reveal}}>
      <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:30,color:COLORS.muted}}>₹1 लाख का illustrative value</div>
      <div style={{fontSize:78,lineHeight:'90px',fontWeight:800,color:COLORS.brandGreen}}>{fund.value}</div>
      <div style={{fontSize:30,fontWeight:700,color:fund.accent}}>{fund.multiple} in 3 years</div>
    </div>
    <div style={{position:'absolute',left:72,right:72,top:1170,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:27,lineHeight:'39px',color:COLORS.muted}}>3 साल का annualised return लगातार compound मानकर गणना।</div>
  </Shell></Page>;
};

export const MainScene:React.FC=()=>{
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor:COLORS.paper,overflow:'hidden'}}>
    <Page start={0}><Shell>
      <div style={{position:'absolute',left:85,right:85,top:376,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:90,lineHeight:'115px',fontWeight:800,letterSpacing:-1.2}}>3 साल में पैसा<br/><span style={{color:COLORS.brandGreen}}>3 गुना तक!</span></div>
      <div style={{position:'absolute',left:112,right:112,top:676,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:48,lineHeight:'62px',fontWeight:600,color:COLORS.muted}}>3 Global Mutual Funds जिन्होंने 3 साल में पैसा 2 गुना से ज्यादा किया</div>
      <div style={{position:'absolute',left:168,right:168,top:941,padding:'22px 28px',borderRadius:24,background:'#FFFFFF',border:'2px solid #DDE2E7',textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:28,fontWeight:700}}>₹1 लाख का कितना बना?</div>
    </Shell></Page>
    <FundPage fund={FUNDS[0]} start={PAGE_FRAMES}/>
    <FundPage fund={FUNDS[1]} start={PAGE_FRAMES*2}/>
    <FundPage fund={FUNDS[2]} start={PAGE_FRAMES*3}/>
    <Page start={PAGE_FRAMES*4}><Shell>
      <div style={{position:'absolute',left:81,right:81,top:200,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:50,lineHeight:'67px',fontWeight:800}}>Returns तो बड़े है,<br/>लेकिन Risk भी बड़ा है।</div>
      <div style={{position:'absolute',left:92,right:92,top:435,padding:'42px 34px',borderRadius:28,background:COLORS.dataRed,color:'#FFFFFF',textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:41,lineHeight:'57px',fontWeight:800}}>सिर्फ पिछले returns देखकर निवेश न करें। Diversification और risk समझना ज़रूरी है।</div>
      <div style={{position:'absolute',left:101,right:101,top:805,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:34,lineHeight:'51px',fontWeight:700}}>ऐसी और investing insights के लिए Follow करें।<br/>अपने दोस्तों के साथ Share करे।</div>
      <div style={{position:'absolute',left:78,right:78,top:1045,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:20,lineHeight:'31px',color:COLORS.muted}}>3Y CAGR, INDmoney की “Best Global mutual funds - compare & view by rank” report पर आधारित है; NAV/returns dated 29 Dec 2026. Direct plan funds, sorted by INDmoney Rank. Values are illustrative, calculated by compounding the reported 3Y annualised returns for 3 years; not actual NAV-based investment outcomes. Past performance does not guarantee future returns. Not investment advice.</div>
    </Shell></Page>
  </AbsoluteFill>;
};
