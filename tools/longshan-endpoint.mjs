// Last distinguishable west-side frontage before the named road endpoint.
// Two aerials agree on the bend, not neighbouring bright patches or uses.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
export function longshanEndpoint({f,h,base,lv,wall,rings}){
 const upper=h-.26, cap=0x5b5757, strip=0x7b736d, trim=0xaba498
 f.m.prism(rings,base+f.y,upper+f.y,wall,cap)
 for(const t of triangles(rings)){
  const a=split(t,p=>p[1]-1453.5)
  if(a.length<3)continue
  const b=split(a,p=>-2195.6-p[0])
  if(b.length>=3&&Math.abs(polyArea(b))>.002)
   f.m.prism([polyArea(b)>0?[...b].reverse():b],upper+f.y-.015,h+f.y,strip,strip)
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let i=0;i<outline.length;i++){
  const q=f.edge(outline[i],outline[(i+1)%outline.length])
  if(q.width<1.5)continue
  const street=-Math.sin(q.a)>.43
  const n=max(1,round(q.width/(street?2.94:3.83))), span=q.width/n
  ordinary(q,0,.16,upper-.24,.015,q.width-.18,n,lv,wall)
  q.box(0,upper-.055,.025,q.width-.05,.145,.1,trim)
  if(!street)continue
  const storey=(upper-.35)/lv
  for(let j=1;j<lv;j++){
   const y=storey*(j+.44), H=Math.min(1.36,storey*.47)
   if(j===1||j===3)q.box(0,storey*j-.13,.041,q.width-.11,.118,.145,tint(trim,.94))
   for(let k=0;k<n;k++){
    const x=(k-(n-1)/2)*span
    windows(q,x,y-H/2,y+H/2,.041,span*.61,2,1,0x6b7375)
   }
  }
 }
}
