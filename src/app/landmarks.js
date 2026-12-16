import {extraIndex} from './occlusion.js'
import {cableFan} from './cables.js'
import {festival} from './lanterns.js'
import * as T from '../lib/three.js'
import {json,binary} from './map.js'
import {inscription} from './inscription.js'
import {geometry,cityMaterial,mountRailGlass} from './model.js'
import {clamp} from './geo.js'
function free(mesh){
 mesh.removeFromParent();mesh.geometry.dispose();mesh.userData.canopy?.dispose()
 for(let c of mesh.children){
  if(c.isInstancedMesh)c.dispose()
  if(c.userData.canopy)continue
  c.geometry.dispose();c.material.map?.dispose();c.material.dispose()
 }
}
export function installLandmarks(env,data){
 const mat=cityMaterial(env,'heritage');mat.side=T.DoubleSide;mat.shadowSide=T.FrontSide
 const root=new T.Group(),V=new T.Vector3(),frustum=new T.Frustum(),proj=new T.Matrix4()
 root.name='安庆地标';root.renderOrder=-13
 const small=env.portable,maxBytes=(small?26:74)*1024*1024
 const models=data.map(d=>{
  const [x,y,z,X,Y,Z]=d.bounds
  const box=new T.Box3(new T.Vector3(x,y,z),new T.Vector3(X,Y,Z))
  const sphere=box.getBoundingSphere(new T.Sphere())
  sphere.radius+=14
  return {d,box,sphere,r:sphere.radius,slots:[null,null,null],level:-1,need:-1,requested:-1,touched:0,retry:0,tries:0}
 })
 env.scene.add(root)
 const marks=env.marks={root,data,models,byId:new Map(data.map(d=>[d.id,d])),pending:0,ready:false,dirty:true,active:0,bytes:0,update}
 // Request the final landmark once at its destination level. A fast flight
 // need not fetch the coarser intermediate levels of that same landmark.
 marks.approach=(id,x,y,z,until)=>{
  const q=target.set(x,y,z)
  for(const o of models){
   const d=o.box.distanceToPoint(q),near=o.d.near||clamp(o.r*3.64,135,890)
   if(d>near||id!==o.d.id&&d>54)continue
   o.reserve=until;o.touched=performance.now()
   if(!o.slots[2]&&o.tries<3&&o.touched>=o.retry)fetchMesh(o,2)
  }
 }
 function fetchMesh(o,l){
  if(o.requested!==-1)return
  o.requested=l;marks.active++
  binary('data/marks/'+o.d.id+'-'+l+'.glb').then(geometry).then(g=>{
   const mesh=new T.Mesh(g,mat);mesh.userData.landmark=o.d.id
   mesh.name=o.d.title;mesh.visible=false;mesh.receiveShadow=true;mesh.castShadow=true
   mountRailGlass(mesh)
   if(g.userData.stays?.length)mesh.add(cableFan(env,g.userData.stays,g.boundingSphere))
   if(g.userData.lamps?.length)festival(env,mesh,g.userData.lamps,l===2)
   for(let p of g.userData.signs||[])mesh.add(inscription(p,env))
   env.river.link(mesh)
   extraIndex(g)
   const bytes=g.index.array.byteLength+Object.values(g.attributes).reduce((n,a)=>n+a.array.byteLength,0)
   mesh.userData.footprint=bytes;marks.bytes+=bytes
   o.slots[l]=mesh;root.add(mesh)
   o.retry=0;o.tries=0
  }).catch(e=>{
   o.retry=performance.now()+4000*(1+Math.min(6,o.tries++))
   console.error('地标载入失败',o.d.title,e)
  }).finally(()=>{marks.active--;o.requested=-1;marks.dirty=true;env.invalidate?.()})
 }
 let last=-1e5,lastPos=new T.Vector3(1e7,0,0),lastDir=new T.Vector3()
 const target=new T.Vector3()
 function update(){
  const cam=env.camera,now=performance.now()
  const direction=cam.getWorldDirection(target)
  if(!marks.dirty&&now-last<110&&cam.position.distanceToSquared(lastPos)<26&&lastDir.dot(direction)>.994)return
  cam.updateMatrixWorld();last=now;lastPos.copy(cam.position);lastDir.copy(direction)
  proj.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);frustum.setFromProjectionMatrix(proj)
  let pending=0
  const queue=[],cache=[]
  for(const o of models){
   const visible=frustum.intersectsSphere(o.sphere)
   const center=cam.position.distanceTo(o.sphere.center)
   const d=o.box.distanceToPoint(cam.position)
   const radius=o.r,priority=o.d.priority||2
   const beyond=o.d.maxDistance??(priority>=5?30000:priority===4?16000:priority===3?7900:4500)
   const near=o.d.near||clamp(radius*3.64,135,890)
   const medium=o.d.medium||clamp(radius*12.2,584,4650)
   let needed=!visible||d>beyond?-1:d<near*(o.level===2?1.16:1)?2:d<medium*(o.level===1?1.12:1)?1:0
   // Continue to draw already-resident detail while gliding out of a district.
   // The normal range-dependent budget resumes on arrival.
   if(needed>=0&&env.rig?.flying){
    if(needed<2&&o.slots[2])needed=2
    else if(needed===0&&o.slots[1])needed=1
   }
   o.need=needed
   if(needed>=0){
    o.touched=now
    if(!o.slots[needed]&&o.tries<3){
     pending++
     if(o.requested===-1&&now>=o.retry)queue.push([o,needed,center/(priority*radius)])
    }
   }
   let level=needed
   if(level>=0&&!o.slots[level])level=o.slots[1]?1:o.slots[0]?0:o.slots[2]?2:-1
   if(level!==o.level){
    if(o.level>=0)o.slots[o.level].visible=false
    if(level>=0)o.slots[level].visible=true
    o.level=level
   }
   if(level>=0)o.slots[level].userData.canopy?.update()
   if(marks.bytes>maxBytes)for(let i=0;i<3;i++)if(i!==o.level&&o.slots[i]&&!(i===2&&now<o.reserve))cache.push([o,i])
  }
  if(cache.length){
   cache.sort((a,b)=>a[0].touched-b[0].touched||b[1]-a[1])
   for(let [o,i] of cache){
    if(marks.bytes<=maxBytes)break
    let k=o.slots[i];marks.bytes-=k.userData.footprint;free(k);o.slots[i]=null
   }
  }
  queue.sort((a,b)=>a[2]-b[2])
  for(let [o,l] of queue){
   if(marks.active>=(small?4:7))break
   fetchMesh(o,l)
  }
  marks.dirty=false;marks.pending=pending;marks.ready=pending===0
 }
 update()
}
