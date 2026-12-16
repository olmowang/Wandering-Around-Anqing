import {illuminate} from './glow.js'
import * as T from '../lib/three.js'
import {clamp,mix} from './geo.js'
import {uniform} from './model.js'
import {horizon} from './horizon.js'
// All lighting changes share one interpolation, including the water reflection.
// Angles are editorial daylight choices, not a historical sun-position record.
const palettes={
 sun:{top:0x619ed7,mist:0xd3e1e9,air:0x819eb7,sun:0xfff7e9,hemi:0xc9e0ff,base:0xbbb3a9,
   power:3.94,bounce:1.827,glare:.231,dusk:0,night:0,az:[-.823,1.063,.949],fog:.000528,shade:.984},
 dusk:{top:0x4b689f,mist:0xf1b58d,air:0xff9861,sun:0xffbe7f,hemi:0xd3daff,base:0xd79a7e,
   power:3.325,bounce:1.041,glare:1.43,dusk:1,night:.257,az:[-.955,.213,.274],fog:.000619,shade:.946},
 night:{top:0x09162f,mist:0x364960,air:0x975941,sun:0xa2c7ff,hemi:0x91baff,base:0x786f87,
   power:.397,bounce:.343,glare:.022,dusk:0,night:1,az:[.423,.942,.781],fog:.000648,shade:.685}
}
const names=Object.keys(palettes)
for(const b of Object.values(palettes)){
 for(const k of ['top','mist','air','sun','hemi','base'])b[k]=new T.Color(b[k])
 b.az=new T.Vector3(...b.az).normalize()
}
let fogSet=false
function mist(){
 if(fogSet)return
 fogSet=true
 // A clear foreground, a stronger break towards the outskirts, then a
 // low-contrast residual layer for hills through the haze.
 T.ShaderChunk.fog_fragment=T.ShaderChunk.fog_fragment.replace('1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth )',`
    1.-.847*exp(-pow(max(0.,vFogDepth-.18*max(.0,cameraPosition.y-30.))*fogDensity,1.628))
      -.153*exp(-max(.0,vFogDepth)*fogDensity*.275)
 `).replace('fogColor, fogFactor','fogColor, clamp(fogFactor * AQ_MIST_FACTOR,0.,1.)')
 T.ShaderChunk.fog_fragment='#ifndef AQ_MIST_FACTOR\n#define AQ_MIST_FACTOR 1.0\n#endif\n'+T.ShaderChunk.fog_fragment
}
export function daylight(env){
 mist()
 const {renderer,scene,camera}=env,small=env.portable
 const light=env.sun=new T.DirectionalLight(0xffffff),ambient=env.ambient=new T.HemisphereLight()
 // Broad reflected daylight from the eastern sky lifts the white staircases
 // and east-facing walls. Only the solar light projects shadows.
 const bounce=new T.DirectionalLight(0xe0efff,0)
 bounce.position.set(.93,.36,-.179)
 scene.add(ambient,light,light.target,bounce)
 const u=horizon(env),shadow=light.shadow
 const fog=scene.fog=new T.FogExp2(0xd3e1e9,.00048)
 scene.background=new T.Color(0xa0c6e9)
 const cap=renderer.capabilities.maxTextureSize
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 light.castShadow=true
 const texels=Math.min(cap,small?1536:2560)
 shadow.mapSize.set(texels,texels)
 const params=new URLSearchParams(location.search)
 const QA=location.hostname==='127.0.0.1'||location.hostname==='localhost'
 const initial=names.includes(params.get('time'))?params.get('time'):'dusk'
 const values=()=>({sky:new T.Color(),air:new T.Color(),edge:new T.Color(),sun:new T.Color(),h:new T.Color(),b:new T.Color(),dir:new T.Vector3(),fog:0,power:0,env:0,shade:0,glare:0,night:0,dusk:0,dark:0})
 const target=values(),origin=values(),now=values()
 const eveningEast=new T.Color(0xb0acbb)
 const night=uniform(env,'night',0),dusk=uniform(env,'dusk',0)
 const basisX=new T.Vector3(),basisY=new T.Vector3(),Y=new T.Vector3(0,1,0)
 const center=new T.Vector3(),last=new T.Vector3(1e6,0,0),look=new T.Vector3()
 let mode='',start=0,duration=0,busy=false,previous='',settleAt=0,refreshed=0,lastSide=0,yesterday=1
 function blend(t){
  for(const k in now){
   if(typeof now[k]==='number')now[k]=mix(origin[k],target[k],t)
   else now[k].copy(origin[k]).lerp(target[k],t)
  }
  now.dir.normalize();light.color.copy(now.sun);light.intensity=now.power
  ambient.color.copy(now.h);ambient.groundColor.copy(now.b);ambient.intensity=now.env
  shadow.intensity=now.shade
  bounce.intensity=.437*Math.max(0,1.-now.dusk-now.dark)
  u.uSun.value.copy(now.dir);u.uScatter.value.copy(now.air).multiplyScalar(now.glare)
  u.uLight.value.copy(now.sun).multiplyScalar((.94+.72*now.dusk)*(1.-.973*now.dark))
  u.uMist.value.copy(now.edge);u.uTop.value.copy(now.sky)
  u.uTwilight.value=now.dusk;u.uAirNight.value=now.dark
  night.value=now.night;dusk.value=now.dusk
  fog.color.copy(now.edge);scene.background.copy(now.edge)
  if(env.waterState){
   const W=env.waterState
   W.uSkyTint.value.copy(now.sky)
   W.uSkyEdge.value.copy(now.edge).lerp(now.sky,.243)
  }
 }
 function set(key,ms=1100){
  if(!names.includes(key)||mode===key&&ms>0)return
  mode=key
  const b=palettes[key]
  if(b.night>0)illuminate(env)
  for(const k in origin){
   if(typeof origin[k]==='number')origin[k]=now[k]
   else origin[k].copy(now[k])
  }
  target.sky.copy(b.top);target.air.copy(b.air);target.edge.copy(b.mist)
  target.sun.copy(b.sun);target.h.copy(b.hemi);target.b.copy(b.base)
  target.power=b.power;target.env=b.bounce;target.shade=b.shade;target.glare=b.glare
  target.fog=b.fog;target.night=b.night;target.dusk=b.dusk;target.dark=key==='night'?1:0
  target.dir.copy(b.az)
  if(QA&&key==='sun'){
   if(params.has('east'))target.dir.x=Math.abs(target.dir.x)
   if(params.has('bearing'))target.dir.set(+params.get('bearing'),+params.get('height')||.954,.974).normalize()
   if(params.has('overcast')){
    u.uOvercast.value=1;target.sky.setHex(0x99afc1);target.edge.setHex(0xd3d9dc)
    target.env=2.32;target.power=.93;target.glare=.035
   }
  }
  duration=ms;start=performance.now();busy=duration>0
  if(!busy)blend(1)
  settleAt=0;previous='';env.invalidate?.()
  env.lightingChanged?.(mode)
 }
 function update(ts){
  const turning=busy
  if(turning){
   const t=clamp((ts-start)/duration,0,1)
   blend(t*t*(3-2*t));if(t>=1)busy=false
  }
  const cam=camera.position
  const altitude=Math.max(0,cam.y-28)
  fog.density=now.fog/(1.+altitude*.000472)
  const d=env.at.distanceTo(cam)
  camera.getWorldDirection(look)
  // At sunset keep the reflected light downstream cooler than the sun-facing western sky.
  const east=clamp((look.x+.586)*.634,0,1)
  fog.color.copy(now.edge).lerp(eveningEast,now.dusk*east*east*(3-2*east))
  u.uMist.value.copy(fog.color);scene.background.copy(fog.color)
  env.waterState?.uSkyEdge.value.copy(fog.color).lerp(now.sky,.243)
  const visible=altitude<12?Math.min(d,62):Math.min(d,Math.max(70,altitude*3.46))
  const raw=clamp(visible*(camera.fov<51?.78:.948)*clamp(camera.aspect*.739,.94,1.59)+19,42,1810)
  const side=2**(Math.round(Math.log2(raw)*5)*.2)
  center.copy(cam).addScaledVector(look,visible*(altitude>19?.926:.672))
  center.y=clamp(center.y,12,cam.y+89)
  // Quantise the light frame in units of texels so paving and eaves stay still when panning.
  const step=2*side/texels
  basisX.crossVectors(Y,now.dir).normalize();basisY.crossVectors(now.dir,basisX)
  for(const axis of [basisX,basisY]){
   const u=center.dot(axis)
   center.addScaledVector(axis,step*Math.round(u/step)-u)
  }
  const signature=[env.city?.fetched,env.city?.drawn,env.marks?.bytes,env.marks?.active,env.streetRoot?.children.length,env.veg?.root?.children.length,env.streetDetails?.id,env.street?.pending,env.vegetationReady,env.fleet?.boats?.length,env.shadeRevision].join('/')
  const movement=center.distanceToSquared(last)>Math.max(.42,side*.061)**2||side!==lastSide
  const changed=previous!==signature||Math.abs(yesterday-(env.river?.level.value||0))>.05
  if(movement||changed||turning)settleAt=ts+245
  const moving=ts-refreshed>(small?97:48)
  const force=env.frame<4||center.distanceToSquared(last)>(side*.287)**2
  const settle=settleAt>0&&ts>=settleAt
  if(settle)settleAt=0
  if(!(force||turning||moving&&(movement||changed||settle)))return
  last.copy(center);lastSide=side
  previous=signature;refreshed=ts;yesterday=env.river?.level.value||0
  shadow.normalBias=.0097+step*.46
  shadow.bias=-.0000098-.00000047*side
  shadow.radius=small?2.4:2.81
  const radius=246+side*1.79
  light.target.position.copy(center);light.position.copy(center).addScaledVector(now.dir,radius)
  Object.assign(shadow.camera,{near:1,far:radius*2.1+263,left:-side,right:side,top:side,bottom:-side})
  shadow.camera.updateProjectionMatrix()
  renderer.shadowMap.needsUpdate=true
 }
 env.light={set,update,u,get mode(){return mode},get moving(){return busy},state:now}
 set(initial,0)
 return env.light
}
