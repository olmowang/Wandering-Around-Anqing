// People’s Road 48. The south and west exteriors are photo-backed.
// The north and east elevations are deliberately quiet, conservative returns.
import {PI,max,min,round,tint} from './architecture.mjs'

export function renmin48({f,w,d,h,base,wall,roof}){
 const brick=wall,coal=0x493935,rib=0x925c49,mortar=0xa67c68
 const trim=0xd3c8b8,glass=0x758688,shop=0x473e33,stone=0x827d69,yellow=0xedb328
 const floor0=3.45,cap=h-.42,storey=(cap-floor0)/4
 const L=w*.185,end=-w/2+L/2
 f.block(0,0,w-.18,d-.21,base,cap,brick,roof)
 f.block(0,0,w+.09,d+.14,cap-.12,cap+.25,rib,roof)
 // The stepped western vertical volume is much more than the “48” painted on it.
 f.block(end,0,L,d+.14,floor0,h+.74,rib,roof)
 f.block(end,0,L+.17,d+.31,h+.74,h+.91,tint(rib,1.06),roof)
 for(const dir of [-1,1]){
  const ff=f.at(0,0,0,dir===1?0:PI)
  const front=dir===1,sep=d/2
  const n=front?8:7
  const x0=front?-w/2+L+.9:-w/2+.9
  const run=front?w-L-1.8:w-1.8
  const pitch=run/n
  if(front){
   // Rust-coloured edge beam, open lower storefront bays, and a rough stone plinth.
   ff.box(0,floor0+.04,sep+.24,w+.12,.46,.69,0x75452d)
   ff.box(0,.32,sep+.05,w,.56,.28,stone)
   for(let j=0;j<n;j++){
    const x=x0+(j+.5)*pitch
    ff.panel(x,1.71,sep+.015,pitch-.62,2.47,shop,1)
    ff.box(x-pitch/2+.15,1.73,sep+.11,.29,3.08,.32,stone)
    ff.panel(x,2.59,sep+.06,pitch-.73,.13,0x7b6d56,1)
    ff.panel(x,1.45,sep+.08,.09,2.22,0x554d3e,1)
   }
   ff.panel(end,1.68,sep+.04,L*.70,2.38,shop,1)
  }else{
   ff.box(0,.36,sep-.02,w-.13,.61,.17,stone)
   for(const j of [-1,1])ff.panel(j*w*.20,1.6,sep+.012,min(w*.19,7),2.31,shop,1)
  }
  for(let i=0;i<4;i++)for(let j=0;j<n;j++){
   const x=x0+(j+.5)*pitch,y=floor0+(i+.48)*storey
   const width=min(pitch*.61,2.54),height=storey*.55
   const dark=tint(glass,1+([.08,-.07,-.11,.02][(2*i+j)%4]))
   // Dark shadow rim inside the deeply inset window, with pale aluminium division.
   ff.panel(x,y,sep-.018,width+.24,height+.25,coal,1)
   ff.panel(x,y,sep+.023,width,height,dark,1)
   ff.panel(x,y,sep+.082,.075,height,trim,1)
   ff.panel(x,y+.29*height,sep+.082,width,.076,trim,1)
   ff.box(x,y-height*.5-.07,sep+.035,width+.28,.12,.32,mortar)
   if(front&&(i+j)%4===1){
    ff.box(x+width*.27,y-height*.49,sep+.26,.39,.31,.33,0xbcada2)
    ff.panel(x+width*.27,y-height*.49,sep+.44,.25,.24,0x6d6b66,1)
   }
  }
 }
 // Sandstone and red-brick sides. The west one faces the entrance passage.
 const side=f.at(0,0,0,PI/2)
 for(let j=0;j<4;j++){
  const y=floor0+(j+.55)*storey
  for(const x of [-d*.19,d*.19]){
   side.panel(x,y,w/2+.099,1.05,1.43,coal,1)
   side.panel(x,y,w/2+.122,.86,1.27,glass,1)
   side.panel(x,y,w/2+.172,.07,1.26,trim,1)
  }
 }
 const east=f.at(0,0,0,-PI/2)
 for(let j=0;j<4;j++)for(const x of [-d*.26,0,d*.26]){
  const y=floor0+(j+.52)*storey
  east.panel(x,y,w/2+.025,1.87,1.38,coal,1)
  east.panel(x,y,w/2+.064,1.7,1.24,glass,1)
 }
 // Horizontal corner ribs and graphic grooves are geometry, not photo textures.
 for(let y=floor0+.41;y<h+.60;y+=.27){
  f.box(end,y,d/2+.095,L,.062,.08,tint(rib,(round(y*100)%3)?1.15:.87))
 }
 const paintZ=d/2+.25,px=t=>end+(t-.5)*L,py=t=>floor0+.21+t*(h-floor0-.08)
 function line(a,b){
  f.beam([px(a[0]),py(a[1]),paintZ],[px(b[0]),py(b[1]),paintZ],.086,yellow,6,1,.086,true)
 }
 line([.39,.98],[.07,.59]);line([.57,.98],[.57,.07]);line([.05,.55],[.94,.55])
 for(const [cy,r] of [[.36,.19],[.135,.115]]){
  const n=20
  for(let i=0;i<n;i++){
   const a=i*2*PI/n,b=(i+1)*2*PI/n
   line([.8+.166*Math.cos(a),cy+r*Math.sin(a)],[.8+.166*Math.cos(b),cy+r*Math.sin(b)])
  }
 }
 // The low roof feature is deliberately generic; shape and use are unverified.
 f.block(w*.19,-d*.18,max(4,w*.21),d*.28,cap+.25,h+1.35,0x8e8072,roof)
}
