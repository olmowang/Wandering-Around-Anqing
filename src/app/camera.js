import {clamp,mix} from './geo.js'
import {blend,eye,readPose,deg,smooth,turn} from './scope.js'
import {compose,composeHome} from './guide.js'
const {PI,cos,sin,tan,hypot,abs,min,max,atan2,exp}=Math
const near=(a,b)=>Math.max(abs(a.x-b.x),abs(a.z-b.z),abs(a.y-b.y),abs(a.r-b.r),abs(turn(a.yaw,b.yaw))*40,abs(a.pitch-b.pitch)*40,abs(a.fov-b.fov),abs(a.offset-b.offset)*3,abs((a.shift||0)-(b.shift||0))*5)<.001
const motion='(prefers-reduced-motion: reduce)'
export function makeRig(env,scope){
 const {camera}=env,reduce=matchMedia(motion)
 let state=env.initial||composeHome(env.screen.w,env.screen.h),goal={...state}
 let target='home',flight=null,walker=null,previous=performance.now(),active=false,stale=true
 let travelHold=0,turnHold=0,optics=null,centered=false
 const rig={scope,get state(){return state},get goal(){return goal},get walker(){return walker},get flying(){return !!flight},get moving(){return active},get target(){return target},get closeUp(){return optics?.id},go,home,walk,endWalk,jump,orbit,pan,rotateNorth,zoom,tick,shift,follow,hold,changeSpeed,find,resize,stop,center,track}
 const H=(x,z)=>env.streetHeight(x,z)
 function apply(s){
  const [x,y,z]=eye(s),{w,h}=env.screen
  camera.fov=s.fov
  if(abs(s.offset)>.00002||s.shift)camera.setViewOffset(w,h,-w*(s.shift||0),-h*s.offset,w,h)
  else if(camera.view?.enabled)camera.clearViewOffset()
  camera.position.set(x,y,z);env.at.set(s.x,s.y,s.z)
  camera.lookAt(env.at)
  // Preserve depth separation between close roof layers in high aerial views.
  camera.near=max(clamp(s.r/612,.134,2.8),clamp((y-225)*.049,0,52));camera.far=14640
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  env.invalidate?.()
 }
 function safe(s){
  const [x,z,edge]=scope.clamp(s.x,s.z)
  s.x=x;s.z=z
  const outside=smooth(clamp((edge+75)/144,0,1))
  // The fine meshes stop at the old city edge. Keep a little distance from
  // the edge blocks and raise the horizon as the camera backs away.
  const minRange=mix(6.8,82,outside*outside)
  s.r=clamp(s.r,minRange,2220)
  const ground=H(x,z)
  s.y=clamp(s.y,max(7.8,ground-.8),max(ground+76,95))
  const rise=9.6+outside*9.6+smooth(clamp((s.r-90)/1070,0,1))*23.8
  s.pitch=clamp(s.pitch,rise*deg,86.7*deg)
  const scale=1+max(0,s.r-32)/1950
  for(let j=0;j<5;j++){
   const [u,h,v]=eye(s),out=scope.test(u,v)
   if(out.distance<=min(448,84+max(0,h-33)*.388))break
   const maxSide=max(0,s.r*cos(s.pitch)-(out.distance-min(448,84+max(0,h-33)*.388))*scale)
   s.pitch=min(88.2*deg,max(s.pitch+2*deg,Math.acos(clamp(maxSide/s.r,0,1))))
  }
  const [u,h,v]=eye(s)
  const floor=max(H(u,v)+2.9,scope.clearance(u,v),env.river.level.value+1.65)
  if(h<floor){
   const side=s.r*cos(s.pitch)
   s.pitch=min(87.3*deg,atan2(floor-s.y,side))
   s.r=hypot(floor-s.y,side)
  }
  s.fov=clamp(s.fov,18,81)
  s.offset=0;s.shift=0
  return s
 }
 // A shared view keeps its exact eye, including measured street positions.
 // Only an address that points underground or outside the city is corrected.
 function adopt(s){
  const [x,z]=scope.clamp(s.x,s.z),p={...s,x,z},[u,h,v]=eye(p)
  return h<max(H(u,v)+1.2,env.river.level.value+.9)||scope.test(u,v).distance>470?safe(p):p
 }
 function lift(s){
  const [u,h,v]=eye(s)
  // A small collision margin is applied during interpolation as well. The
  // endpoints of authored street views have their own measured free space.
  const floor=max(scope.roof(u,v,.34)+1.36,H(u,v)+1.72,env.river.level.value+.95)
  if(h>=floor)return s
  const side=s.r*cos(s.pitch)
  return {...s,pitch:atan2(floor-s.y,side),r:hypot(floor-s.y,side)}
 }
 function animate(next,ms,arc=true){
  optics=null
  goal={...next};active=true
  const a=eye(state),b=eye(next),dist=hypot(b[0]-a[0],b[2]-a[2])
  let peak=arc?clamp(dist*.287,0,525):0
  if(arc&&dist>9){
   for(let i=1;i<43;i++){
    const t=i/43,x=mix(a[0],b[0],t),z=mix(a[2],b[2],t)
    const base=mix(a[1],b[1],t),rise=max(H(x,z),scope.roof(x,z,1.5))+5.4-base
    // Move upward before passing a high neighbouring eave.
    peak=max(peak,min(178,rise/(.33+2.72*t*(1-t))))
   }
  }
  const duration=reduce.matches?0:(ms??clamp(866+dist*.438,883,2100))
  if(!duration){flight=null;state={...next};apply(state);return}
  flight={start:performance.now(),from:{...state},to:next,ms:duration,a,b,peak,arc}
  if(dist>92&&duration>350){
   env.marks?.approach(target?.id,...b,flight.start+duration+170)
   env.city?.approach(...b)
  }
  env.invalidate?.()
 }
 function move(t){
  const {from,to,a,b,peak,arc}=flight
  if(t>=1){flight=null;if(env.marks)env.marks.dirty=true;return {...to}}
  const perspective=smooth(t)
  if(!arc||peak<.1)return lift(blend(from,to,perspective))
  const u=smooth(clamp((t-.125)/.75,0,1)),v=Math.sin(PI*t)**2
  const p=blend(from,to,perspective)
  const x=mix(a[0],b[0],u),z=mix(a[2],b[2],u)
  let y=mix(a[1],b[1],perspective)+peak*(1-(1-v)**2.26)
  // Look down as the flight gains altitude. This keeps the eye on the
  // route through a 180 degree heading change instead of spinning the map.
  const run=mix(from.r*cos(from.pitch),to.r*cos(to.pitch),perspective)
  const side=max(.2,run*(1-.57*v)+.26*peak*v)
  p.x=x+side*sin(p.yaw);p.z=z-side*cos(p.yaw)
  p.y=mix(p.y,H(x,z)+8,v*.63)
  p.pitch=atan2(y-p.y,side);p.r=hypot(y-p.y,side)
  p.fov=mix(p.fov,47,v*.68)
  if(t>.105&&t<.895)return lift(p)
  return p
 }
 function center(){
  // A card is allowed to displace the composition only while it is visible.
  if(!target||target==='home'||walker)return
  centered=true
  goal.shift=0;goal.offset=0
  if(flight){flight.to.shift=0;flight.to.offset=0}
  else if(reduce.matches){state={...goal};apply(state)}
  active=true;env.invalidate?.()
 }
 function stop(){
  optics=null
  if(flight){flight=null;goal={...state}}
  target=null
 }
 function leave(){walker=null;travelHold=0;turnHold=0}
 function go(place,ms,centeredView=false){
  leave();target=place;centered=centeredView
  const p=compose(place,env.screen.w,env.screen.h)
  if(centeredView){p.shift=0;p.offset=0}
  animate(p,ms)
 }
 function track(p,enter=false){
  if(enter){leave();target=null;animate(p);return}
  target=null;optics=null;flight=null;walker=null
  state=goal=p;stale=true;active=true
 }
 function home(ms){
  leave();target='home'
  animate(composeHome(env.screen.w,env.screen.h),ms)
 }
 function jump(x,z,r=255,yaw=state.yaw,pitch=53*deg,ms){
  leave();target=null
  ;[x,z]=scope.clamp(x,z)
  const base=H(x,z)
  const p=safe({x,z,r,y:Math.max(base+1.1,env.river.level.value+.15),yaw,pitch,fov:46.7,offset:0})
  animate(p,ms,true)
 }
 function walk(path,at=path.at,ms,step){
  target=null;walker={path,s:clamp(at,0,path.length),turn:step?.turn??path.heading*deg,lift:step?.lift??path.tilt*deg,side:0,speed:1.65,auto:false}
  if(step)walker.side=clamp(step.side,-path.delta,path.edge(walker.s))
  travelHold=0;turnHold=0
  animate(footPose(),ms)
 }
 function endWalk(ms){
  if(!walker)return
  const [x,,z,head]=walker.path.frame(walker.s)
  jump(x,z,126,head,47*deg,ms)
 }
 function footPose(){
  const w=walker,{path}=w
  const p=path.pose(w.s,w.side,w.turn,w.lift,env.screen.w/env.screen.h)
  const s=readPose(p)
  s.offset=env.screen.w<701?-.043:-.024
  return s
 }
 function shift(v,side=0,snap=false){
  if(!walker)return
  stop()
  const w=walker
  w.lookout=null
  // Leave an alcove through its mouth before continuing along the wall.
  if(!snap&&v&&w.side>w.path.delta+.002){
   const back=min(abs(v),w.side-w.path.delta)
   if(w.returnView){
    const q=smooth(clamp(1.-(w.side-back-w.path.delta)/w.returnView.d,0,1))
    w.turn=w.returnView.turn+turn(w.returnView.turn,w.path.heading*deg)*q
    w.lift=mix(w.returnView.lift,w.path.tilt*deg,q)
   }
   w.side-=back;v-=Math.sign(v)*back
  }
  if(!snap&&w.returnView&&w.side<=w.path.delta+.002){
   w.turn=w.path.heading*deg;w.lift=w.path.tilt*deg
  }
  if(snap){w.side=0;w.returnView=null}
  if(w.side<=w.path.delta+.002)w.returnView=null
  w.s=clamp(snap?v:w.s+v,0,w.path.length)
  w.side=clamp(w.side+side,-w.path.delta,w.path.edge(w.s))
  if(w.s>=w.path.length-.001&&w.auto){w.auto=false;rig.onWalkChange?.()}
  state=goal=footPose();stale=true
  env.invalidate?.()
 }
 function follow(value){
  if(!walker)return
  if(value&&walker.s>walker.path.length-.05)walker.s=0
  if(value)walker.lookout=null
  walker.auto=!!value;env.invalidate?.()
 }
 function hold(v,x=0){
  travelHold=v;turnHold=x
  if((v||x)&&walker){walker.auto=false;rig.onWalkChange?.();env.invalidate?.()}
 }
 function changeSpeed(){
  if(!walker)return
  walker.speed=walker.speed<2?3.3:walker.speed<4?6.6:1.65
 }
 function find(x,z){
  const w=walker;if(!w)return
  const {s,d}=w.path.nearest(x,z)
  if(w.path.terraces){
   const [u,,v,a]=w.path.frame(s)
   const side=(x-u)*cos(a)+(z-v)*sin(a)
   const bay=w.path.terraces.find(([mid,lip,r,depth])=>abs(s-mid)<r+.195&&side>lip-.36&&side<lip+r+depth+.27)
   if(bay&&abs(bay[0]-w.s)<21){
    w.returnView=null
    stop();w.auto=false
    const mid=bay[0],time=clamp(741+abs(mid-w.s)*121,965,2750)
    w.lookout={start:performance.now(),time:reduce.matches?1:time,from:w.s,mid,side:w.side,dir:w.turn,lift:w.lift}
    rig.onWalkChange?.();env.invalidate?.()
    return
   }
  }
  if(d<24&&abs(s-w.s)>.15){
   w.auto=false;rig.onWalkChange?.()
   shift(clamp(s-w.s,-24,24))
  }
 }
 function orbit(dx,dy){
  stop()
  if(walker){
   walker.returnView=null;walker.turn-=dx*.0047;walker.lift=clamp(walker.lift+dy*.0045,-53*deg,69*deg)
   shift(0);return
  }
  let p={...goal}
  p.yaw+=dx*.0051;p.pitch-=dy*.0047
  goal=safe(p);active=true;env.invalidate?.()
 }
 function pan(dx,dy,byWorld=false){
  stop()
  if(walker){shift(dy*.11,-dx*.034);return}
  const p={...goal},unit=byWorld?1:2*p.r*tan(p.fov*deg*.5)/env.screen.h
  const u=-dx*unit,v=dy*unit/(byWorld?1:max(.39,sin(p.pitch)))
  p.x+=u*cos(p.yaw)+v*sin(p.yaw);p.z+=u*sin(p.yaw)-v*cos(p.yaw)
  p.y=H(p.x,p.z)+clamp(goal.y-H(goal.x,goal.z),.58,24)
  goal=safe(p);active=true;env.invalidate?.()
 }
 function zoom(factor){
  if(walker){shift(clamp(-Math.log(factor)*9,-4.6,4.6));return}
  const f=clamp(factor,.34,2.8)
  // In a measured street view, moving the eye towards the focus point
  // can put it on a roof. Keep that eye fixed and change the focal length.
  // Back out smoothly into the constrained orbit once the lens is wide.
  if(!flight&&target&&target!=='home'&&!optics){
   optics={id:target.id,ref:tan(goal.fov*deg*.5),base:goal.r}
  }
  if(optics&&!flight){
   const lens=tan(goal.fov*deg*.5)*f
   if(lens<=optics.ref*1.147||f<=1){
    const limit=max(optics.ref*.282,tan(deg*5.67))
    goal={...goal,shift:0,offset:0,fov:2*Math.atan(max(limit,lens))/deg}
    target=null;active=true;env.invalidate?.()
    return
   }
   const r=optics.base*lens/tan(Math.min(67,2*Math.atan(optics.ref)/deg)*deg*.5)
   const p={...goal,r,fov:Math.min(67,2*Math.atan(optics.ref)/deg)}
   stop()
   goal=safe(p);active=true;env.invalidate?.()
   return
  }
  stop()
  const p={...goal}
  p.r*=f
  const q=safe(p)
  if(f<1&&q.r*tan(q.fov*deg*.5)>=goal.r*tan(goal.fov*deg*.5)){
   q.r=goal.r;q.pitch=goal.pitch;q.fov=goal.fov
  }
  goal=q;active=true;env.invalidate?.()
 }
 function rotateNorth(){
  stop()
  if(walker){walker.returnView=null;walker.turn=-walker.path.frame(walker.s)[3];walker.lift=0;shift(0);return}
  goal=safe({...goal,yaw:0});active=true;env.invalidate?.()
 }
 function tick(t){
  const dt=clamp((t-previous)*.001,.001,.097);previous=t
  const prev=active;active=false
  if(flight){
   state=move(clamp((t-flight.start)/flight.ms,0,1));active=true
  }else if(walker){
   if(walker.lookout&&!travelHold&&!turnHold&&!walker.auto){
    const a=walker.lookout,k=clamp((t-a.start)/a.time,0,1),mid=a.mid
    const exit=a.side>walker.path.delta?.22:0
    const entry=abs(a.from-mid)<.43?exit:exit+(1-exit)*.615
    walker.s=mix(a.from,mid,smooth(clamp((k-exit)/max(.001,entry-exit),0,1)))
    const side=a.side*(1.-smooth(clamp(k/max(.01,exit||.29),0,1)))+(walker.path.edge(mid)-.16)*smooth(clamp((k-entry)/(1.-entry),0,1))
    walker.side=min(side,walker.path.edge(walker.s))
    walker.turn=a.dir+turn(a.dir,1.41)*smooth(k)
    walker.lift=mix(a.lift,-.132,smooth(k))
    if(k===1){
     walker.lookout=null
     walker.returnView={turn:walker.turn,lift:walker.lift,d:max(.08,walker.side-walker.path.delta)}
    }
    state=goal=footPose();active=true;stale=true
   }else if(travelHold||turnHold||walker.auto){
    shift(dt*walker.speed*(travelHold||Number(walker.auto)),turnHold*dt*1.6)
    active=true
   }
  }else if(!near(state,goal)){
   const next=blend(state,goal,1-exp(-dt*15.72))
   state=optics||target&&centered?next:lift(next)
   if(near(next,goal)){state={...goal}}else active=true
  }
  if(active||prev||stale){apply(state);stale=false}
  return active
 }
 function resize(){
  if(target==='home')home(0)
  else if(target)go(target,0,centered)
  else if(walker){flight=null;state=goal=footPose()}
  else {goal.offset=0;state.offset=0;goal.shift=0;state.shift=0}
  apply(state)
 }
 if(env.shared){target=null;state=adopt(state);goal={...state}}
 apply(state)
 return rig
}
