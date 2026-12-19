// Three paper-mill-site frontages. Height is estimated from window rows.
// The three original IDs are kept separately, without adjoining tower numbers;
// no building numbers, leases, exact floor counts or back wall claims.
import {min,max,round,tint,polyArea} from './architecture.mjs'
const styles=[
 [0x976e5c,0x786d63,0xcba584],
 [0x8c6457,0x776a61,0xcba584],
 [0x976754,0x746960,0xcba584]
]
export function riverMidFront({f,w,d,h,lv,base,rings,opts}){
 const k=opts.variant,[stone,roof,teal]=styles[k],casing=0xcfc0a7,plinth=0x897f70,window=0x59676f
 const p=rings[0].map(v=>f.inv(...v)),reverse=polyArea(p)>0
 if(reverse)p.reverse()
 const ground=max(0,base),baseT=ground+min(3.65,h*.23),top=h-.31,nf=max(1,lv-1),rise=(top-baseT)/nf
 f.prism(p,base,baseT,plinth,roof)
 f.prism(p,baseT,top,stone,roof)
 const inner=p.map(([x,z])=>[x*.983,z*.96])
 f.prism(inner,top-.016,top+.17,casing,roof)
 for(let i=0;i<p.length;i++){
  // Street-facing replacement bays include their own projecting sills.
  const sourceEdge=reverse?(p.length*2-2-i)%p.length:i
  if(opts.streetFinish?.edges.includes(sourceEdge))continue
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c>.68&&e.z>2557
  const n=max(1,round(e.width/(front?(k===1?6.4:5.7):6.8))),pitch=e.width/n
  const wide=min(2.85,pitch*.58),ht=rise*.52
  if(!front){
   for(let j=0;j<=n;j++)e.box((j/n-.5)*e.width,(baseT+top)*.5,.137,.348,top-baseT,.273,j%2?teal:stone)
   for(let j=0;j<nf;j++)e.box(0,baseT+j*rise+.123,.172,e.width,.141,.372,0x765447)
   e.box(0,top-.195,.144,e.width,.332,.479,0xc09577)
  }
  if(front){
   e.box(0,baseT-.11,.13,e.width,.26,.46,plinth)
   e.box(0,top-.18,.11,e.width,.175,.33,0x989489)
  }
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*pitch
   e.panel(x,(ground+baseT)/2,.073,min(3.20,pitch*.70),(baseT-ground)*.67,window)
   if(front&&j%3===(k%3)){
    e.box(x-pitch*.36,(baseT+top)/2,.055,.54,top-baseT,.27,teal)
    e.box(x+pitch*.38,(baseT+top)/2,.106,.28,top-baseT,.31,casing)
   }
   for(let l=0;l<nf;l++){
    const y=baseT+(l+.54)*rise
    e.panel(x,y,.074,wide,ht,window)
    e.panel(x,y,.117,.084,ht,casing)
    if(front&&(j+k)%3!==2){
     const z=y-ht*.56
     e.box(x,z,.24,wide+.26,.17,.61,stone)
     e.panel(x,z+.29,.53,wide+.19,.39,0x829194)
     e.panel(x,z+.51,.55,wide+.23,.075,casing)
    }
   }
  }
 }
 // Low roof patches distinguish spacing across the three roofs without
 // attributing them to a particular numbered tower or adding loft storeys.
 const roofs=[[-.24,.19],[-.31,.0,.28],[-.19,.24]][k]
 for(const [i,s] of roofs.entries()){
  f.block(s*w,-d*.11,w*(k===1?.107:.147),d*.25,top+.175,top+(.32+(i%2)*.14),tint(roof,.87),tint(roof,1.07))
 }
}
