// Four east-side roofs from Renmin Road north towards Xiaosu Road.
// Satellite colours and occupied outlines are visible; facade details are not.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const roofs={
 weathered:[0x615c58,0x827767,.12,0xafa89b],
 strip:[0x554f51,0x81817a,-.15,0xa5a195],
 matte:[0x56545a,0x6a6060,-.24,0xa9a39a],
 corner:[0x777470,0xa19c8d,.17,0xafa99d],
}
export function longshanUpper({f,w,h,base,lv,wall,rings,opts}){
 const [cap,patch,cut,trim]=roofs[opts.section]
 const upper=h-.23
 f.m.prism(rings,base+f.y,upper+f.y,wall,cap)
 for(const tri of triangles(rings)){
  const a=split(tri.map(p=>f.inv(...p)),p=>p[1]+.61)
  if(a.length<3)continue
  const b=split(a,p=>w*cut-p[0])
  if(b.length>=3&&Math.abs(polyArea(b))>.002)f.prism(b,upper-.01,h,patch,patch)
 }
 const edge=rings[0].map(p=>f.inv(...p))
 if(polyArea(edge)>0)edge.reverse()
 for(let k=0;k<edge.length;k++){
  const q=f.edge(edge[k],edge[(k+1)%edge.length])
  if(q.width<1.25)continue
  const front=-Math.sin(q.a)<-.50
  const n=max(1,round(q.width/(front?2.77:3.21))), span=q.width/n
  ordinary(q,0,.15,upper-.24,.016,q.width-.13,n,lv,wall)
  q.box(0,upper-.059,.026,q.width-.045,.138,.099,trim)
  if(!front)continue
  const step=(upper-.36)/lv
  q.box(0,step,.039,q.width-.11,.125,.145,tint(trim,.94))
  for(let j=1;j<lv;j++)for(let i=0;i<n;i++){
   const y=step*(j+.46),x=(i-(n-1)/2)*span,H=Math.min(1.31,step*.48)
   windows(q,x,y-H/2,y+H/2,.043,span*.59,2,1,0x6d7477)
   q.box(x,y-H/2-.048,.059,span*.67,.083,.136,trim)
  }
 }
}
