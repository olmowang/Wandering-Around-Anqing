// Three non-landmark halls in the south street row. Retain width, winding,
// levels, and inherited height; add modelled external surfaces only.
import {min,max,round,tint,polyArea} from './architecture.mjs'
const materials=[
 [0xaa9d89,0x57534f,0xb7ab97,0x637179],
 [0xb9aa94,0x8a8277,0xc4b8a4,0x625e54],
 [0xbdb096,0x6c6256,0xc5b8a2,0x596971]
]
const cw=p=>polyArea(p)<0?p:[...p].reverse()
function crop(p,x,axis,less){
 const ok=a=>less?a[axis]<=x:a[axis]>=x
 return p.flatMap((a,i)=>{
  const b=p[(i+1)%p.length],u=ok(a),v=ok(b),r=u?[a]:[]
  if(u!==v){const t=(x-a[axis])/(b[axis]-a[axis]);r.push(a.map((v,j)=>j===axis?x:v+(b[j]-v)*t))}
  return r
 })
}
export function lakewestSouth({f,h,lv,base,rings,opts}){
 const k=opts.variant,[wall,roof,trim,glass]=materials[k],world=rings[0]
 const p=cw(world.map(x=>f.inv(...x))),t=h-.21,y0=max(0,base)
 const b=y0+min(3.4,h*.39),rows=max(1,lv-1),dy=(t-b)/rows
 const stone=tint(wall,.78)
 f.prism(p,base,b,stone,roof)
 f.prism(p,b,t,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  const front=(e.c<-.66&&e.z<(k===1?2620:2616))||(k===2&&e.x> -965)
  e.box(0,t-.052,.006,e.width+.023,.18,.18,trim,0,1,true,roof)
  if(front&&k!==1)e.box(0,b-.09,.17,e.width,.20,.44,trim)
  const bays=max(1,round(e.width/(k===1?5.7:4.85))),pitch=e.width/bays
  for(let j=0;j<bays;j++){
   const x=(j+.5-bays/2)*pitch,w=min(pitch*.69,k===1?3.4:2.88)
   if(k===1){
    e.panel(x,y0+(t-y0)*.43,.07,w,(t-y0)*.63,glass)
    if(front)e.box(x-pitch*.43,(t+y0)/2,.08,.20,t-y0,.23,trim)
   }else{
    e.panel(x,(b+y0)*.5,.07,w,(b-y0)*.67,glass)
    for(let l=0;l<rows;l++){
     const y=b+(l+.55)*dy
     e.panel(x,y,.074,w,dy*.49,glass)
     e.panel(x,y,.11,.084,dy*.49,trim)
     if(front&&k===2&&(j%3!==1))e.box(x,y-dy*.29,.19,w+.15,.155,.47,trim)
    }
   }
  }
 }
 const slab=(p,c,h)=>{if(p.length>2)f.prism(cw(p.map(x=>f.inv(...x))),t+.015,t+h,tint(c,.86),c)}
 if(k===1)slab(crop(world,2617,1,false),0xa49989,.18)
 if(k===2){
  slab(crop(crop(crop(world,-981,0,true),-994,0,false),2616,1,true),0xaaa49a,.24)
  slab(crop(crop(world,-956,0,false),2617.5,1,false),0x514943,.22)
 }
}
