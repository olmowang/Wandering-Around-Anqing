import {inscription} from './inscription.js'
import {glints} from './glow.js'
import {markingMaterial} from './apron.js'
import {waterfrontProps} from './bank-props.js'
import * as T from '../lib/three.js'
import {binary,json} from './map.js'
import {geometry,cityMaterial,mountRailGlass} from './model.js'
import {Kit,frontFrame,release,tint} from './kit.js'
import {rand} from './geo.js'
const {hypot,abs,cos,sin}=Math
const iron=0x424e52, dark=0x354345, brass=0xac8653, pale=0xe1e3d3
function lamp(K,x,y,z,a,side,kind,j,near){
 const {front,world,bar}=frontFrame(K,x,z,a)
 const tall=kind===2?4.4:kind===1?7.25:8.1,shaft=kind===0?0x879394:dark
 K.pole(x,y+tall/2-.1,z,kind===2?.076:.09,tall+.22,shaft,'steel')
 if(near){
  K.add('cone',x,y+.54,z,.423,1.12,.423,shaft,0,'steel')
  front(0,y+.076,0,.466,.173,.466,iron)
  K.pole(x,y+1.06,z,.116,.085,kind?brass:pale,'steel')
 }
 if(kind===2){
  // Pedestrian shopping street. Warm lanterns with a ribbed cap.
  for(let dir of [-1,1]){
   bar([0,y+3.37,0],[.42*dir,y+3.91,0],.045,shaft,'steel')
   let u=.547*dir
   K.pole(x+u*cos(a),y+4.122,z+u*sin(a),.151,.412,0xffe2a9,'lantern')
   front(u,y+3.898,0,.309,.076,.309,iron)
   front(u,y+4.34,0,.379,.069,.379,iron)
   if(near){
    const [X,Y,Z]=world(u,y+4.42,0)
    K.add('cone',X,Y,Z,.49,.151,.49,iron)
    for(const w of [-.127,.127])front(u+w,y+4.12,0,.024,.42,.024,brass)
   }
  }
  front(0,y+3.865,0,1.395,.087,.114,iron)
  K.sphere(x,y+4.425,z,.154,.27,.154,brass,'steel')
  return
 }
 const reach=kind===1?1.71:2.04
 bar([0,y+tall-.74,0],[0,y+tall+.013,side*reach*.61],.051,shaft,'steel')
 bar([0,y+tall+.013,side*reach*.61],[0,y+tall+.13,side*reach],.053,shaft,'steel')
 front(0,y+tall+.117,side*(reach+.21),.36,.112,.874,shaft,'steel')
 front(0,y+tall+.046,side*(reach+.249),.285,.044,.724,0xfff0c6,'warm')
 if(kind===1){
  bar([0,y+tall-1.285,0],[0,y+tall-1.054,-side*.85],.045,shaft,'steel')
  front(0,y+tall-1.105,-side*.89,.316,.082,.541,shaft)
  front(0,y+tall-1.158,-side*.9,.285,.047,.469,0xffdfa1,'lantern')
  if(near)for(let h of [2.4,4.165,tall-.142])K.pole(x,y+h,z,.104,.074,brass,'steel')
 }
}
export function bench(K,x,y,z,a,back=true){
 const {front}=frontFrame(K,x,z,a)
 for(const u of [-.684,.684]){
  front(u,y+.24,0,.122,.448,.395,0x434b49)
  if(back)front(u,y+.58,-.237,.068,.657,.075,0x3d4b4b)
 }
 for(let i=-2;i<=2;i++)front(0,y+.443,i*.106,1.813,.062,.093,tint(0x9c6748,1+.052*i))
 if(back)for(let i=0;i<3;i++)front(0,y+.64+i*.113,-.23,1.806,.092,.061,tint(0x8b5e44,1+i*.046))
}
function planter(K,x,y,z,a,j){
 const {front,world}=frontFrame(K,x,z,a)
 front(0,y+.279,0,2.3,.443,.816,0xb6afa0)
 front(0,y+.49,0,2.404,.099,.889,0xd3c8ae)
 front(0,y+.547,0,2.197,.035,.703,0x59483b)
 for(let i=0;i<7;i++){
  const [X,Y,Z]=world((i-3)*.315,y+.655+rand(j*77+i)*.075,(i%2-.5)*.207)
  K.add('plant',X,Y,Z,.565,.39+rand(j+i)*.17,.636,tint(0x57723f,.82+rand(j*3-i)*.34),i)
  if((i+j)%3===1)K.add('petals',X,Y+.203,Z,.19,.162,.173,j%2?0xc99477:0xe1c35e)
 }
}
function furniture(env,lights,c,signals){
 const K=new Kit(env,'街灯、座椅和花池'),height=env.streetHeight
 const mobile=env.portable,range=mobile?267:380
 for(let j=0;j<lights.length;j++){
  const [x,z,a,side,k]=lights[j]
  if(abs(c.x-x)>range||abs(c.z-z)>range)continue
  const y=height(x,z)+.145,d=hypot(c.x-x,c.z-z,c.y-y)
  if(d>range)continue
  lamp(K,x,y,z,a,side,k,j,d<130)
  if(k===2&&d<130){
   const X=x+1.81*cos(a)+.49*sin(a)*side,Z=z+1.81*sin(a)-.49*cos(a)*side,Y=height(X,Z)+.113
   if(j%3)bench(K,X,Y,Z,side<0?a+Math.PI:a)
   else planter(K,X,Y,Z,a,j)
   if(j%4===1){
    const {front}=frontFrame(K,x-1.6*cos(a),z-1.6*sin(a),a)
    front(0,y+.47,0,.712,.863,.383,0x465550)
    front(0,y+1.031,0,.78,.072,.457,0x36454a)
    for(let u of [-.172,.172])front(u,y+.531,side*.196,.252,.469,.035,u<0?0x657e7f:0x52765e)
   }
  }
 }
 // Tall ring lamp in the median at Huxin South Road. Placement and height
 // approximate, checked against the view looking west across the junction.
 if(hypot(c.x+926.6,c.z-2967.4,c.y-18)<range){
  const x=-926.58,z=2967.419,y=height(x,z),h=19.72,silver=0xb9bec0
  K.pole(x,y+1.074,z,.226,2.32,0x777f84,'steel')
  K.pole(x,y+h*.5,z,.158,h,silver,'steel')
  for(let j of [2.24,7.371,13.936,h-.228])K.pole(x,y+j,z,.181,.074,0x80878b,'steel')
  const high=y+h
  const pt=(j,r=1.421)=>[x+r*cos(j*Math.PI/8),high-.28,z+r*sin(j*Math.PI/8)]
  for(let j=0;j<16;j++){
   K.beam(pt(j),pt(j+1),.058,silver,'steel')
   if(j%2)continue
   K.beam([x,high-.174,z],pt(j),.053,silver,'steel')
   const [u,v,w]=pt(j,1.025)
   K.box(u,v+.112,w,.477,.181,.312,0x56595b,j*Math.PI/8,'steel')
   K.box(u,v+.008,w,.419,.08,.263,0xfff2d5,j*Math.PI/8,'cool')
  }
 }
 for(const [x,z,a,w,ri] of signals){
  if(abs(c.x-x)>197||abs(c.z-z)>197||hypot(x-c.x,z-c.z,c.y)<1.2)continue
  const y=height(x,z)+.14,{front,bar}=frontFrame(K,x,z,a)
  K.pole(x,y+3.18,z,.088,6.52,0x617179,'steel')
  K.pole(x,y+.44,z,.157,.89,iron)
  const length=Math.min(5.4,w*.58+.43)
  front(0,y+6.29,length*.5,.095,.154,length+.12,0x768487,'steel')
  bar([0,y+5.53,0],[0,y+6.29,1.19],.043,iron,'steel')
  front(0,y+6.24,length-.65,.215,.493,1.464,0x293435)
  const go=Math.abs(Math.sin(a))>.68
  for(let k=0;k<3;k++){
   const pos=length-.19-k*.465,on=go?k===2:k===0
   const [X,Y,Z]=[x+.14*cos(a)-pos*sin(a),y+6.24,z+.14*sin(a)+pos*cos(a)]
   K.sphere(X,Y,Z,.279,.288,.279,on?(go?0x60dbab:0xe25948):0x212d33,on?'guide':'stone')
   front(.155,y+6.487,pos,.357,.041,.353,0x2c3434)
  }
 }
 return K.close()
}
export async function furnishings(env){
 const [{surfaces,quays,elevated,yards},props,bank]=await Promise.all([json('data/street-index.json'),json('data/fixture.json'),json('data/bank-kit.json')])
 const shoreMat=cityMaterial(env,'coast')
 shoreMat.side=T.DoubleSide
 const river=cityMaterial(env,'quay');river.side=T.DoubleSide
 const group=env.streetRoot=new T.Group()
 group.name='地面细节';env.scene.add(group)
 const waterfront=waterfrontProps(env,bank),glow=glints(env,props,bank)
 const mat=markingMaterial(env)
 const tiles=surfaces.concat(quays,elevated,yards).map(([x,z,path,size,range,r])=>({x,z,path,size,range,sphere:new T.Sphere(new T.Vector3(x,20,z),r||1586)}))
 const frustum=new T.Frustum(),view=new T.Matrix4(),last=new T.Vector3(Infinity,0,0),previous=new T.Vector3(1e8,0,0),look=new T.Quaternion()
 const cacheLimit=(env.portable?19:42)*1048576
 let street={pending:0,ready:false,bytes:0,dirty:true},near=null
 env.street=street
 function load(t){
  street.pending++;t.pending=true
  binary('data/map/'+t.path).then(geometry).then(g=>{
   t.bytes=g.index.array.byteLength+Object.values(g.attributes).reduce((n,a)=>n+a.array.byteLength,0)
   street.bytes+=t.bytes;street.dirty=true
   const mesh=t.mesh=new T.Mesh(g,/^[rf]\d/.test(t.path)?river:t.range?shoreMat:mat);mesh.name=g.name
   mesh.receiveShadow=true;mesh.castShadow=!!t.range;mesh.renderOrder=1;mesh.visible=t.used;group.add(mesh)
   for(const p of g.userData.signs||[])mesh.add(inscription(p,env))
   t.glass=mountRailGlass(mesh)
   env.river.link(mesh)
  }).catch(e=>{t.failed=true;console.error('地面细节',t.path,e)})
  .finally(()=>{t.pending=false;street.pending--})
 }
 street.update=()=>{
  const cam=env.camera,p=cam.position
  glow();waterfront(cam,performance.now())
  if(!street.dirty&&p.distanceToSquared(previous)<2&&1-Math.abs(cam.quaternion.dot(look))<.00016)return
  street.dirty=false;previous.copy(p);look.copy(cam.quaternion)
  cam.updateMatrixWorld()
  frustum.setFromProjectionMatrix(view.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  const d=env.grid.height(p.x,p.z)
  if(p.y-d<300&&last.distanceToSquared(p)>(p.y-d>80?72:24)**2){
   release(near)
   near=furniture(env,props.lights,p,props.signals);group.add(near);last.copy(p)
  }else if(p.y-d>360&&near){release(near);near=null;last.set(Infinity,0,0)}
  for(let t of tiles){
   t.used=frustum.intersectsSphere(t.sphere)&&t.sphere.distanceToPoint(p)<(t.range||(env.portable?1500:2360))
   if(t.used)t.last=env.frame
   if(t.used&&!t.mesh&&!t.pending&&!t.failed)load(t)
   if(t.mesh)t.mesh.visible=t.used
  }
  if(street.bytes>cacheLimit){
   for(const t of tiles.filter(t=>!t.used&&t.mesh).sort((a,b)=>a.last-b.last)){
    for(const c of t.mesh.children)if(c.userData.text){c.geometry.dispose();c.material.map.dispose();c.material.dispose()}
    if(t.glass){t.glass.geometry.dispose();t.glass.material.dispose();t.glass=null}
    t.mesh.geometry.dispose();t.mesh.removeFromParent();t.mesh=null
    street.bytes-=t.bytes
    if(street.bytes<=cacheLimit)break
   }
  }
  street.ready=true
 }
 street.update()
}
