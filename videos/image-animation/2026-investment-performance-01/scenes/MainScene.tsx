import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Background} from '../../../../studio/src/shared/Background';
import {COLORS} from '../../../../studio/src/theme/colors';
import {FONT_FAMILIES} from '../../../../studio/src/theme/typography';

type Item = {rank:string;name:string;change:string;endValue:string;bar:number;color:string;icon:'bank'|'chart'|'gold'|'silver'|'bitcoin'};
const ITEMS: Item[] = [
 {rank:'01',name:'Bank FD',change:'+6.5%',endValue:'₹1,06,500',bar:1,color:COLORS.brandGreen,icon:'bank'},
 {rank:'02',name:'Nifty 50',change:'-2.3%',endValue:'₹97,700',bar:.918,color:COLORS.dataRed,icon:'chart'},
 {rank:'03',name:'Gold',change:'-8%',endValue:'₹92,000',bar:.864,color:COLORS.dataAmber,icon:'gold'},
 {rank:'04',name:'Silver',change:'-36%',endValue:'₹64,000',bar:.601,color:COLORS.dataOrange,icon:'silver'},
 {rank:'05',name:'Bitcoin',change:'-46%',endValue:'₹54,000',bar:.507,color:COLORS.dataRed,icon:'bitcoin'},
];
const CardIcon:React.FC<{kind:Item['icon']}> = ({kind}) => {
 const s={fill:'none',stroke:'#425466',strokeWidth:2.8,strokeLinecap:'round' as const,strokeLinejoin:'round' as const};
 return <svg width={62} height={62} viewBox="0 0 64 64">
  {kind==='bank'&&<g {...s}><path d="M7 23h50L32 8 7 23ZM11 27h42M14 27v24m12-24v24m12-24v24m12-24v24M8 54h48M5 59h54"/></g>}
  {kind==='chart'&&<g {...s}><path d="M8 54h48M12 47V35h9v12m7 0V25h9v22m7 0V15h9v32M10 27l14-11 10 5L52 7m-10 0h10v10"/></g>}
  {kind==='gold'&&<g><path d="m7 37 15-23 31 8-15 25Z" fill="#D98B16" stroke="#A9680D" strokeWidth="2"/><path d="m22 14 31 8-15 25-31-10Z" fill="#F2B93B" stroke="#A9680D" strokeWidth="2"/></g>}
  {kind==='silver'&&<g><path d="m7 37 15-23 31 8-15 25Z" fill="#9BA7B2" stroke="#64727E" strokeWidth="2"/><path d="m22 14 31 8-15 25-31-10Z" fill="#D9E0E5" stroke="#64727E" strokeWidth="2"/></g>}
  {kind==='bitcoin'&&<g><circle cx="32" cy="32" r="27" fill="#E87524"/><path d="M26 13v38m12-38v38M21 21h17c12 0 12 15 0 15H21m0 0h19c12 0 12 16 0 16H21" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round"/></g>}
 </svg>;
};
const CARD_Y=252,CARD_H=130,CARD_GAP=14,BAR_W=788;
const AssetCard:React.FC<{item:Item;index:number;frame:number}>=({item,index,frame})=>{
 const start=18+index*13;
 const p=interpolate(frame,[start,start+26],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
 const y=interpolate(p,[0,1],[18,0]);
 return <div style={{position:'absolute',left:58,top:CARD_Y+index*(CARD_H+CARD_GAP),width:964,height:CARD_H,boxSizing:'border-box',border:`2px solid ${frame>=180+index*30?item.color:'#DDE2E7'}`,borderRadius:30,background:'#FFFFFF',opacity:p,transform:`translateY(${y}px)`,boxShadow:'0 3px 12px rgba(25,35,45,.07)'}}>
  <div style={{position:'absolute',left:28,top:27,width:54,height:54,borderRadius:14,background:'#E9EEF3',display:'flex',alignItems:'center',justifyContent:'center',color:'#425466',fontSize:30,fontWeight:700}}>{item.rank}</div>
  <div style={{position:'absolute',left:100,top:27,width:60,height:60,display:'flex',alignItems:'center',justifyContent:'center'}}><CardIcon kind={item.icon}/></div>
  <div style={{position:'absolute',left:180,top:35,width:280,fontFamily:FONT_FAMILIES.english,fontSize:31,lineHeight:'40px',fontWeight:700,color:COLORS.brandBlack,whiteSpace:'nowrap'}}>{item.name}</div>
  <div style={{position:'absolute',right:26,top:30,width:500,textAlign:'right',fontFamily:FONT_FAMILIES.english,color:COLORS.brandBlack,fontSize:29,lineHeight:'42px',fontWeight:700,whiteSpace:'nowrap'}}>{item.change} · ₹1,00,000 → {item.endValue}</div>
  <div style={{position:'absolute',left:115,top:94,width:BAR_W,height:18,borderRadius:14,background:'#E5E9ED',overflow:'hidden'}}><div style={{width:BAR_W*item.bar*p,height:'100%',borderRadius:14,background:item.color}}/></div>
 </div>;
};
export const MainScene:React.FC=()=>{
 const frame=useCurrentFrame();
 const titleOpacity=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
 const subtitleOpacity=interpolate(frame,[8,25],[0,1],{extrapolateRight:'clamp'});
 const insightOpacity=interpolate(frame,[96,118],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 const insightY=interpolate(insightOpacity,[0,1],[12,0]);
 const red=frame>=330;
 return <AbsoluteFill style={{backgroundColor:COLORS.paper,fontFamily:FONT_FAMILIES.english}}>
  <Background asset="backgrounds/studio-background.webp" fallbackColor={COLORS.paper}/>
  <Sequence from={18}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={.10}/></Sequence>
  {ITEMS.map((item,i)=><Sequence key={item.rank} from={18+i*13}><Audio src={staticFile('sfx/soft-pop.wav')} volume={.12}/></Sequence>)}
  {ITEMS.map((item,i)=><Sequence key={`chime-${item.rank}`} from={180+i*30}><Audio src={staticFile('sfx/soft-chime.wav')} volume={.20}/></Sequence>)}
  <Sequence from={330}><Audio src={staticFile('sfx/soft-whoosh.wav')} volume={.18}/><Audio src={staticFile('sfx/soft-chime.wav')} volume={.28}/><Audio src={staticFile('sfx/soft-pop.wav')} volume={.16}/></Sequence>
  <AbsoluteFill>
   <div style={{position:'absolute',left:58,top:58,width:964,height:112,opacity:titleOpacity,color:COLORS.brandBlack,fontFamily:FONT_FAMILIES.hindi,fontSize:49,lineHeight:'58px',fontWeight:700,letterSpacing:-.8}}>2026 में आपके ₹1 लाख के investment का क्या हुआ?</div>
   <div style={{position:'absolute',left:60,top:176,width:960,height:62,opacity:subtitleOpacity,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:24,lineHeight:'32px',fontWeight:500}}>Source: Nifty 50 Index, MCX Gold-Silver, Bitcoin USD Price · FD 6.5% मान कर</div>
   {ITEMS.map((item,i)=><AssetCard key={item.rank} item={item} index={i} frame={frame}/>)}
   <div style={{position:'absolute',left:58,top:1000,width:964,height:156,boxSizing:'border-box',border:`2px solid ${red?COLORS.dataRed:'#DDE2E7'}`,borderRadius:22,background:red?COLORS.dataRed:COLORS.card,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:10,padding:'14px 28px',opacity:insightOpacity,transform:`translateY(${insightY}px)`,color:red?'#FFFFFF':COLORS.brandBlack,textAlign:'center'}}>
    <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:34,lineHeight:'42px',fontWeight:700}}>असली बात</div>
    <div style={{fontFamily:FONT_FAMILIES.hindi,fontSize:26,lineHeight:'36px',fontWeight:red?700:500}}>2026 में सिर्फ FD ने पैसा बढ़ाया। Nifty 50, gold, silver और Bitcoin, चारों में ₹1 लाख घटा।</div>
   </div>
   <div style={{position:'absolute',left:58,top:1180,width:964,height:58,display:'flex',alignItems:'center',justifyContent:'center',opacity:insightOpacity,transform:`translateY(${insightY}px)`,color:COLORS.muted,fontFamily:FONT_FAMILIES.hindi,fontSize:20,fontWeight:500,textAlign:'center'}}>ये investment advice नहीं है। Nifty 50 पूरा share market नहीं है।</div>
  </AbsoluteFill>
 </AbsoluteFill>;
};
