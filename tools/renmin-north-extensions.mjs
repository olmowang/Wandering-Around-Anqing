import {facesInClear} from './frontage-space.mjs'
import {retailBay} from './renmin-shops.mjs'
// Four ordinary buildings on the same northern street edge: keep plans, level counts, and height values.
import {max,min,round,tint} from './architecture.mjs'
import {polyArea,split} from './geometry.mjs'
const profiles=[
 {wall:0x918b82,roof:0x444a50,glass:0x4b535b,belt:0xb1aaa0,cell:4.35,split:[[-.50,-.09,0x536f9c],[-.09,.51,0x575456]],shade:.63,deck:.95},
 {wall:0xb8ae9d,roof:0x74685c,glass:0x525557,belt:0xc9bead,cell:3.95,split:[[-.51,.52,0x81776c]],shade:.84,deck:.40},
 {wall:0xa99c8b,roof:0x625852,glass:0x505356,belt:0xbfb3a3,cell:3.62,split:[[-.51,.03,0x8b7c69],[.03,.52,0x67635d]],shade:.80,deck:.68},
 {wall:0x9e9285,roof:0x575452,glass:0x4d5457,belt:0xb3a897,cell:4.8,split:[[-.51,-.17,0x526d97],[-.17,.21,0x78675f],[.21,.52,0x504d4d]],shade:.74,deck:.62}
]
function facade(q,lo,hi,lv,s,south){
 const w=q.width,n=max(1,round(w/(south?s.cell:4.7))),step=(hi-1.05)/(lv+.22),ground=step*1.22
 const inner=south?.037:.019
 for(let j=0;j<lv;j++){
  const y=j===0?.15:ground+step*(j-1)
  const high=j===0?ground-.17:Math.min(hi-.37,y+step*.80)
  if(south&&j>0){
   q.block(0,.049,w,.11,y-.106,y+.006,s.belt)
   if(j===1)q.block(0,.095,w,.177,y-.33,y-.159,tint(s.wall,s.shade))
  }
  for(let k=0;k<n;k++){
   const bay=w/n,x=bay*(k+.5)-w*.5,wf=(south?(j===0?.78:.58):.40)*bay
   const wy=max(.24,high-y)
   const color=tint(s.glass,.91+.034*((k+2*j)%4))
   if(south&&j===0){
    retailBay(q.at(x,0,.016),bay,q.hill(x,.392)+.188,ground-.139,Math.abs(Math.round(q.x))+23*k,{tone:1,stock:k%3!==2,awning:k%6===3})
    continue
   }
   q.panel(x,y+wy*.56,inner+.018,wf,wy*.70,color)
   if(south){
    for(const k of [-1,1])q.box(x+k*(wf*.5+.026),y+wy*.555,.091,.097,wy*.788,.166,s.belt)
    q.panel(x,y+wy*.728,.111,wf+.042,.049,tint(s.belt,.78))
    q.box(x,y+wy*.167,inner+.046,wf+.14,.087,.111,s.belt)
    if(wf>.9)q.panel(x,y+wy*.56,inner+.044,.05,wy*.68,tint(s.belt,.79))
   }
  }
 }
 if(south){
  q.block(0,.031,w,.120,max(lo,-.24),.24,tint(s.wall,.80))
  q.block(0,.117,w,.248,hi-.29,hi-.13,s.belt)
 }
}
function roof(f,ring,center,w,d,y,s,profile){
 // Clip changes to the existing plan. The apparently separate roof materials do not
 // claim that a composite polygon has been surveyed as independent structures.
 for(const [left,right,color] of s.split){
  let band=split(ring,p=>p[0]-center-left*w,true)
  if(band.length<3)continue
  band=split(band,p=>p[0]-center-right*w,false)
  if(band.length>=3&&Math.abs(polyArea(band))>.001)f.prism(band,y-.015,y+.114,color,color)
 }
 for(let j=0;j<ring.length;j++){
  const l=ring[j],r=ring[(j+1)%ring.length],q=f.edge(l,r)
  if(q.width>.2)q.block(0,-.065,q.width,.204,y-.04,y+.271,tint(s.belt,.83))
 }
 // Modest deck appurtenances or light-colored stretches only where an aerial image supports them.
 if(profile===0){
  for(let j=0;j<5;j++){
   const x=w*(-.008+.081*j)
   f.block(x,d*.273,.115,d*.43,y+.12,y+.215,tint(s.belt,.82))
  }
  f.block(w*.203,-d*.177,w*.25,d*.32,y+.10,y+s.deck*.36,s.belt,tint(s.roof,1.25))
 }else if(profile===1){
  f.block(w*-.194,d*.24,w*.45,d*.24,y+.10,y+s.deck*.69,tint(s.belt,.88),s.belt)
 }else if(profile===2){
  f.block(w*-.162,d*.183,w*.48,d*.25,y+.09,y+s.deck*.48,s.belt,tint(s.belt,1.03))
 }else{
  // Long western deck strip/building-cluster markers; the raised bodies are shallow to
  // avoid inventing storeys where the available image only shows roof interruption.
  f.block(w*-.316,d*.11,w*.035,d*.18,y+.09,y+.41,0x647083)
  f.block(w*-.253,d*.07,w*.03,d*.11,y+.09,y+.28,0x586272)
  f.block(w*.085,d*.187,w*.235,d*.10,y+.09,y+.34,tint(s.belt,.86))
 }
}
export function renminNorthExtension({f,rings,base,h,lv,opts}){
 const p=opts.profile,s=profiles[p],ring=rings[0].map(v=>f.inv(...v))
 const xs=ring.map(v=>v[0]), zs=ring.map(v=>v[1]), w=max(...xs)-min(...xs),d=max(...zs)-min(...zs),cx=(max(...xs)+min(...xs))/2
 const deck=h-.36
 f.m.prism(rings,f.y+base,f.y+deck,s.wall,s.roof)
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],q=f.edge(a,b)
  if(q.width<3)continue
  // Negative local winding: forward-oriented edges on the south side face the street.
  const south=b[0]-a[0]>2.8&&(a[1]+b[1])>=-1.1
  // Shop entrances return onto Jianshe Road at the corner. On the
  // long hospital-side row keep the alley between the two forecourts.
  const corner=(p===0&&i===3)||(p===3&&i===2)
  for(const part of facesInClear(q,1.93,2.9))facade(part,base,deck,lv,s,south||corner)
 }
 roof(f,ring,cx,w,d,deck,s,p)
}
