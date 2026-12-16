import * as T from '../lib/three.js'
import {geometry,cityMaterial,uniform} from './model.js'
import {binary,json} from './map.js'
import {mix,clamp} from './geo.js'
const {min,max,floor,atan2,hypot,PI}=Math
// Cargo and work boats are illustrative, with one-way lanes separated across the
// local width of the mapped river. Distances are in metres, time in seconds.
export function channel(rows,x,s){
 const k=(x-rows[0][0])/150,j=clamp(floor(k),1,rows.length-3),t=k-j
 const z=i=>mix(rows[i][1],rows[i][2],s)
 const a=z(j-1),b=z(j),c=z(j+1),d=z(j+2)
 return b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a)))
}
const paths=[
 [-3.35,.153,[[-5163,1,.772],[-2631,0,.844],[-1127,1,.862],[719,2,.913],[2394,0,1.097],[5470,2,.978]]],
 [-4.47,.269,[[-4693,2,.817],[-3251,0,.915],[-1767,2,.992],[-571,0,.87],[1018,1,.838],[3210,2,1.27],[5140,2,.985]]],
 [4.84,.486,[[-5904,0,.882],[-3850,2,.92],[-2677,1,1.032],[-1143,2,1.104],[50,0,.923],[1730,0,.945],[4312,1,.821],[5280,2,.823]]],
 [5.28,.638,[[-5834,1,.768],[-3651,2,.911],[-2154,0,1.15],[-464,2,.929],[1379,0,1.1],[4114,2,.94],[5293,0,.86]]],
 [4.57,.797,[[-4950,1,.953],[-3720,0,.987],[-2816,2,1.04],[-1262,2,1.156],[530,1,.827],[1818,0,1.17],[4517,1,.882]]]
]
function wake(env,l,b){
 const a=l*.5
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  uniforms:{uTime:env.waterState.uClock,uMap:env.waterState.uWaves,uNight:uniform(env,'night',0),uDusk:uniform(env,'dusk',0),uSize:{value:new T.Vector2(l,b)}},
  vertexShader:`varying vec2 vP;varying float vRange;void main(){
   vP=position.xz;
   vec4 eye=modelViewMatrix*vec4(position,1.);
   vRange=length(eye.xyz);gl_Position=projectionMatrix*eye;
  }`,
  fragmentShader:`varying vec2 vP;varying float vRange;
  uniform sampler2D uMap;uniform float uTime,uNight,uDusk;uniform vec2 uSize;
  void main(){
   float x=uSize.x*.5-vP.x;float y=abs(vP.y);
   vec2 noise=texture2D(uMap,(vP+vec2(uTime*2.78,.07*uTime))/vec2(13.7,7.2)).rg-.5;
   vec2 spray=texture2D(uMap,vP*.31+vec2(uTime*.432,-.431*uTime)).rg-.5;
   float ripple=texture2D(uMap,vP/vec2(55.6,25.7)+vec2(uTime*.047,.0)).b-.5;
   float jitter=noise.r*1.628+spray.r*.62+1.83*ripple;
   float bow=(1.-smoothstep(.058,.17,abs(x/uSize.x-.126)))*.39;
   float trail=max(0.,x-uSize.x);
   float edge=abs(y-(uSize.y*.53+.219*(x-9.))+jitter*(1.+.018*x));
   float side=1.-smoothstep(.05,1.4+.046*x,edge);
   side*=.171+.28*(1.-smoothstep(10.,36.,x));
   float breakLine=1.-smoothstep(.0,1.11+trail*.165,abs(y-uSize.y*.449+jitter*.571-.139*trail));
   breakLine*=.27+bow;
   float churn=(1.-smoothstep(.3,uSize.y*.472+trail*.105,y+jitter))*smoothstep(.02,4.,trail);
   churn*=.43-.26*smoothstep(3.,34.,trail);
   float alpha=(side+churn+breakLine)*smoothstep(-1.,10.,x)*(1.-smoothstep(66.,150.,trail));
   float grain=clamp(.605+spray.g*.808+noise.g*1.11+ripple*.644,.14,1.19);
   alpha*=grain*(1.-smoothstep(1370.,2640.,vRange));
   vec3 col=mix(vec3(.683,.729,.703),vec3(.772,.548,.351),uDusk);
   gl_FragColor=vec4(mix(col,vec3(.067,.088,.118),uNight),clamp(alpha,0.,.73));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`})
 const g=new T.PlaneGeometry(l+153,139,1,1)
 g.rotateX(-PI*.5);g.translate(-76.5,.052,0)
 return [g,mat]
}
export async function shipping(env){
 const [rows,...list]=await Promise.all([json('data/channel.json'),...['freight','lighter','bulk'].map(id=>binary('data/map/'+id+'.glb').then(geometry))])
 const boats=[],group=new T.Group(),waves=new T.Group()
 const mat=cityMaterial(env,'freight');mat.side=T.DoubleSide
 const kits=list.map(g=>wake(env,...g.userData.size))
 group.name='长江 · 过往江船';waves.name='船迹'
 env.scene.add(group,waves);(env.noMirror??=[]).push(waves)
 for(let [pace,lane,fleet] of paths)for(let [x,k,s] of fleet){
  const hull=new T.Mesh(list[k],mat),wake=new T.Mesh(...kits[k])
  hull.scale.setScalar(s);hull.name=k===1?'工作船':'货船'
  hull.userData.freight=true;hull.castShadow=true;hull.receiveShadow=true
  wake.scale.setScalar(s);wake.renderOrder=7
  group.add(hull);waves.add(wake)
  boats.push({hull,wake,x,lane,pace})
 }
 const box=new T.Sphere(new T.Vector3(),115),check=new T.Frustum(),pv=new T.Matrix4()
 let prev=0,clock=0
 function update(){
  const t=env.waterState.uClock.value
  clock+=clamp(t-prev,0,.121);prev=t
  const cam=env.camera,level=env.river.level.value
  check.setFromProjectionMatrix(pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  for(let b of boats){
   const {hull,wake,x,lane,pace}=b
   const u=((x+clock*pace+19800)%13200)-6600
   const z=channel(rows,u,lane)
   const yaw=-atan2(channel(rows,u+42,lane)-channel(rows,u-42,lane),84)+(pace<0?PI:0)
   box.center.set(u,level,z)
   const reach=cam.position.distanceToSquared(box.center)
   hull.visible=reach<4100**2&&check.intersectsSphere(box)
   wake.visible=hull.visible&&reach<2620**2
   if(!hull.visible)continue
   hull.position.copy(box.center);wake.position.copy(box.center)
   hull.rotation.y=wake.rotation.y=yaw
   hull.rotation.z=.0018*Math.sin(.925*t+x*.023)
   hull.rotation.x=.0043*Math.sin(1.39*t+z*.193)
   hull.position.y+=.045*Math.sin(1.13*t+u*.031)
  }
 }
 env.fleet={boats,update};update()
}
