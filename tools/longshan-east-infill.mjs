// Two overlooked low roadside roofs on either side of the revised gb3206.
// Dual overhead imagery supports neutral and pale roofing, not school uses.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
export function longshanEastInfill({f,h,base,lv,wall,rings,opts}){
 const long=opts.bend, roof=h-.17, cap=long?0x69645f:0x706761, band=long?0xb6b0a2:0xa9a094
 f.m.prism(rings,base+f.y,roof+f.y,wall,cap)
 for(const a of triangles(rings)){
  // Google and Esri agree on the pale west arm, not some of the attached blue
  // panels toward the neighboring eastern roofs. Clip against original ring.
  const b=split(a,p=>(long?-2163.9:-2164.1)-p[0])
  if(b.length<3)continue
  const c=long?split(b,p=>1711-p[1]):split(b,p=>p[1]-1764)
  if(c.length<3||Math.abs(polyArea(c))<.002)continue
  const cc=long?0xb8b4a8:0x8c8075
  f.m.prism([polyArea(c)>0?[...c].reverse():c],roof+f.y-.01,h+f.y,cc,cc)
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let i=0;i<outline.length;i++){
  const q=f.edge(outline[i],outline[(i+1)%outline.length])
  if(q.width<1.45)continue
  const front=-Math.sin(q.a)<-.53
  const n=max(1,round(q.width/(front?2.9:3.7))), w=q.width/n
  ordinary(q,0,.13,roof-.20,.016,q.width-.16,n,lv,wall)
  q.box(0,roof-.06,.024,q.width-.045,.136,.101,band)
  if(!front)continue
  const y=(roof-.36)/2
  q.box(0,y,.032,q.width-.11,.122,.131,tint(band,.94))
  for(let j=0;j<n;j++)windows(q,(j-(n-1)/2)*w,y+.51,roof-.66,.04,w*.62,2,1,0x6c7375)
 }
}
