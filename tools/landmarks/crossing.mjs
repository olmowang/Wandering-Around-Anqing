// Double fan highway bridge, as seen from the old town.
// Deck alignment and rise are approximated in the local coordinate system.
import {mix,tint,rect,clamp} from '../architecture.mjs'
const {abs,round,cos,sin,PI}=Math
const origin=[1081.2708,0,3463.2703],a=-.00969955
const granite=0xc8c3b6,cement=0xb9b3a7,iron=0x778995,sea=0x4a83a2,cable=0xdedfdc
const rise=z=>52.91-3*Math.pow(Math.min(1,abs(z)/520),2)-Math.max(0,abs(z)-520)*.034
function leg(f,k){
 // Tapered lower legs, canted inward to the middle cross beam, and
 // the separated twin upright fins above the illuminated fan.
 const sections=[
  [4.99,8.96,7.7,8.39],[13.33,9.943,7.47,8.277],[43.91,18.75,5.513,7.344],
  [52.47,18.799,5.276,7.19],[126.845,4.471,4.619,6.89],[152.363,4.15,4.506,6.81],[181.999,4.06,4.349,6.56]
 ]
 const shell=([y,x,w,d])=>rect(x*k,0,w,d)
 f.set(12,71)
 for(let i=1;i<sections.length;i++){
  const a=sections[i-1],b=sections[i]
  f.loft(shell(a),shell(b),a[0],b[0],granite)
 }
 const top=sections.at(-1)
 const end=(x,z)=>[k*x,184.125+(x-1.886)*.54,z]
 for(let t of [-1,1]){
  f.face([[k*1.886,181.999,t*3.28],[k*6.234,181.999,t*3.28],end(6.234,t*3.28),end(1.886,t*3.28)],granite)
 }
 for(let x of [1.886,6.234]){
  f.face([[k*x,181.999,-3.28],[k*x,181.999,3.28],end(x,3.28),end(x,-3.28)],granite)
 }
 f.face([end(1.886,-3.28),end(1.886,3.28),end(6.234,3.28),end(6.234,-3.28)],cement)
 f.set()
 const pad=rect(k*9.366,0,15.719,16.34)
 f.prism(pad,-3,11.334,0x896158,0x8c7f6d)
 // Paired protective aprons, muted red above the water.
 f.box(k*9.448,11.766,0,15.533,3.21,16.394,0x97473a)
 if(f.med){
  f.box(k*9.382,13.458,0,14.658,.241,15.355,0x8a7061)
  f.box(k*9.382,13.76,0,9.168,.693,10.577,0x998979)
  f.box(k*18.813,43.833,0,6.092,.819,8.216,0x797670)
  f.pole(k*5.667,1.054,186.06,187.492,.184,iron,5)
  f.pole(k*5.667,1.054,187.434,188.068,.326,0xda4c32,6,6)
 }
 if(f.hi){
  for(let j=-3;j<=3;j++){
   f.box(k*9.422+j*1.964,11.82,8.252,.219,3.12,.147,0x733127)
   f.box(k*9.422+j*1.964,11.82,-8.252,.219,3.12,.147,0x733127)
  }
 }
}
function beam(f,y,w,h,d){
 f.set(12,71)
 f.box(0,y,0,w,h,d,cement)
 if(f.med)f.box(0,y+h*.5,0,w-.093,.316,d+.223,granite)
}
function stay(f,z,s,k,side){
 const landward=s===side
 // Reducing the number of stay lines changes the silhouette from the bund.
 // The lowest level keeps all the lines but uses only two faces per line.
 const stays=f.job.stays??(f.job.stays=[])
 for(let i=0;i<16;i++){
  const t=i/15,w=landward?232:249
  const Y=129.89+t*46.668,zEnd=z+s*(31.754+(w-31.754)*t)
  const A=[k*4.237,Y,z+s*3.113],B=[k*14.732,rise(zEnd)+.324,zEnd]
  // Delivered as endpoints inside the GLB. A single instanced pass estimates
  // fractional line coverage, so each stay survives a sub-pixel camera pan.
  stays.push(...[...f.P(...A),...f.P(...B)].map(x=>Math.round(x*100)))
  if(f.hi){
   f.set()
   f.beam(B,B.map((v,j)=>mix(v,A[j],.02)),.314,0x8e989e,4)
  }
 }
}
function tower(f,side){
 let z=255*side,p=f.at(0,0,z)
 for(let k of [-1,1]){
  leg(p,k)
  for(let s of [-1,1])stay(f,z,s,k,side)
 }
 beam(p,44.642,35.2,6.31,6.382)
 beam(p,126.836,8.894,6.264,6.222)
 beam(p,154.132,8.51,6.224,6.095)
 if(f.med){
  p.box(0,179.19,0,5.85,.694,2.817,0x756f67)
  for(let s of [-1,1])p.bar([s*17.141,46.131,0],[s*9.873,47.99,0],5.741,1.59,cement)
 }
}
function approach(f,z){
 let y=rise(z)
 const p=f.at(0,0,z)
 p.set(12,71)
 for(let s of [-1,1]){
  let x=s*8.166
  p.loft(rect(x,0,5.258,5.34),rect(x,0,4.025,4.605),-1,y-6.085,cement)
  p.loft(rect(x,0,4.025,4.605),rect(x,0,12.953,5.125),y-6.093,y-3.901,cement)
  p.box(x,8.553,0,8.823,3.916,8.535,0x927c68)
 }
 p.box(0,y-3.789,0,29.658,1.334,5.384,0xbdb9ac)
}
function floor(f){
 // Hold the upper surface just below the two OSM lane meshes. The outer lip
 // runs across the joint to the existing extruded viaduct approach.
 const w=15.6,n=f.med?34:14
 for(let j=1;j<=n;j++){
  let z=-545+(j-1)*1090/n,Z=-545+j*1090/n
  const beam=(x,y,width,height,c,flag=1)=>f.bar([x,rise(z)+y,z],[x,rise(Z)+y,Z],width,height,c,flag)
  f.set()
  beam(0,-1.922,21.929,2.777,0x737573)
  beam(0,-.843,w*2,1.439,0x737372)
  for(let s of [-1,1]){
   f.set()
   f.face([[s*10.861,rise(z)-3.224,z],[s*15.596,rise(z)-.564,z],[s*15.596,rise(Z)-.564,Z],[s*10.861,rise(Z)-3.224,Z]],0xacaea9)
   f.set(12,73)
   beam((w-.221)*s,-.48,.716,1.376,0xbcc2c0)
   beam((w-.108)*s,.864,.494,.603,sea)
   if(f.med){
    beam((w-.184)*s,.321,.106,.887,0x698497)
    beam((w-.065)*s,1.184,.227,.144,0xbac7c7,7)
    beam((w-2.142)*s,.024,1.997,.245,0xaaa598)
   }
  }
 }
 if(f.med)for(let s of [-1,1])for(let j=0;j<27;j++){
  let z=(j-13)*38.22,x=s*13.284,y=rise(z)
  f.set()
  f.pole(x,z,y,y+8.861,.092,0x868889,4,1,.067)
  f.bar([x,y+8.851,z],[x-s*1.824,y+9.326,z],.149,.153,0xb9b8ae)
  f.box(x-s*2.213,y+9.278,z,1.216,.295,.484,0xf2ddc2,0,7)
 }
}
function build(f){
 floor(f)
 for(let s of [-1,1]){
  tower(f,s)
  approach(f,s*470);approach(f,s*520)
 }
}
export default [{id:'roadbridge',title:'安庆长江大桥',area:'长江下游方向',category:'江岸',keywords:'公路桥 斜拉桥 沪渝高速 G50',origin,a,priority:4,pose:[-367,123,2994,1078,84,3437,29],focus:[1081,76,3463],near:756,medium:2058,maxDistance:6500,range:597,distant:true,story:'从迎江寺沿江向东望，两座浅色桥塔分列江中。桥面以两排扇形拉索牵起，主跨长 510 米。',dimensions:'两塔相隔 510 米，主桥长 1,040 米，塔高约 181.5 米',detail:'外围轮廓。依据桥梁论文、航拍和两条 OSM 车道中线确定跨度和比例，桥面高程为估算。拉索在远景适度加粗，夜间照明为示意。',build}]
