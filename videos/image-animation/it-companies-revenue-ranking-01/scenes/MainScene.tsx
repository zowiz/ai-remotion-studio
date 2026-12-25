import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Item={rank:string;name:string;returnText:string;value:string;bar:number;color:string;negative?:boolean};
const ITEMS:Item[]=[
 {rank:'01',name:'Coforge',returnText:'+37.3%',value:'₹1L → ₹1.37L',bar:1,color:'#DC2626'},
 {rank:'02',name:'Cyient',returnText:'+37.3%',value:'₹1L → ₹1.37L',bar:1,color:'#EA580C'},
 {rank:'03',name:'Oracle Financial',returnText:'+26.3%',value:'₹1L → ₹1.26L',bar:26.3/37.3,color:'#D97706'},
 {rank:'04',name:'Tech Mahindra',returnText:'+16.2%',value:'₹1L → ₹1.16L',bar:16.2/37.3,color:'#0284C7'},
 {rank:'AVG',name:'Nifty IT',returnText:'−14.6%',value:'₹1L → ₹0.85L',bar:14.6/37.3,color:'#64748B',negative:true},
];
const CARD_X=58,CARD_Y=250,CARD_W=964,CARD_H=128,CARD_GAP=12,BAR_W=888;
const CompanyCard:React.FC<{item:Item;index:number;frame:number}>=({item,index,frame})=>{
 const start=18+index*12;
 const p=interpolate(frame,[start,start+28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
 const y=interpolate(p,[0,1],[18,0]);
 const highlighted=frame>=180+index*30;
 return <div style={{position:'absolute',left:CARD_X,top:CARD_Y+index*(CARD_H+CARD_GAP),width:CARD_W,height:CARD_H,boxSizing:'border-box',border:`2px solid ${highlighted?item.color:'#DDE2E7'}`,borderRadius:26,background:'#FFFFFF',opacity:p,transform:`translateY(${y}px)`,boxShadow:'0 3px 12px rgba(25,35,45,.07)'}}>
  <div style={{position:'absolute',left:24,top:25,width:58,height:58,borderRadius:15,background:'#E9EEF3',display:'flex',alignItems:'center',justifyContent:'center',color:'#425466',fontSize:item.rank==='AVG'?19:26,fontWeight:700}}>{item.rank}</div>
  <div style={{position:'absolute',left:105,top:24,width:340,fontFamily:FONT_FAMILIES.english,fontSize:31,lineHeight:'40px',fontWeight:700,color:COLORS.brandBlack,whiteSpace:'nowrap'}}>{item.name}</div>
  <div style={{position:'absolute',right:25,top:15,width:475,textAlign:'right',fontFamily:FONT_FAMILIES.english,color:item.negative?'#64748B':COLORS.brandBlack}}>
   <div style={{fontSize:29,lineHeight:'38px',fontWeight:700,whiteSpace:'nowrap'}}>{item.returnText}</div>
   <div style={{fontSize:20,lineHeight:'27px',fontWeight:600,color:COLORS.muted}}>{item.value}</div>
  </div>
  <div style={{position:'absolute',left:34,top:91,width:BAR_W,height:17,borderRadius:12,background:'#E5E9ED',overflow:'hidden'}}>
   <div style={{width:BAR_W*item.bar*p,height:'100%',borderRadius:12,background:item.color}}/>
  </div>
 </div>;
};
export const MainScene:React.FC=()=>{
 const frame=useCurrentFrame();
 const titleOpacity=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
 const subtitleOpacity=interpolate(frame,[8,25],[0,1],{extrapolateRight:'clamp'});
 const footerOpacity=interpolate(frame,[330,348],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const footerY=interpolate(footerOpacity,[0,1],[12,0]);
 const red=frame>=390;
 return <AbsoluteFill style={{backgroundColor:COLORS.paper,fontFamily:FONT_FAMILIES.english}}>
  <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
  <Sequence from={18}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={.10}/></Sequence>
  {ITEMS.map((item,i)=><Sequence key={item.rank} from={18+i*12}><Audio src={staticFile('sfx/soft-pop.mp3')} volume={.12}/></Sequence>)}
  {ITEMS.map((item,i)=><Sequence key={`border-chime-${item.rank}`} from={180+i*30}><Audio src={staticFile('sfx/soft-chime.wav')} volume={.20}/></Sequence>)}
  <Sequence from={300}><Audio src={staticFile('sfx/market-opening-bell.mp3')} volume={.42}/></Sequence>
  <AbsoluteFill>
   <div style={{position:'absolute',left:58,top:55,width:964,height:112,opacity:titleOpacity,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:48,lineHeight:'58px',fontWeight:700,letterSpacing:-.8}}>2026 IT Winners: किसने सबसे ज़्यादा रिटर्न दिया?</div>
   <div style={{position:'absolute',left:60,top:168,width:960,height:54,opacity:subtitleOpacity,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:25,lineHeight:'34px',fontWeight:500}}>YTD Return & ₹1 Lakh Value · Dec 2026</div>
   {ITEMS.map((item,i)=><CompanyCard key={item.rank} item={item} index={i} frame={frame}/>)}
   <div style={{position:'absolute',left:58,top:1000,width:964,height:92,boxSizing:'border-box',border:`2px solid ${red?'#DC2626':'#DDE2E7'}`,borderRadius:18,background:red?'#DC2626':COLORS.card,display:'flex',alignItems:'center',justifyContent:'center',padding:'12px 24px',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:red?'#FFFFFF':COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:24,lineHeight:'34px',fontWeight:red?700:500,textAlign:'center',whiteSpace:'normal'}}>TCS −22.0% और HCLTech −12.0% गिरे · Nifty IT करीब 14.6% नीचे</div>
   <div style={{position:'absolute',left:58,top:1100,width:964,height:52,display:'flex',alignItems:'center',justifyContent:'center',opacity:footerOpacity,transform:`translateY(${footerY}px)`,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:19,fontWeight:500,textAlign:'center',whiteSpace:'nowrap'}}>Data: YTD price return · 23–24 Dec 2026 | सिर्फ़ जानकारी के लिए, buy/sell की सलाह नहीं</div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
