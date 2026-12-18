// Three surveyed masses east of the hospital. The drop-off and tree strip are not roof.
import {min,max,polyArea,tint,triangles} from './architecture.mjs'
import {split} from './geometry.mjs'
const profiles=[
 {wall:0xaba8a0,roof:0x8f8b81,edge:0xc3bdb0,gl:0x4f5b65,
  sections:[[-1390,-1357,2554,2573,0xb5b4ac],[-1371,-1360,2524,2548,0x647795],[-1385,-1369,2504,2534,0x767877]]},
 {wall:0x95918a,roof:0x595857,edge:0xaaa59b,gl:0x47515b,
  sections:[[-1289,-1285,2542,2565,0x69615b]]},
 {wall:0xada69a,roof:0x797671,edge:0xc2b7a8,gl:0x465563,
  sections:[[-1276,-1268.1,2557,2571,0xada9a0],[-1268,-1261,2557,2571,0x5875a0],[-1260.9,-1253.8,2557,2571,0xbcb9ac],[-1253.6,-1246.4,2557,2571,0x7c7470]]}
]
function paint(f,tris,y,[x0,x1,z0,z1,c]){
 for(let q of tris){
  for(const [axis,v,side] of [[0,x0,true],[0,x1,false],[1,z0,true],[1,z1,false]]){
   if(q.length<3)break
   q=split(q,p=>p[axis]-v,side)
  }
  if(q.length>=3&&Math.abs(polyArea(q))>.013)f.m.flat([q],y,c)
 }
}
export function renminHospitalEast({f,rings,base,h,lv,opts}){
 const p=profiles[opts.profile], outer=rings[0], ring=outer.map(q=>f.inv(...q)), top=h-.42
 f.m.prism(rings,f.y+base,f.y+top,p.wall,p.roof)
 const roof=triangles(rings)
 for(const s of p.sections)paint(f,roof,f.y+top+.052,s)
 const ground=min(3.7,h*.31), floor=(top-ground-.09)/max(1,lv-1)
 for(let k=0;k<ring.length;k++){
   const q=f.edge(ring[k],ring[(k+1)%ring.length]), w=q.width, front=opts.faces.includes(k)
   if(w<.9)continue
   q.block(0,-.053,w,.172,top-.085,top+.179,p.edge)
   q.block(0,-.035,w,.196,top+.14,top+.258,tint(p.edge,.98))
   if(front){
     // A shallow material belt, without claiming observed door positions.
     q.block(0,.037,w,.097,ground-.37,ground-.11,tint(p.gl,.92))
     q.block(0,.052,w,.127,ground+.04,ground+.145,p.edge)
   }
   if(w<2.5)continue
   const n=Math.max(1,Math.round(w/(front?(opts.profile===1?3.21:4.13):5.1))), slot=w/n
   for(let j=0;j<lv-1;j++){
     const y=ground+floor*(j+.63), hh=floor*(opts.profile===0?.48:.53)
     if(front&&j%2===0)q.block(0,.039,w,.122,y-hh*.53-.12,y-hh*.53-.040,tint(p.edge,.92))
     for(let t=0;t<n;t++){
       const x=slot*(t+.5)-w/2, ww=slot*(front?(t%3===1?.65:.76):.52)
       q.panel(x,y,.029,ww+.10,hh+.075,tint(p.edge,.87))
       q.panel(x,y,.069,ww,hh,tint(p.gl,.84+.045*((j+t)%4)))
       if(front&&t%3!==0)q.panel(x,y,.104,.045,hh,tint(p.edge,.83))
     }
   }
 }
}
