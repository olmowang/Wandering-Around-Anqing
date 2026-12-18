// Two ordinary Longshan Road roofs confirmed by overhead imagery only.
// Street bay positions, material hue and utility cap footprint are simplified.
import {ordinary,max,round,tint,windows} from './street-walls.mjs'
export function longshanQuiet({f,h,w,d,base,lv,wall,rings,opts}){
 const pale=opts.cap==='light', facade=pale?wall:tint(wall,.865)
 const cap=pale?0xbdb9a9:0x555655, band=pale?0xc1bbb0:0x9e9c92
 const roofY=h-(pale?.571:.289)
 const plan=rings[0].map(([x,z])=>f.inv(x,z))
 f.prism(plan,base,roofY,facade,cap)
 const edges=plan.map((p,i)=>f.edge(p,plan[(i+1)%plan.length]))
 for(const q of edges){
  const count=max(1,round(q.width/3.1))
  ordinary(q,0,.13,roofY-.22,.019,q.width-.39,count,lv,facade)
  q.box(0,roofY-.031,.027,q.width,.21,.102,band)
 }
 if(pale){
  // Broad pale slab plus darker inset seen from above; keep below existing height.
  f.box(-w*.185,roofY+.055,-d*.055,w*.38,.109,d*.66,0xa5a59b,0,1,true,0xa5a59b)
  f.box(w*.148,(h+roofY)/2,-d*.154,w*.27,h-roofY,d*.295,0xa29d8e,0,1,true,0x747770)
 }else{
  f.box(0,(h+roofY)/2,-d*.055,w*.89,h-roofY,d*.85,0x4f5150,0,1,true,cap)
 }
 // Small upper rhythm break only: no shop identity, signs or specific doorway.
 const q=edges.reduce((a,b)=>f.inv(a.x,a.z)[1]>f.inv(b.x,b.z)[1]?a:b)
 const step=q.width/(pale?7:5)
 for(let i=0;i<(pale?7:5);i++){
  const x=-q.width/2+(i+.5)*step
  windows(q,x,.49,2.20,.044,step*.66,2,1,pale?0x6c7372:0x656968)
  q.box(x,2.28,.075,step*.73,.091,.15,band)
  for(let j=1;j<lv;j++){
   const y=2.63+(roofY-2.63)*j/lv
   windows(q,x,y,y+.86,.048,step*.53,2,1,pale?0x777b75:0x666b6b)
   q.box(x,y-.062,.071,step*.59,.072,.142,band)
  }
 }
}
