import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Fund = {rank:string;name:string;cagr:string;value:string;multiple:number;color:string};
const FUNDS: Fund[] = [
  {rank:'05',name:'SBI Technology Opportunities Fund',cagr:'6.75%',value:'₹1.22L',multiple:1.22,color:COLORS.brandGreen},
  {rank:'04',name:'DSP US Equity Omni FoF',cagr:'18.52%',value:'₹1.67L',multiple:1.67,color:COLORS.dataBlue},
  {rank:'03',name:'Motilal Oswal Nasdaq 100 FoF',cagr:'27.35%',value:'₹2.07L',multiple:2.07,color:COLORS.dataAmber},
  {rank:'02',name:'Mirae Asset Global AI & Technology FoF',cagr:'28.86%',value:'₹2.14L',multiple:2.14,color:COLORS.dataOrange},
  {rank:'01',name:'Edelweiss US Technology Equity FoF',cagr:'30.19%',value:'₹2.21L',multiple:2.21,color:COLORS.dataRed},
];
const STARTS=[24,60,96,132,168];
const CARD_H=116;
const CARD_GAP=12;
const STACK_CENTER=590;
const stackTop=(count:number)=>STACK_CENTER-(count*CARD_H+(count-1)*CARD_GAP)/2;
const cardY=(index:number,frame:number)=>{
  const arrival=STARTS[index];
  if(frame<arrival)return stackTop(1)+190;
  let y=stackTop(index+1);
  for(let count=index+1;count<STARTS.length;count++){
    const shift=STARTS[count];
    if(frame<shift)break;
    const from=stackTop(count)+(count-1-index)*(CARD_H+CARD_GAP);
    const to=stackTop(count+1)+(count-index)*(CARD_H+CARD_GAP);
    const p=interpolate(frame,[shift,shift+20],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
    y=from+(to-from)*p;
  }
  return y;
};
const FundCard:React.FC<{fund:Fund;index:number;frame:number}>=({fund,index,frame})=>{
  const local=frame-STARTS[index];
  const entrance=interpolate(local,[0,20],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  const fill=interpolate(local,[20,52],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.quad)});
  const slide=interpolate(local,[0,20],[-210,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  return <div style={{position:'absolute',left:58,top:cardY(index,frame),width:964,height:CARD_H,boxSizing:'border-box',padding:'15px 22px 13px',background:'#FFFFFF',border:'2px solid #DDE2E7',borderRadius:22,opacity:entrance,transform:`translateY(${slide}px)`}}>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}>
      <div style={{display:'flex',alignItems:'center',gap:15,minWidth:0,flex:1}}>
        <div style={{width:50,height:48,flexShrink:0,borderRadius:12,background:'#E9EEF3',display:'flex',alignItems:'center',justifyContent:'center',color:COLORS.brandBlack,fontSize:23,fontWeight:700}}>{fund.rank}</div>
        <div style={{fontFamily:FONT_FAMILIES.english,fontSize:25,lineHeight:'32px',fontWeight:700,color:COLORS.brandBlack,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{fund.name}</div>
      </div>
      <div style={{width:175,flexShrink:0,textAlign:'right'}}>
        <div style={{fontSize:30,lineHeight:'34px',fontWeight:700,color:COLORS.brandGreen}}>{fund.value}</div>
        <div style={{fontSize:18,lineHeight:'24px',color:COLORS.muted}}>CAGR: {fund.cagr}</div>
      </div>
    </div>
    <div style={{position:'absolute',left:87,right:22,bottom:13,height:9,borderRadius:8,overflow:'hidden',background:'#E9EDF0'}}>
      <div style={{width:`${fund.multiple/2.21*fill*100}%`,height:'100%',borderRadius:8,background:COLORS.brandGreen}}/>
    </div>
  </div>;
};
const MainAnimation:React.FC=()=>{
  const frame=useCurrentFrame();
  const title=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
  const subtitle=interpolate(frame,[8,25],[0,1],{extrapolateRight:'clamp'});
  const takeaway=interpolate(frame,[220,250],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  return <AbsoluteFill style={{backgroundColor:COLORS.paper,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.english}}>
    <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
    {STARTS.map((start,i)=><React.Fragment key={i}>
      <Sequence from={start}><Audio src={staticFile('sfx/retention-card-click.mp3')} volume={0.18}/></Sequence>
      <Sequence from={start+20}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={0.16}/></Sequence>
    </React.Fragment>)}
    <Sequence from={220}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={0.18}/><Audio src={staticFile('sfx/soft-chime.wav')} volume={0.28}/><Audio src={staticFile('sfx/soft-pop.wav')} volume={0.16}/></Sequence>
    <div style={{position:'absolute',left:58,top:48,width:964,opacity:title,transform:`translateY(${interpolate(title,[0,1],[12,0])}px)`,fontFamily:FONT_FAMILIES.hindi,fontSize:43,lineHeight:'54px',fontWeight:700,letterSpacing:-0.7}}>
      AI boom का फायदा उठाना है? Top 5 AI & Tech Funds, कहाँ बन सकता है सबसे ज्यादा पैसा।
    </div>
    <div style={{position:'absolute',left:60,top:165,width:960,opacity:subtitle,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:22,lineHeight:'32px',fontWeight:500}}>
      अगर Dec 2023 में ₹1 लाख लगाए होते, तो Dec 2026 तक कितने बनते?
    </div>
    {FUNDS.map((fund,index)=><FundCard key={fund.rank} fund={fund} index={index} frame={frame}/>)}
    <div style={{position:'absolute',left:58,top:965,width:964,height:160,boxSizing:'border-box',padding:'18px 28px',borderRadius:22,border:`2px solid ${COLORS.dataRed}`,background:COLORS.dataRed,opacity:1,transform:`translateX(${interpolate(frame,[220,250],[1050,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)})}px)`,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:10,textAlign:'center',color:'#FFFFFF'}}>
      <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:31,lineHeight:'40px',fontWeight:700}}>The Takeaway</div>
      <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:24,lineHeight:'34px',fontWeight:700}}>AI और Technology का long-term impact बड़ा हो सकता है, लेकिन सिर्फ एक thematic fund के पीछे भागने की गलती न करें — disciplined asset allocation पर फोकस करें।</div>
    </div>
    <div style={{position:'absolute',left:58,top:1160,width:964,textAlign:'center',opacity:takeaway,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:18,lineHeight:'28px',fontWeight:500}}>
      यह historical performance पर आधारित illustrative projection है, investment advice नहीं। Past returns भविष्य की guarantee नहीं हैं।
    </div>
  </AbsoluteFill>;
};

export const MainScene:React.FC=()=>{
  const frame=useCurrentFrame();
  const slide=interpolate(frame,[30,42],[0,-1400],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
  return <AbsoluteFill style={{backgroundColor:COLORS.paper,overflow:'hidden'}}>
    <Sequence from={30}><MainAnimation/></Sequence>
    <AbsoluteFill style={{transform:`translateY(${slide}px)`,backgroundColor:COLORS.paper}}>
      <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
      <div style={{position:'absolute',left:80,right:80,top:0,bottom:0,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',fontFamily:FONT_FAMILIES.hindi,fontSize:68,lineHeight:'88px',fontWeight:800,letterSpacing:-1.2,color:COLORS.brandBlack}}>
        AI boom का फायदा उठाना है? Top 5 AI & Tech Funds, कहाँ बन सकता है सबसे ज्यादा पैसा।
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};
