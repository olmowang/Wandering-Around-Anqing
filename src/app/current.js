import * as T from '../lib/three.js'
import {uniform} from './model.js'
import {clamp} from './geo.js'
// Reflections share one target across both seasons. The oblique near plane cuts
// away the underwater halves of piers. Reproject between refreshes while panning.
function reflection(env,uniforms){
 const {renderer,scene,camera:eye}=env
 const camera=new T.PerspectiveCamera(),up=new T.Vector3(),dir=new T.Vector3(),last=new T.Vector3(1e7,0,0),lastDir=new T.Vector3()
 const vp=uniforms.uProjection.value,plane=new T.Plane(),clip=new T.Vector4(),q=new T.Vector4()
 const bias=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)
 const normal=new T.Vector3(0,1,0),sphere=new T.Sphere(),frustum=new T.Frustum(),proj=new T.Matrix4()
 const mobile=env.portable
 let target,lastTime=-1e4,lastStage=-1,lastAspect=0
 return function(now){
  const y=env.river.level.value,pos=eye.position
  const lose=()=>uniforms.uStrength.value=0
  if(pos.y<=y+.07||pos.y>(mobile?204:342)||pos.z<1800||env.flat)return lose()
  eye.updateMatrixWorld()
  frustum.setFromProjectionMatrix(proj.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse))
  let active=false
  for(let i=0;i<14;i++){
   let x=-3190+i*283,z=3027-.000066*(x+1764)**2
   sphere.center.set(x,y,z+127);sphere.radius=239
   if(frustum.intersectsSphere(sphere)&&pos.distanceToSquared(sphere.center)<(mobile?657:921)**2){active=true;break}
  }
  if(!active)return lose()
  eye.getWorldDirection(dir)
  const moved=pos.distanceToSquared(last)>.006||dir.dot(lastDir)<.999996||Math.abs(lastStage-y)>.024||eye.aspect!==lastAspect
  uniforms.uStrength.value=clamp(1-Math.max(0,pos.y-121)/(mobile?83:216),0,1)
  const interval=moved?(mobile?91:47):(mobile?422:225)
  if(now-lastTime<interval&&target&&pos.distanceToSquared(last)<8**2&&dir.dot(lastDir)>.969&&lastAspect===eye.aspect)return
  const size=mobile?365:664
  const W=Math.round(size*Math.min(1,eye.aspect)),H=Math.round(size/Math.max(1,eye.aspect))
  if(!target){
   target=new T.WebGLRenderTarget(W,H,{format:T.RGBAFormat,type:T.UnsignedByteType,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,depthBuffer:true,stencilBuffer:false})
   uniforms.uMirror.value=target.texture;env.reflection=target
  }else if(target.width!==W||target.height!==H)target.setSize(W,H)
  lastTime=now;lastStage=y;last.copy(pos);lastDir.copy(dir);lastAspect=eye.aspect
  camera.position.copy(pos);camera.position.y=2*y-pos.y
  up.set(0,1,0).applyQuaternion(eye.quaternion);up.y=-up.y;camera.up.copy(up)
  dir.y=-dir.y;camera.lookAt(dir.add(camera.position))
  camera.updateMatrixWorld();camera.layers.mask=eye.layers.mask
  camera.near=.16;camera.far=mobile?740:1250;camera.aspect=eye.aspect;camera.fov=eye.fov
  camera.zoom=eye.zoom*.89;camera.view=eye.view;camera.updateProjectionMatrix()
  vp.copy(bias).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse)
  plane.set(normal,-y+.014).applyMatrix4(camera.matrixWorldInverse)
  clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
  const m=camera.projectionMatrix.elements
  q.set((Math.sign(clip.x)+m[8])/m[0],(Math.sign(clip.y)+m[9])/m[5],-1,(1+m[10])/m[14])
  const dot=clip.dot(q)
  if(dot<1e-4)return lose()
  clip.multiplyScalar(2/dot)
  m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  const rt=renderer.getRenderTarget(),shadow=renderer.shadowMap,auto=shadow.autoUpdate,pending=shadow.needsUpdate
  const omit=[...env.waters,...(env.noMirror||[])].filter(o=>o.visible)
  const fog=scene.fog,prev=fog?.density
  try{
   for(const o of omit)o.visible=false
   shadow.autoUpdate=false;shadow.needsUpdate=false
   if(prev!==undefined)fog.density=Math.max(prev,mobile?.0029:.00195)
   renderer.setRenderTarget(target);renderer.clear();renderer.render(scene,camera)
  }finally{
   for(const o of omit)o.visible=true
   if(prev!==undefined)fog.density=prev
   renderer.setRenderTarget(rt);shadow.autoUpdate=auto;shadow.needsUpdate=pending
  }
 }
}
const common=`
 varying vec3 vRiver;
 uniform mat4 uProjection;
 uniform sampler2D uWaves,uMirror;
 uniform float uSeason,uClock,uStrength,uNight,uDusk;
 uniform vec3 uSkyTint,uSkyEdge;
`
const waves=`
 vec3 incident=cameraPosition-vRiver;
 float distanceToEye=length(incident);
 vec3 observer=normalize(incident);
 // Use the primitive of the downstream bearing. A location-dependent rotation
 // about the city origin made the ripple UV Jacobian collapse along the quay.
 // This mapping is area-preserving everywhere, including at the changes in grade.
 vec2 along=max(vec2(0.),vec2(-2074.-vRiver.x,vRiver.x+1360.));
 vec2 extent=min(along,vec2(920.,596.));
 vec2 grade=vec2(.452/920.,.146/596.)*extent;
 float c=grade.x-grade.y;
 float baseline=3014.-dot(grade,along-.5*extent);
 vec2 xz=vec2(vRiver.x+1517.,vRiver.z-baseline);
 float v=mix(.16,mix(.493,1.124,uSeason),river);
 float t=uClock;
 // Downstream advection plus a pair of crossing wind directions. A distinct
 // wavelength per octave and gradients on all samples suppress moiré at grazing angles.
 vec2 field=xz-vec2(t*v,.0);
 mat2 crossWind=mat2(.843,-.538,.538,.843);
 vec3 swell=texture2D(uWaves,field/vec2(82.1,47.7)-vec2(t*.0064,.001*t)).rgb-.5;
 vec3 roll=texture2D(uWaves,field/vec2(16.37,12.9)+vec2(-.0117*t,.0069*t)+swell.rg*.041).rgb-.5;
 vec3 ripple=texture2D(uWaves,crossWind*field/vec2(7.71,5.64)+vec2(.007*t,-.015*t)+roll.rg*.052).rgb-.5;
 vec3 closeRipple=texture2D(uWaves,field/vec2(2.08,1.48)-vec2(.012*t,.024*t)+ripple.rg*.037).rgb-.5;
 float fade=1.-smoothstep(75.,318.,distanceToEye);
 float longWave=1.-smoothstep(279.,1928.,distanceToEye);
 float scale=mix(.48,.968+uSeason*.311,river);
 vec2 tilt=swell.rg*vec2(.093,.124)+roll.rg*vec2(.125,.153)+ripple.rg*crossWind*.154+closeRipple.rg*(.147*fade);
 tilt=vec2(tilt.x-c*tilt.y,tilt.y)*scale;
 float wave=dot(vec4(swell.b,roll.b,ripple.b,closeRipple.b),vec4(.7,.49,.328,.33*fade));
 float foam=0.;
 if(river>.5&&distanceToEye<209.){
  // Wake circling the tower is advected with the current. Not a fixed ring painted on the bank.
  vec2 rel=vRiver.xz-vec2(-2439.18,2982.77);
  vec2 d=vec2(rel.x+rel.y*.246,rel.y-rel.x*.246)*.97103;
  float r=length(d);
  float detailMask=(1.-smoothstep(94.,204.,distanceToEye))*smoothstep(.73,1.,uSeason);
  float face=(1.-smoothstep(3.286,9.14,r))*(1.-smoothstep(1.,8.,d.x));
  float eddy=abs(d.y)-3.182-.223*max(0.,d.x);
  float trail=smoothstep(0.,3.,d.x)*(1.-smoothstep(3.,35.,d.x))*(1.-smoothstep(.0,2.38+.071*max(d.x,0.),abs(eddy+roll.b)));
  float circle=sin((r-3.21)*13.7-t*3.43+wave*4.);
  tilt+=detailMask*((.021*circle+wave*.114)*normalize(rel+.0001)*face+trail*(.11*roll.rg+.04*ripple.rg));
  float streak=smoothstep(.30,.854,wave+roll.g+.168*circle);
  foam+=detailMask*(face*(.012+.151*streak)+streak*trail*.169);
 }
 vec3 surfaceNormal=normalize(vec3(tilt.x,1.,tilt.y));
 normal=normalize(mat3(viewMatrix)*surfaceNormal);
 vec3 slow=texture2D(uWaves,field/vec2(610.,203.)-vec2(.00041*t,.000211*t)).rgb-.5;
 float stream=slow.b*.25+slow.g*.124+(roll.g*.111+wave*.19)*longWave;
 // In summer the water carries more suspended sediment. Calm backwaters remain green.
 vec3 bed=mix(vec3(.082,.141,.128),vec3(.196,.177,.117),uSeason);
 bed=mix(vec3(.055,.134,.118),bed,river);
 diffuseColor.rgb=bed*max(.51,1.+stream);
 roughnessFactor=.244+.087*(1.-fade)+.089*(1.-longWave);
`
const bounce=`
 float nv=clamp(dot(surfaceNormal,observer),.0,1.);
 vec3 ray=reflect(-observer,surfaceNormal);
 vec3 skyLight=mix(uSkyEdge,uSkyTint,smoothstep(.0,.84,ray.y));
 float fresnel=.068+.825*pow(1.-nv,4.41);
 vec3 bounce=skyLight;
 float reflectAmount=0.;
 if(river>.5&&uStrength>.001){
  vec4 proj=uProjection*vec4(vRiver,1.);
  vec2 q=proj.xy/max(.001,proj.w);
  vec2 viewWave=(mat3(viewMatrix)*(surfaceNormal-vec3(0,1,0))).xy;
  float spread=clamp(1.08-observer.y,.17,1.);
  vec2 uv=q+(viewWave+vec2(tilt.x*.21,tilt.y*.51))*(.147+.31*spread);
  vec2 edge=min(uv,1.-uv);
  reflectAmount=uStrength*.945*smoothstep(.0,.066,min(edge.x,edge.y))*(1.-smoothstep(347.,946.,distanceToEye))*step(.0,proj.w);
  float level=clamp(.92+1.37*spread+.22*wave,.31,2.72);
  vec3 reflected=textureLod(uMirror,clamp(uv,.001,.999),level).rgb;
  bounce=mix(skyLight,reflected,reflectAmount);
 }
 fresnel+=.151*longWave*(1.-fresnel);
 // Soft backscatter carries long-wave bands even when the opposite bank is in the haze.
 float body=.85+wave*.065*longWave;
 vec3 refracted=max(vec3(0.),totalDiffuse*body);
 outgoingLight=mix(refracted,bounce,fresnel)+min(totalSpecular*(.76+.21*fade),vec3(1.58))*smoothstep(.004,.16,nv);
 outgoingLight+=foam*mix(vec3(.932,.931,.869),vec3(.027,.042,.061),uNight);
 outgoingLight+=vec3(.011,.019,.023)*(1.-nv)*(1.-uNight);
`
export function currents(env){
 const tex=new T.TextureLoader().load('assets/currents.webp',()=>env.invalidate?.())
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
 const state=env.waterState={uProjection:{value:new T.Matrix4()},uStrength:{value:0},uClock:{value:0},
 uWaves:{value:tex},uMirror:{value:null},uSeason:env.river.ratio,uNight:uniform(env,'night',0),uDusk:uniform(env,'dusk',0),
 uSkyTint:{value:new T.Color(0x76addb)},uSkyEdge:{value:new T.Color(0xe1ecee)}}
 const reflect=reflection(env,state)
 for(let i=0;i<2;i++){
  const mat=env.waters[i].material
  mat.metalness=0;mat.roughness=.253
  mat.customProgramCacheKey=()=>i?'pond-wave':'river-wave'
  mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,state)
   s.vertexShader='varying vec3 vRiver;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRiver=(modelMatrix*vec4(position,1.)).xyz;')
   s.fragmentShader=common+'\nconst float river='+(i?'0.':'1.')+';\n'+s.fragmentShader
    .replace('#include <normal_fragment_maps>',waves)
    .replace('#include <opaque_fragment>',bounce+'\n#include <opaque_fragment>')
  }
 }
 let tm=0,last=0
 env.updateWater=(now,skip=false)=>{
  if(!env.pauseMotion)tm+=Math.max(0,Math.min(86,now-last))*.001
  last=now;state.uClock.value=tm
  if(!skip)reflect(now)
 }
}
