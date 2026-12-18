// Four retained survey hulls: street-facing curve, deep blue-gray roof,
// narrow blue slab, and dark broad cover. No tenancy or building-date claims.
import {min,max,round,tint,polyArea} from './architecture.mjs'
const colors=[
 [0xb6afa2,0x56616a,0xc1bbb1,0x526771],
 [0xbaac96,0x6c6c68,0xc6b9a4,0x5e7077],
 [0xc0b19a,0x587997,0xc4baa7,0x607378],
 [0xbab0a3,0x514c46,0xc9c0ad,0x607277]
]
const orient=p=>polyArea(p)<0?p:[...p].reverse()
function crop(p,n,k,less){
 const inside=v=>less?v[k]<=n:v[k]>=n
 return p.flatMap((a,i)=>{
  const b=p[(i+1)%p.length],u=inside(a),v=inside(b),out=u?[a]:[]
  if(u!==v){const q=(n-a[k])/(b[k]-a[k]);out.push(a.map((x,j)=>j===k?n:x+(b[j]-x)*q))}
  return out
 })
}
export function lakefrontNorth({f,h,lv,base,rings,opts}){
 const k=opts.variant,[wall,roof,trim,glass]=colors[k]
 const world=rings[0],p=orient(world.map(v=>f.inv(...v))),lower=max(0,base)
 const b=lower+min(3.45,h*.34),top=h-.21,nf=max(1,lv-1),dy=(top-b)/nf
 const stone=tint(wall,.82),shop=0x5b554b
 f.prism(p,base,b,stone,roof)
 f.prism(p,b,top,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  const front=(e.c>.67&&e.z>2565)||(k===0&&e.x< -892&&e.z>2555)
  const n=max(1,round(e.width/(k===0?3.65:4.9))),pitch=e.width/n
  e.box(0,top-.047,.016,e.width+.035,.17,.21,trim,0,1,true,roof)
  if(front)e.box(0,b-.13,.095,e.width+.04,.26,.37,trim)
  for(let j=0;j<n;j++){
   const x=(j+.5-n*.5)*pitch,w=min(pitch*.68,2.53),ht=dy*(k===0?.57:.49)
   e.panel(x,(b+lower)/2,.071,w,(b-lower)*.61,shop)
   for(let y=0;y<nf;y++){
    const v=b+(y+.56)*dy
    e.panel(x,v,.071,w,ht,glass)
    e.panel(x,v,.110,.079,ht,trim)
    if(front&&(k===0||(j+k)%3!==1))e.box(x,v-ht*.56,.20,w+.17,.13,.42,trim)
   }
   if(front&&(k===0||j%4===0))e.box(x-pitch*.43,(top+b)/2,.084,.22,top-b,.27,stone)
  }
 }
 const slab=(r,c,H)=>{
  if(r.length>2)f.prism(orient(r.map(v=>f.inv(...v))),top+.012,top+H,tint(c,.91),c)
 }
 if(k===0)slab(crop(world,2554,1,false),0x4a545c,.11)
 if(k===1)slab(crop(world,-850,0,true),0x60819d,.23)
 if(k===2)slab(crop(world,-805,0,false),0x929c9c,.21)
 if(k===3)slab(crop(crop(world,2559,1,true),-745,0,false),0x969b9c,.22)
}
