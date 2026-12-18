// Northbound west-side run before Xiaosu Road. Plan and heights are untouched.
// Aerial cap zones are indicative; anonymous street-front windows are inferred.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const roofs={
 slab:[0x59575b,0x566b92,-.14,0xaaa59a],
 box:[0x555257,0x807c74,.05,0xa6a19b],
 long:[0x514e52,0x716c67,.12,0xa5a197],
 pale:[0xa8a69b,0xcfcbc0,.34,0xbbb6ab],
}
export function longshanNorthwest({f,w,h,base,lv,wall,rings,opts}){
 const [cap,patch,cut,trim]=roofs[opts.section]
 const upper=h-(opts.section==='pale'?.33:.21)
 f.m.prism(rings,base+f.y,upper+f.y,wall,cap)
 for(const face of triangles(rings)){
  const a=split(face.map(p=>f.inv(...p)),p=>p[1]+.55)
  if(a.length<3)continue
  const b=split(a,p=>w*cut-p[0])
  if(b.length>=3&&Math.abs(polyArea(b))>.002)f.prism(b,upper-.013,h,patch,patch)
 }
 const edge=rings[0].map(p=>f.inv(...p))
 if(polyArea(edge)>0)edge.reverse()
 for(let k=0;k<edge.length;k++){
  const q=f.edge(edge[k],edge[(k+1)%edge.length])
  if(q.width<1.25)continue
  const front=-Math.sin(q.a)>.48
  const n=max(1,round(q.width/(front?2.68:3.24))), span=q.width/n
  ordinary(q,0,.19,upper-.25,.016,q.width-.15,n,lv,wall)
  q.box(0,upper-.068,.023,q.width-.044,.151,.097,trim)
  if(!front)continue
  const step=(upper-.33)/lv
  q.box(0,step,.035,q.width-.11,.126,.136,tint(trim,.93))
  for(let j=1;j<lv;j++)for(let i=0;i<n;i++){
   const y=step*(j+.47),x=(i-(n-1)/2)*span,opening=Math.min(1.3,step*.46)
   windows(q,x,y-opening/2,y+opening/2,.043,span*(opts.section==='pale'?.65:.57),2,1,0x6b7478)
  }
 }
}
