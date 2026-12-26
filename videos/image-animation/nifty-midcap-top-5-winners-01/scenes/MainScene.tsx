import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Item={rank:string;name:string;returnText:string;value:string;bar:number;color:string;icon:string};
const ITEMS:Item[]=[
 {rank:'01',name:'Laurus Labs',returnText:'+160.0%',value:'₹1,00,000 → ₹2,60,000',bar:1,color:'#16A36A',icon:'🧪'},
 {rank:'02',name:'Apar Industries',returnText:'+81.7%',value:'₹1,00,000 → ₹1,81,700',bar:81.7/160,color:'#D97706',icon:'⚡'},
 {rank:'03',name:'MCX Ltd',returnText:'+79.4%',value:'₹1,00,000 → ₹1,79,400',bar:79.4/160,color:'#0284C7',icon:'📈'},
 {rank:'04',name:'Anthem Biosciences',returnText:'+64.4%',value:'₹1,00,000 → ₹1,64,400',bar:64.4/160,color:'#7C3AED',icon:'🧬'},
 {rank:'05',name:'Aurobindo Pharma',returnText:'+63.8%',value:'₹1,00,000 → ₹1,63,800',bar:63.8/160,color:'#DC2626',icon:'💊'},
];
const CARD_X=58,CARD_Y=258,CARD_W=964,CARD_H=128,CARD_GAP=12,BAR_W=888;
const CompanyCard:React.FC<{item:Item;index:number;frame:number}>=({item,index,frame})=>{
 const start=18+index*12;
 const p=interpolate(frame,[start,start+28],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
 const y=interpolate(p,[0,1],[18,0]);
 const highlighted=frame>=150+index*30;
 return <div style={{position:'absolute',left:CARD_X,top:CARD_Y+index*(CARD_H+CARD_GAP),width:CARD_W,height:CARD_H,boxSizing:'border-box',border:`2px solid ${highlighted?item.color:'#DDE2E7'}`,borderRadius:26,background:'#FFFFFF',opacity:p,transform:`translateY(${y}px)`,boxShadow:'0 3px 12px rgba(25,35,45,.07)'}}>
  <div style={{position:'absolute',left:22,top:23,width:60,height:60,borderRadius:15,background:'#E9EEF3',display:'flex',alignItems:'center',justifyContent:'center',color:'#425466',fontSize:24,fontWeight:700}}>{item.rank}</div>
  <div style={{position:'absolute',left:98,top:20,width:54,height:58,display:'flex',alignItems:'center',justifyContent:'center',fontSize:36}}>{item.icon}</div>
  <div style={{position:'absolute',left:158,top:25,width:360,fontFamily:FONT_FAMILIES.english,fontSize:29,lineHeight:'38px',fontWeight:700,color:COLORS.brandBlack,whiteSpace:'nowrap'}}>{item.name}</div>
  <div style={{position:'absolute',right:24,top:16,width:470,textAlign:'right',fontFamily:FONT_FAMILIES.english,color:COLORS.brandBlack}}>
   <div style={{fontSize:29,lineHeight:'38px',fontWeight:700,whiteSpace:'nowrap',color:'#239B62'}}>{item.returnText}</div>
   <div style={{fontSize:20,lineHeight:'27px',fontWeight:600,color:COLORS.brandBlack,whiteSpace:'nowrap'}}>{item.value}</div>
  </div>
  <div style={{position:'absolute',left:34,top:91,width:BAR_W,height:17,borderRadius:12,background:'#E5E9ED',overflow:'hidden'}}>
   <div style={{width:BAR_W*item.bar*p,height:'100%',borderRadius:12,background:'#2FC47A'}}/>
  </div>
 </div>;
};
export const MainScene:React.FC=()=>{
 const frame=useCurrentFrame();
 const titleOpacity=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
 const subtitleOpacity=interpolate(frame,[8,25],[0,1],{extrapolateRight:'clamp'});
 const comparisonOpacity=interpolate(frame,[96,108],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const disclaimerOpacity=interpolate(frame,[108,120],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const comparisonY=interpolate(comparisonOpacity,[0,1],[12,0]);
 const disclaimerY=interpolate(disclaimerOpacity,[0,1],[12,0]);
 const footerHighlight=frame>=330;
 return <AbsoluteFill style={{backgroundColor:COLORS.paper,fontFamily:FONT_FAMILIES.english}}>
  <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
  <Sequence from={18}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={.10}/></Sequence>
  {ITEMS.map((item,i)=><Sequence key={item.rank} from={18+i*12}><Audio src={staticFile('sfx/soft-pop.mp3')} volume={.12}/></Sequence>)}
  <Sequence from={96}><Audio src={staticFile('sfx/soft-pop.mp3')} volume={.12}/></Sequence>
  <Sequence from={108}><Audio src={staticFile('sfx/soft-pop.mp3')} volume={.12}/></Sequence>
  {ITEMS.map((item,i)=><Sequence key={`border-chime-${item.rank}`} from={150+i*30}><Audio src={staticFile('sfx/soft-chime.wav')} volume={.20}/></Sequence>)}
  <Sequence from={330}><Audio src={staticFile('sfx/market-opening-bell.mp3')} volume={.42}/></Sequence>
  <AbsoluteFill>
   <div style={{position:'absolute',left:58,top:48,width:964,height:112,opacity:titleOpacity,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:48,lineHeight:'58px',fontWeight:700,letterSpacing:-.8}}>2026 में Top 5 Midcap stocks में ₹1 लाख का क्या हुआ?</div>
   <div style={{position:'absolute',left:60,top:165,width:960,height:64,opacity:subtitleOpacity,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:23,lineHeight:'32px',fontWeight:500}}>NSE Price Return · Current Nifty Midcap 150 Stocks · 23 Dec 2026 · Dividend शामिल नहीं</div>
   {ITEMS.map((item,i)=><CompanyCard key={item.rank} item={item} index={i} frame={frame}/>)}
   <div style={{position:'absolute',left:58,top:980,width:964,height:105,boxSizing:'border-box',border:`2px solid ${footerHighlight?'#DC2626':'#DDE2E7'}`,borderRadius:20,background:footerHighlight?'#DC2626':'#EEF2F6',display:'flex',alignItems:'center',justifyContent:'center',padding:'16px 28px',opacity:comparisonOpacity,transform:`translateY(${comparisonY}px)`,color:footerHighlight?'#FFFFFF':COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:27,lineHeight:'39px',fontWeight:footerHighlight?700:600,textAlign:'center',whiteSpace:'normal'}}>Midcap 150 index लगभग flat रहा, Top 5 में 3 pharma/healthcare stocks हैं।</div>
   <div style={{position:'absolute',left:58,top:1105,width:964,height:76,display:'flex',alignItems:'center',justifyContent:'center',opacity:disclaimerOpacity,transform:`translateY(${disclaimerY}px)`,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:20,lineHeight:'31px',fontWeight:500,textAlign:'center',whiteSpace:'normal'}}>यह investment advice नहीं है। आज के Nifty Midcap 150 के stocks लिए हैं।<br/>सिर्फ़ पिछले returns देखकर stock मत चुनिए।</div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
