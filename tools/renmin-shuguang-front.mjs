// Three existing People's East Road slabs immediately before Shuguang Road.
// Leave outlines, carriageways, surrounding strips and roofs untouched.
import {max,min,round,polyArea,tint} from './architecture.mjs'
const palette=[
 {wall:0xb3a28e,roof:0x9b9285,plinth:0x8d8172,blade:0xa09080},
 {wall:0xbeaf9d,roof:0xa49a8d,plinth:0x948679,blade:0xa2917e},
 {wall:0xbeb1a0,roof:0xb0a698,plinth:0x978c7c,blade:0xa19380}
]
const window=0x59666b,trim=0xcbbfae,rail=0x77817e
export function renminShuguangFront({f,h,lv,base,rings,opts}){
 const v=rings[0].map(p=>f.inv(...p)), p=polyArea(v)<0?v:[...v].reverse()
 const n=opts.index,north=n===2,{wall,roof,plinth,blade}=palette[n]
 const start=max(0,base), by=start+(north?4.15:3.60), cap=h-.24
 // The northern slab has a visible deep center recess above its retained
 // ground outline; this is not a through passage or two claimed properties.
 const q=p.flatMap((a,i)=>{
  const b=p[(i+1)%p.length], dx=b[0]-a[0]
  if(!north||a[1]<11||b[1]<11||Math.abs(dx)<45)return [a]
  const at=(s,inset=0)=>[a[0]+dx*s,a[1]+(b[1]-a[1])*s-inset]
  return [a,at(.41),at(.41,6.3),at(.59,6.3),at(.59)]
 })
 f.prism(p,base,by,plinth,roof)
 f.prism(q,by,cap,wall,roof)
 f.prism(q,cap-.01,h,trim,roof)
 const levels=max(1,lv-1),rise=(cap-by)/levels
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  if(e.width<2.5)continue
  const bays=max(1,round(e.width/4.56)),d=e.width/bays
  e.panel(0,by-.09,.067,e.width-.13,.22,trim)
  for(let j=0;j<bays;j++)e.panel((j+.5-bays/2)*d,start+(by-start)*.50,.075,min(d*.58,2.50),(by-start)*.57,window)
 }
 for(let i=0;i<q.length;i++){
  const e=f.edge(q[i],q[(i+1)%q.length]), along=Math.abs(e.c)>.72
  if(e.width<2.45)continue
  const bays=max(1,round(e.width/(n===0?4.12:4.42))),d=e.width/bays
  for(let j=0;j<bays;j++){
   const x=(j+.5-bays/2)*d, w=min(2.51,d*.65)
   if(along&&j%3===0)e.box(x-d*.43,(by+h)*.5,.123,.37,h-by,.35,blade)
   for(let k=0;k<levels;k++){
    const y=by+(k+.55)*rise
    e.panel(x,y,.078,w,rise*.57,tint(window,.95+(j%3)*.047))
    e.panel(x-w*.13,y,.126,.085,rise*.60,trim)
    if(along&&(j+n)%3!==2){
     e.box(x,y-rise*.34,.25,w+.19,.15,.49,trim)
     e.panel(x,y-rise*.25,.477,w+.14,.26,rail)
     e.box(x,y-rise*.15,.479,w+.10,.06,.06,trim)
    }
   }
  }
 }
 const items=n===0?[-24,-10,8,24,35]:n===1?[-27,-10,4,18,29]:[-25,-10,7,20]
 for(const [i,x] of items.entries()){
  const z=north?-5.0:(i%2?3.2:-1.9), hh=.47+(i%3)*.15
  f.block(x,z,i%2?3.6:5.3,3.15,h+.004,h+hh,tint(wall,1.026),tint(roof,1.075))
 }
}
