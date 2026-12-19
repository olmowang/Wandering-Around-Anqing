import {laneEdges} from './market-fronts.mjs'
// Three current street-back roof envelopes, not the numbered historic/commercial units.
// Geometry is informed by both aerial providers; lower openings and arcade shapes are not established.
import {split,polyArea,tint} from './geometry.mjs'
const profiles=[
 {wall:0xa8a297,roof:0x484a4e,edge:0xbab8ac,rect:[]},
 {wall:0xa49a8a,roof:0x51545a,edge:0xadaba3,rect:[[.23,.5,-.5,-.09,0xaaa9a3]]},
 {wall:0xb0a396,roof:0x757369,edge:0xbfbdb3,rect:[[.08,.50,-.50,-.12,0x536e8c],[-.39,.01,.03,.46,0x794e41],[-.48,-.26,-.46,-.04,0x9d9990]]}
]
const clip=(ring,fn,more)=>ring.length>=3?split(ring,fn,more):[]
const enough=shape=>shape.length>=3&&Math.abs(polyArea(shape))>.004
export function qingWestLane({f,rings,h,base,opts,seed}){
 const top=profiles[opts.profile],r=rings[0],i=opts.streetEdge,j=(i+1)%r.length
 if(!top||r.length!==4||!r[i]||!Number.isFinite(h))throw Error('qingWestLane needs a fitted footprint')
 const q=f.edge(f.inv(...r[i]),f.inv(...r[j])),b=r.map(a=>q.inv(...a))
 const xs=b.map(a=>a[0]),zs=b.map(a=>a[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),u=(x0+x1)/2,v=(z0+z1)/2,dx=x1-x0,dz=z1-z0
 const y=h-.165
 f.m.prism(rings,f.y+base,f.y+y,top.wall,top.roof)
 for(const [a,c,d,e,color] of top.rect){
  let s=clip(b,t=>t[0]-u-a*dx,true);s=clip(s,t=>t[0]-u-c*dx,false)
  s=clip(s,t=>t[1]-v-d*dz,true);s=clip(s,t=>t[1]-v-e*dz,false)
  if(enough(s))q.prism(s,y-.006,y+.078,tint(color,.82),color)
 }
 // Keep the shallow lane roof lip within the mapped plan. Do not infer an arcade below.
 const edge=clip(b,t=>t[1]+.28,true)
 if(enough(edge))q.prism(edge,y-.014,h,tint(top.edge,.86),top.edge)
 laneEdges(f,r,h,seed,'homes')
 q.panel(0,Math.max(.17,base+.17),.016,q.width*.986,.23,tint(top.wall,.86))
}
