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
 const output={group,ready:true,count:0}
 const update=()=>{
  const p=env.camera.position
  if(p.distanceToSquared(pos)<10&&1-Math.abs(env.camera.quaternion.dot(look))<.00032)return
  pos.copy(p);look.copy(env.camera.quaternion)
  for(const m of meshes)if(m)m.count=0
  env.camera.updateMatrixWorld();fr.setFromProjectionMatrix(view.multiplyMatrices(env.camera.projectionMatrix,env.camera.matrixWorldInverse))
  let count=0,limit=mobile?987:1570
  if(p.y<limit+90)for(let idx=0;idx<num;idx++){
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
   m.setMatrixAt(m.count++,car);count++
  }
  for(const m of meshes)if(m){
   m.visible=!!m.count
   if(m.count){m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,m.count*16);m.instanceMatrix.needsUpdate=true}
  }
  output.count=count
 }
 output.update=update;env.traffic=output;update()
}
