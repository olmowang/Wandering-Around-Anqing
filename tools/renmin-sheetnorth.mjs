// Three street envelopes with independent roof characters. Keep the inherited
// low-rise heights and exact ground rings; aerials do not prove tenant details.
import {min,max,round,tint,polyArea} from './architecture.mjs'
const shades=[
 [0xb9ae9a,0x655b50,0xc6bba6,0x5c696b],
 [0xb8ab99,0x665f57,0xc4b59f,0x647175],
 [0xaa8d74,0x58514b,0xb5a58f,0x5e6362]
]
const dir=p=>polyArea(p)<0?p:[...p].reverse()
function crop(p,x,k,less){
 const inside=v=>less?v[k]<=x:v[k]>=x
 return p.flatMap((a,i)=>{
  const b=p[(i+1)%p.length],A=inside(a),B=inside(b),r=A?[a]:[]
  if(A!==B){
   const t=(x-a[k])/(b[k]-a[k]);r.push(a.map((v,j)=>j===k?x:v+(b[j]-v)*t))
  }
  return r
 })
}
export function sheetNorth({f,h,lv,base,rings,opts}){
 const k=opts.variant,[wall,roof,trim,glass]=shades[k]
 const world=rings[0],p=dir(world.map(a=>f.inv(...a)))
 const y0=max(0,base),band=y0+min(3.43,h*.35),top=h-.27,rows=max(1,lv-1),rise=(top-band)/rows
 const plinth=tint(wall,.80),rubber=0x5d554d
 f.prism(p,base,band,plinth,roof)
 f.prism(p,band,top,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c>.67&&e.z>2555
  const bays=max(1,round(e.width/(k===0?5.3:k===1?4.65:5.5))),pitch=e.width/bays
  e.box(0,top-.015,.013,e.width+.018,.18,.21,trim,0,1,true,roof)
  if(front)e.box(0,band-.11,.11,e.width,.20,.40,trim)
  for(let j=0;j<bays;j++){
   const x=(j+.5-bays*.5)*pitch,w=min(2.65,pitch*.72),hh=rise*.49
   e.panel(x,(y0+band)*.5,.067,w,(band-y0)*.62,rubber)
   for(let a=0;a<rows;a++){
    const y=band+(a+.53)*rise
    e.panel(x,y,.067,w,hh,glass)
    e.panel(x,y,.109,.077,hh,trim)
    if(front&&k===1&&(j%3!==1)){
     e.box(x,y-hh*.57,.21,w+.22,.145,.53,trim)
     e.panel(x,y-hh*.57+.21,.47,w+.18,.31,plinth)
    }
   }
  }
 }
 const slab=(ring,co,hi)=>{
  if(ring.length>2)f.prism(dir(ring.map(v=>f.inv(...v))),top+.008,top+hi,tint(co,.88),co)
 }
 if(k===0){
  slab(crop(crop(world,89,0,false),2557,1,true),0x8a7e68,.21)
 }else if(k===1){
  slab(crop(crop(world,197,0,false),2565,1,true),0x546f86,.28)
 }else{
  slab(crop(world,258.2,0,false),0x805644,.29)
  slab(crop(crop(world,258.2,0,true),2549.8,1,true),0xa5a8a2,.22)
 }
}
