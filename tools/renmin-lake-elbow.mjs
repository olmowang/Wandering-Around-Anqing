// Detached frontage component of the old C-shaped survey envelope.
// No assumptions about what occupies the building, the yard, or the other wings.
import {min,max,round,polyArea} from './architecture.mjs'
export function lakeElbowFront({f,h,lv,base,rings}){
 let p=rings[0].map(v=>f.inv(...v));if(polyArea(p)>0)p=p.reverse()
 const wall=0xb5aa94,roof=0x696256,trim=0xc1b59f,stone=0x938877,glass=0x606f75
 const lo=max(0,base),b=lo+3.24,t=h-.22,nf=max(1,lv-1),rise=(t-b)/nf
 f.prism(p,base,b,stone,roof)
 f.prism(p,b,t,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c<-.68
  const n=max(1,round(e.width/(front?5.05:5.8))),pitch=e.width/n
  e.box(0,t-.032,.01,e.width+.022,.18,.19,trim,0,1,true,roof)
  if(front)e.box(0,b-.08,.12,e.width,.22,.42,trim)
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*pitch,w=min(pitch*.73,2.79)
   e.panel(x,(b+lo)/2,.071,w,(b-lo)*.66,0x655c50)
   for(let l=0;l<nf;l++){
    const y=b+(l+.55)*rise,ht=rise*.49
    e.panel(x,y,.071,w,ht,glass)
    e.panel(x,y,.111,.082,ht,trim)
    if(front&&j%3!==1){
     const sill=y-ht*.56
     e.box(x,sill,.23,w+.19,.14,.54,trim)
     e.panel(x,sill+.23,.49,w+.17,.36,stone)
    }else e.box(x,y-ht*.54,.080,w+.11,.124,.23,trim)
   }
  }
 }
 // Two roof colors near the end of the long hall, not an added storey.
 const [x,z]=f.inv(-850.3,2615.8)
 f.block(x,z,5.1,11.6,t+.014,t+.28,0xaaa294,0xb3b0a9)
}
