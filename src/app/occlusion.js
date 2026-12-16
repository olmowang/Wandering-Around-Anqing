// World space visibility for the viewer camera. A wall can occlude a box
// only when every ray to that box passes through solid, front-facing wall.
// Nothing here modifies the scene for a reflection, picking or a later frame.
import * as T from '../lib/three.js'
const {hypot,atan2,cos,sin,min,max,ceil,floor,PI}=Math
const count=1024,mask=count-1,step=2*PI/count,cs=new Float64Array(count),sn=new Float64Array(count)
for(let k=0;k<count;k++){cs[k]=cos(k*step);sn[k]=sin(k*step)}
export function indexedBounds(g){
 const b=new T.Box3(),min=b.min,max=b.max
 const indices=g.index.array,p=g.attributes.position.array
 for(let j=0;j<indices.length;j++){
  const k=3*indices[j],x=p[k],y=p[k+1],z=p[k+2]
  if(x<min.x)min.x=x;if(x>max.x)max.x=x
  if(y<min.y)min.y=y;if(y>max.y)max.y=y
  if(z<min.z)min.z=z;if(z>max.z)max.z=z
 }
 if(b.isEmpty())b.setFromCenterAndSize(new T.Vector3(),new T.Vector3())
 g.boundingBox=b.expandByScalar(.01)
 g.boundingSphere=b.getBoundingSphere(new T.Sphere())
}
// The packed mesh keeps one material and its original triangle order. Cache
// bounds for consecutive runs. Restrict a draw to complete visible runs,
// without changing shared vertices or reallocating an index buffer per frame.
// The depth pass uses FrontSide. For large fixed models, omit faces turned
// away from the sun, keeping uncertain, edge-on and very small triangles.
// Append only indices. No new positions, normals, images or download.
const reserved=new WeakMap()
export function extraIndex(g){
 if(g.index.count<139500||g.userData.motion?.length)return
 const original=g.index.array,l=original.length
 const stream=new original.constructor(l+3*Math.ceil(l*.69/3))
 stream.set(original)
 g.setIndex(new T.BufferAttribute(stream,1))
 g.setDrawRange(0,l);reserved.set(g,{l})
}
function projectShadow(g,s,dir,stride){
 if(s.dir?.equals(dir))return s.map
 const {x,y,z}=dir,P=g.attributes.position.array,I=g.index.array
 const n=s.l,map=new Uint32Array(Math.ceil(n/stride)+1)
 let i=0,k=n,r=0
 s.dir=dir.clone();s.map=null
 while(i<n){
  map[r++]=k
  const stop=min(n,i+stride)
  while(i<stop){
   const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3
   const ax=P[b]-P[a],ay=P[b+1]-P[a+1],az=P[b+2]-P[a+2]
   const bx=P[c]-P[a],by=P[c+1]-P[a+1],bz=P[c+2]-P[a+2]
   const det=(ay*bz-az*by)*x+(az*bx-ax*bz)*y+(ax*by-ay*bx)*z
   // Margin for single-precision view and projection near coplanar edges.
   const extent=Math.abs(ax)+Math.abs(ay)+Math.abs(az)+Math.abs(bx)+Math.abs(by)+Math.abs(bz)
   if(det>=-.0019*extent-.00001){
    if(k>=I.length)return null
    I[k++]=I[i];I[k++]=I[i+1];I[k++]=I[i+2]
   }
   i+=3
  }
 }
 map[r]=k
 g.index.clearUpdateRanges()
 g.index.addUpdateRange(n,k-n)
 g.index.needsUpdate=true
 return s.map=map
}
const ranges=new WeakMap()
function rangesOf(g){
 let record=ranges.get(g)
 if(record)return record
 const parts=[],ix=g.index.array,P=g.attributes.position.array
 const size=reserved.get(g)?.l||ix.length,stride=(size>120000?144:126)*3
 for(let start=0;start<size;start+=stride){
  const end=min(start+stride,size)
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
  for(let i=start;i<end;i++){
   const k=ix[i]*3,x=P[k],y=P[k+1],z=P[k+2]
   x0=min(x0,x);x1=max(x1,x)
   y0=min(y0,y);y1=max(y1,y)
   z0=min(z0,z);z1=max(z1,z)
  }
  const box=new T.Box3(new T.Vector3(x0,y0,z0),new T.Vector3(x1,y1,z1)).expandByScalar(.052)
  parts.push({box,start,end})
 }
 record={size,stride,parts,runs:[],casts:[],pairs:[],groups:[],savedGroups:g.groups,material:[null]}
 ranges.set(g,record)
 return record
}
// Each static set of street furnishings uses world-space transforms. Its source
// stays available for picking and the full-quality reference pass. Reuse a
// compact stream containing only consecutive neighbourhoods that can affect
// the viewer or its directional shadow. Never change the order of instances.
export function registerDetails(env,root,batch){
 const n=batch.count,geo=batch.geometry,tri=(geo.index?.count??geo.attributes.position.count)/3
 if(n<18||tri*n<800)return
 if(!geo.boundingSphere)geo.computeBoundingSphere()
 const radius=geo.boundingSphere.radius+geo.boundingSphere.center.length()
 const p=batch.instanceMatrix.array,runs=[]
 for(let first=0,last=0;first<n;first=last){
  let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
  const ax=p[16*first+12],ay=p[16*first+13],az=p[16*first+14]
  for(last=first;last<n&&last<first+18;last++){
   const m=last*16,x=p[m+12],y=p[m+13],z=p[m+14]
   if(last>first&&max(Math.abs(x-ax),Math.abs(y-ay),Math.abs(z-az))>11)break
   const a=p[m]**2+p[m+1]**2+p[m+2]**2
   const b=p[m+4]**2+p[m+5]**2+p[m+6]**2
   const c=p[m+8]**2+p[m+9]**2+p[m+10]**2
   const r=radius*Math.sqrt(max(a,b,c))+.05
   x0=min(x0,x-r);y0=min(y0,y-r);z0=min(z0,z-r)
   x1=max(x1,x+r);y1=max(y1,y+r);z1=max(z1,z+r)
  }
  const box=new T.Box3(new T.Vector3(x0,y0,z0),new T.Vector3(x1,y1,z1))
  runs.push({first,last,box,offset:-1})
 }
 const copy=new T.InstancedMesh(geo,batch.material,n)
 copy.visible=false;copy.castShadow=batch.castShadow;copy.receiveShadow=batch.receiveShadow
 copy.boundingSphere=batch.boundingSphere
 copy.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3)
 copy.instanceMatrix.setUsage(T.DynamicDrawUsage);copy.instanceColor.setUsage(T.DynamicDrawUsage)
 root.add(copy)
 const item={batch,copy,runs,tri,n,shadowCount:0,mainCount:0}
 copy.onBeforeShadow=()=>{copy.count=item.shadowCount}
 copy.onBeforeRender=()=>{copy.count=item.mainCount}
 const set=env.detailBatches??=new Set()
 set.add(item)
 batch.addEventListener('dispose',()=>set.delete(item))
}
export function sight(env){
 const vp=new T.Matrix4(),frustum=new T.Frustum(),skip=[]
 const cam=env.camera,p=cam.position,up=new Float32Array(count),down=new Float32Array(count),far=new Float32Array(count)
 const enabled=!(['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).has('nocull'))
 const stats=env.visibility={walls:0,skipped:0,blocked:0,saved:0}
 // The horizontal bins store a conservative interval of elevation slopes at
 // the furthest end of the intersection, not a single ray to its centre.
 function wall(f){
  const hi=f.top-p.y-.034,lo=p.y-f.bot-.034
  if(hi<.1||lo<.08||f.L<1.8||!f.opaque)return
  const x=f.x-p.x,z=f.z-p.z
  if(max(Math.abs(x),Math.abs(z))>160+f.L/2)return
  const dx=f.L*cos(f.angle),dz=f.L*sin(f.angle)
  const det=x*dz-z*dx
  if(det<f.L*(cam.near+.14))return
  const ax=x-dx*.4997,az=z-dz*.4997,bx=x+dx*.4997,bz=z+dz*.4997
  const start=atan2(az,ax)
  const angle=atan2(det*.9994,ax*bx+az*bz)
  if(angle<step)return
  const begin=ceil(start/step),end=floor((start+angle)/step)
  if(begin>=end)return
  stats.walls++
  let c0=cs[begin&mask]*dz-sn[begin&mask]*dx
  for(let i=begin;i<end;i++){
   const j=i&mask,k=(i+1)&mask,c1=cs[k]*dz-sn[k]*dx
   const d=det/min(c0,c1)+.017
   c0=c1
   if(d<.03||!isFinite(d))continue
   const a=hi/d,b=lo/d
   if(far[j]<d&&min(up[j],down[j])>=min(a,b))continue
   up[j]=a;down[j]=b;far[j]=d
  }
 }
 function behind(box){
  if(!stats.walls)return false
  const a=box.min,b=box.max
  const r=hypot(max(0,a.x-p.x,p.x-b.x),max(0,a.z-p.z,p.z-b.z))
  if(r<6)return false
  const dx=(a.x+b.x)*.5-p.x,dz=(a.z+b.z)*.5-p.z
  const center=atan2(dz,dx)/step
  // Four projected corners bracket the rays to this entire axis-aligned box.
  const angle=(x,z)=>atan2(dx*(z-p.z)-dz*(x-p.x),dx*(x-p.x)+dz*(z-p.z))/step
  const m=angle(a.x,a.z),n=angle(a.x,b.z),o=angle(b.x,a.z),q=angle(b.x,b.z)
  const lo=floor(center+min(m,n,o,q)),hi=ceil(center+max(m,n,o,q))
  const top=max(0,b.y-p.y+.15)/r,bot=max(0,p.y-a.y+.15)/r
  const ok=i=>far[i]+.2<r&&up[i]>top&&down[i]>bot
  if(!ok(lo&mask)||!ok(hi&mask)||!ok(floor(center)&mask))return false
  for(let k=lo+1;k<hi;k++)if(!ok(k&mask))return false
  return true
 }
 const trimmed=[]
 let shadow=null
 // A caster outside the field of view can still put a shadow on a wall
 // in front of the eye. Reuse one index buffer but allow each projection
 // to submit its own runs of triangles. Both lists keep the source order.
 const both=[]
 function forSun(renderer,object,camera,light,g,material,r){
  if(r){r.start=r.sunStart;r.count=r.sunCount}
 }
 function forView(renderer,scene,camera,g,material,r){
  if(r){r.start=r.eyeStart;r.count=r.eyeCount}
 }
 function collect(parts,runs,project,limit,gap){
  let n=0,last
  for(const part of parts){
   if(!project.intersectsBox(part.box)||project===frustum&&behind(part.box))continue
   if(n&&(part.start-last.start-last.count<gap||n>=limit))last.count=part.end-last.start
   else{
    last=runs[n++]??={start:0,count:0,materialIndex:0}
    last.start=part.start;last.count=part.end-part.start
   }
  }
  return n
 }
 function partial(o,lit){
  const g=o.geometry
  if(o.material.polygonOffset||!g.index||g.index.count<6336||g.groups.length||g.drawRange.count!==(reserved.get(g)?.l??Infinity)||Array.isArray(o.material)||o.isInstancedMesh||g.userData.motion?.length)return
  if(lit&&(o.onBeforeRender!==T.Object3D.prototype.onBeforeRender||o.onBeforeShadow!==T.Object3D.prototype.onBeforeShadow))return
  const record=rangesOf(g),{runs,parts,groups,casts,pairs}=record
  // A small invisible gap is less expensive than a new submission.
  const mark=o.userData.landmark,limit=mark?16:max(1,min(7,34-stats.extra))
  const gap=mark?4512:7560
  const primary=collect(parts,runs,frustum,limit,gap)
  let saved=record.size
  for(let i=0;i<primary;i++)saved-=runs[i].count
  if(lit){
   const secondary=collect(parts,casts,shadow,limit,gap)
   saved+=record.size
   for(let i=0;i<secondary;i++)saved-=casts[i].count
   const s=reserved.get(g),stride=record.stride
   const alt=s&&secondary&&!env.light.moving&&o.material.shadowSide===T.FrontSide?projectShadow(g,s,env.light.state.dir,stride):null
   if(alt)g.setDrawRange(0,Infinity)
   if(!alt&&saved<2748)return
   const n=max(primary,secondary)
   pairs.length=n
   for(let i=0;i<n;i++){
    const a=i<primary?runs[i]:null,b=i<secondary?casts[i]:null
    let r=pairs[i]??={materialIndex:0}
    r.start=r.eyeStart=a?a.start:0;r.count=r.eyeCount=a?a.count:0
    if(b&&alt){
     r.sunStart=alt[b.start/stride];r.sunCount=alt[ceil((b.start+b.count)/stride)]-r.sunStart
     saved+=b.count-r.sunCount
    }else{r.sunStart=b?b.start:0;r.sunCount=b?b.count:0}
   }
   if(n){
    record.material[0]=o.material
    o.material=record.material;g.groups=pairs
    o.onBeforeRender=forView;o.onBeforeShadow=forSun
    both.push(o)
   }else g.setDrawRange(0,0)
   stats.extra+=max(0,n-1)
  }else{
   if(saved<1614)return
   if(primary<=1)g.setDrawRange(primary?runs[0].start:0,primary?runs[0].count:0)
   else{
    groups.length=primary
    for(let i=0;i<primary;i++)groups[i]=runs[i]
    record.material[0]=o.material
    o.material=record.material;g.groups=groups
   }
   stats.extra+=max(0,primary-1)
  }
  stats.partial+=saved/3;stats.saved+=saved/3
  trimmed.push(o)
 }
 function clip(o,box,split=false){
  if(!o.visible||!box||box.isEmpty())return
  const lit=shadow&&o.castShadow&&shadow.intersectsBox(box)
  if(lit||frustum.intersectsBox(box)){
   if(lit||!behind(box)){
    if(split)partial(o,lit)
    return
   }
   stats.blocked++
  }
  stats.skipped++
  const g=o.geometry
  stats.saved+=((g.index?.count||g.attributes.position.count)/3)*(o.count||1)
  if(o.children.length&&split){
   // Signs, cables and light sources have their own bounds and lifetimes.
   trimmed.push(o);g.setDrawRange(0,0)
  }else{skip.push(o);o.visible=false}
 }
 const small=[]
 function clipDetails(item){
  const {batch,copy,tri,runs,n}=item
  if(!batch.visible)return
  const sun=shadow&&batch.castShadow&&shadow.intersectsSphere(batch.boundingSphere)
  const eye=frustum.intersectsSphere(batch.boundingSphere)
  if(!eye&&!sun)return
  const a=batch.instanceMatrix.array,b=batch.instanceColor.array
  const c=copy.instanceMatrix.array,d=copy.instanceColor.array
  let end=0,A=0,B=0,first=n,last=0
  for(const run of runs){
   const inEye=eye&&frustum.intersectsBox(run.box)&&!behind(run.box)
   const lit=sun&&shadow.intersectsBox(run.box)
   if(!inEye&&!lit){run.offset=-1;continue}
   const len=run.last-run.first
   if(run.offset!==end){
    run.offset=end
    first=min(first,end);last=end+len
    for(let i=0,l=run.first*16,o=end*16;i<len*16;i++)c[o+i]=a[l+i]
    for(let i=0,l=run.first*3,o=end*3;i<len*3;i++)d[o+i]=b[l+i]
   }
   end+=len
   if(inEye)A=end
   if(lit)B=end
  }
  // Update only when a group crosses the boundary. No upload when stationary.
  if(first<last){
   for(const attr of [copy.instanceMatrix,copy.instanceColor]){
    const stride=attr.itemSize
    // A culled pass may leave a pending update range; keep its union.
    const old=attr.updateRanges[0]
    const start=old?min(old.start,first*stride):first*stride
    const stop=old?max(old.start+old.count,last*stride):last*stride
    attr.clearUpdateRanges();attr.addUpdateRange(start,stop-start);attr.needsUpdate=true
   }
  }
  skip.push(batch);batch.visible=false
  stats.saved+=tri*((sun?n:0)+(eye?n:0)-A-B)
  if(end){
   item.mainCount=A;item.shadowCount=B
   copy.count=end;copy.visible=true;small.push(copy)
  }else stats.skipped++
 }
 function start(){
  if(!enabled)return
  // Shadow refreshes need separate tests in the two frusta.
  // Discarding sun-facing roofs just behind the eye would erase their shadows.
  shadow=null
  if(env.renderer.shadowMap.needsUpdate){
   const sun=env.sun
   sun.updateMatrixWorld();sun.target.updateMatrixWorld()
   sun.shadow.updateMatrices(sun)
   shadow=sun.shadow.getFrustum()
  }
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  stats.skipped=stats.saved=stats.walls=stats.blocked=stats.extra=stats.partial=0
  if(p.y<87){
   up.fill(0);down.fill(0);far.fill(1e7)
   for(const tile of env.city.current||[])if(tile.faces&&tile.edge<183){
    for(const f of tile.faces)wall(f)
   }
  }
  if(env.detailBatches)for(const item of env.detailBatches)clipDetails(item)
  for(const o of env.ground.children)clip(o,o.geometry.boundingBox,true)
  for(const o of env.roadMesh.children)clip(o,o.geometry.boundingBox,true)
  for(const o of env.city.low.children)clip(o,o.boundingBox)
  for(const o of env.city.high.children)clip(o,o.geometry.boundingBox,true)
  for(const o of env.streetRoot?.children||[]){
   if(o.isMesh&&!o.geometry.userData.motion?.length)clip(o,o.geometry.boundingBox,true)
  }
  for(const o of env.marks.root.children){
   if(!o.visible||o.geometry.userData.motion?.length)continue
   clip(o,o.geometry.boundingBox,true)
  }
  for(const o of env.lakes)clip(o,o.geometry.boundingBox)
 }
 function end(){
  for(const copy of small)copy.visible=false
  small.length=0
  for(const o of skip)o.visible=true
  for(const o of trimmed){
   const g=o.geometry
   if(Array.isArray(o.material)){
    o.material=o.material[0];g.groups=ranges.get(g).savedGroups
   }
   g.setDrawRange(0,reserved.get(g)?.l??Infinity)
  }
  for(const o of both){o.onBeforeRender=T.Object3D.prototype.onBeforeRender;o.onBeforeShadow=T.Object3D.prototype.onBeforeShadow}
  skip.length=trimmed.length=both.length=0
 }
 return {start,end}
}
