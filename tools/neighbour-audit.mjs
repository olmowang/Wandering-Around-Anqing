// A façade projection can pass the individual mesh extent test and still
// cut into another house. Check the delivered vertices against the wall
// polygons of adjoining buildings across tiles. Coplanar party walls are
// allowed. Ignore the centimetre-scale error in the quantised meshes.
import {neighbourIndex} from './frontage-space.mjs'
const {min,max}=Math
export function insidePlan(ring,x,z){
 let inside=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[u,v]=ring[j]
  if((b>z)!==(v>z)&&x<a+(z-b)*(u-a)/(v-b))inside=!inside
 }
 return inside
}
export function inset(rings,x,z){
 if(!insidePlan(rings[0],x,z)||rings.slice(1).some(r=>insidePlan(r,x,z)))return 0
 let d=Infinity
 for(const r of rings)for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[i],[u,v]=r[j],dx=u-a,dz=v-b
  const t=max(0,min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
  d=min(d,(x-a-t*dx)**2+(z-b-t*dz)**2)
 }
 return Math.sqrt(d)
}
function reviewed(spec){
 if(!spec)return false
 const {form,group=''}=spec
 return /^(?:renmin-|longshan-|qing-|qingjie|jinsheng|fourth|junction|tele$|time$|star$)/.test(group)||
  /^(?:renmin|bank528|opera633|theatre559|hotel563|hotel529|municipalHospital)/.test(form)
}
export function neighbourAudit(tiles,units,sites,height){
 const lookup=new Map(),near=neighbourIndex(tiles),adjacent=[],checked=new Set(),errors=new Map()
 for(const [,,rows] of tiles)for(const [id,rings,,h,,,,fine,pole] of rows){
  if(!fine)continue
  const key=units[id-1][0],spec=sites[key]
  const xs=rings[0].map(p=>p[0]),zs=rings[0].map(p=>p[1])
  const ground=rings[0].map(([x,z])=>height(x,z))
  const y=height(pole[0],pole[1]),grade=spec?.opts?.grade??(y+.65*(max(y,max(y,...ground)-.4)-y)+.1)
  lookup.set(rings[0],{key,id,rings,review:reviewed(spec)||/^oc-chun-(?:1095|1087|1097)$/.test(key),left:min(...xs),right:max(...xs),
   north:min(...zs),south:max(...zs),base:min(...ground,y)-.44,top:grade+h-.073})
 }
 const link=(a,b)=>{
  if(!adjacent[a.id])adjacent[a.id]=[]
  adjacent[a.id].push(b)
 }
 for(const a of lookup.values()){
  if(!a.review)continue
  for(const plan of near(a.rings[0])){
   const b=lookup.get(plan)
   if(!b||(b.review&&b.id<a.id))continue
   if(a.left>b.right+3||b.left>a.right+3||a.north>b.south+3||b.north>a.south+3)continue
   link(a,b);link(b,a);checked.add(a.id);checked.add(b.id)
  }
 }
 let vertices=0
 function inspect({attributes:{position:p,styleId}}){
  for(let i=0;i<p.count;i++){
   const id=styleId.getX(i),others=adjacent[id]
   if(!others)continue
   vertices++
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   for(const b of others){
    if(x<=b.left||x>=b.right||z<=b.north||z>=b.south||y<=b.base||y>=b.top)continue
    const d=inset(b.rings,x,z)
    if(d<=.04)continue
    const pair=units[id-1][0]+' / '+b.key
    if(d>(errors.get(pair)?.depth||0))errors.set(pair,{pair,depth:+d.toFixed(3),point:[x,y,z].map(n=>+n.toFixed(2))})
   }
  }
 }
 function report(){
  return {buildings:checked.size,pairs:adjacent.reduce((t,v)=>t+v.length,0)/2,vertices,
   conflicts:[...errors.values()].sort((a,b)=>b.depth-a.depth)}
 }
 return {inspect,report}
}
