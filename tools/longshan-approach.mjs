// Four consecutive east-side envelopes south of the cross-street.
// Roof shade is constrained by aligned aerial photos; windows are simplified.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const style={
 dark:[0x504e51,0x615b55,0xaba497,-.07],
 bluePatch:[0x565360,0x4b6594,0xa8a7a1,-.20],
 soot:[0x4c4c4d,0x676064,0xaca59b,.02],
 paleSide:[0x66605d,0x888077,0xb3aba2,.17],
}
export function longshanApproach({f,w,h,base,lv,wall,rings,opts}){
 const [cap,accent,trim,cut]=style[opts.section]
 const roofY=h-.19
 const edge=rings[0].map(p=>f.inv(...p))
 f.m.prism(rings,base+f.y,roofY+f.y,wall,cap)
 for(const face of triangles(rings)){
  const t=face.map(p=>f.inv(...p))
  const zSide=split(t,p=>p[1]+(opts.section==='bluePatch'?.58:.20))
  if(zSide.length<3)continue
  const p=split(zSide,k=>w*cut-k[0])
  if(p.length>=3&&Math.abs(polyArea(p))>.001)f.prism(p,roofY-.011,h,accent,accent)
 }
 if(polyArea(edge)>0)edge.reverse()
 for(let k=0;k<edge.length;k++){
  const q=f.edge(edge[k],edge[(k+1)%edge.length])
  if(q.width<1.35)continue
  const front=-Math.sin(q.a)<-.56
  const n=max(1,round(q.width/(front?2.70:3.26))), span=q.width/n
  ordinary(q,0,.2,roofY-.21,.016,q.width-.14,n,lv,wall)
  q.box(0,roofY-.029,.023,q.width-.055,.127,.091,trim)
  if(!front)continue
  const height=(roofY-.38)/lv
  q.box(0,height,.027,q.width-.115,.119,.117,tint(trim,.94))
  for(let i=0;i<n;i++)for(let j=1;j<lv;j++){
   const x=(i-(n-1)/2)*span, y=height*(j+.46), ah=Math.min(1.34,height*.47)
   windows(q,x,y-ah/2,y+ah/2,.042,span*.59,2,1,0x6b7579)
   q.box(x,y-ah/2-.055,.054,span*.66,.085,.128,trim)
  }
 }
}
