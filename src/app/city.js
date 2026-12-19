import {streetSigns,showSigns} from './shop-signs.js'
import * as T from '../lib/three.js'
import {binary,json} from './map.js'
import {inscription} from './inscription.js'
import {geometry,cityMaterial,uniform,mountRailGlass} from './model.js'
import {rand,clamp} from './geo.js'
export function envelope(B,id){
 const k=(id-1)*24,g=(o)=>B.getUint16(k+o,true),s=(o)=>B.getInt16(k+o,true)
 return {id,x:s(0)*.5,z:s(2)*.5,w:g(4)*.05,d:g(6)*.05,a:s(8)*.0001,y:g(10)*.1,h:g(12)*.1,type:B.getUint8(k+14),seed:B.getUint8(k+15),wall:B.getUint32(k+16,false)>>>8,levels:B.getUint8(k+19),roof:B.getUint32(k+20,false)>>>8,street:B.getUint8(k+23)}
}
function skyline(env,city){
 const groups=new Map(),mat=new T.MeshStandardMaterial({roughness:.87})
 mat.onBeforeCompile=s=>{
  s.uniforms.uNight=uniform(env,'night',0)
  const shared='varying float isRoof;varying vec4 vShell;\n'
  s.vertexShader=shared+'attribute vec3 roofColor;attribute vec4 stories;\n'+s.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
   isRoof=normal.y>.5?1.:0.;
   if(isRoof>.5)vColor.rgb=roofColor;
   float span=abs(normal.x)>.5?(position.z+.5)*stories.z:(position.x+.5)*stories.y;
   vShell=vec4(span,(position.y+.5)*stories.x,stories.w,stories.x);
  `)
  s.fragmentShader=shared+'uniform float uNight;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 footprint=abs(fwidth(vShell.xy));
    float range=length(vViewPosition);
    float regularity=1.-smoothstep(.413,1.487,max(footprint.x,footprint.y));
    float amount=(1.-isRoof)*(1.-smoothstep(1558.,3497.,range))*regularity;
    vec3 silhouetteGlow=vec3(.0);
    if(amount>0.){
     vec2 dim=clamp(footprint*.47,.001,.43);
     vec2 halfSize=vec2(.309,.27);
     float e=mod(vShell.z,5.);
     if(e==1.&&vShell.w>4.)halfSize.x=.37;
     if(e==3.)halfSize.y=.34;
     vec2 gap=abs(fract(vShell.xy)-vec2(.5,.536));
     vec2 mask=1.-smoothstep(halfSize-dim,halfSize+dim,gap);
     float pane=mask.x*mask.y;
     float base=pane-.321;
     float ledge=(1.-smoothstep(.0,.044+dim.y,abs(fract(vShell.y)-.129)));
     diffuseColor.rgb*=1.-amount*(base*.607+ledge*.116);
     diffuseColor.rgb*=.806+.194*smoothstep(-.11,1.67,vShell.y);
     if(uNight>.002){
      vec2 cell=floor(vShell.xy);
      vec3 p=fract((cell.xyx+vShell.z)*vec3(.1773,.1023,.1317));
      p+=dot(p,p.yzx+13.776);
      float light=fract((p.x+p.z)*p.y);
      silhouetteGlow=step(.806,light)*pane*mix(vec3(.352,.184,.062),vec3(.263,.317,.362),step(.937,light))*amount;
     }
    }
  `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   totalEmissiveRadiance+=(vec3(.036,.026,.018)*(1.-amount)+silhouetteGlow)*uNight*(1.-isRoof);
  `)
 }
 const group=city.low=new T.Group();group.name='城市远景';group.renderOrder=-11;env.scene.add(group)
 for(const t of city.tiles){
  let key=t.fine?'core-'+t.i:'outer-'+Math.round(t.x/2850)+','+Math.round(t.z/2850)
  if(!groups.has(key))groups.set(key,{tiles:[],count:0})
  let part=groups.get(key);t.offset=part.count;part.count+=t.n;part.tiles.push(t)
 }
 const color=new T.Color(),mat4=new T.Matrix4(),scale=new T.Vector3(),R=city.base
 for(const {tiles,count} of groups.values()){
  const geo=new T.BoxGeometry(1,1,1)
  geo.setDrawRange(0,36)
  const o=new T.InstancedMesh(geo,mat,count)
  const ids=new Uint32Array(count),roofs=new Float32Array(count*3),levels=new Uint8Array(count*4)
  o.userData.envelopes=ids;o.receiveShadow=false
  geo.setAttribute('roofColor',new T.InstancedBufferAttribute(roofs,3))
  geo.setAttribute('stories',new T.InstancedBufferAttribute(levels,4))
  for(const t of tiles){
   t.o=o
   for(let j=0;j<t.n;j++){
    const id=t.first+j+1,b=envelope(R,id),k=t.offset+j
    mat4.makeRotationY(-b.a).scale(scale.set(b.w*.959,b.h+1.3,b.d*.948))
    mat4.setPosition(b.x,b.y+b.h*.5-.65,b.z);o.setMatrixAt(k,mat4)
    color.setHex(b.wall).multiplyScalar(b.type===5?.62:b.type===4?.69:.79);o.setColorAt(k,color)
    color.setHex(b.roof).toArray(roofs,k*3);ids[k]=id
    const pitch=b.type===6?5.7:b.type===5?2.74:3.382
    levels[k*4]=b.levels||Math.max(1,Math.round(b.h/3.25))
    levels[k*4+1]=clamp(Math.round(b.w/pitch),1,255)
    levels[k*4+2]=clamp(Math.round(b.d/pitch),1,255)
    levels[k*4+3]=b.seed
   }
  }
  o.computeBoundingSphere();o.computeBoundingBox()
  o.instanceMatrix.setUsage(T.DynamicDrawUsage)
  o.userData.original=o.instanceMatrix.array.slice()
  group.add(o)
 }
 function toggle(tile,visible){
  if(tile.fine&&!tile.partial){tile.o.visible=visible;return}
  if(tile.partial){
   const o=tile.o,m=o.instanceMatrix
   for(const j of tile.partial){
    const k=(tile.offset+j)*16
    if(visible)m.array.set(o.userData.original.subarray(k,k+16),k)
    else m.array.fill(0,k,k+16)
    m.addUpdateRange(k,16)
   }
   m.needsUpdate=true
   return
  }
  const o=tile.o,m=o.instanceMatrix,k=tile.offset*16,n=tile.n*16
  if(visible)m.array.set(o.userData.original.subarray(k,k+n),k)
  else m.array.fill(0,k,k+n)
  m.addUpdateRange(k,n);m.needsUpdate=true
 }
 city.toggle=toggle
}
export async function cityData(){return Promise.all([binary('data/skyline.bin'),json('data/blocks.json')])}
export function buildCity(env,[buffer,items]){
 const pick=env.structureMat=cityMaterial(env)
 const city=env.city={base:new DataView(buffer),tiles:items.map(([x,z,first,n,size,fine,mixed],i)=>{
  const [cx,cy,cz,r,partial]=mixed??[x,40,z,fine?323:1330,null]
  return {x:cx,z:cz,first,n,size,fine,i,partial,
   center:new T.Vector3(cx,mixed?cy:27,cz),bounds:new T.Sphere(new T.Vector3(cx,cy,cz),r),used:0,
   loaded:false,visible:false,error:0}
 }),active:0,queue:[],high:new T.Group(),ready:false,drawn:0,last:-1,issues:[],fetched:0}
 city.high.name='普通建筑';city.high.renderOrder=-12;env.scene.add(city.high)
 skyline(env,city)
 const frustum=new T.Frustum(),vp=new T.Matrix4(),lastCam=new T.Vector3(1e7,0,0),lastDir=new T.Quaternion(),forward=new T.Vector3()
 const phone=env.portable,cap=phone?41:93
 const createLabel=row=>inscription(row,env)
 let lastFov=0
 const load=t=>{
  t.pending=true;city.active++
  binary('data/block/'+t.i+'.glb').then(geometry).then(g=>{
   const m=t.model=new T.Mesh(g,pick)
   mountRailGlass(m)
   t.signs=streetSigns(g.userData.signs)
   m.userData.building=true;m.name=g.name;m.receiveShadow=true
   m.castShadow=true;m.visible=false
   city.high.add(m);t.loaded=true;city.fetched+=t.size
   city.dirty=true
  }).catch(e=>{t.error++;city.issues.push(String(e));console.error('街区',t.i,e)}).finally(()=>{
   t.pending=false;city.active--;request()
  })
 }
 function request(){
  while(city.queue.length&&city.active<(phone?4:7)){
   const t=city.queue.shift()
   if(!t.pending&&!t.loaded&&t.error<2)load(t)
  }
  city.ready=!city.queue.length&&!city.active
 }
 city.approach=(x,y,z)=>{
  if(y>330)return
  const nearby=city.tiles.filter(q=>q.fine&&!q.loaded&&!q.pending&&q.error<2)
    .map(q=>[q,Math.hypot(x-q.x,z-q.z)]).sort((a,b)=>a[1]-b[1])
  for(const [tile,d] of nearby.slice(0,3)){
   if(d>354||city.active>=(phone?4:7))break
   tile.used=performance.now();load(tile)
  }
 }
 city.update=(force=false)=>{
  const c=env.camera,cam=c.position,now=performance.now()
  if(!force&&!city.dirty){
   if(now-city.last<65)return
   if(cam.distanceToSquared(lastCam)<4&&1-Math.abs(c.quaternion.dot(lastDir))<.00001&&Math.abs(c.fov-lastFov)<.3)return
  }
  city.last=now;city.dirty=false;lastFov=c.fov
  const labelScale=Math.min(2.2,Math.max(.83,Math.tan(Math.PI/6)/Math.tan(c.fov*Math.PI/360)))
  lastCam.copy(cam);lastDir.copy(c.quaternion)
  c.updateMatrixWorld();frustum.setFromProjectionMatrix(vp.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse))
  c.getWorldDirection(forward)
  const act=[],rest=[],queue=city.queue;queue.length=0
  const radius=phone?1490:2190
  for(const t of city.tiles){
   const dx=t.x-cam.x,dz=t.z-cam.z,dist=Math.hypot(dx,dz,cam.y-22),edge=Math.hypot(Math.max(0,Math.abs(dx)-180),Math.max(0,Math.abs(dz)-180),Math.max(0,cam.y-50))
   t.dist=dist;t.edge=edge;t.priority=edge+dist*.19+Math.hypot(t.x-env.at.x,t.z-env.at.z)*.13
   const view=frustum.intersectsSphere(t.bounds)
   const need=t.fine&&view&&edge<radius+(t.visible?255:0)
   t.view=view
   if(need){
    t.used=now
    if(!t.loaded&&!t.pending&&t.error<2)queue.push(t)
   }
   const show=t.loaded&&need
   if(t.visible!==show){
    city.toggle(t,!show);t.visible=show;t.model.visible=show
   }
   if(t.loaded&&t.signs?.length)showSigns(t.signs,t.model,cam,show,createLabel,labelScale)
   if(show){t.model.castShadow=t.edge<1000;act.push(t)}
   else if(t.loaded)rest.push(t)
  }
  if(act.length+rest.length>cap){
   rest.sort((a,b)=>b.used-a.used)
   for(const t of rest.slice(Math.max(0,cap-act.length))){
    for(const c of t.model.children){c.geometry.dispose();c.material.map?.dispose();c.material.dispose()}
    t.model.geometry.dispose();city.high.remove(t.model);t.model=null;t.signs=null;t.faces=null;t.loaded=false
   }
  }
  city.drawn=act.length;city.current=act;queue.sort((a,b)=>a.priority-b.priority)
  request()
 }
 city.lookup=async id=>{
  const all=await (city.detailPromise??=json('data/units.json'));return all[id-1]
 }
 city.envelope=id=>envelope(city.base,id)
 city.update(true)
 return city
}
