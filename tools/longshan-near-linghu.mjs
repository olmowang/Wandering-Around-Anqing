// Separate straight east-side rows approaching Linghu South Road. Aerial
// roof field agreement varies; only subdued tones are carried inside rings.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const options={
 ochre:[0x696159,0x948579,0xa8a198,-.13],
 slate:[0x6a6661,0x707b8a,0xafa99f,-.29],
 warm:[0x5d5451,0x786a63,0xa39e97,.04],
 gray:[0x716b63,0x908b80,0xaaa49c,-.10],
}
export function longshanNearLinghu({f,w,d,h,base,lv,wall,rings,opts}){
 const [roof,cap,trim,cut]=options[opts.section], up=h-.22
 f.m.prism(rings,base+f.y,up+f.y,wall,roof)
 for(const face of triangles(rings)){
  const t=face.map(p=>f.inv(...p))
  let p=t
  for(const plane of [p=>w*cut-p[0],p=>p[0]+w*.45,p=>p[1]+d*.30,p=>d*.38-p[1]]){
   if(p.length<3)break
   p=split(p,plane)
  }
  if(p.length>=3&&Math.abs(polyArea(p))>.002)f.prism(p,up-.01,h,cap,cap)
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let i=0;i<outline.length;i++){
  const q=f.edge(outline[i],outline[(i+1)%outline.length])
  if(q.width<1.43)continue
  const fRoad=-Math.sin(q.a)<-.53
  const n=max(1,round(q.width/(fRoad?2.86:3.84))), w=q.width/n
  ordinary(q,0,.14,up-.20,.016,q.width-.13,n,lv,wall)
  q.box(0,up-.055,.022,q.width-.048,.141,.091,trim)
  if(!fRoad)continue
  const s=(up-.34)/lv
  q.box(0,s,.038,q.width-.10,.126,.131,tint(trim,.95))
  for(let i=0;i<n;i++)for(let j=1;j<lv;j++){
   const X=(i-(n-1)/2)*w,Y=s*(j+.46),H=Math.min(1.34,s*.47)
   windows(q,X,Y-H/2,Y+H/2,.04,w*.62,2,1,0x6c7376)
  }
 }
}
