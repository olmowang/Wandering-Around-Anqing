// Separate narrow strip on the northeast approach, adjacent to cb367491.
// Rooftop tones are approximate; no guessed subdivision of the surveyed ring.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'

export function longshanXiaosuWing({f,w,d,h,base,lv,wall,rings}){
 const cap=0x67625e, trim=0xa9a398, up=h-.19
 f.m.prism(rings,base+f.y,up+f.y,wall,cap)
 const bands=[[-.42,-.31,0x8e8273],[-.21,-.02,0x737985],[.28,.42,0x9e9282]]
 for(const face of triangles(rings)){
  const local=face.map(p=>f.inv(...p))
  for(const [lo,hi,color] of bands){
   let poly=local
   for(const plane of [p=>p[0]-w*lo,p=>w*hi-p[0],p=>p[1]+d*.26,p=>d*.36-p[1]]){
    if(poly.length<3)break
    poly=split(poly,plane)
   }
   if(poly.length>=3&&Math.abs(polyArea(poly))>.002)f.prism(poly,up-.009,h,color,color)
  }
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let i=0;i<outline.length;i++){
  const q=f.edge(outline[i],outline[(i+1)%outline.length])
  if(q.width<1.4)continue
  const west=-Math.sin(q.a)<-.57
  const n=max(1,round(q.width/(west?2.82:3.26))), span=q.width/n
  ordinary(q,0,.17,up-.23,.016,q.width-.17,n,lv,wall)
  q.box(0,up-.068,.024,q.width-.052,.147,.097,trim)
  if(!west)continue
  const story=(up-.37)/lv
  q.box(0,story,.036,q.width-.12,.127,.133,tint(trim,.94))
  for(let j=1;j<lv;j++)for(let k=0;k<n;k++){
   const x=(k-(n-1)/2)*span,y=story*(j+.46),a=Math.min(1.37,story*.48)
   windows(q,x,y-a/2,y+a/2,.041,span*.59,2,1,0x6e7477)
  }
 }
}
