// Oblique 04, in metres in the local frame of the former two-axis courtyard.
// The short side slopes meet the south face of the main roof along two
// valleys. Their drip courses end over a real opening between the wings.
import {PI,mix,tint,lattice} from './architecture.mjs'
import {timberWing,lime} from './compound.mjs'
import {stand,silk} from './zhao-hall.mjs'
const plaster=0xefe8d8,dark=0x444544,tile=0x74736f,timber=0x593329,ash=0xa5a198
function returnRoof(g){
 const crown=10.074,eave=7.489,front=10.418,span=10.1,half=4.893
 const line=-1.738,north=-9.503,valley=4.557
 const height=t=>mix(crown,eave,t*(1.27-.27*t))
 const bars=g.hi?7:g.med?5:2
 // Each strip is tangent to the eave. UVs stay in metres across the
 // narrowing strips. The paired surfaces share identical valley vertices.
 function slope(L,lo,hi,flag=14){
  for(let j=0;j<bars;j++){
   const t=j/bars,u=(j+1)/bars
   const surf=[lo(t),hi(t),hi(u),lo(u)],axis=Math.abs(surf[0][0]-surf[1][0])<.002?2:0
   const tex=surf.map((p,i)=>[(p[axis]+10.2)*4.61,(i<2?t:u)*L*3.2])
   g.face(surf,tile,flag,tex)
   if(g.med)g.face(surf.map(([x,y,z])=>[x,y-.16,z]).reverse(),timber)
   for(let k of [0,1])if(g.med)g.bar(surf[k],surf[3-k],.088,.113,dark)
  }
  let a=lo(1),b=hi(1)
  g.bar(a,b,.165,.173,dark)
  if(g.hi){
   g.bar([a[0],a[1]-.174,a[2]],[b[0],b[1]-.174,b[2]],.158,.152,timber)
   const n=Math.round(Math.hypot(a[0]-b[0],a[2]-b[2])/.219)
   const at=(f,t)=>lo(t).map((p,k)=>mix(p,hi(t)[k],f))
   for(let j=0;j<n;j++){
    const t=(j+.5)/n
    g.beam(at(t,1),at(t,.928),.058,tint(tile,1+(j%5)*.042),5,1,.056,true)
   }
  }
 }
 const side=(s,t)=>[s*mix(span,half,t),height(t),mix(line,valley,t)]
 slope(6.725,t=>side(-1,t),t=>side(1,t))
 slope(8.09,t=>[-span,height(t),mix(line,north,t)],t=>[span,height(t),mix(line,north,t)])
 g.box(0,crown+.065,line,20.384,.188,.277,0x767571)
 for(let s of [-1,1]){
  slope(5.6,t=>side(s,t),t=>[s*mix(span,half,t),height(t),front])
  g.box(s*span,crown+.046,(front+line)*.5,.237,.183,front-line,dark)
 }
}
// Stepped fire wall with a slim dark ridge and a staggered band of drip tiles.
function cap(f,x,h,w,base,brick=false){
 if(brick)f.set(7,4);else lime(f)
 f.block(x,0,w,.367,base,h,brick?0x969590:plaster,ash,0,brick?10:1)
 f.set()
 for(let [dh,d,c] of [[-.12,.424,0xc2bcb4],[-.033,.511,0xa9a599],[.082,.571,dark]]){
  f.box(x,h+dh,0,w+.057,.109,d,c)
 }
 if(!f.med)return
 f.beam([x-w*.5,h+.162,0],[x+w*.5,h+.162,0],.113,0x60615e,6)
 if(f.hi){
  f.box(x,h-.224,0,w,.062,.409,0xb8b2a1)
  for(let s of [-1,1])f.box(x,h+.115,s*.225,w,.052,.171,0x63605a)
 }
}
export function middleCourt(f){
 const g=f.at(-10.594,0,0)
 // Deep rear block and inward-facing covered galleries. Anchor the ends of
 // its front wall near 9.9m and drop about 0.7m over the central skywell.
 const wall=g.at(0,0,10.468)
 cap(wall,0,9.038,20.52,3.578)
 for(let s of [-1,1]){
  cap(wall,s*7.649,9.77,5.238,8.963)
  const side=g.at(10.234*s,0,.668,PI*.5*s)
  cap(side,0,9.793,19.87,-.522,s<0)
  cap(side,s*2.265,10.197,15.177,9.54,s<0)
  let p=g.at(s*7.745,0,7.111)
  lime(p)
  p.block(0,0,4.681,6.547,-.563,7.431,plaster)
  p.set()
  if(f.med){
   let wing=p.at(-2.377*s,.557,0,s*PI*.5)
   for(let y of [1.952,5.169])for(let a of [-1.32,1.32])lattice(wing,a,y,.059,2.297,1.974,timber,0x372923,3)
   wing.box(0,3.494,.058,6.4,.308,.245,timber)
  }
  lime(g);g.block(s*5.893,10.468,8.634,.371,-.458,3.991,plaster);g.set()
  let p1=wall.at(s*1.578,1.976,.135)
  p1.box(0,0,0,.149,3.376,.287,timber)
  if(f.med){
   for(let j of [4.312,7.494]){
    let t=wall.at(s*j,2.837,.209)
    t.box(0,0,0,1.415,1.609,.082,0x635045)
    t.box(0,0,.046,1.33,1.51,.041,0xc4b599)
   }
  }
 }
 wall.box(0,3.641,.174,3.333,.238,.274,timber)
 // A timber wing supplies the recessed doors, in shadow under the U return.
 timberWing(g.at(0,.817,-2.61),20.154,13.105,6.666,2,{wood:timber,body:plaster,open:true,rise:2.5,base:.323,bays:5,omitRoof:true})
 returnRoof(g)
 // Slender lower shed runs parallel to the screen. Open veranda on the south.
 g.block(0,11.897,20.179,2.74,-.44,.841,ash,0xb9b3a9,0,9)
 for(let j=0;j<=6;j++){
  let u=(j-3)*3.282
  stand(g.at(u,.811,12.821),3.467,timber,.089)
  if(g.med)for(let s of [-1,1])g.bar([u,3.717,12.817],[u+.44*s,4.118,12.823],.099,.081,timber)
 }
 g.box(0,4.231,12.821,20.371,.209,.183,timber)
 for(let k=0;k<4;k++){
  const v=t=>10.477+t*2.964,y=t=>6.849-2.433*(1.26*t-.26*t*t)
  let t=k*.25,T=t+.25
  let p=[[-10.265,y(t),v(t)],[10.265,y(t),v(t)],[10.265,y(T),v(T)],[-10.265,y(T),v(T)]]
  g.face(p,0x706e69,14,[[0,k*3],[95,k*3],[95,k*3+3],[0,k*3+3]])
  if(g.med)g.face(p.map(([x,h,z])=>[x,h-.177,z]).reverse(),timber)
 }
 g.box(0,4.413,13.432,20.53,.171,.111,dark)
 g.box(0,6.761,10.698,20.43,.18,.303,0x757471)
 // Clear gap between the two sheds. The two trunks are visible on 04.
 for(let s of [-1,1]){
  const h=7.203+s*.346
  let x=4.782*s,z=16.154+s*.35
  const tree=g.at(x,.754,z)
  g.block(x,z,1.327,1.337,-.764,.861,0x938976,0x61533c)
  tree.tree(0,0,.119,h,2,.657,.86)
  if(s===1)silk(g,x,3.445,12.844,0xf3c576,.118,.42)
 }
}
export function spine(f){
 // Continuous masonry between axes, clearly visible behind the garden.
 let g=f.at(.197,0,0,PI*.5)
 cap(g,-21.489,9.218,37.54,-.695,true)
 cap(g,-21.491,10.557,32.09,9.118,true)
 cap(g,-24.162,11.858,23.862,10.418,true)
 cap(g,-28.228,12.255,11.004,11.796,true)
 cap(g,-6.686,11.811,7.381,9.171,true)
}
