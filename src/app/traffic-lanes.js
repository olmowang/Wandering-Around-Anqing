import {clamp,mix,rand} from './geo.js'

// Each way follows the direction of travel. Join the two halves of the
// riverside and Linghu corridors, including the segments visible from home.
export const corridors=[
 ['w392608490','w392608491'],['w424802626','w424802619'],
 ['w303897682'],['w547968829'],
 ['w313048441','w397039108'],['w424802958','w424803755']
]
const ways=new Set(corridors.flat())
export function laneSections(paths,id,count){
 if(!ways.has(id))return
 const lanes=Array.from({length:count},()=>[])
 paths.set(id,lanes)
 return (left,crown,right)=>{
  // Use the actual three road vertices. The two carriageways are not
  // symmetric and their crowns and waterfront heights can differ.
  for(let i=0;i<count;i++){
   const t=(i+.5)/count,u=mix(left[3],right[3],t)
   const edge=u<crown[3]?left:right,k=(u-crown[3])/(edge[3]-crown[3])
   lanes[i].push([mix(crown[0],edge[0],k),mix(crown[1],edge[1],k),mix(crown[2],edge[2],k)])
  }
 }
}

function track(points,way){
 const distance=[0]
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i]
  distance.push(distance[i-1]+Math.hypot(b[0]-a[0],b[2]-a[2]))
 }
 // Equal spacing makes every position lookup O(1), even across a bend.
 // Keep even the 10.6 m bus clear of the plaza at Yicheng Road.
 // The two vehicle axes end inside the junction, next to the pedestrian way.
 const start=way==='w303897682'?20:0,end=way==='w547968829'?20:0
 const length=distance.at(-1)-start-end,n=Math.ceil(length/3),samples=new Float32Array((n+1)*5)
 let j=1
 for(let i=0;i<=n;i++){
  const s=start+length*i/n
  while(j<points.length-1&&distance[j]<s)j++
  const t=clamp((s-distance[j-1])/(distance[j]-distance[j-1]||1),0,1)
  for(let k=0;k<3;k++)samples[i*5+k]=mix(points[j-1][k],points[j][k],t)
 }
 for(let i=0;i<=n;i++){
  const a=5*Math.max(0,i-1),b=5*Math.min(n,i+1)
  const dx=samples[b]-samples[a],dz=samples[b+2]-samples[a+2]
  samples[i*5+3]=Math.atan2(-dz,dx)
  samples[i*5+4]=Math.atan2(samples[b+1]-samples[a+1],Math.hypot(dx,dz))
 }
 return {samples,length,n,cars:[]}
}

export function trafficPlan(paths,source){
 const lanes=[],moving=new Set(),cells=new Map()
 const key=(x,z)=>Math.floor(x/48)*2048+Math.floor(z/48)
 for(const ids of corridors){
  if(!ids.every(id=>paths.has(id)))continue
  for(let index=0;index<paths.get(ids[0]).length;index++){
   const lane=track(ids.flatMap(id=>paths.get(id)[index]),ids[0])
   // Inner lanes travel faster. One speed per lane prevents overtaking
   // through other cars. Different directions have independent phases.
   lane.speed=10.3-index*1.52+rand(147+lanes.length)*1.1
   lanes.push(lane)
   const a=lane.samples
   for(let k=0;k<a.length;k+=5){
    const cell=key(a[k],a[k+2])
    if(!cells.has(cell))cells.set(cell,[])
    cells.get(cell).push({lane,k})
   }
  }
 }
 // Assign only existing road vehicles, once. Kerbside bikes and other
 // streets stay in the camera-dependent static instance buffer.
 for(let i=0;i<source.byteLength/12;i++){
  const offset=i*12,style=source.getUint8(offset+10)
  if(style>=6)continue
  const x=source.getInt16(offset,true)/3,z=source.getInt16(offset+2,true)/3
  const yaw=-source.getInt16(offset+4,true)*.0001
  let best=2.45**2,match
  for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){
   const nearby=cells.get(key(x,z)+dx*2048+dz)
   if(!nearby)continue
   for(const candidate of nearby){
    const {lane,k}=candidate,a=lane.samples,d=(x-a[k])**2+(z-a[k+2])**2
    if(d<best&&Math.cos(yaw-a[k+3])>.9){match=candidate;best=d}
   }
  }
  if(!match)continue
  moving.add(i)
  match.lane.cars.push({index:i,style,station:match.k/5,seed:source.getUint8(offset+11)/255})
 }
 for(const lane of lanes){
  const fleet=lane.cars.sort((a,b)=>a.station-b.station)
  if(!fleet.length)continue
  const gap=lane.n/fleet.length
  for(let i=0;i<fleet.length;i++){
   // Keep the original order but separate closely parked pairs. Even
   // across the wrap the gap is at least 44 percent of the mean.
   fleet[i].station=(i+.22+.56*fleet[i].seed)*gap
  }
 }
 return {lanes,moving}
}

// The caller reuses each car as its pose buffer. Interpolate angles along
// the short arc when the road heading crosses the -pi / pi boundary.
export function advanceCar(lane,car,offset){
 const p=(car.station+offset)%lane.n,k=Math.floor(p),t=p-k,i=k*5,a=lane.samples
 car.x=mix(a[i],a[i+5],t)
 car.y=mix(a[i+1],a[i+6],t)
 car.z=mix(a[i+2],a[i+7],t)
 let delta=a[i+8]-a[i+3]
 if(Math.abs(delta)>Math.PI)delta-=Math.sign(delta)*2*Math.PI
 car.yaw=a[i+3]+delta*t
 car.pitch=mix(a[i+4],a[i+9],t)
}
