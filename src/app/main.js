import {airPose} from './aerial.js'
import {sight} from './occlusion.js'
import {lens} from './film.js'
import {daylight} from './daylight.js'
import {shipping} from './shipping.js'
import {currents} from './current.js'
import {installLandmarks} from './landmarks.js'
import {json} from './map.js'
import {traffic} from './transit.js'
import * as T from '../lib/three.js'
import {furnishings} from './furnish.js'
import {greenery} from './green.js'
import {streetProps} from './detail.js'
import {buildCity,cityData} from './city.js'
import {buildMap} from './map.js'
import {catalogue,compose,composeHome} from './guide.js'
import {Footway} from './paths.js'
import {eye,readPose} from './scope.js'
import {readView,readStep,readTime} from './share.js'
export async function createScene(canvas,context){
const local=location.hostname==='127.0.0.1'||location.hostname==='localhost'
const renderer=new T.WebGLRenderer({canvas,context,antialias:context.getContextAttributes().antialias,powerPreference:'high-performance',preserveDrawingBuffer:false})
const scene=new T.Scene(), camera=new T.PerspectiveCamera(42,innerWidth/innerHeight,.5,51500)
const portable=matchMedia('(pointer:coarse)').matches||innerWidth<700
const limit=Math.min(renderer.capabilities.maxTextureSize,context.getParameter(context.MAX_RENDERBUFFER_SIZE),...context.getParameter(context.MAX_VIEWPORT_DIMS))
const env={renderer,scene,camera,canvas,portable,limit,frame:0,at:new T.Vector3(),started:performance.now()}
if(local)window.viewer=env
renderer.toneMapping=T.NeutralToneMapping
renderer.toneMappingExposure=1.021
function resize(){
 const w=canvas.clientWidth||document.documentElement.clientWidth,h=canvas.clientHeight||document.documentElement.clientHeight
 // Cap multisample targets by area, never by camera velocity. UI is native resolution.
 const budget=portable?1490000:3550000
 const ratio=Math.min(devicePixelRatio,1.65,Math.sqrt(budget/(w*h)),limit/Math.max(w,h))
 renderer.setDrawingBufferSize(w,h,ratio);camera.aspect=w/h;camera.updateProjectionMatrix()
 if(env.city)env.city.dirty=true
 if(env.marks)env.marks.dirty=true
 if(env.street)env.street.dirty=true
 env.screen={w,h};env.onResize?.()
}
addEventListener('resize',resize);resize()
function pose(x,y,z,tx,ty,tz){
 camera.position.set(x,y,z);env.at.set(tx,ty,tz);camera.lookAt(env.at)
 const dist=camera.position.distanceTo(env.at)
 camera.near=Math.max(.15,Math.min(65,dist/380),Math.min(52,(y-225)*.049));if(env.city)env.city.dirty=true;if(env.marks)env.marks.dirty=true;camera.far=Math.min(86000,Math.max(14000,dist*3.5));camera.updateProjectionMatrix()
}
env.pose=pose
const home=composeHome(env.screen.w,env.screen.h)
camera.fov=home.fov;pose(...eye(home),home.x,home.y,home.z)
function render(t){
 if(env.stopped)return
 if(env.suspended||document.hidden){env.pending=true;return}
 env.frame++;env.time=t*.001
 env.input?.(t)
 env.rig?.tick(t)
 env.river?.update(t)
 env.city?.update()
 env.marks?.update()
 env.updateDetails?.()
 env.veg?.update()
 env.street?.update()
 env.traffic?.update()
 env.fleet?.update()
 env.light.update(t);env.updateWater?.(t)
 env.sight.start()
 try{env.draw()}finally{env.sight.end()}
 if(env.frame===2){env.first=performance.now();env.afterMap?.();env.afterMap=null}
 env.overlay?.(t)
 requestAnimationFrame(render)
}
async function init(){
 const request=new URLSearchParams(location.search)
 const [,data,sites,wantsWalk]=await Promise.all([buildMap(env),cityData(),json('data/landmarks.json'),request.has('walk')?json('data/paths.json'):null])
 // A link from the data page should warm the requested street directly.
 // Starting at the home camera would download the whole temple unnecessarily.
 const site=request.has('place')&&catalogue(sites).find(q=>q.id===request.get('place'))
 const walk=wantsWalk?.find(q=>q.id===request.get('walk'))
 const air=!site&&!walk&&request.get('tour')==='air'
 const shared=!site&&!walk&&!air&&!request.has('map')?readView(request.get('view'),env.screen.w/env.screen.h):null
 if(site||walk||air||shared){
  const {w,h}=env.screen
  const step=walk&&readStep(request.get('step'))
  const s=shared||(air?airPose(readTime(request.get('t'))||0,w/h):site?compose(site,w,h):readPose(new Footway(walk).pose(step?.s,step?.side,step?.turn,step?.lift,w/h)))
  if(walk&&!site)s.offset=w<701?-.043:-.024
  env.initial=s;env.shared=!!shared
  camera.fov=s.fov
  if(s.shift||s.offset)camera.setViewOffset(w,h,-w*(s.shift||0),-h*(s.offset||0),w,h)
  pose(...eye(s),s.x,s.y,s.z)
 }
 currents(env);daylight(env);env.draw=lens(env)
 shipping(env).catch(e=>console.error(e))
 installLandmarks(env,sites)
 buildCity(env,data);streetProps(env);env.sight=sight(env)
 furnishings(env).catch(e=>console.error(e))
 traffic(env).catch(e=>console.error(e))
 greenery(env).then(()=>env.vegetationReady=true).catch(e=>console.error(e))
 env.resume=()=>{if(env.pending&&!env.suspended){env.pending=false;requestAnimationFrame(render)}}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)env.resume()})
 requestAnimationFrame(render)
}
await init()
return env
}
