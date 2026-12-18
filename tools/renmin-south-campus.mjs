// Two separate Renmin East Road runs. Model the mapped envelopes; keep the
// inherited estimated heights and leave open lanes, terrain and neighbors alone.
import {min,max,round,polyArea,tint} from './architecture.mjs'
const walls=[0xb7aa97,0xc3b6a4,0xc1b6a4,0xb6ac9b,0xc0b7ab,0xb7ae9e]
const roofs=[0x81796f,0x807b75,0x8c887e,0x756f68,0x898578,0x827b70]
const glass=0x54626a, trim=0xc9bfad, plinth=0x82796b, rail=0x7d7e76
export function renminSouthCampus({f,h,lv,base,rings,opts}){
 const q=rings[0].map(p=>f.inv(...p)),p=polyArea(q)<0?q:[...q].reverse()
 const n=opts.index, paired=n>3
 const wall=walls[n],roof=roofs[n],start=max(base,0),pod=min(3.35,h*.27),eave=h-.29
 f.prism(p,base,start+pod,plinth,roof)
 f.prism(p,start+pod,eave,wall,roof)
 f.prism(p,eave-.03,h,trim,roof)
 const upper=max(1,lv-1),rise=(eave-start-pod)/upper
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c<-.72,back=e.c>.72
  if(e.width<2.25)continue
  const bays=max(1,round(e.width/(paired?4.72:4.22))),span=e.width/bays
  if(front||back)e.panel(0,start+pod-.11,.076,e.width-.17,.22,trim)
  for(let j=0;j<bays;j++){
   const x=(j+.5-bays/2)*span
   if(front||j%2===0)e.panel(x,start+pod*.53,.074,min(2.51,span*.68),pod*.53,glass)
   for(let l=0;l<upper;l++){
    const y=start+pod+(l+.53)*rise,w=min(span*.64,2.58)
    e.panel(x,y,.077,w,rise*.56,tint(glass,.93+(j%4)*.043))
    if(front||back){
     e.panel(x+.17*w,y,.128,.091,rise*.59,trim)
     if((j+n)%3!==1){
      e.box(x,y-rise*.30,.22,w+.22,.15,.45,trim)
      e.panel(x,y-rise*.23,.427,w+.16,.19,rail)
     }
    }
   }
   if(front&&j%3===1)e.box(x-span*.33,(h+start+pod)*.5,.096,.27,h-start-pod,.20,tint(wall,1.075))
  }
 }
 // Observed rooftop subdivisions only in the common uninterrupted front bar.
 // No new rooftop service architecture on rear projections or beside roads.
 const north=min(...p.map(a=>a[1])), xs=p.map(a=>a[0]),a=min(...xs),b=max(...xs)
 const zones=n<2?[.29,.66]:n<4?[.20,.50,.80]:[.26,.73]
 for(const [i,zone] of zones.entries()){
  const x=a+(b-a)*zone, z=north+7.1+(i%2)*1.2
  const cap=roof===roofs[5]&&i===1?0x6d8498:tint(roof,1.19)
  f.block(x,z,(b-a)*.115,3.2,h+.004,h+.54+(i%2)*.13,cap)
 }
}
