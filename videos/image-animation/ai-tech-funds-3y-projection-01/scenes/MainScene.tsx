import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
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
  return <AbsoluteFill style={{opacity,transform:`translateY(${y}px)`}}>{children}</AbsoluteFill>;
};
const Shell:React.FC<{children:React.ReactNode}>=({children})=><AbsoluteFill style={{backgroundColor:COLORS.paper,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.english,overflow:'hidden'}}><Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>{children}</AbsoluteFill>;

const FundPage:React.FC<{fund:Fund;start:number}>=({fund,start})=>{
  const frame=useCurrentFrame();
  const local=frame-start;
  const reveal=interpolate(local,[8,28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  return <Page start={start}><Shell>
    <div style={{position:'absolute',left:64,top:62,fontFamily:FONT_FAMILIES.hindi,fontSize:25,fontWeight:700,color:COLORS.muted}}>3 साल में 2× से ज्यादा</div>
    <div style={{position:'absolute',right:64,top:54,padding:'12px 22px',borderRadius:16,background:fund.accent,color:'#FFFFFF',fontSize:24,fontWeight:800}}>INDmoney Rank #{fund.rank}</div>
    <div style={{position:'absolute',left:64,right:64,top:245,textAlign:'center',fontFamily:FONT_FAMILIES.english,fontSize:42,lineHeight:'58px',fontWeight:800,opacity:reveal}}>{fund.name}</div>
    <div style={{position:'absolute',left:64,right:64,top:490,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:25,color:COLORS.muted}}>3-Year CAGR</div>
    <div style={{position:'absolute',left:64,right:64,top:545,textAlign:'center',fontSize:78,lineHeight:'94px',fontWeight:800,color:fund.accent,opacity:reveal}}>{fund.cagr}</div>
    <div style={{position:'absolute',left:82,right:82,top:700,height:250,borderRadius:30,background:'#FFFFFF',border:'2px solid #DDE2E7',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:14,opacity:reveal}}>
      <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:25,color:COLORS.muted}}>₹1 लाख का illustrative value</div>
      <div style={{fontSize:66,lineHeight:'78px',fontWeight:800,color:COLORS.brandGreen}}>{fund.value}</div>
      <div style={{fontSize:25,fontWeight:700,color:fund.accent}}>{fund.multiple} in 3 years</div>
    </div>
    <div style={{position:'absolute',left:64,right:64,top:1040,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:23,lineHeight:'34px',color:COLORS.muted}}>3 साल का annualised return लगातार compound मानकर गणना।</div>
  </Shell></Page>;
};

export const MainScene:React.FC=()=>{
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{backgroundColor:COLORS.paper,overflow:'hidden'}}>
    <Page start={0}><Shell>
      <div style={{position:'absolute',left:76,right:76,top:300,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:76,lineHeight:'100px',fontWeight:800,letterSpacing:-1.2}}>3 साल में पैसा<br/><span style={{color:COLORS.brandGreen}}>3 गुना तक!</span></div>
      <div style={{position:'absolute',left:100,right:100,top:600,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:31,lineHeight:'46px',fontWeight:600,color:COLORS.muted}}>3 Global Mutual Funds जिन्होंने 3 साल में पैसा 2 गुना से ज्यादा किया</div>
      <div style={{position:'absolute',left:150,right:150,top:865,padding:'22px 28px',borderRadius:24,background:'#FFFFFF',border:'2px solid #DDE2E7',textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:24,fontWeight:700}}>₹1 लाख का कितना बना?</div>
    </Shell></Page>
    <FundPage fund={FUNDS[0]} start={PAGE_FRAMES}/>
    <FundPage fund={FUNDS[1]} start={PAGE_FRAMES*2}/>
    <FundPage fund={FUNDS[2]} start={PAGE_FRAMES*3}/>
    <Page start={PAGE_FRAMES*4}><Shell>
      <div style={{position:'absolute',left:72,right:72,top:165,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:42,lineHeight:'58px',fontWeight:800}}>बड़ा return, लेकिन बड़ा risk भी हो सकता है।</div>
      <div style={{position:'absolute',left:82,right:82,top:360,padding:'42px 34px',borderRadius:28,background:COLORS.dataRed,color:'#FFFFFF',textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:35,lineHeight:'50px',fontWeight:800}}>सिर्फ पिछले returns देखकर निवेश न करें। Diversification और risk समझना ज़रूरी है।</div>
      <div style={{position:'absolute',left:90,right:90,top:770,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:29,lineHeight:'44px',fontWeight:700}}>ऐसी और investing insights के लिए Follow करें।</div>
      <div style={{position:'absolute',left:70,right:70,top:1010,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:17,lineHeight:'27px',color:COLORS.muted}}>Source: INDmoney — “Best Global mutual funds - compare & view by rank”; NAV/returns dated 29 Dec 2026. Direct plan funds, sorted by INDmoney Rank. Values are illustrative, calculated by compounding the reported 3Y annualised returns for 3 years; not actual NAV-based investment outcomes. Past performance does not guarantee future returns. Not investment advice.</div>
    </Shell></Page>
  </AbsoluteFill>;
};
