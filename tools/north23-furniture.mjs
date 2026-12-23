import {westParking} from './north23-west.mjs'
// Illustrative spacing based on the two street-side parking courts.
// The same transforms place both a painted bay and its occasional vehicle.
// Locations are rounded before sampling the terrain, as in the traffic file.
import {H} from './architecture.mjs'
import {ycEast,ycWest} from './north23-axis.mjs'
const {sin,cos,atan2,round,PI}=Math
const steel=0xbdbeb9,iron=0x505554,glass=0x3c5156,green=0x276150,blue=0x2b5690
const rows=[
 [-1271.16,1536.56,.021,2.64,'201--0',.163],
 [-1221.32,1537.93,.021,2.65,'021-30--0201',.163],
 [ycEast(1783.27)+13.787,1783.27,1.719,2.687,'0-1220',.327],
 [ycWest(1737.26)-12.419,1737.26,1.72,2.676,'20-1',.321]
]
const bikes=[
 [-1220.01,1591.16,.014,4],[-1207.77,1591.14,.014,4],
 [ycEast(1624.13)+7.41,1624.13,1.671,5],
 [ycEast(1672.24)+7.41,1672.24,1.671,4],
 [ycEast(1692.46)+7.41,1692.46,1.671,6],
 [ycEast(1729.72)+7.41,1729.72,1.72,6],
 [ycEast(1759.36)+7.41,1759.36,1.72,4],
 [ycEast(1836.48)+7.41,1836.48,1.72,4],
 [ycEast(1868.19)+7.41,1868.19,1.72,4],
 [ycEast(1913.72)+7.41,1913.72,1.72,5],
 [ycEast(1957.41)+7.41,1957.41,1.72,5],
 [ycWest(1807.18)-7.995,1807.18,1.72,4],
 [ycWest(1853.47)-7.995,1853.47,1.72,5],
 [ycWest(1937.29)-7.995,1937.29,1.72,4],
 [-1363.18,1968.74,.216,4]
]
export function northParking(park){
 function add(X,Z,a,h,kind){
  const x=round(X*3)/3,z=round(Z*3)/3,dx=cos(a),dz=sin(a)
  const pitch=.5*(H(x+dx,z+dz)-H(x-dx,z-dz))
  park(x,H(x,z)+h,z,atan2(dz,dx),pitch,kind)
 }
 for(const [x,z,a,step,slots,h]of rows){
  for(let i=0;i<slots.length;i++)if(slots[i]!=='-')
   add(x+i*step*cos(a),z+i*step*sin(a),a+(i%3===2?-1:1)*PI/2,h,Number(slots[i]))
 }
 for(const [x,z,a,n]of bikes){
  for(let j=0;j<n;j++){
   const k=j*1.411
   add(x+cos(a)*k,z+sin(a)*k,a+.976+.069*(j%4),z>1968.7&&x< -1350?.246:.351,j%3===1?7:6)
  }
 }
 westParking(park)
}
function panel(t,parking=false){
 const q=t.at(0,t.hill()+.297,0)
 q.pole(0,0,-.197,2.943,.053,steel,6)
 q.box(0,2.643,0,.952,.981,.092,steel)
 q.panel(0,2.644,.061,.882,.915,blue)
 if(parking){
  q.panel(-.104,2.638,.086,.092,.629,steel)
  q.panel(.066,2.925,.089,.386,.079,steel)
  q.panel(.066,2.632,.09,.386,.079,steel)
  q.panel(.221,2.781,.088,.086,.281,steel)
  q.box(0,1.858,.095,1.061,.439,.104,steel)
  for(let j=-1;j<=1;j++)q.panel(0,1.857+.103*j,.168,j===1?.64:.804,.04,iron)
 }else{
  q.face([[-.389,2.291,.084],[.389,2.291,.084],[0,3.031,.084]],0xf2ead8)
  q.beam([-.01,2.784,.101],[-.01,2.784,.134],.062,iron,7,1,.062,true)
  q.bar([0,2.703,.127],[-.035,2.516,.144],.08,.058,iron)
  for(const s of [-1,1]){
   q.bar([-.034,2.539,.127],[s*.131,2.352,.14],.05,.064,iron)
   q.bar([-.02,2.668,.114],[s*.134,2.551,.126],.052,.047,iron)
  }
 }
}
function binPair(f){
 const a=f.at(0,f.hill()+.296,0)
 for(const s of [-1,1]){
  const t=a.at(.268*s,0,0),c=s>0?green:blue
  t.block(0,0,.502,.507,-.134,.919,c)
  t.box(0,.979,0,.557,.166,.523,steel)
  t.panel(0,.775,.267,.398,.104,0x262c2e)
  t.panel(0,.493,.268,.143,.17,steel)
 }
 a.box(0,.533,0,.048,1.096,.543,steel)
}
function cupboard(f){
 const t=f.at(0,f.hill(),0)
 t.block(0,0,1.662,.738,-.284,.448,0x858277)
 t.block(0,0,1.571,.676,.447,1.725,0x7d837b)
 t.box(0,1.762,0,1.644,.122,.759,0x565e57)
 for(const s of [-1,1]){
  t.panel(s*.391,1.075,.358,.737,1.138,0x929d93)
  t.box(s*.073,1.064,.396,.049,.213,.053,iron)
  for(let j=0;j<6;j++)t.panel(s*.391,.652+.056*j,.392,.531,.023,iron)
 }
}
function shelter(q){
 // Brown framed shelter seen opposite the two-wheeler showrooms.
 const t=q.at(0,q.hill(0)+.316,0)
 for(const s of [-1,0,1]){
  t.block(s*3.837,0,.137,.149,-.239,2.71,0x6a4435)
  t.box(s*3.837,.236,0,.268,.521,.244,iron)
 }
 t.box(0,2.697,.445,8.291,.21,1.815,0x49382f)
 t.box(0,2.557,1.289,8.146,.119,.12,0xb29262)
 for(const s of [-1,1]){
  const p=t.at(1.918*s,0,0)
  p.box(0,1.495,0,3.714,1.826,.117,0x5f4032)
  p.panel(0,1.496,.071,3.538,1.623,glass,5)
  p.panel(.061,1.498,.086,3.31,1.462,s<0?0x925243:0x4e6c81)
  for(let j=0;j<4;j++){
   p.panel(-.549,1.926-.153*j,.109,1.522-.09*j,.071,0xe1d6b4)
   p.panel(.843,1.375+.076*j,.102,.872,.041,steel)
  }
  p.box(0,.533,.554,2.834,.087,.449,0x764532)
  for(const u of [-1,1])p.box(1.22*u,.176,.566,.076,.672,.332,iron)
 }
}
function bollard(f){
 const q=f.at(0,f.hill(),0)
 q.pole(0,0,.129,.296,.146,iron,7)
 q.pole(0,0,.291,1.037,.077,0xbc4937,7)
 for(let j=0;j<3;j++)q.pole(0,0,.489+.188*j,.573+.188*j,.082,0xe1dfd1,7)
}
export function northDetails(at,tile){
 for(const [x,z,a,step,slots,h]of rows){
  const f=at(x,z,a),w=step*slots.length
  for(let i=0;i<=slots.length;i++)tile(f,(i-.5)*step,0,.113,4.919,0xe0e0d3,h+.021,1)
  tile(f,(w-step)/2,-2.482,w+.119,.113,0xe0e0d3,h+.023,1)
 }
 for(const [x,z,a,n]of bikes){
  const f=at(x,z,a),w=n*1.411
  for(const s of [-1,1]){
   tile(f,(w-1.411)/2,1.08*s,w+.189,.088,0xe0d9bd,.377,1)
   tile(f,(w-1.411)/2+s*(w+.114)/2,0,.087,2.194,0xe0d9bd,.376,1)
  }
 }
 for(const [x,z,a]of [[-1272.62,1593.84,-1.41],[-1247.29,1597.25,.108],[-1271.62,1802.83,.154],[-1293.44,1946.2,.174]])panel(at(x,z,a))
 for(const [x,z,a]of [[-1264.88,1544,.012],[-1263.69,1800.53,1.718],[-1291.89,1748.19,-1.452]])panel(at(x,z,a),true)
 for(const [x,z,a]of [[-1244.66,1591.49,.018],[-1253.8,1684.85,1.677],[-1273.76,1822.08,1.72],[-1325.32,1972.48,-1.43],[-1271.08,1563.37,.012]])binPair(at(x,z,a))
 for(const [x,z,a]of [[-1265.47,1563.73,.016],[-1291.74,1718.04,-1.43],[-1316.71,1880.22,-1.42],[-1272.81,1888.81,1.7]])cupboard(at(x,z,a))
 shelter(at(ycWest(1776.12)-9.411,1776.12,-1.421))
 for(const [x,z]of [[-1259.14,1595.11],[-1275.52,1577.99],[-1240.27,1578.23],[-1288.63,1813.09],[-1288.63,1819.41],[-1292.58,1946.09],[-1323.72,1972.44]])bollard(at(x,z))
}
