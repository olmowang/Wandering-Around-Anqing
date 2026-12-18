// Direct Renmin East Road frontage. Keep base polygons and inherited heights,
// distinguish the square corner and two slab crowns; no named leases or units.
import {min,max,round,polyArea,tint} from './architecture.mjs'

export function dujiangSouth({f,h,lv,base,rings,opts}){
 const t=rings[0].map(p=>f.inv(...p)),p=polyArea(t)<0?t:[...t].reverse()
 const corner=opts.corner,cap=h-.35
 const wall=corner?0xb4a891:0xb8aa94,roof=corner?0x8d8374:0x716b5e
 const stone=0x8a8273,trim=corner?0xc5b8a3:0xc4b7a1
 const glaze=corner?0x4c6370:0x576368,shade=0x6f675b
 const start=max(0,base), podium=corner?3.9:3.35
 const y0=start+podium,nf=max(1,lv-1),rise=(cap-y0)/nf
 const centroid=p.reduce(([x,z],v)=>[x+v[0]/p.length,z+v[1]/p.length],[0,0])
 const pull=(f)=>p.map(([x,z])=>[centroid[0]+f*(x-centroid[0]),centroid[1]+f*(z-centroid[1])])
 f.prism(p,base,y0,stone,roof)
 f.prism(p,y0,cap,wall,roof)
 f.prism(pull(.96),cap-.04,cap+.18,trim,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c<-.7
  const n=max(1,round(e.width/(corner?3.6:5.25))),span=e.width/n
  e.box(0,y0-.16,.09,e.width,.29,.42,trim)
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*span
   e.panel(x,start+podium*.50,.065,min(2.62,span*.67),podium*.62,glaze)
   for(let l=0;l<nf;l++){
    const y=y0+(l+.54)*rise,a=min(span*.63,corner?2.25:2.62)
    e.panel(x,y,.071,a,rise*(corner?.57:.49),glaze)
    e.panel(x,y,.115,.085,rise*.53,trim)
    if(!corner&&front&&j%3!==0){
     const bh=y-rise*.31
     e.box(x,bh,.23,a+.20,.15,.59,trim)
     e.panel(x,bh+.35,.48,a+.15,.35,shade)
    }
   }
   if(corner||j%3===0)e.box(x-span*.43,(cap+y0)/2,.12,.23,cap-y0,.32,tint(wall,1.075))
  }
 }
 const xs=p.map(o=>o[0]),zs=p.map(o=>o[1])
 const X=(min(...xs)+max(...xs))/2,Z=(min(...zs)+max(...zs))/2
 const w=max(...xs)-min(...xs),d=max(...zs)-min(...zs)
 if(corner){
  // Pale perimeter, observed dark blue central roof bay; not a named solar system.
  f.block(X+.8,Z-.4,w*.33,d*.40,cap+.19,cap+.34,0x849198,0x4b6f87)
  for(let i=-2;i<=2;i++)f.box(X+.8+i*w*.055,cap+.38,Z-.4,.095,.08,d*.40,trim)
 }else{
  // Keep stepped service crowns inside the actual slab perimeter.
  const q=opts.east?[.11,.68]:[.21,.77]
  for(const [i,s] of q.entries()){
   const pt=X+(s-.5)*w
   f.block(pt,Z,w*.145,d*.28,cap+.18,cap+(i?.70:.91),shade,roof)
  }
 }
}
