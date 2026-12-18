// Three distinct measured strips whose east ends front Longshan Road.
// Two aerial views show the neutral weathered fields and some blue roofing;
// only common roof areas are used. No layout changes or tenant claims.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const styles={
 south:[0x625b53,0xb0a79a,0xaca69b,[[.28,.45,-.31,.24]]],
 middle:[0x716961,0x9b9284,0xa9a39a,[[.17,.41,-.33,.34]]],
 north:[0x716b62,0x697b90,0xb1aa9e,[[-.38,-.20,-.23,.25]]],
}
export function longshanWestRows({f,w,d,h,base,lv,wall,rings,opts}){
 const [roof,accent,trim,zones]=styles[opts.section]
 const upper=h-.22
 f.m.prism(rings,base+f.y,upper+f.y,wall,roof)
 for(const face of triangles(rings)){
  const t=face.map(v=>f.inv(...v))
  for(const [x0,x1,z0,z1] of zones){
   let p=t
   for(const plane of [v=>v[0]-x0*w,v=>x1*w-v[0],v=>v[1]-z0*d,v=>z1*d-v[1]]){
    if(p.length<3)break
    p=split(p,plane)
   }
   if(p.length>=3&&Math.abs(polyArea(p))>.002)f.prism(p,upper-.013,h,accent,accent)
  }
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let i=0;i<outline.length;i++){
  const q=f.edge(outline[i],outline[(i+1)%outline.length])
  if(q.width<1.45)continue
  const front=-Math.sin(q.a)>.52
  const slots=max(1,round(q.width/(front?2.74:3.38))), pitch=q.width/slots
  ordinary(q,0,.18,upper-.21,.017,q.width-.16,slots,lv,wall)
  q.box(0,upper-.057,.025,q.width-.05,.143,.103,trim)
  if(!front)continue
  const step=(upper-.39)/lv
  q.box(0,step,.033,q.width-.10,.124,.137,tint(trim,.94))
  for(let u=0;u<slots;u++)for(let k=1;k<lv;k++){
   const x=(u-(slots-1)/2)*pitch,y=step*(k+.44),H=Math.min(1.36,step*.46)
   windows(q,x,y-H/2,y+H/2,.042,pitch*.61,2,1,0x6d7475)
  }
 }
}
