// Relative heights in this scene's smoothed DSM. Neither number is a hydrological station reading.
// 2010–21 difference of mean monthly minima, July minus January. No vertical datum conversion.
import {channels,shoreY,sideways,hinge,guideScale} from './landing.js'
import {clamp,mix} from './geo.js'
import {uniform} from './model.js'
export const levels=[8.255,15.205]
const reference=6.39
// The natural bank has a continuous fall from the OSM high shoreline to an inset heel.
// The 3 km masonry bank has a separately measured section. Extend the SAME water underneath
// this mesh and let the depth buffer define the waterline. No water geometry above the road.
export function floodMargin(shore,bank){
 const {positions:p,idx,weight}=shore,extra=[]
 const isRiver=i=>weight[2*i]||(Math.abs(p[i*3+1]-6.372)<.002&&i>=shore.count-shore.added)
 for(let j=0;j<idx.length;j+=3){
  let a=idx[j],b=idx[j+1],c=idx[j+2]
  if(!isRiver(a)&&!isRiver(b)&&!isRiver(c))continue
  const extended=[a,b,c].some(i=>!weight[i*2]&&isRiver(i))
  for(let i of [a,b,c]){
   const k=i*3,x=p[k],z=p[k+2]
   if(extended)extra.push(x,reference,z)
   if(isRiver(i)||weight[i*2+1])continue
   // Keep the back of the coarse DEM fringe above both stages, outside the engineered quay.
   if(x>-3400&&x<2450&&z>2180&&z<3290)continue
   p[k+1]=Math.max(p[k+1],levels[1]+.43)
  }
 }
 for(let j=1;j<bank.length;j++){
  const [x,z]=bank[j-1],[X,Z]=bank[j]
  if(x< -3490||x>=2490)continue
  const inset=u=>u>=-2940&&u<=130?10.35:u>1410?11.49:8.46
  const A=[x,reference,z+inset(x)],B=[X,reference,Z+inset(X)],C=[x,reference,z+325],D=[X,reference,Z+325]
  extra.push(...A,...C,...B,...B,...C,...D)
 }
 return extra
}
// The four articulated berths share the same water surface. Each cabin translates as a
// rigid unit. The access end slides up the fixed ramp, independently of the floating end.
function movement(i,t,span){
 const Y=mix(...levels,t)-reference
 let base=[0,0,0],float=[0,Y,0]
 if(i===8||i===9){
  base=hinge(i,t)
 }else if(i===0){
  base=[0,t*1.8,-t*8.34]
 }
 if(span){
  // Retain the low-stage pin-to-pin length. Vertical heave is determined
  // by the river. The free end shifts along the floating bridge heading.
  const [dx,dz,dh,d2,len2]=span,now=dh+Y-base[1]
  const scale=Math.sqrt(Math.max(0,len2-now*now)/d2)
  // The slipway angles farther east than the OSM low-water bridge.
  // Near the top, swing with the channel so neither edge cuts a wall.
  const turn=i===9?clamp(-base[2]/15.825,0,1):0
  const yaw=.0743*turn*turn*(3-2*turn),s=Math.sin(yaw),c=Math.cos(yaw)
  float=[base[0]+(dx*c+dz*s)*scale-dx,Y,base[2]+(dz*c-dx*s)*scale-dz]
 }
 return {base,float}
}
export function riverStages(env){
 const components=new Set()
 const initial=new URLSearchParams(location.search).get('water')==='low'?0:1
 const level=uniform(env,'riverLevel',levels[initial])
 const ratio=uniform(env,'riverRise',initial)
 let animation=null
 function place(t){
  ratio.value=t;level.value=mix(...levels,t)
  if(env.waters)env.waters[0].position.y=level.value-reference
  for(const run of components)run(t)
  env.waterChange?.(t);env.invalidate?.()
 }
 function link(mesh){
  const g=mesh.geometry,meta=g.userData.motion
  if(!meta?.length)return
  const attr=g.attributes.position,P=attr.array,na=g.attributes.normal,N=na.array,spans=new Map()
  const operations=meta.map(([start,n,index,mode,p,q])=>{
   const init=P.slice(start*3,(start+n)*3)
   const alpha=new Float32Array(n)
   if(mode==='walk'){
    let dx=q[0]-p[0],dz=q[2]-p[2],d2=dx*dx+dz*dz
    const dh=q[1]-p[1]
    spans.set(index,[dx,dz,dh,d2,d2+(dh+levels[0]-reference)**2])
    for(let a=0;a<n;a++)alpha[a]=clamp(((init[3*a]-p[0])*dx+(init[3*a+2]-p[2])*dz)/d2,0,1)
   }else if(mode==='float'||mode==='stage')alpha.fill(1)
   return {start,n,index,mode,p,q,init,alpha,normal:mode==='walk'?N.slice(start*3,(start+n)*3):null}
  })
  const signs=mesh.children.filter(o=>o.userData.landing).map(o=>[o,o.position.clone()])
  const transform=t=>{
   for(const {start,n,index,mode,p,q,init,alpha,normal} of operations){
    if(mode==='chain'){
     const q=clamp((t-.42)/.22,0,1)
     const lift=1.32*(1-q*q*(3-2*q))
     for(let a=0;a<n;a++)P[3*(start+a)+1]=init[3*a+1]-lift
     attr.addUpdateRange(3*start,3*n)
     continue
    }
    const span=spans.get(index)
    const {base,float}=movement(index,t,span)
    if(mode==='rail'){
     // Pack guide bars towards the street before they meet the moving gangway.
     const c=channels[index],scale=guideScale(base[2])
     for(let a=0;a<n;a++){
      const j=3*a,k=3*start+j
      const u=init[j+2]-c.z,v=.36+(u-.36)*scale
      P[k]=init[j]+sideways(index,v)-sideways(index,u)
      P[k+1]=init[j+1]+shoreY(c,v)-shoreY(c,u)
      P[k+2]=c.z+v
     }
     attr.addUpdateRange(3*start,3*n)
     continue
    }
    if(mode==='storage'){
     const c=channels[9],shift=Math.min(0,c.length+base[2]-14.773)
     for(let a=0;a<n;a++){
      const j=a*3,k=3*start+j,u=init[j+2]-c.z,v=u+shift
      P[k]=init[j]+sideways(index,v)-sideways(index,u)
      P[k+1]=init[j+1]+shoreY(c,v)-shoreY(c,u)
      P[k+2]=init[j+2]+shift
     }
     attr.addUpdateRange(3*start,3*n)
     continue
    }
    // The two small floats stay beside the middle span, their decks
    // move vertically with the river rather than the foot of the ramp.
    if(mode==='stage'){
     float[0]=mix(base[0],float[0],.668)
     float[2]=mix(base[2],float[2],.668)
    }
    const move=(j,h)=>mix(base[j],float[j],h)
    for(let a=0;a<n;a++){
     const k=3*(start+a)
     P[k]=init[a*3]+move(0,alpha[a])
     P[k+1]=init[a*3+1]+move(1,alpha[a])
     P[k+2]=init[a*3+2]+move(2,alpha[a])
    }
    if(normal){
     // Inverse transpose of the same shear that follows the deck ends.
     const [dx,dz,,d2]=span
     const ax=float[0]-base[0],ay=float[1]-base[1],az=float[2]-base[2],m=1/(d2+dx*ax+dz*az)
     for(let a=0;a<n;a++){
      const k=3*(start+a),j=a*3
      const dot=(normal[j]*ax+normal[j+1]*ay+normal[j+2]*az)*m
      const x=normal[j]-dx*dot,y=normal[j+1],z=normal[j+2]-dz*dot
      const inv=127/Math.max(1,Math.sqrt(x*x+y*y+z*z))
      N[k]=Math.round(x*inv);N[k+1]=Math.round(y*inv);N[k+2]=Math.round(z*inv)
     }
     na.addUpdateRange(3*start,3*n);na.needsUpdate=true
    }
    if(mode==='abut')for(const [o,v] of signs)if(o.userData.landing===index)o.position.set(v.x+base[0],v.y+base[1],v.z+base[2])
    attr.addUpdateRange(3*start,3*n)
   }
   attr.needsUpdate=true
  }
  g.boundingSphere.radius+=31
  components.add(transform);transform(ratio.value)
  g.addEventListener('dispose',()=>components.delete(transform))
 }
 const control=env.river={level,ratio,link,get high(){return (animation?.end??ratio.value)>.5},
  set(high,duration=1720){
   const end=high===true||high===1||high==='high'?1:0
   if(duration<=0||Math.abs(end-ratio.value)<.001){animation=null;place(end);return}
   animation={end,start:ratio.value,time:performance.now(),duration:duration*Math.abs(end-ratio.value)}
   env.invalidate?.()
  },
  update(now){
   if(!animation)return
   const {end,start,time,duration}=animation
   const f=clamp((now-time)/duration,0,1)
   if(f>=1)animation=null
   place(mix(start,end,f*f*(3-2*f)))
  },
  get moving(){return !!animation},get loaded(){return components.size}
 }
 place(initial)
 return control
}
