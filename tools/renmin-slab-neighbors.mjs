// Two existing anonymous volumes on and behind the blue-roof Renmin frontage.
// Heights and storey counts are inherited; imagery guides visible color/rhythm, not measurements.
import {abs,max,round,tint} from './architecture.mjs'
const court={wall:0xb7ad98,roof:0x56525a,parapet:0x817a73,glass:0x565756,trim:0xc3b9a5}
const street={wall:0xa39987,roof:0x8b8074,parapet:0x726c63,glass:0x505450,trim:0xbfb6a3}
function wall(q,w,h,levels,p,south,courtyard){
 const n=max(1,round(w/(courtyard?4.7:4.85))),b=w/n,bands=h/levels
 for(let i=0;i<levels;i++){
  const floor=i*bands,lo=floor+bands*.24,hi=floor+bands*.77
  for(let k=0;k<n;k++){
   const at=(k+.5)*b-w/2, bay=Math.min(b*.58,3.1),v=tint(p.glass,.93+((i+k)%4)*.037)
   const projecting=south&&i>0&&(courtyard||k%4!==1)
   if(projecting){
    const depth=courtyard?.77:.51, width=Math.min(bay+.65,b*.76)
    const z=depth*.5+.025
    // Each visible stack has a masonry slab, side piers and inset window/rail.
    q.block(at,z,width,depth,floor+.016,floor+.15,p.trim)
    for(const side of [-1,1])q.block(at+side*(width*.5-.09),z,.17,depth,lo-.06,hi+.11,p.wall)
    q.panel(at,(lo+hi)/2,.088,bay,hi-lo,v)
    q.panel(at,(lo+hi)/2,depth+.022,width-.32,hi-lo,courtyard&&k%3!==2?tint(v,1.10):v)
    q.panel(at,floor+.47,depth+.035,width-.26,.52,tint(p.trim,.85))
    q.block(at,z,width,depth,hi+.11,hi+.25,p.trim)
   }else{
    q.panel(at,(lo+hi)/2,.024,bay,hi-lo,v)
    if(w>17)q.panel(at,lo-.08,.035,bay+.16,.12,p.trim)
   }
  }
 }
}
function cap(f,ring,h,p,courtyard){
 // Retain the cross-section envelope. Add only a parapet and small observable roof massing.
 const e=h-.35
 for(let i=0;i<ring.length;i++){
  const q=f.edge(ring[i],ring[(i+1)%ring.length])
  if(q.width>.20)q.block(0,-.053,q.width,.205,e,e+.33,p.parapet)
 }
 const boxes=courtyard?[[-9,-2.1,3.1,2.7,.46],[2,-3.0,2.1,2.0,.34],[10,-1.0,3.15,2.4,.52]]
  :[[-20,-1.4,2.4,2.1,.55],[-9,-1.9,1.9,2.3,.40],[7,1.0,2.7,1.95,.45],[17,-1.3,3.3,2.25,.72]]
 for(const [x,z,w,d,r] of boxes)f.block(x,z,w,d,e,e+r,tint(p.roof,courtyard?.86:.73),tint(p.roof,courtyard?1.04:1.13))
}
function make({f,rings,base,h,lv},courtyard){
 const p=courtyard?court:street,ring=rings[0].map(v=>f.inv(...v)),eave=h-.35
 f.m.prism(rings,f.y+base,f.y+eave,p.wall,p.roof)
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],q=f.edge(a,b)
  if(q.width<4)continue
  wall(q,q.width,eave,lv,p,q.width>12&&(a[1]+b[1])/2>0&&abs(a[0]-b[0])>13,courtyard)
 }
 cap(f,ring,h,p,courtyard)
}
export const renminBlueEast=input=>make(input,false)
export const renminBlueCourt=input=>make(input,true)
