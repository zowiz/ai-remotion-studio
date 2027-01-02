import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Fund = {rank:string;name:string;returnValue:string;illustrativeValue:number;accent:string};
const FUNDS:Fund[]=[
  {rank:'03',name:'Groww Multicap',returnValue:'+17.95%',illustrativeValue:117950,accent:COLORS.brandGreen},
  {rank:'02',name:'TRUSTMF Multicap',returnValue:'+20.09%',illustrativeValue:120090,accent:COLORS.brandGreen},
  {rank:'01',name:'Motilal Oswal Multicap',returnValue:'+26.75%',illustrativeValue:126750,accent:'#16A34A'},
];
const PAGE_FRAMES=120;

const Page:React.FC<{start:number;children:React.ReactNode;playClick?:boolean}>=({start,children,playClick=true})=>{
  const frame=useCurrentFrame();
  const local=frame-start;
  const opacity=interpolate(local,[0,10,PAGE_FRAMES-10,PAGE_FRAMES],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const y=interpolate(local,[0,18],[34,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{opacity,transform:`translateY(${y}px)`}}>
    {playClick && <Sequence from={start} durationInFrames={30}><Audio src={staticFile('sfx/retention-card-click.mp3')} volume={1}/></Sequence>}
    {children}
  </AbsoluteFill>;
};

const Shell:React.FC<{children:React.ReactNode}>=({children})=><AbsoluteFill style={{backgroundColor:COLORS.paper,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.english,overflow:'hidden'}}>
  <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
  {children}
</AbsoluteFill>;

const FundPage:React.FC<{fund:Fund;start:number}>=({fund,start})=>{
  const frame=useCurrentFrame();
  const local=frame-start;
  const reveal=interpolate(local,[8,28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  const valueProgress=interpolate(local,[34,78],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  const growingValue=Math.round(100000+(fund.illustrativeValue-100000)*valueProgress);
  const formattedValue=growingValue.toLocaleString('en-IN');
  return <Page start={start}><Shell>
    <div style={{position:'absolute',left:76,right:76,top:190,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:34,fontWeight:800,color:COLORS.muted}}>2026 के Top 3 Multi Cap Funds</div>
    <div style={{position:'absolute',left:80,right:80,top:365,textAlign:'center',fontSize:100,lineHeight:'112px',fontWeight:900,color:fund.accent,opacity:reveal}}>#{fund.rank}</div>
    <div style={{position:'absolute',left:85,right:85,top:535,textAlign:'center',fontFamily:FONT_FAMILIES.english,fontSize:61,lineHeight:'76px',fontWeight:800,opacity:reveal}}>{fund.name}</div>
    <div style={{position:'absolute',left:100,right:100,top:735,height:190,borderRadius:30,background:'#FFFFFF',border:`2px solid ${fund.accent}`,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:7,opacity:reveal}}>
      <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:29,color:COLORS.muted}}>₹1 लाख की illustrative value</div>
      <div style={{fontSize:76,lineHeight:'86px',fontWeight:900,color:fund.accent}}>₹{formattedValue}</div>
    </div>
    <div style={{position:'absolute',left:100,right:100,top:975,height:205,borderRadius:30,background:'#FFFFFF',border:'2px solid #DDE2E7',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:8,opacity:reveal}}>
      <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:30,color:COLORS.muted}}>2026 Return</div>
      <div style={{fontSize:96,lineHeight:'104px',fontWeight:900,color:fund.accent}}>{fund.returnValue}</div>
    </div>
    <div style={{position:'absolute',left:90,right:90,top:1210,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:25,lineHeight:'35px',color:COLORS.muted}}>Groww की 2026 Top Performing Mutual Funds report के अनुसार</div>
  </Shell></Page>;
};

export const MainScene:React.FC=()=>(
  <AbsoluteFill style={{backgroundColor:COLORS.paper,overflow:'hidden'}}>
    <Page start={0} playClick={false}><Shell>
      <div style={{position:'absolute',left:80,right:80,top:355,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:78,lineHeight:'104px',fontWeight:900}}>2026 के Top 3<br/><span style={{color:COLORS.brandGreen}}>Multi Cap Funds</span><br/>कौन से रहे?</div>
      <div style={{position:'absolute',left:120,right:120,top:850,padding:'25px 28px',borderRadius:24,background:'#FFFFFF',border:'2px solid #DDE2E7',textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:34,fontWeight:700}}>2026 Returns · Groww Report</div>
    </Shell></Page>
    <FundPage fund={FUNDS[0]} start={30}/>
    <FundPage fund={FUNDS[1]} start={30+PAGE_FRAMES}/>
    <FundPage fund={FUNDS[2]} start={30+PAGE_FRAMES*2}/>
    <Page start={30+PAGE_FRAMES*3}><Shell>
      <div style={{position:'absolute',left:90,right:90,top:250,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:58,lineHeight:'78px',fontWeight:900}}>Past returns अच्छे हो सकते हैं,<br/><span style={{color:COLORS.brandGreen}}>लेकिन future की guarantee नहीं।</span></div>
      <div style={{position:'absolute',left:100,right:100,top:580,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:76,lineHeight:'92px',fontWeight:700}}>सिर्फ पिछले returns देखकर fund न चुनें। Risk और अपने goals भी समझें।</div>
      <div style={{position:'absolute',left:90,right:90,top:1040,textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:25,lineHeight:'37px',color:COLORS.muted}}>Source: Groww · “2026 Top Performing Mutual Funds” report. Returns as displayed in the supplied report image; exact period-end date and plan type are not specified. ₹1 lakh values are illustrative calculations using the reported returns, not actual NAV-based investment outcomes. Funds shown are not recommendations. Past performance does not guarantee future returns.</div>
    </Shell></Page>
  </AbsoluteFill>
);
