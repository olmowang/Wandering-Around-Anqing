// Project actual gables and roof surfaces into a small, conservative camera
// height field. Separately test 3-height swept walks against the source triangles.
import {neighbourAudit} from './neighbour-audit.mjs'
import {bookSpacing} from './book-spacing.mjs'
import {Footway} from '../anqing-river/dist/app/paths.js'
import {geometry} from '../anqing-river/dist/app/model.js'
import {envelope} from '../anqing-river/dist/app/city.js'
import {out,read,save,H} from './geometry.mjs'
import * as T from '../anqing-river/dist/lib/three.js'
import fs from 'node:fs'
const {min,max,ceil,round,floor,sin,cos,hypot,abs}=Math
const x0=-3072,z0=1152,w=1664,h=1024,C=2
const rise=new Uint8Array(w*h)
const spots=new Map(),trails=read(out+'paths.json'),errors=[]
const key=(x,z)=>(x>>3)+(z>>3)*4096
const meters=(n,d)=>Math.floor((n-d)/C)
const swept=[]
const units=read(out+'units.json')
const aisle=bookSpacing(units)
const neighbours=neighbourAudit(read('work/oldrows.json'),units,read('work/along-route.json'),H)
for(const trail of trails){
 let s=0
 for(let j=1;j<trail.line.length;j++){
  let [x,y,z]=trail.line[j-1],[X,Y,Z]=trail.line[j],L=hypot(X-x,Z-z)||1
  const nx=(z-Z)/L,nz=(X-x)/L
  const margins=process.argv.includes('--center')?[0]:[-1,-.5,0,.5,1]
  for(let margin of margins){
   const a=new T.Vector3(x+nx*margin*trail.delta,y,z+nz*margin*trail.delta)
   const dir=new T.Vector3(X-x,Y-y,Z-z),len=dir.length();dir.normalize()
   let edge={trail:trail.id,s,margin,len,ray:new T.Ray(a,dir),low:min(y,Y)+.48,high:max(y,Y)+1.79,stamp:-1}
   const id=swept.length;swept.push(edge)
   const b=a.clone().addScaledVector(dir,len)
   for(let i=min(a.x,b.x)>>3;i<=max(a.x,b.x)>>3;i++)for(let k=min(a.z,b.z)>>3;k<=max(a.z,b.z)>>3;k++){
    const q=i+k*4096
    if(!spots.has(q))spots.set(q,[])
    spots.get(q).push(id)
   }
  }
  s+=L
 }
}
// Transverse sweeps through each opening, including the curved corners.
const pathsBeforeBays=swept.length
for(const path of trails.filter(t=>t.terraces)){
 const way=new Footway(path)
 for(const [mid,lip,r] of path.terraces)for(let j=-16;j<=16;j++){
  const s=mid+.091*j,[x,y,z,yaw]=way.frame(s),len=way.edge(s)+.055
  const origin=new T.Vector3(x,y-1.665,z),dir=new T.Vector3(cos(yaw),0,sin(yaw)),end=origin.clone().addScaledVector(dir,len)
  const id=swept.push({trail:path.id,s,margin:'bay'+j,len,ray:new T.Ray(origin,dir),low:origin.y+.45,high:origin.y+1.79,stamp:-1})-1
  for(let i=min(x,end.x)>>3;i<=max(x,end.x)>>3;i++)for(let k=min(z,end.z)>>3;k<=max(z,end.z)>>3;k++){
   const q=i+k*4096
   if(!spots.has(q))spots.set(q,[])
   spots.get(q).push(id)
  }
 }
}
// Derive the clipping region from all routes, including the hill, instead
// of restricting the triangle test to the original riverside streets.
const sweepBounds=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]
for(const e of swept){
 const {x,y,z}=e.ray.origin
 const b=sweepBounds
 b[0]=min(b[0],x-e.len);b[1]=min(b[1],e.low);b[2]=min(b[2],z-e.len)
 b[3]=max(b[3],x+e.len);b[4]=max(b[4],e.high);b[5]=max(b[5],z+e.len)
}
const [left,bottom,north,right,top,south]=sweepBounds
const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),hit=new T.Vector3()
let stamp=0
function face(source,unit,camera=true){
 const X=min(a.x,b.x,c.x),Z=min(a.z,b.z,c.z),R=max(a.x,b.x,c.x),B=max(a.z,b.z,c.z)
 if(X>x0+w*C||Z>z0+h*C||R<x0||B<z0)return
 const high=max(a.y,b.y,c.y),low=min(a.y,b.y,c.y)
 if(camera){
  const ax=b.x-a.x,az=b.z-a.z,bx=c.x-a.x,bz=c.z-a.z,det=ax*bz-az*bx
  if(abs(det)>.0001){
   const i0=max(0,ceil((X-x0)/C-.5)),i1=min(w-1,floor((R-x0)/C-.5)),j0=max(0,ceil((Z-z0)/C-.5)),j1=min(h-1,floor((B-z0)/C-.5))
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
    const u=x0+C*(i+.5)-a.x,v=z0+C*(j+.5)-a.z
    const m=(u*bz-v*bx)/det,n=(ax*v-az*u)/det
    if(m<-.001||n<-.001||m+n>1.001)continue
    const y=ceil(a.y+(b.y-a.y)*m+(c.y-a.y)*n)
    rise[j*w+i]=min(255,max(rise[j*w+i],y))
   }
  }
 }
 if(high<bottom||low>top||B<north||R<left||X>right||Z>south)return
 stamp++
 for(let i=X>>3;i<=R>>3;i++)for(let k=Z>>3;k<=B>>3;k++){
  const ids=spots.get(i+k*4096)
  if(!ids)continue
  for(let id of ids){
   const e=swept[id]
   if(e.stamp===stamp||high<e.low||low>e.high)continue
   e.stamp=stamp
   const origin=e.ray.origin,base=origin.y
   if(origin.x<X-e.len||origin.z<Z-e.len||origin.x>R+e.len||origin.z>B+e.len)continue
   for(let lift of [.55,1.17,1.68]){
    origin.y=base+lift
    if(e.ray.intersectTriangle(a,b,c,false,hit)&&origin.distanceToSquared(hit)<=e.len*e.len){
     const station=e.s+origin.distanceTo(hit)
     errors.push({route:e.trail,margin:e.margin,at:+station.toFixed(2),lift,source,unit,point:hit.toArray().map(x=>+x.toFixed(2))})
     break
    }
   }
   origin.y=base
  }
 }
}
async function test(name,camera){
 const g=await geometry(new Uint8Array(fs.readFileSync(out+name)).buffer)
 aisle.inspect(name,g)
 if(name.startsWith('block/'))neighbours.inspect(g)
 const p=g.attributes.position,ids=g.index.array,sty=g.attributes.styleId
 for(let j=0;j<ids.length;j+=3){
  const i=ids[j]
  a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,ids[j+1]);c.fromBufferAttribute(p,ids[j+2])
  face(name,sty.getX(i),camera)
 }
 g.dispose()
}
const raw=new DataView(new Uint8Array(fs.readFileSync(out+'skyline.bin')).buffer)
for(const [j,[,,first,n,,core,mixed]] of read(out+'blocks.json').entries()){
 if(core)await test('block/'+j+'.glb',true)
 if(core&&!mixed)continue
 const fine=mixed?new Set(mixed[4]):null
 for(let i=1;i<=n;i++){
  if(fine?.has(i-1))continue
  const q=envelope(raw,first+i),r=hypot(q.w,q.d)*.5
  if(q.x+r<x0||q.z+r<z0||q.x-r>x0+w*C||q.z-r>z0+h*C)continue
  const c=cos(q.a),s=sin(q.a)
  for(let v=max(0,meters(q.z-r,z0));v<=min(h-1,meters(q.z+r,z0));v++)for(let u=max(0,meters(q.x-r,x0));u<=min(w-1,meters(q.x+r,x0));u++){
   const dx=x0+C*(u+.5)-q.x,dz=z0+C*(v+.5)-q.z
   if(abs(dx*c+dz*s)<q.w/2&&abs(-dx*s+dz*c)<q.d/2)rise[v*w+u]=min(255,max(rise[v*w+u],ceil(q.y+q.h)))
  }
 }
}
for(const d of read(out+'landmarks.json'))if(!d.distant)await test('marks/'+d.id+'-2.glb',d.id!=='lanterns')
for(const [,,name] of read(out+'street-index.json').quays)if(name.startsWith('r'))await test('map/'+name,true)
// Walls, porches and railings in yard meshes are also physical obstacles.
for(const [,,name] of read(out+'street-index.json').yards)await test('map/'+name,false)
const bookLane=aisle.verify()
console.log('劝业场右巷',bookLane)
const objects=neighbours.streetObjects(fs.readFileSync(out+'woods.bin'),fs.readFileSync(out+'vehicles.bin'))
save('checks/street-objects.json',objects)
console.log('树位和停车位',JSON.stringify(objects))
if(objects.conflicts.length)throw Error('检查树干或车辆与沿街楼房的位置，详见 street-objects.json')
const report=neighbours.report()
save('checks/neighbours.json',report)
console.log('临街立面与邻楼',JSON.stringify(report))
if(!report.vertices||report.conflicts.length)throw Error('检查临街建筑与邻楼的间距，详见 neighbours.json')
// Pack nonnegative heights into length, value pairs. Keep the table small
// enough to decode synchronously without an image or a canvas readback.
const stream=[]
for(let i=0;i<rise.length;){
 const value=rise[i]
 let j=i+1
 while(j<rise.length&&rise[j]===value&&j-i<255)j++
 stream.push(j-i,value)
 i=j
}
const outbuf=Buffer.from(stream)
fs.writeFileSync(out+'clearance.bin',outbuf)
const results={}
for(const t of trails){
 const r=errors.filter(e=>e.route===t.id).sort((a,b)=>a.at-b.at)
 const groups=[]
 for(const e of r){
  let g=groups.at(-1)
  if(!g||g.to<e.at-2.7||g.source!==e.source){
   g={at:e.at,to:e.at,source:e.source,unit:e.unit,offsets:[],peak:0,first:e.point}
   groups.push(g)
  }
  g.to=e.at
  if(!g.offsets.includes(e.margin))g.offsets.push(e.margin)
  g.peak=max(g.peak,e.lift)
 }
 results[t.id]=groups
 console.log(t.id,groups.length,groups.slice(0,12).map(g=>[g.at,g.to,g.source,g.unit,g.offsets.join('/'),g.peak,g.first.join(',')].join(' ')))
}
console.log('swept',swept.length,'hits',errors.length,'bytes',outbuf.length)
save('checks/06-walk-through.json',{swept:swept.length,baySweeps:swept.length-pathsBeforeBays,hits:errors.length,bookLane,results,bytes:outbuf.length})

if(errors.length)throw Error('步行路线与几何相交，详见 06-walk-through.json')
