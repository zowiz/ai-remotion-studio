import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Milestone = {rank:string;years:string;corpus:string;invested:string;multiple:string;bar:number;color:string};
const ITEMS:Milestone[]=[
 {rank:'01',years:'5 Years',corpus:'₹8.25 Lakh',invested:'₹6.0L',multiple:'1.37x',bar:8.25/99.91,color:COLORS.dataBlue},
 {rank:'02',years:'10 Years',corpus:'₹23.23 Lakh',invested:'₹12.0L',multiple:'1.94x',bar:23.23/99.91,color:COLORS.dataAmber},
 {rank:'03',years:'15 Years',corpus:'₹50.46 Lakh',invested:'₹18.0L',multiple:'2.80x',bar:50.46/99.91,color:COLORS.dataOrange},
 {rank:'04',years:'20 Years',corpus:'₹99.91 Lakh',invested:'₹24.0L',multiple:'4.16x',bar:1,color:COLORS.dataRed},
];
const OPENING_BELL = 'data:audio/mpeg;base64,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';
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
  <Sequence from={300}><Audio src={OPENING_BELL} volume={.42}/></Sequence>
  <AbsoluteFill>
   <div style={{position:'absolute',left:58,top:58,width:964,height:112,opacity:titleOpacity,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:49,lineHeight:'58px',fontWeight:700,letterSpacing:-.8}}>₹10,000 SIP: Time के साथ कितना बढ़ता है?</div>
   <div style={{position:'absolute',left:60,top:176,width:960,height:54,opacity:subtitleOpacity,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:25,lineHeight:'34px',fontWeight:500}}>Monthly SIP Horizon @ 12% p.a. · Illustrative</div>
   {ITEMS.map((item,i)=><MilestoneCard key={item.rank} item={item} index={i} frame={frame}/>)}
   <div style={{position:'absolute',left:58,top:970,width:964,height:92,boxSizing:'border-box',border:`2px solid ${red?COLORS.dataRed:'#DDE2E7'}`,borderRadius:18,background:red?COLORS.dataRed:COLORS.card,display:'flex',alignItems:'center',justifyContent:'center',padding:'12px 24px',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:red?'#FFFFFF':COLORS.brandBlack,fontSize:28,lineHeight:'38px',fontWeight:red?700:500,textAlign:'center',whiteSpace:'normal'}}>जितना लंबा निवेश, उतना ही ज्यादा फायदा। इसलिए हमेशा Longterm सोचिए।</div>
   <div style={{position:'absolute',left:58,top:1085,width:964,height:52,display:'flex',alignItems:'center',justifyContent:'center',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:20,fontWeight:500,textAlign:'center',whiteSpace:'nowrap'}}>Illustrative benchmark @ 12% CAGR · Past performance ≠ Future returns</div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
