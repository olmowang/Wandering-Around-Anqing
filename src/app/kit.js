import {pools} from './glow.js'
import * as T from '../lib/three.js'
import {spray} from './planter.js'
import {windowMaterial} from './shop-window.js'
import {uniform} from './model.js'
import {rand} from './geo.js'
import {registerDetails} from './occlusion.js'
// Assemble a neighbourhood into a few shared vertex streams. All distances are metres.
const Y=new T.Vector3(0,1,0),m=new T.Matrix4(),p=new T.Vector3(),v=new T.Vector3(),q=new T.Quaternion(),col=new T.Color()
export const tint=(c,k)=>Math.min(255,Math.round((c>>16)*k))<<16|Math.min(255,Math.round(((c>>8)&255)*k))<<8|Math.min(255,Math.round((c&255)*k))
const geometries={}
function unit(kind){
 if(geometries[kind])return geometries[kind]
 const g=kind==='pot'?new T.CylinderGeometry(.48,.334,1,18):['plant','crown','petals'].includes(kind)?spray(kind):kind==='disc'?new T.CircleGeometry(.5,16):kind==='display'||kind==='screen'?new T.PlaneGeometry(1,1):kind==='beam'?new T.CylinderGeometry(.5,.5,1,7):kind==='orb'?new T.SphereGeometry(.5,8,6):kind==='cone'?new T.CylinderGeometry(.19,.5,1,9):new T.BoxGeometry(1,1,1)
 return geometries[kind]=g
}
export function litMaterial(env,kind){
 const mats=env.kitMaterials??=(new Map())
 if(mats.has(kind))return mats.get(kind)
 if(kind==='display'){const m=windowMaterial(env);mats.set(kind,m);return m}
 if(kind==='leaf'){const mat=new T.MeshStandardMaterial({roughness:.87,vertexColors:true,side:T.DoubleSide});mats.set(kind,mat);return mat}
 if(kind==='fan'){
  const mat=new T.MeshStandardMaterial({roughness:.71})
  mat.customProgramCacheKey=()=>'aq-fan'
  mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 vFan;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFan=uv-.5;')
   s.fragmentShader='varying vec2 vFan;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float h=length(vFan);
    float f=1.-smoothstep(.016,.092,fwidth(h));
    float r=smoothstep(.22,.41,fract(h*16.));
    diffuseColor.rgb*=.64+.22*f*r+.64*step(.45,h)+.38*(1.-step(.108,h));
   `)
  }
  mats.set(kind,mat);return mat
 }
 const lighting=kind==='warm'||kind==='lantern'||kind==='guide'||kind==='cool'||kind==='red'
 const mat=new T.MeshStandardMaterial({roughness:kind==='glaze'?.29:kind==='steel'?.46:.88,metalness:kind==='steel'?.32:.02})
 if(lighting){
  const power={warm:2.3,lantern:1.42,guide:1.7,cool:1.22,red:2.5}[kind]
  mat.customProgramCacheKey=()=>kind+':light'
  mat.onBeforeCompile=s=>{
   s.uniforms.uNight=uniform(env,'night',0)
   s.fragmentShader='uniform float uNight;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*(.05+uNight*${power.toFixed(2)});
   `)
  }
 }else{
  mat.customProgramCacheKey=()=>'street-reflect'
  mat.onBeforeCompile=s=>pools(env,s,.822)
 }
 mats.set(kind,mat);return mat
}
export class Kit{
 constructor(env,name='街区附属设施'){
  this.env=env;this.name=name;this.buckets=new Map();this.count=0;this.id=0
 }
 add(kind,x,y,z,w,h,d,color,angle=0,material='stone',rot=null){
  if(!(w>0&&h>0&&d>0))return
  if(kind==='plant'||kind==='crown'||kind==='petals')material='leaf'
  const key=kind+'-'+material
  if(!this.buckets.has(key))this.buckets.set(key,{kind,material,matrices:[],colors:[],ids:[]})
  const stream=this.buckets.get(key)
  if(rot)m.makeRotationFromQuaternion(rot)
  else m.makeRotationY(-angle)
  m.scale(v.set(w,h,d));m.setPosition(x,y,z)
  stream.matrices.push(...m.elements)
  col.setHex(color);stream.colors.push(col.r,col.g,col.b)
  stream.ids.push(this.id);this.count++
 }
 box(x,y,z,w,h,d,c,a=0,mat){this.add('box',x,y,z,w,h,d,c,a,mat)}
 pole(x,y,z,r,h,c,mat){this.add('beam',x,y,z,r*2,h,r*2,c,0,mat)}
 sphere(x,y,z,w,h,d,c,mat){this.add('orb',x,y,z,w,h,d,c,0,mat)}
 beam(a,b,r,c,mat,kind='beam',depth=r*2){
  p.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const len=p.length()
  if(len<.001)return
  q.setFromUnitVectors(Y,p.normalize())
  this.add(kind,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,r*2,len,depth,c,0,mat,q)
 }
 close(user={},shadows=true){
  const root=new T.Group();root.name=this.name
  for(const {kind,material,matrices,colors,ids} of this.buckets.values()){
   const batch=new T.InstancedMesh(unit(kind),litMaterial(this.env,material),ids.length)
   batch.instanceMatrix.array.set(matrices);batch.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3)
   if(idRange(ids))batch.userData.pickIDs=new Uint32Array(ids)
   Object.assign(batch.userData,user)
   batch.castShadow=shadows&&!['warm','lantern','guide','cool','display'].includes(material)
   batch.receiveShadow=true;batch.computeBoundingSphere();root.add(batch)
   registerDetails(this.env,root,batch)
  }
  this.buckets.clear()
  root.userData.count=this.count;return root
 }
}
function idRange(ids){return ids.some(id=>id>0)}
export function release(o){
 if(!o)return
 o.removeFromParent()
 o.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.userData.ownGeometry)m.geometry?.dispose();if(m.userData.ownMaterial)m.material?.dispose()})
}
export function frontFrame(kit,x,z,angle){
 const co=Math.cos(angle),si=Math.sin(angle)
 const world=(u,h,w=0)=>[x+co*u-si*w,h,z+si*u+co*w]
 const front=(u,h,w,b,t,d,c,mat)=>kit.box(x+co*u-si*w,h,z+si*u+co*w,b,t,d,c,angle,mat)
 const bar=(a,b,r,c,mat,kind='beam',depth)=>kit.beam(world(...a),world(...b),r,c,mat,kind,depth)
 return {world,front,bar,co,si}
}
export function potted(kit,x,y,z,size,seed=1){
 const glaze=[0x93614a,0x595a4e,0x766354,0x7e4834,0x535f59][seed%5|0]
 kit.add('pot',x,y+.199*size,z,.453*size,.402*size,.453*size,glaze)
 kit.add('pot',x,y+.041*size,z,.38*size,.054*size,.38*size,tint(glaze,.76))
 kit.add('pot',x,y+.386*size,z,.506*size,.074*size,.506*size,tint(glaze,1.13))
 kit.pole(x,y+.43*size,z,.198*size,.02*size,0x59422f)
 kit.pole(x,y+.636*size,z,.022*size,.413*size,0x63523b)
 const n=4+Math.floor(rand(55+seed)*4)
 for(let i=0;i<n;i++){
  const a=i*2.4+rand(i+seed)*.4,h=.397+rand(i*7+seed)*.38
  const X=x+Math.cos(a)*.174*size,Z=z+Math.sin(a)*.174*size
  kit.beam([x,y+.471*size,z],[X,y+(.4+h*.51)*size,Z],size*.009,0x705835)
  kit.add('plant',X,y+(.394+h*.594)*size,Z,.472*size,h*size,.41*size,[0x668542,0x42683d,0x7b914b,0x48623a][i%4],a)
  if((i+seed)%3===2)kit.add('petals',X,y+(.453+h*.897)*size,Z,.21*size,.185*size,.18*size,[0xc76654,0xdbab60,0xde8f89][i%3],a)
 }
}
