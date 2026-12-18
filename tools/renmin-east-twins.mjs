// Road-facing twin slabs east of Huxin South Road: use the existing traced
// offsets and heights; adjacent terraces and the lower connection are not inferred.
import {max,min,round,polyArea,tint} from './architecture.mjs'
const glass=0x586468, stone=0xcfbfab,rail=0x7f8984
export function renminEastTwins({f,h,lv,base,rings,opts}){
 const q=rings[0].map(v=>f.inv(...v)),p=polyArea(q)<0?q:[...q].reverse()
 const east=opts.east,wall=east?0xb3a598:0xbeb09e, roof=east?0x929087:0x999388
 const plinth=east?0x897e76:0x8c8379, hi=h-.28
 const start=max(base,0),bY=start+3.25,nf=max(1,lv-1),dy=(hi-bY)/nf
 f.prism(p,base,bY,plinth,roof)
 f.prism(p,bY,hi,wall,roof)
 f.prism(p,hi-.03,h,stone,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),long=e.c> .75|| e.c<-.75
  if(e.width<2.05)continue
  const n=max(1,round(e.width/(long?3.28:3.85))),d=e.width/n
  if(long)e.panel(0,bY-.10,.083,e.width-.14,.28,stone)
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*d,w=min(d*.68,2.46)
   e.panel(x,start+1.8,.077,w,1.67,glass)
   for(let k=0;k<nf;k++){
    const y=bY+(k+.55)*dy
    e.panel(x,y,.074,w,dy*.60,tint(glass,.94+(i%4)*.035))
    e.panel(x-.075*w,y,.128,.085,dy*.61,stone)
    if(long&&(j+i)%3!==1){
     e.box(x,y-dy*.31,.24,w+.19,.14,.52,stone)
     e.panel(x,y-dy*.22,.449,w+.10,.24,rail)
     e.box(x,y-dy*.13,.45,w+.09,.041,.067,stone)
    }
   }
   if(long)e.box(x-d*.43,(h+bY)*.5,.09,.19,h-bY,.23,tint(stone,1.035))
  }
 }
 const xs=p.map(v=>v[0]),west=min(...xs),span=max(...xs)-west
 for(const [i,u] of [ .20,.50,.80 ].entries()){
  const x=west+span*u, z=(east&&i===0)?1.6:-.95
  f.block(x,z,3.7,4.1,h+.004,h+.61,wall,stone)
  f.block(x,z+.38,3.21,2.95,h+.61,h+.75,roof)
 }
}
