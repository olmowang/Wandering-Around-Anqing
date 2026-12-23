import {xiaosuPark} from './xiaosu-ground.mjs'
import {embankmentCars} from './bund-slope.mjs'
import {bundParking} from './bund-yards.mjs'
import {westParking} from './west23-ground.mjs'
import {northParking} from './north23-furniture.mjs'
import {east23Parking} from './east23-ground.mjs'
import {moziParking} from './mozi-layout.mjs'
import {stationaryVehicles} from './renmin-layout.mjs'
import {chain,schoolApproach,street,westLane,courtFrame,landingFloor} from './jin-streets.mjs'
import {appendFileSync} from 'node:fs'
import {bridgePoint,bridgeAngle,bridgeWalk} from '../anqing-river/dist/app/longshan.js'
import {save,Mesh,out,H,read} from './geometry.mjs'
import {passenger} from './motor.mjs'
const {PI,max,min,abs,sin,cos,hypot,round,atan2}=Math
const night=0xffe8ad,back=0xcb3523,black=0x29292b,rubber=0x2c2f32,chrome=0xc7cbc9,glass=0x3f5762
const look=[0xe5e9ea,0x3d464f,0xc1c3be,0x87514a,0xe8edea,0x4bb492,0x26bfc8,0xdddac5]
function tire(m,x,z,r,d,near){
 if(!near)return
 const sign=Math.sign(z)
 m.beam([x,r,z-sign*d*.55],[x,r,z+sign*d*.55],r,black,17)
 m.beam([x,r,z+sign*d*.54],[x,r,z+sign*d*.64],r*.654,0xa4a5a5,14)
 for(let i=0;i<5;i++){
  const a=(i+.15)*PI*2/5
  m.beam([x,r,z+sign*d*.665],[x+r*.51*cos(a),r+r*.51*sin(a),z+sign*d*.67],r*.093,0x555b5e,4)
 }
 m.beam([x,r,z+sign*d*.65],[x,r,z+sign*d*.7],r*.21,0x555655,8)
}
function body(m,sections,color,near,glassLoop=-1){
 const ring=([x,w,h])=>{
  const [l,b]=Array.isArray(w)?w:[-w,w]
  const j=min(.173,(b-l)*.21)
  return [[l+j,h,-x],[b-j,h,-x],[b,h,-x+j],[b,h,x-j],[b-j,h,x],[l+j,h,x],[l,h,x-j],[l,h,-x+j]]
 }
 let prev
 for(let i=0;i<sections.length;i++){
  const p=ring(sections[i])
  if(prev){
   let g=i===glassLoop
   for(let j=0;j<8;j++){
    const h=(j+1)%8
    m.face([prev[j],p[j],p[h],prev[h]],g?glass:color,g?5:1)
   }
  }
  prev=p
 }
 m.face(prev.reverse(),color)
}
function saloon(m,variant,detail){
 const paint=look[variant],high=variant===2||variant===1,taxi=variant===5
 const w=high?.938:.904,l=high?2.337:2.255,top=high?1.734:1.492
 // Front of the vehicle points along +X.
 body(m,[[w*.9,l-.08,.184],[w,l,.493],[w*.963,l-.043,.811],[w*.931,[-l+.11,l-.518],.901]],paint,detail)
 body(m,[[w*.931,[-l+.153,1.393],.89],[w*.8,[-1.343,high?.783:.712],top-.067],[w*.775,[-1.32,high?.758:.699],top]],paint,detail,1)
 for(const sign of [-1,1]){
  m.box(l+.005,.588,sign*.615,.048,.163,.404,night,0,6)
  m.box(-l-.007,.639,sign*.634,.055,.191,.373,back,0,6)
  if(!detail)continue
  for(const x of [-1.414,1.434])tire(m,x,sign*(w-.046),.342,.195,true)
  m.beam([-.087,.887,sign*w*.935],[-.087,top-.042,sign*w*.808],.043,black,5)
  m.box(-.019,.252,sign*(w-.061),2.372,.127,.102,0x383e40)
  m.box(.934,1.002,sign*(w+.043),.212,.139,.291,paint)
  for(const u of [-1.164,.067])m.box(u,.788,sign*(w-.01),.184,.034,.037,chrome)
  m.beam([1.249,.901,sign*w*.933],[high?.657:.571,top-.052,sign*w*.804],.035,paint,5)
  m.beam([-l+.294,.9,sign*w*.936],[-1.189,top-.056,sign*w*.813],.039,paint,5)
  if(high)m.bar([-1.33,top+.065,sign*.518],[.684,top+.065,sign*.518],.052,.079,0x8b8d8d)
 }
 if(taxi){
  m.box(-.16,top+.119,0,.392,.237,.843,0xcb3326,0,6)
  m.box(.044,top+.118,0,.023,.083,.6,0xf3deda,0,6)
  body(m,[[w*.923,l-.023,.21],[w+.009,l+.004,.497],[w*.996,l-.021,.557]],0xd1d3d0,detail)
 }
 if(detail){
  m.box(l+.008,.475,0,.056,.239,.832,rubber)
  for(const side of [-1,1])m.box(side*(l+.037),.427,0,.038,.157,.424,variant===0?0x609e79:0x416289)
  m.box(-.014,.215,0,3.91,.118,1.724,black)
 }
}
function coach(m,detail){
 const tone=0x3d9dcd
 m.box(0,1.654,0,10.455,2.671,2.46,0xe5e5d9)
 m.box(0,1.986,0,10.52,1.456,2.512,glass,0,5)
 m.box(0,.885,0,10.492,.815,2.512,tone)
 m.box(0,.445,0,10.476,.207,2.478,0x315c9f)
 m.box(.121,3.096,0,9.918,.26,2.338,0xcfd5d1)
 m.box(-1.437,3.33,0,2.747,.351,1.674,0xabb4b4)
 for(const s of [-1,1]){
  m.box(5.262,.763,s*.88,.08,.195,.512,night,0,6)
  m.box(-5.264,.888,s*1.006,.067,.39,.21,back,0,6)
  if(!detail)continue
  for(const x of [-3.202,3.235])tire(m,x,1.163*s,.474,.277,true)
  for(let j=0;j<10;j++)m.box((j-4.5)*1.074,1.93,1.257*s,.071,1.332,.057,black)
  m.box(4.926,2.226,s*1.451,.267,.42,.182,0x29393b)
  m.bar([5,2.47,1.23*s],[5.012,2.45,1.486*s],.052,.055,black)
 }
 if(detail){
  for(const x of [4.117,-.647]){
   m.box(x,1.401,1.27,1.056,2,.056,rubber)
   for(let u of [-.265,.265])m.box(x+u,1.477,1.317,.41,1.781,.029,0x465f6a,0,5)
  }
  m.box(5.289,2.608,0,.069,.31,1.872,black)
  for(let q=0;q<5;q++)m.box(5.332,2.623,(q-2)*.268,.028,.121,.134,0xf59d36,0,6)
  m.box(5.281,1.304,0,.06,.057,2.275,0x798d8c)
 }
}
function cycle(m,k){
 const paint=k===6?0x29333c:0x595b62,tyre=0x1c1d20
 m.set(0,10,111+k)
 const line=(a,b,r,c=black,n=6)=>m.beam(a,b,r,c,n,2,r,false)
 for(const x of [-.553,.56]){
  for(let s of [-1,1]){
   m.beam([x,.23,0],[x,.23,.053*s],.229,tyre,17,2,.217)
   m.beam([x,.23,.055*s],[x,.23,.059*s],.14,0x9c9c9a,14,3)
   m.beam([x,.23,.061*s],[x,.23,.063*s],.116,0x383736,11,2)
   m.beam([x,.23,.064*s],[x,.23,.068*s],.07,0x858383,8,3)
   if(x>0)line([x,.23,.086*s],[.352,.716,.085*s],.026,0x676765)
  }
 }
 body(m,[[.111,[-.644,.384],.163],[.188,[-.69,.41],.218],[.19,[-.692,.383],.293]],paint,true)
 body(m,[[.116,[-.702,-.142],.311],[.203,[-.72,-.086],.493],[.214,[-.848,-.128],.623],[.203,[-.806,-.147],.678]],paint,true)
 body(m,[[.197,[-.758,-.12],.648],[.191,[-.775,-.107],.714],[.152,[-.761,-.113],.788],[.125,[-.723,-.171],.802]],0x28272b,true)
 body(m,[[.106,[.234,.406],.232],[.181,[.253,.493],.442],[.204,[.351,.599],.667],[.164,[.327,.481],.878]],paint,true)
 body(m,[[.089,[.294,.526],.821],[.177,[.307,.55],.899],[.145,[.327,.531],.987]],paint,true)
 m.beam([.54,.869,0],[.571,.889,0],.071,0xc3beb3,10,6,.066,true)
 m.beam([-.841,.578,0],[-.868,.601,0],.07,0xc53523,7,6,.054,true)
 m.box(-.834,.458,0,.027,.108,.186,k===6?0xb89248:chrome,0,3)
 m.box(-.479,.286,.139,.483,.144,.12,0x484947)
 line([0,.253,.117],[-.117,.019,.234],.021)
 line([.378,.972,-.344],[.378,.972,.344],.021,tyre,7)
 for(let d of [-1,1]){
  line([.394,.976,d*.18],[.452,1.183,d*.287],.012,black)
  m.beam([.463,1.19,d*.302],[.401,1.197,d*.303],.061,0x363537,8,2,.056)
  m.beam([.407,1.197,d*.303],[.399,1.198,d*.301],.051,0x7e8586,8,3)
  line([-.507,.669,.193*d],[-.789,.753,.175*d],.015,chrome)
  line([-.793,.751,.17*d],[-.807,.93,.123*d],.021,0x484949)
 }
 m.box(-.807,.936,0,.076,.124,.328,0x25242a)
}
const files=[]
for(let i=0;i<8;i++)for(let detail=0;detail<2;detail++){
 if(!detail&&i>=6){files.push(null);continue}
 const m=new Mesh()
 m.name=i<4?'小客车':i===4?'城市公交':i===5?'出租车':'电动自行车'
 if(i===4)coach(m,detail)
 else if(i>=6)cycle(m,i)
 else if(detail)passenger(m,i,look[i])
 else saloon(m,i,detail)
 const name='v'+i+detail+'.glb'
 const size=m.write(out+'map/'+name,0,0,.001)
 files.push([name,size,m.idx.length/3])
}
save(out+'vehicles.json',files)

// Kerbside parking in the cutting. Keep the existing vehicle seeds and
// append static instances using the same compact format as the rest of town.
const parked=[]
function park(x,y,z,yaw,pitch,kind){
 const b=Buffer.alloc(12)
 b.writeInt16LE(round(3*x),0);b.writeInt16LE(round(3*z),2)
 b.writeInt16LE(round(1e4*yaw),4);b.writeInt16LE(round(1e4*pitch),6)
 b.writeUInt16LE(round(100*y),8);b[10]=kind;b[11]=(71+parked.length*43)%256
 parked.push(b)
}
for(const side of [-1,1]){
 for(let i=-13;i<=16;i++){
  const s=i*6.2+1.85
  if((i*7+side+56)%6===0||(s>68&&s<103)||(side<0&&s< -73))continue
  const u=side*6.14,[x,z]=bridgePoint(u,s),a=bridgePoint(u,s-1),b=bridgePoint(u,s+1)
  park(x,H(x,z)+.175,z,bridgeAngle-side*PI/2,side*(H(...a)-H(...b))*.5,[0,2,1,0,3][(i+16+(side+1))%5])
 }
 for(const s of [-24,-22.3,-19,-17.4,8,9.7,11.3,16,17.7,35,36.6,38.2]){
  const u=side*8.56,[x,z]=bridgePoint(u,s)
  park(x,bridgeWalk(H,u,s)+.015,z,bridgeAngle+(side<0?2.66:-.38),0,s%2===0?6:7)
 }
}
// Tucked against the bank, at the two sides of the shopping lanes and
// beneath the shop awnings. Only parked models use these local positions.
for(const [x,z,angle,n] of [
 [-2309.1,1957.4,-1.013,5],[-2296.1,1974.6,.635,7],
 [-2454.98,2321.36,.379,7],[-2442.49,2326.33,.379,6],
 [-2430.57,2330.45,.379,5],[-2401.9,2343.03,.379,5],
 [-2301.04,2467.3,2.124,2],
 [-2313.31,2486.31,2.13,2],
 // South and north sides of the bookshop. Leave the centre entrance,
 // the heritage plaque and both accessible ramps clear.
 [-2137.16,2428.23,-1.19415,5],[-2127.3,2403.27,-1.19415,6]
]){
 for(let i=0;i<n;i++){
  const X=x+i*1.34*cos(angle),Z=z+i*1.34*sin(angle)
  park(X,H(X,Z)+.133,Z,angle-.91,0,i%3?6:7)
 }
}
// Parallel to the narrow east row. Keep the handlebars clear of both
// shop thresholds and the central path after position quantisation.
for(const s of [20.78,23.289,25.757]){
 const a=.55374,u=2.088,x=-2271.1+u*cos(a)-s*sin(a),z=2415.7+u*sin(a)+s*cos(a)
 park(x,H(x,z)+.166,z,a+PI/2,0,s>25?7:6)
}
// Short scooter stands, clear of the school junction and the stair landing.
const jin=chain(street(read(out+'roads.json'))),gao=chain(schoolApproach),west=chain(westLane)
function stationary(p,s,u,theta,kind,height=.172){
 const [x,z]=p.at(s,u),[X,Z]=p.at(s+.04,u),a=atan2(Z-z,X-x)+theta
 const angle=atan2(sin(a),cos(a)),dx=cos(a),dz=sin(a)
 const tilt=(H(x+dx,z+dz)-H(x-dx,z-dz))*.5
 park(x,H(x,z)+height,z,angle,tilt,kind)
}
for(const [p,s,u,n] of [[jin,27,3.71,5],[jin,49,3.46,4],[jin,76,-3.41,4],[jin,92,3.37,5],
 [jin,114,-3.17,6],[jin,138.85,-3.41,5],[jin,160.5,3.975,6],[jin,212,-3.71,4],
 [gao,51,-2.12,3],[gao,74.5,-2.14,2],[west,39.5,2.86,3],[west,24.8,-3.17,2]]){
 for(let j=0;j<n;j++)stationary(p,s+1.435*j,u,Math.sign(u)*(.813+.075*(j%4)),6+j%2)
}
for(const [p,s,u,angle,k] of [[jin,186,2.83,0,2],[jin,172.1,2.92,0,0],
 [gao,100.721,-5.805,-PI/2,1],[gao,103.461,-5.805,-PI/2,0],[gao,106.201,-5.805,-PI/2,3],
 [west,33.51,2.175,0,0],[west,55.61,-1.97,PI,1]]){
 stationary(p,s,u,angle,k,.19)
}
// One bike is on the sloping ramp. The other two are on the lower
// apron. Sample the surface at the stored, third-metre coordinates.
for(const [u,v,a,kind,ramp] of [[1.194,-2.014,-1.588,6,true],[-2.913,-6.048,-1.606,7,false],[5.011,-8.93,-1.332,6,false]]){
 const [X,Z,t]=courtFrame
 const x=round((X+u*cos(t)-v*sin(t))*3)/3,z=round((Z+u*sin(t)+v*cos(t))*3)/3
 const y=ramp?landingFloor(x,z,H)+.024:H(x,z)+.173
 const theta=t+a
 park(x,y,z,atan2(sin(theta),cos(theta)),ramp?.046:0,kind)
}
stationaryVehicles((x,z,a,kind)=>{
 const dx=cos(a),dz=sin(a)
 const pitch=(H(x+dx,z+dz)-H(x-dx,z-dz))*.5
 const offset=kind>5&&x> -1428&&z>2573&&z<2582?.266:.166
 park(x,H(x,z)+offset,z,atan2(dz,dx),pitch,kind)
})
moziParking((x,z,a,kind)=>{
 const X=round(x*3)/3,Z=round(z*3)/3,dx=cos(a),dz=sin(a)
 park(X,H(X,Z)+.172,Z,a,(H(X+dx,Z+dz)-H(X-dx,Z-dz))*.5,kind)
})
// Short scooter groups beside the arched entrance and the glazed return.
// Leave breaks for the door centre lines, trees, controls and the side lane.
for(const [u,s,n] of [[-10.48,126.88,3],[-10.905,161.56,4],[-11.276,184.51,4],[-11.861,210.141,2],
 [-12.039,216.22,4],[12.334,134.376,4],[12.892,156.379,3],[13.211,168.19,3],[13.192,182.31,3],
 [12.283,201.993,2],[13.741,210.726,2],[12.915,215.814,3],[13.459,227.11,3]]){
 for(let i=0;i<n;i++){
  const [X,Z]=bridgePoint(u,s+i*1.39),x=round(3*X)/3,z=round(3*Z)/3
  const a=bridgeAngle+(u>0?-.31:PI-.553)+.052*(i%3)
  const dx=cos(a),dz=sin(a),pitch=(H(x+dx,z+dz)-H(x-dx,z-dz))*.5
  park(x,H(x,z)+.219,z,atan2(dz,dx),pitch,i%2?6:7)
 }
}
westParking(stationary)
northParking(park)
bundParking(park)
embankmentCars(park)
east23Parking(park)
xiaosuPark(park)
appendFileSync(out+'vehicles.bin',Buffer.concat(parked))
