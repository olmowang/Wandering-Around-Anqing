// 龙山路 233 号现存酒店可见体量。窗格、层高、金属件尺寸由照片近似。
import {faces,sash,rails,fascia,coping} from './street-walls.mjs'
import {tint} from './architecture.mjs'
const stone=0xbcb5a4,jamb=0xd4cdbd,gray=0x777f80,steel=0x626e72,glass=0x586b76,blue=0x4e6c94
export function longshanHotel233({f,w,d,h,base}){
 const front=faces(f,w,d)[0], east=faces(f,w,d)[3],ground=4.0,step=2.61,band=h-.43
 // Main volume and a separate smooth roof strip behind the higher corrugated right bay.
 f.block(0,0,w,d,base,h-.22,stone,0x6b6d69)
 coping(f,w,d,h-.23,.26,jamb,.24)
 const cap=8.7, bandAt=w/2-cap, upperBay=(bandAt+w/2)/2
 f.block(upperBay,-.23,cap-.27,d-1.05,h-.255,h+.38,gray,blue)
 for(let j=0;j<10;j++)f.box((j-4.5)*2.13-3.5,h-.105,-.30,.135,.14,d-1.32,0x90948e)
 // Tiled outer frame; windows separated by intact broad wall strips.
 for(let j=0;j<5;j++){
  const y=ground+j*step
  for(let i=0;i<7;i++){
   const x=-w/2+2.1+i*3.39
   sash(front,x,y+1.28,.034,2.03,1.52,3,jamb,tint(glass,.95+(i%3)*.072),{flat:true,sill:.17})
   front.box(x+.83,y+1.28,.14,.058,1.55,.09,0x777c79)
  }
  front.block(-cap/2,.024,w-cap,.16,y-.17,y+.038,tint(stone,.93))
 }
 for(let i=0;i<Math.round(cap/.156);i++){
  front.box(bandAt+.117+i*.156,(ground+band)/2,.087,.053,band-ground,.107,tint(gray,1.20+(i%4)*.065))
 }
 front.block(-cap/2,.002,w-cap,.22,h-.75,h-.283,0xa9a899)
 // Lowest court elevation is one solid backing with a glass reception front,
 // covered by the visible deep, layered entry canopy. No door or through-path.
 for(let i=0;i<12;i++){
  const x=(i-5.5)*(w-.8)/12
  front.panel(x,2.08,.035,(w-.8)/12-.21,2.79,i>4?0x4d6669:0x596565)
  front.box(x+.66,2.08,.079,.079,2.82,.10,0x948b76)
 }
 const cX=5.12,cW=16.4,cD=2.40,cY=4.06
 front.block(cX,cD/2,cW,cD,cY,cY+.45,0xb9ad8b,0x93917c)
 fascia(front,cX,cD-.42,cY+.23,cW,.29,0xd1c29a,.44)
 for(let i=0;i<13;i++) front.box(cX+(i-6)*1.24,cY-.047,cD*.53,.125,.12,cD-.36,tint(0x91774b,.97+i%3*.083))
 for(const x of [cX-cW*.435,cX+cW*.435]) {
  front.block(x,cD-.316,.26,.28,Math.max(base,.02),cY,0x8b806a)
  front.block(x,cD-.316,.34,.36,Math.max(base,.025),.31,0x554d3d)
 }
 // Photo shows the open outer stair to the right. Compact mesh stops
 // short of the adjacent road-side roof; it is exterior geometry only.
 for(const x of [-.93,2.48]) {
  east.block(x,1.01,.101,.105,Math.max(base,.025),14.61,steel)
 }
 for(let j=0;j<5;j++){
  const y=3.22+j*step
  east.block(.86,.55,3.35,1.23,y-.11,y+.09,steel)
  rails(east,.86,1.14,y+.10,3.35,.92,.20,steel)
  if(j<4){
   const flip=j%2?-1:1
   for(const z of [.43,1.00])east.bar([.62-flip*1.38,y+.90,z],[.62+flip*1.38,y+step+.90,z],.047,.055,steel)
  }
  if(j<4)for(let k=0;k<12;k++){
   const xx=(j%2?-1:1)*(k-5.5)*.232+.62,yy=y+.13+(k+1)*step/13
   east.block(xx,.53,.26,.77,yy-.078,yy,steel)
  }
 }
 // Quiet side/rear suggestion follows the visible window spacing without
 // claiming a measured rear elevation or any additional building entries.
 for(let j=0;j<5;j++)for(let i=0;i<5;i++){
  const q=faces(f,w,d)[2], y=5.27+j*step
  sash(q,(i-2)*(w-2)/5,y,.027,1.56,1.36,2,jamb,glass,{flat:true,sill:.12})
 }
}
