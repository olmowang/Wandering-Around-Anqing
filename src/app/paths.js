import {axis,clamp,mix} from './geo.js'
const {cos,sin,hypot,atan2,min,max,PI}=Math
const rad=PI/180
// Walk station is horizontal arc length in metres. Positive lateral offset
// points right with respect to the direction of travel. Heading 0 faces north.
export class Footway {
 constructor(record){
  Object.assign(this,record)
  this.distance=[0]
  let a=record.line[0]
  for(const b of record.line.slice(1)){
   this.distance.push(this.distance.at(-1)+hypot(b[0]-a[0],b[2]-a[2]))
   a=b
  }
  this.length=this.distance.at(-1)
 }
 nearest(x,z){
  let d=1e8,s=0
  for(let j=1;j<this.line.length;j++){
   const [a,,b]=this.line[j-1],[u,,v]=this.line[j],dx=u-a,dz=v-b
   const f=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1)
   const dist=(x-a-f*dx)**2+(z-b-f*dz)**2
   if(dist<d){d=dist;s=mix(this.distance[j-1],this.distance[j],f)}
  }
  return {s,d:Math.sqrt(d)}
 }
 point(t){
  const d=clamp(t,0,this.length),i=axis(this.distance,d),u=(d-this.distance[i])/(this.distance[i+1]-this.distance[i]||1)
  const a=this.line[i],b=this.line[i+1]
  return [mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]
 }
 // At the fifteen openings the walkable width extends to the curved wall.
 // 'side' points out over the river on this eastbound path. Leave clearance
 // for the stone coping and the viewer's near plane, even when looking down.
 edge(t){
  if(!this.terraces)return this.delta
  for(let [mid,d,r,depth] of this.terraces){
   const x=Math.abs(t-mid)
   if(x>r+.51)continue
   const close=d-.455,inside=r-.427
   if(x>inside)return mix(this.delta,close,clamp((r+.49-x)/.9,0,1))
   const flex=clamp((inside-x)/.21,0,1)
   return close+flex*(.455+depth+Math.sqrt(Math.max(0,inside*inside-x*x)))
  }
  return this.delta
 }
 frame(t,side=0){
  const [x,y,z]=this.point(t)
  const [X,,Z]=this.point(t-4.8),[u,,v]=this.point(t+4.8),a=atan2(u-X,Z-v)
  const [x1,,z1]=this.point(t-1.1),[x2,,z2]=this.point(t+1.1),b=atan2(x2-x1,z1-z2)
  const yaw=a+Math.atan2(sin(b-a),cos(b-a))*.174
  const lateral=clamp(side,-this.delta,this.edge(t))
  const feet=.51*y+.245*(this.point(t-.429)[1]+this.point(t+.429)[1])
  return [x+cos(yaw)*lateral,feet+1.665,z+sin(yaw)*lateral,yaw]
 }
 pose(t=this.at,lateral=0,turn=this.heading*rad,lift=this.tilt*rad,ratio=1.6){
  const [x,y,z,base]=this.frame(t,lateral)
  if(this.id==='binjiang'){
   const k=clamp((10-Math.abs(t-this.at))/7,0,1),w=k*k*(3-2*k)
   turn-=92*rad*w
   lift=clamp(lift-5*rad*w,-59*rad,70*rad)
  }
  const angle=base+turn
  // Face the upper carving on approach. Level the gaze once through the
  // gate so the downhill lane, stepped shopfronts and drainage are visible.
  if(this.id==='dao'){
   const q=clamp((t-10.73)/20.68,0,1)
   lift=clamp(lift-q*q*(3.-2.*q)*9.85*rad,-59*rad,70*rad)
  }
  const step=30*cos(lift),fov=ratio<.82?min(81,68+(.82-ratio)*31):ratio<1.34?65.5:59
  return [x,y,z,x+sin(angle)*step,y+sin(lift)*30,z-cos(angle)*step,fov]
 }
}
