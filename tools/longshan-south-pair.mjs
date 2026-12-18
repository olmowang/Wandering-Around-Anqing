// Unnamed pair south of the two refined Longshan Road street units.
// Aerial evidence supports roof colour zoning, not doors or current use.
// Simplified projected reveals follow the known two-storey envelopes.
import {max,round,ordinary,windows,tint} from './street-walls.mjs'
import {split,triangles,polyArea} from './geometry.mjs'

export function longshanSouthPair({f,w,d,h,base,lv,wall,rings,opts}){
 const bar=opts.section==='bar', charcoal=bar?0x555457:0x504d50
 const coping=bar?0xa7a29a:0xa9a097
 const upper=h-.39
 f.m.prism(rings,base+f.y,upper+f.y,wall,charcoal)
 const caps=bar?[
  [p=>-p[0]-w*.2,p=>p[1]+d*.22,0x92928c],
 ]:[
  [p=>p[0]-w*.06,p=>d*.40+p[1],0x5e4f4e],
  [p=>p[1]-d*.235,p=>w*.04-p[0],0x81796a]
 ]
 for(const face of triangles(rings)){
  const tri=face.map(p=>f.inv(...p))
  for(const [a,b,col] of caps){
   const cut=split(tri,a)
   if(cut.length<3)continue
   const poly=split(cut,b)
   if(poly.length>=3&&Math.abs(polyArea(poly))>.001)f.prism(poly,upper-.012,h,col,col)
  }
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let i=0;i<outline.length;i++){
  const q=f.edge(outline[i],outline[(i+1)%outline.length])
  if(q.width<1.45)continue
  const facing=-Math.sin(q.a)<-.40 || (Math.cos(q.a)>.43&&!bar)
  const n=max(1,round(q.width/(facing?2.95:3.5))), span=q.width/n
  ordinary(q,0,.14,upper-.19,.017,q.width-.20,n,lv,wall)
  q.box(0,upper-.087,.025,q.width-.08,.168,.096,coping)
  if(!facing)continue
  const between=upper*.458
  q.box(0,between,.035,q.width-.16,.145,.142,tint(coping,.96))
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*span
   windows(q,x,between+.56,upper-.73,.045,span*(bar?.58:.64),2,1,0x686e72)
   q.box(x,between+.492,.058,span*(bar?.64:.71),.081,.137,tint(coping,.92))
  }
 }
}
