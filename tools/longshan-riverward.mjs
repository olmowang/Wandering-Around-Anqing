// Adjacent Longshan Road units at the riverward approach. The two compound
// rings remain aggregate envelopes: aerial images do not measure sub-buildings.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'

export function longshanRiverward({f,w,d,h,base,wall,lv,rings,opts}){
 const part=opts.section, blue=part==='blue', court=part==='court', north=part==='northGroup'
 const slate=0x4f6591, floor=h-.24, trim=0xaaa397
 const cap=blue?slate:court?0x676165:north?0x68635c:0x5f5a55
 f.m.prism(rings,base+f.y,floor+f.y,wall,cap)
 if(blue)f.m.prism(rings,floor+f.y,h+f.y,0x566988,slate)
 else{
  // Broad aligned roof zones only, not fabricated exact roof equipment.
  const zones=court?[[w*.45,-w*.07,d*.50,-d*.12,0x746b66]]:
   north?[[w*.45,w*.21,d*.50,-d*.15,slate],[-w*.12,-w*.50,d*.28,-d*.36,0x847d6e]]:
   [[w*.29,w*.04,d*.23,-d*.06,slate],[-w*.06,-w*.48,d*.32,-d*.34,0x786e64]]
  for(const tri of triangles(rings)){
   const local=tri.map(p=>f.inv(...p))
   for(const [right,left,front,back,col] of zones){
    let panel=local
    for(const plane of [p=>right-p[0],p=>p[0]-left,p=>front-p[1],p=>p[1]-back]){
     if(panel.length<3)break
     panel=split(panel,plane)
    }
    if(panel.length>=3&&Math.abs(polyArea(panel))>.002)f.prism(panel,floor-.009,h,col,col)
   }
  }
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let k=0;k<outline.length;k++){
  const q=f.edge(outline[k],outline[(k+1)%outline.length])
  if(q.width<1.45)continue
  const front=court?-Math.sin(q.a)<-.57:-Math.sin(q.a)>.62
  const n=max(1,round(q.width/(front?2.96:3.65))), span=q.width/n
  ordinary(q,0,.15,floor-.19,.017,q.width-.16,n,lv,wall)
  q.box(0,floor-.075,.024,q.width-.044,.15,.098,trim)
  if(opts.moziFront&&q.x<-2575&&q.x>-2590&&q.z>2536&&q.z<2542&&q.width>17&&Math.cos(q.a)<-.91)moziFront(q)
  if(!front)continue
  const step=(floor-.30)/lv
  q.box(0,step,.035,q.width-.12,.115,.122,tint(trim,.94))
  for(let i=0;i<n;i++)for(let j=1;j<lv;j++){
   const x=(i-(n-1)/2)*span, y=step*(j+.46), ah=Math.min(1.38,step*.48)
   windows(q,x,y-ah/2,y+ah/2,.041,span*.57,2,1,0x6c7375)
  }
 }
}

// Baidu's company photo shows the shallow canopy, barred first upper face,
// and a dark recessed approach. Represent the outer appearance only: the solid
// existing footprint still closes the passage; no through route is asserted.
function moziFront(q){
 const centre=2.95, pale=0xc0c0b9, dark=0x505653, jamb=0x9c9a91
 // The adjacent commercial strip continues left of the front entrance.
 q.panel(-4.25,2.62,.035,9.96,.89,0x9b948a)
 q.box(-4.15,2.16,.115,9.69,.14,.28,pale)
 q.panel(-3.95,1.04,.047,8.6,1.81,0x5e645f,5)
 // Thin projecting frame gives an apparent recess without cutting solid volume.
 q.panel(centre,1.37,.065,3.48,2.54,dark)
 q.panel(centre-.15,1.37,.075,2.76,2.48,0x59605b)
 for(let end of [-1,1]){
  q.box(centre+end*1.71,1.52,.155,.18,2.77,.37,jamb)
 }
 q.box(centre,2.86,.153,3.60,.215,.38,0xa5a59d)
 q.box(centre,3.055,.126,3.78,.154,.32,0x777d79)
 // An understated aligned row of grey upper openings with vertical bars.
 for(const [u,span] of [[-7.0,1.38],[-4.32,1.46],[-1.30,1.48],[2.94,1.36],[6.0,1.39]]){
  q.panel(u,4.73,.043,span+.19,1.39,pale)
  q.panel(u,4.73,.052,span,1.16,0x747a76,5)
  q.box(u,4.11,.079,span+.17,.085,.152,jamb)
  for(let j=-2;j<=2;j++)q.panel(u+j*span*.167,4.73,.079,.035,1.18,0xaeb0aa)
  q.panel(u,4.83,.080,span,.046,0xaeb0aa)
 }
 q.box(-2.83,3.92,.080,11.9,.074,.155,0xa7a9a2)
}
