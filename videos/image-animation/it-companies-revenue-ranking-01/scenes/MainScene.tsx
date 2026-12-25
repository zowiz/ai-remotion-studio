import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Item={rank:string;name:string;revenue:string;dividend:string;bar:number;color:string};
const ITEMS:Item[]=[
 {rank:'01',name:'TCS',revenue:'₹43.4 / ₹100',dividend:'Div: 4.4%',bar:1,color:'#DC2626'},
 {rank:'02',name:'Infosys',revenue:'₹31.0 / ₹100',dividend:'Div: 4.2%',bar:31/43.4,color:'#EA580C'},
 {rank:'03',name:'HCLTech',revenue:'₹24.1 / ₹100',dividend:'Div: 3.9%',bar:24.1/43.4,color:'#D97706'},
 {rank:'04',name:'Wipro',revenue:'₹16.7 / ₹100',dividend:'Div: 6.1%',bar:16.7/43.4,color:'#0284C7'},
];
const CARD_X=58,CARD_Y=260,CARD_W=964,CARD_H=150,CARD_GAP=18,BAR_W=788;
const CompanyCard:React.FC<{item:Item;index:number;frame:number}>=({item,index,frame})=>{
 const start=18+index*15;
 const p=interpolate(frame,[start,start+28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
 const y=interpolate(p,[0,1],[18,0]);
 const highlighted=frame>=180+index*30;
 return <div style={{position:'absolute',left:CARD_X,top:CARD_Y+index*(CARD_H+CARD_GAP),width:CARD_W,height:CARD_H,boxSizing:'border-box',border:`2px solid ${highlighted?item.color:'#DDE2E7'}`,borderRadius:30,background:'#FFFFFF',opacity:p,transform:`translateY(${y}px)`,boxShadow:'0 3px 12px rgba(25,35,45,.07)'}}>
  <div style={{position:'absolute',left:28,top:28,width:58,height:58,borderRadius:15,background:'#E9EEF3',display:'flex',alignItems:'center',justifyContent:'center',color:'#425466',fontSize:28,fontWeight:700}}>{item.rank}</div>
  <div style={{position:'absolute',left:112,top:31,width:250,fontFamily:FONT_FAMILIES.english,fontSize:34,lineHeight:'44px',fontWeight:700,color:COLORS.brandBlack,whiteSpace:'nowrap'}}>{item.name}</div>
  <div style={{position:'absolute',right:28,top:22,width:500,textAlign:'right',fontFamily:FONT_FAMILIES.english,color:COLORS.brandBlack}}>
   <div style={{fontSize:31,lineHeight:'42px',fontWeight:700,whiteSpace:'nowrap'}}>{item.revenue}</div>
   <div style={{fontSize:21,lineHeight:'28px',fontWeight:500,color:COLORS.muted}}>({item.dividend})</div>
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
  {ITEMS.map((item,i)=><Sequence key={item.rank} from={18+i*15}><Audio src={staticFile('sfx/soft-pop.mp3')} volume={.12}/></Sequence>)}
  {ITEMS.map((item,i)=><Sequence key={`border-chime-${item.rank}`} from={180+i*30}><Audio src={staticFile('sfx/soft-chime.wav')} volume={.20}/></Sequence>)}
  <Sequence from={300}><Audio src={staticFile('sfx/market-opening-bell.mp3')} volume={.42}/></Sequence>
  <AbsoluteFill>
   <div style={{position:'absolute',left:58,top:58,width:964,height:112,opacity:titleOpacity,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:49,lineHeight:'58px',fontWeight:700,letterSpacing:-.8}}>बड़ी IT Companies: कौन सबसे आगे?</div>
   <div style={{position:'absolute',left:60,top:176,width:960,height:54,opacity:subtitleOpacity,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:25,lineHeight:'34px',fontWeight:500}}>₹100 लगाने पर कितने की सालाना कमाई हुई  · Dec 2026</div>
   {ITEMS.map((item,i)=><CompanyCard key={item.rank} item={item} index={i} frame={frame}/>)}
   <div style={{position:'absolute',left:58,top:970,width:964,height:92,boxSizing:'border-box',border:`2px solid ${red?'#DC2626':'#DDE2E7'}`,borderRadius:18,background:red?'#DC2626':COLORS.card,display:'flex',alignItems:'center',justifyContent:'center',padding:'12px 24px',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:red?'#FFFFFF':COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:25,lineHeight:'36px',fontWeight:red?700:500,textAlign:'center',whiteSpace:'normal'}}>₹100 पर TCS की कमाई Wipro से ~2.6× ज़्यादा · Wipro का dividend सबसे ज़्यादा</div>
   <div style={{position:'absolute',left:58,top:1085,width:964,height:52,display:'flex',alignItems:'center',justifyContent:'center',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:20,fontWeight:500,textAlign:'center',whiteSpace:'nowrap'}}>Data: Dec 2026 | सिर्फ़ जानकारी के लिए, buy/sell की सलाह नहीं</div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
