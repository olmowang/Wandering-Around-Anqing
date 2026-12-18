// Three eastern rows north of the red-roofed strip. Dual imagery indicates
// roof relief/shade but neighboring red and blue patches are not assigned here.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const style={
 south:[0x58534f,0x766b62,0xa9a196,[[-.44,-.08,-.38,.42]]],
 middle:[0x6a645d,0x918a7e,0xaca49a,[[.03,.36,-.36,.18]]],
 north:[0x565254,0x746f6d,0xa7a29b,[[-.38,-.09,-.30,.33],[.02,.23,-.23,.32]]],
}
export function longshanEastrows({f,w,d,h,base,lv,wall,rings,opts}){
 const [cap,patch,trim,zones]=style[opts.section]
 const roof=h-.19
 f.m.prism(rings,base+f.y,roof+f.y,wall,cap)
 for(const t of triangles(rings)){
  const local=t.map(p=>f.inv(...p))
  for(const [x0,x1,z0,z1] of zones){
   let poly=local
   for(const plane of [p=>p[0]-x0*w,p=>x1*w-p[0],p=>p[1]-z0*d,p=>z1*d-p[1]]){
    if(poly.length<3)break
    poly=split(poly,plane)
   }
   if(poly.length>=3&&Math.abs(polyArea(poly))>.002)f.prism(poly,roof-.01,h,patch,patch)
  }
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let i=0;i<outline.length;i++){
  const q=f.edge(outline[i],outline[(i+1)%outline.length])
  if(q.width<1.45)continue
  const facing=-Math.sin(q.a)<-.52,n=max(1,round(q.width/(facing?2.94:3.74))), s=q.width/n
  ordinary(q,0,.17,roof-.23,.016,q.width-.16,n,lv,wall)
  q.box(0,roof-.068,.025,q.width-.045,.143,.103,trim)
  if(!facing)continue
  const step=(roof-.36)/lv
  q.box(0,step,.032,q.width-.127,.121,.137,tint(trim,.94))
  for(let j=1;j<lv;j++)for(let k=0;k<n;k++){
   const u=(k-(n-1)/2)*s,y=step*(j+.47),a=Math.min(1.44,step*.46)
   windows(q,u,y-a/2,y+a/2,.041,s*.61,2,1,0x6c7478)
  }
 }
}
