import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Milestone = {rank:string;years:string;corpus:string;invested:string;multiple:string;bar:number;color:string};
const ITEMS:Milestone[]=[
 {rank:'01',years:'5 Years',corpus:'₹4.12 Lakh',invested:'₹3.0L',multiple:'1.37x',bar:4.12/49.96,color:COLORS.dataBlue},
 {rank:'02',years:'10 Years',corpus:'₹11.62 Lakh',invested:'₹6.0L',multiple:'1.94x',bar:11.62/49.96,color:COLORS.dataAmber},
 {rank:'03',years:'15 Years',corpus:'₹25.23 Lakh',invested:'₹9.0L',multiple:'2.80x',bar:25.23/49.96,color:COLORS.dataOrange},
 {rank:'04',years:'20 Years',corpus:'₹49.96 Lakh',invested:'₹12.0L',multiple:'4.16x',bar:1,color:COLORS.dataRed},
];
const CARD_X=58,CARD_Y=260,CARD_W=964,CARD_H=150,CARD_GAP=18,BAR_W=788;
const CalendarIcon:React.FC=()=> <svg width={62} height={62} viewBox="0 0 64 64" aria-hidden="true">
 <g fill="none" stroke="#425466" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
  <rect x="7" y="11" width="43" height="42" rx="5"/><path d="M17 6v11m23-11v11M7 23h43"/>
  <path d="M15 31h7m8 0h7m-22 9h7m8 0h7"/>
  <circle cx="46" cy="46" r="13" fill="#FFFFFF"/><path d="M46 39v7l5 3"/>
 </g>
</svg>;
const MilestoneCard:React.FC<{item:Milestone;index:number;frame:number}>=({item,index,frame})=>{
 const start=18+index*15;
 const p=interpolate(frame,[start,start+28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
 const y=interpolate(p,[0,1],[18,0]);
 return <div style={{position:'absolute',left:CARD_X,top:CARD_Y+index*(CARD_H+CARD_GAP),width:CARD_W,height:CARD_H,boxSizing:'border-box',border:`2px solid ${frame>=180+index*30?item.color:'#DDE2E7'}`,borderRadius:30,background:'#FFFFFF',opacity:p,transform:`translateY(${y}px)`,boxShadow:'0 3px 12px rgba(25,35,45,.07)'}}>
  <div style={{position:'absolute',left:34,top:28,width:64,height:64,display:'flex',alignItems:'center',justifyContent:'center'}}><CalendarIcon/></div>
  <div style={{position:'absolute',left:126,top:32,width:350,fontFamily:FONT_FAMILIES.english,fontSize:32,lineHeight:'42px',fontWeight:700,color:COLORS.brandBlack,whiteSpace:'nowrap'}}>{item.years}</div>
  <div style={{position:'absolute',right:30,top:20,width:420,textAlign:'right',fontFamily:FONT_FAMILIES.english,color:COLORS.brandBlack}}>
   <div style={{fontSize:32,lineHeight:'42px',fontWeight:700}}>{item.corpus}</div>
   <div style={{fontSize:22,lineHeight:'30px',fontWeight:500,color:'#4B5563'}}>Inv: {item.invested} · {item.multiple}</div>
  </div>
  <div style={{position:'absolute',left:38,top:105,width:BAR_W,height:20,borderRadius:14,background:'#E5E9ED',overflow:'hidden'}}>
   <div style={{width:BAR_W*item.bar*p,height:'100%',borderRadius:14,background:item.color}}/>
  </div>
 </div>;
};
export const MainScene:React.FC=()=>{
 const frame=useCurrentFrame();
 const titleOpacity=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
 const subtitleOpacity=interpolate(frame,[8,25],[0,1],{extrapolateRight:'clamp'});
 const footerOpacity=interpolate(frame,[105,126],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const footerY=interpolate(footerOpacity,[0,1],[12,0]);
 const red=frame>=300;
 return <AbsoluteFill style={{backgroundColor:COLORS.paper,fontFamily:FONT_FAMILIES.english}}>
  <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
  <Sequence from={18}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={.10}/></Sequence>
  {ITEMS.map((item,i)=><Sequence key={item.rank} from={18+i*15}><Audio src={staticFile('sfx/soft-pop.wav')} volume={.12}/></Sequence>)}
  {ITEMS.map((item,i)=><Sequence key={`border-chime-${item.rank}`} from={180+i*30}><Audio src={staticFile('sfx/soft-chime.wav')} volume={.20}/></Sequence>)}
  <Sequence from={300}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={.18}/><Audio src={staticFile('sfx/soft-chime.wav')} volume={.28}/><Audio src={staticFile('sfx/soft-pop.wav')} volume={.16}/></Sequence>
  <AbsoluteFill>
   <div style={{position:'absolute',left:58,top:58,width:964,height:112,opacity:titleOpacity,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:49,lineHeight:'58px',fontWeight:700,letterSpacing:-.8}}>₹5,000 की SIP से 5, 10, 15 और 20 साल में कितना बनेगा?</div>
   <div style={{position:'absolute',left:60,top:176,width:960,height:54,opacity:subtitleOpacity,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:25,lineHeight:'34px',fontWeight:500}}>Monthly SIP Horizon @ 12% p.a. · Illustrative</div>
   {ITEMS.map((item,i)=><MilestoneCard key={item.rank} item={item} index={i} frame={frame}/>)}
   <div style={{position:'absolute',left:58,top:970,width:964,height:92,boxSizing:'border-box',border:`2px solid ${red?COLORS.dataRed:'#DDE2E7'}`,borderRadius:18,background:red?COLORS.dataRed:COLORS.card,display:'flex',alignItems:'center',justifyContent:'center',padding:'12px 24px',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:red?'#FFFFFF':COLORS.brandBlack,fontSize:22,lineHeight:'32px',fontWeight:red?700:500,textAlign:'center',whiteSpace:'normal'}}>20 Yrs vs 5 Yrs Gap: +₹45.84L · 76% of 20-Yr Corpus is Gain = जितना लंबा निवेश, उतना ही ज्यादा फायदा। इसलिए हमेशा Longterm सोचिए।</div>
   <div style={{position:'absolute',left:58,top:1085,width:964,height:52,display:'flex',alignItems:'center',justifyContent:'center',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:20,fontWeight:500,textAlign:'center',whiteSpace:'nowrap'}}>Illustrative benchmark @ 12% CAGR · Past performance ≠ Future returns</div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
