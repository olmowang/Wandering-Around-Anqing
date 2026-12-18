// Renmin Road south frontage, old-04/cb764504. Anonymous building, not a business POI.
// Existing footprint and height remain authoritative for this visual pass.
import {max,round,tint} from './architecture.mjs'
import {split,polyArea} from './geometry.mjs'
const plaster=0xb4aa94, cap=0xbdb49f, shadow=0x766e5c, glass=0x4b5354
const cobalt=0x436da6, seam=0x4b79aa,east=0x4c5669
function panelRows(f,w,top,lv,observed){
 const count=max(1,round(w/4.16)),bay=w/count,step=top/lv
 // Oblique imagery supports regularly spaced paired window openings on the south elevation.
 // North and return elevations are interpreted conservatively, without shop identity.
 for(let k=0;k<lv;k++){
  const y=k*step
  if(w>9&&k>0)f.block(0,.035,w,.085,y-.06,y+.10,cap)
  for(let i=0;i<count;i++){
   const x=(i+.5)*bay-w/2
   const double=observed&&w>12, span=bay*(double?.22:.49)
   const groups=double?[-.132,.132]:[0]
   for(const m of groups){
    const u=x+m*bay, lo=y+step*.25,hi=y+step*.73
    f.block(u,.055,span+.18,.12,lo-.095,hi+.093,cap)
    f.block(u,.112,span,.075,lo,hi,tint(glass,.93+.026*((i+2*k)%5)))
    if(double) f.block(u,.153,span+.29,.13,lo-.11,lo-.031,shadow)
   }
  }
 }
}
export function renminBlueSlab({f,rings,base,h,lv}){
 const ring=rings[0].map(p=>f.inv(...p)),w=Math.max(...ring.map(p=>p[0]))-Math.min(...ring.map(p=>p[0]))
 const eave=h-.44
 f.m.prism(rings,f.y+base,f.y+eave,plaster,cap)
 // Each exterior follows the attributed plan, without levelling the footprint to a box.
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],q=f.edge(a,b)
  if(q.width>6.5)panelRows(q,q.width,eave,lv,q.width>18&&(a[1]+b[1])/2>0)
 }
 // Low-profile long blue cover; the east termination is a distinct dark panel in the references.
 // Clip the two roof parts to the original perimeter instead of duplicating/expanding the parcel.
 const seamX=w*.40
 for(const part of [false,true]){
  const p=split(ring,v=>v[0]-seamX,part)
  if(p.length>=3&&Math.abs(polyArea(p))>.001)f.prism(p,eave+.015,eave+.23,part?east:cobalt,part?east:cobalt)
 }
 for(let j=0;j<ring.length;j++){
  const [a,b]=[ring[j],ring[(j+1)%ring.length]]
  const q=f.edge(a,b)
  if(q.width>.06)q.block(0,.025,q.width,.13,eave-.05,eave+.13,(a[0]+b[0])/2>seamX?east:seam)
 }
 // Light roof fittings next to the east termination; purpose and dimensions are not asserted.
 f.block(w*.315,2.2,4.1,2.8,eave+.23,eave+.40,0xa6a9a5)
}
