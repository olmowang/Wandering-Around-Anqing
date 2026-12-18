import {trafficPlan,advanceCar} from './traffic-lanes.js'
import * as T from '../lib/three.js'
import {geometry,cityMaterial} from './model.js'
import {binary,json} from './map.js'
const {hypot,abs}=Math
export async function traffic(env){
 const [file,buffer]=await Promise.all([json('data/vehicles.json'),binary('data/vehicles.bin')])
 const source=new DataView(buffer),num=buffer.byteLength/12
 const bounds=new T.Sphere(),fr=new T.Frustum(),view=new T.Matrix4(),car=new T.Matrix4(),pitch=new T.Matrix4(),pos=new T.Vector3(1e6,0,0),look=new T.Quaternion()
 const group=new T.Group(),mat=cityMaterial(env,'vehicles')
 group.name='街道车辆示意';env.scene.add(group)
 const mobile=env.portable
 const meshes=await Promise.all(file.map(async(f,i)=>{
  if(!f)return null
  const g=await geometry(await binary('data/map/'+f[0]))
  const m=new T.InstancedMesh(g,mat,i%2?96:420)
  m.castShadow=(i%2)===1;m.receiveShadow=true;m.frustumCulled=false;m.userData.vehicle=true
  m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage)
  group.add(m)
  return m
 }))
 const {lanes,moving}=trafficPlan(env.trafficLanes,source)
 delete env.trafficLanes
 const capacity=mobile?24:64,nearCap=mobile?4:12
 const still=new Uint16Array(meshes.length),visible=[]
 // Append distant cars to the existing low-detail draws. Detailed moving
 // cars share geometry but must not leave shadows in the cached sun map.
 const closeMeshes=meshes.map((m,i)=>{
  if(!m||i%2===0||i>=12)return null
  const batch=new T.InstancedMesh(m.geometry,mat,nearCap)
  batch.frustumCulled=false;batch.receiveShadow=true;batch.userData.vehicle=true
  batch.count=0;batch.visible=false;batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
  group.add(batch)
  return batch
 })
 const request=new URLSearchParams(location.search).get('traffic')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const output={group,ready:true,count:0,moving:0,near:0,enabled:request==='1'||(request!=='0'&&!reduced.matches)}
 let time=0,last=0,checked=-1,painted=-1,stationary=0,bucket=-1
 const updateStatic=p=>{
  pos.copy(p);look.copy(env.camera.quaternion)
  env.camera.updateMatrixWorld();fr.setFromProjectionMatrix(view.multiplyMatrices(env.camera.projectionMatrix,env.camera.matrixWorldInverse))
  for(const m of meshes)if(m)m.count=0
  stationary=0
  const limit=mobile?987:1570
  if(p.y<limit+90)for(let idx=0;idx<num;idx++){
   if(moving.has(idx))continue
   const k=idx*12,x=source.getInt16(k,true)/3,z=source.getInt16(k+2,true)/3
   if(abs(p.x-x)>limit||abs(p.z-z)>limit)continue
   const y=source.getUint16(k+8,true)/100,d=hypot(p.x-x,p.z-z,p.y-y)
   if(d>limit)continue
   const style=source.getUint8(k+10),seed=source.getUint8(k+11)/255
   if(d>660+seed*(limit-656)&&style!==4)continue
   bounds.center.set(x,y,z);bounds.radius=24+Math.min(116,d*.125)
   if(!fr.intersectsSphere(bounds))continue
   const close=d<(style===4?202:mobile?105:141)
   const m=meshes[style*2+(close?1:0)]
   if(!m||m.count>=m.instanceMatrix.count)continue
   const a=source.getInt16(k+4,true)*-.0001
   const gy=source.getInt16(k+6,true)*.0001
   car.makeRotationY(a);pitch.makeRotationZ(gy);car.multiply(pitch)
   car.setPosition(x,y,z)
   m.setMatrixAt(m.count++,car);stationary++
  }
  for(let i=0;i<meshes.length;i++)still[i]=meshes[i]?.count||0
 }
 function candidates(p){
  visible.length=0
  const limit=mobile?680:1080
  if(p.y>limit+90)return
  for(const lane of lanes){
   lane.offset=time*lane.speed*lane.n/lane.length
   for(const c of lane.cars){
    advanceCar(lane,c,lane.offset)
    const d=(p.x-c.x)**2+(p.y-c.y)**2+(p.z-c.z)**2
    if(d>limit*limit)continue
    bounds.center.set(c.x,c.y,c.z);bounds.radius=14
    if(!fr.intersectsSphere(bounds))continue
    c.distance=d;c.lane=lane
    visible.push(c)
   }
  }
  visible.sort((a,b)=>a.distance-b.distance)
  if(visible.length>capacity)visible.length=capacity
 }
 function upload(m,start){
  m.visible=m.count>0
  if(m.count<=start)return
  m.instanceMatrix.clearUpdateRanges()
  m.instanceMatrix.addUpdateRange(start*16,(m.count-start)*16)
  m.instanceMatrix.needsUpdate=true
 }
 function update(){
  const p=env.camera.position,now=env.time||0
  const changed=p.distanceToSquared(pos)>=10||1-Math.abs(env.camera.quaternion.dot(look))>=.00032
  if(output.enabled&&last)time+=Math.min(.2,Math.max(0,now-last))
  last=now
  if(changed)updateStatic(p)
  // Only recheck the whole fleet periodically. Between checks, work on
  // the visible instances only. The scene loop stops on the map or in background.
  if(changed||time-checked>=(mobile?.24:.16)){
   candidates(p);checked=time
  }else if(!visible.length||time===painted||mobile&&Math.floor(time*30)===bucket)return
  painted=time;bucket=Math.floor(time*30)
  for(let i=0;i<meshes.length;i++){
   if(meshes[i])meshes[i].count=still[i]
   if(closeMeshes[i])closeMeshes[i].count=0
  }
  let near=0
  for(const c of visible){
   const lane=c.lane
   if(time!==checked)advanceCar(lane,c,time*lane.speed*lane.n/lane.length)
   const detailed=near<nearCap&&c.distance<(c.style===4?mobile?120:195:mobile?86:138)**2
   const m=detailed?closeMeshes[c.style*2+1]:meshes[c.style*2]
   if(detailed)near++
   car.makeRotationY(c.yaw);pitch.makeRotationZ(c.pitch);car.multiply(pitch)
   car.setPosition(c.x,c.y,c.z)
   m.setMatrixAt(m.count++,car)
  }
  for(let i=0;i<meshes.length;i++){
   if(meshes[i])upload(meshes[i],changed?0:still[i])
   if(closeMeshes[i])upload(closeMeshes[i],0)
  }
  output.count=stationary+visible.length;output.moving=visible.length;output.near=near
 }
 output.update=update;env.traffic=output;update()
 const toggle=document.getElementById('toggleTraffic')
 function sync(){
  toggle.setAttribute('aria-pressed',String(output.enabled))
  toggle.querySelector('small').textContent=output.enabled?'开':'关'
 }
 toggle.hidden=false
 toggle.onclick=()=>{output.enabled=!output.enabled;sync()}
 sync()
}
