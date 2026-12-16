import {clamp,mix} from './geo.js'
const {cos,sin,PI,min,max,hypot,ceil,floor}=Math
export const deg=PI/180
export const turn=(a,b)=>Math.atan2(sin(b-a),cos(b-a))
export const smooth=t=>t*t*(3-2*t)
export const ease=t=>t<.5?4*t*t*t:1-4*(1-t)**3
export function edgeTest(ring,x,z){
 let inside=false,q=1e15,rx=x,rz=z
 for(let j=0,i=ring.length-1;j<ring.length;i=j++){
  const [a,b]=ring[i],[u,v]=ring[j],dx=u-a,dz=v-b
  if((z>b)!==(z>v)&&x<a+(z-b)*dx/dz)inside=!inside
  const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1)
  const c=a+t*dx,d=b+t*dz,e=(c-x)**2+(d-z)**2
  if(e<q){q=e;rx=c;rz=d}
 }
 return {distance:Math.sqrt(q)*(inside?-1:1),x:rx,z:rz}
}
// Allow an apron over the embankment for looking back at the river front.
// All free camera targets use this same boundary, including planar search.
export class Scope{
 constructor({ring,center},data){
  this.ring=ring;this.center=center
  if(data){
   const pairs=new Uint8Array(data),tiles=this.field=new Uint8Array(1664*1024)
   let p=0
   for(let i=0;i<pairs.length;i+=2){tiles.fill(pairs[i+1],p,p+pairs[i]);p+=pairs[i]}
   if(p!==tiles.length)throw Error('高度表长度不匹配')
  }
 }
 test(x,z){return edgeTest(this.ring,x,z)}
 clamp(x,z,pad=69){
  const e=this.test(x,z)
  if(e.distance<=pad)return [x,z,e.distance]
  const t=pad/e.distance
  return [mix(e.x,x,t),mix(e.z,z,t),pad]
 }
 roof(x,z,padding=0){
  if(!this.field)return 0
  let top=0,u=(x+3072)/2,v=(z-1152)/2,k=padding/2
  const a=max(0,floor(u-k)),b=min(1663,floor(u+k))
  for(let j=max(0,floor(v-k));j<=min(1023,floor(v+k));j++){
   const base=j*1664
   for(let i=a;i<=b;i++)top=max(top,this.field[base+i])
  }
  return top
 }
 // Smooth the 2 m envelope into a buffer big enough for the camera frustum.
 // A neighbouring house can lift a grazing camera, never a walking camera.
 clearance(x,z){
  const here=this.roof(x,z,1.48)
  let top=here
  for(let i=1;i<=6;i++){
   const outer=this.roof(x,z,i*2.25)
   top=max(top,outer*(1-smooth(i/7)))
  }
  return max(here+2.62,top+2.9)
 }
 open(x,z,tx,ty,tz,eye,tail=12){
  const d=hypot(x-tx,z-tz)
  if(d<10)return true
  const n=ceil(d/(d>1000?12:5))
  if(eye>100&&ty>96)return true
  for(let i=1;i<n;i++){
   const t=i/n,h=mix(eye,ty,t)
   if(h>96||(1-t)*d<tail)continue
   if(this.roof(mix(x,tx,t),mix(z,tz,t))>h+1.8)return false
  }
  return true
 }
}
export function readPose([x,y,z,u,v,w,fov=42,offset=0],key=''){
 const dx=u-x,dz=w-z,dy=y-v
 // The bridge remains on the horizon. Keep the centre of rotation above the
 // embankment even at the initial, long-lens preset.
 let r=hypot(dx,dy,dz)
 if(key==='roadbridge'){
  const t=54/r;u=x+dx*t;v=y-dy*t;w=z+dz*t;r=54
 }
 return {x:u,y:v,z:w,r,yaw:Math.atan2(dx,-dz),pitch:Math.atan2(dy,hypot(dx,dz)),fov,offset,shift:0}
}
export function eye(s){
 const a=s.r*cos(s.pitch)
 return [s.x-a*sin(s.yaw),s.y+s.r*sin(s.pitch),s.z+a*cos(s.yaw)]
}
export function blend(a,b,t){
 const p={yaw:a.yaw+turn(a.yaw,b.yaw)*t,shift:mix(a.shift||0,b.shift||0,t)}
 for(const k of ['x','y','z','r','pitch','fov','offset'])p[k]=mix(a[k],b[k],t)
 return p
}
