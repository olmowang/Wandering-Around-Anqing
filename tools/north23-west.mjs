// South verge of Linghu Road. Distances are in the scene's metre grid.
// Follow each bend of the two centre lines and leave the access roads open.
import {H,stairs,tint,rand} from './architecture.mjs'
import {axis} from './north23-axis.mjs'
const {min,ceil,cos,sin,PI,hypot,atan2,round}=Math
const road=axis('w313048441',false),opposite=axis('w424803755',false)
const shuangjing=axis('w330310132')
const steel=0xbab8ac,paint=0xe2dfcf,paving=0xb8b19f,rose=0x9f6b5e,stone=0xa49f90,iron=0x5a6061
function band(at,a,b,u,v,c,y=.307,flag=9){
 const n=ceil((b-a)/3.896),m=ceil((v-u)/4.12)
 for(let j=0;j<n;j++){
  const x=a+(b-a)*j/n,X=a+(b-a)*(j+1)/n
  const f=at(x,road(x))
  const pt=(x,k)=>{
   const z=road(x)+u+k*(v-u)/m
   return [x,H(x,z)+y,z]
  }
  for(let k=0;k<m;k++)f.m.face([pt(x,k),pt(x,k+1),pt(X,k+1),pt(X,k)],c,flag)
 }
}
function shrubs(t,l,d,height=.454){
 const n=ceil(l/1.219),w=l/n
 for(let j=0;j<n;j++){
  const x=(j+(1-n)*.5)*w,y=t.hill(x,0)
  const p=t.at(x,y,0),v=round(712*p.x+173*p.z),c=tint(0x617336,.911+.207*rand(v))
  p.block(0,0,w+.012,d+.124,.196,.499,0x918777)
  p.box(0,.461,0,w+.027,.116,d+.19,0xc3baa8)
  p.block(0,0,w+.029,d,.477,.432+height,tint(c,.826),c)
  for(let k=0;k<2;k++){
   const z=(k-.5)*d*.433
   p.pole((k-.5)*.453,z,.344+height,.501+height+rand(v+k)*.114,min(d*.439,.637),c,6,1,min(.417,d*.41))
  }
 }
}
function avenueLight(q){
 q.pole(0,0,.223,6.557,.08,0x32533f,7,1,.049)
 q.pole(0,0,.208,1.926,.139,0x39624b,7,1,.091)
 for(let i=0;i<10;i++){
  const y=3.021+.361*i,w=.664-.043*i
  for(const s of [-1,1]){
   q.bar([0,y,0],[w*s,y+.437,0],.047,.049,0x52704e)
   q.beam([w*s,y+.437,0],[(w+.11)*s,y+.645,0],.122,0xd1d2bd,5,7,.076,true)
  }
 }
}
function shelter(q){
 const steel=0x513e38
 for(let k=0;k<3;k++){
  const x=(k-1)*3.683,f=q.at(x,q.hill(x)+.315,0)
  for(const s of [-1,1]){
   f.block(s*1.707,.019,.109,.117,-.228,2.322,steel)
   f.box(1.705*s,.118,.019,.217,.259,.289,steel)
  }
  f.box(0,1.324,0,3.381,1.633,.149,steel)
  f.panel(0,1.336,.099,3.212,1.455,k===1?0x87382f:0x834636)
  f.panel(0,1.813,.122,2.217,.108,0xdbb070)
  for(let j=0;j<4;j++)f.panel(.535,1.424-j*.151,.123,1.883-j*.067,.047,0xd3b78e)
  f.panel(-.994,1.204,.127,.872,.851,k===0?0xb27445:0x976046)
  f.box(0,2.362,.189,3.627,.137,.728,steel)
  f.box(0,2.421,.172,3.664,.106,.821,0x866452)
 }
}
function sideSteps(q){
 // The small stairs stand between the shop rows. Their landing turns
 // along the upper wall instead of rising into the adjoining eaves.
 const t=q.at(0,.308,0)
 stairs(t,2.436,1.81,4.224,{n:12,side:.195,c:0xb1ac9b,wall:.447})
 t.block(0,-5.469,2.842,2.576,-.176,1.807,0x867765,0xbdb398)
 for(const s of [-1,1])t.box(1.321*s,1.914,-5.459,.192,.668,2.621,0xaaa08f)
 for(let j=0;j<3;j++)t.block(-1.994-j*.884,-6.079,.895,1.746,-.384,1.761-j*.335,0xa89d8c)
}
function wallAndLane(at,tile){
 const gate=at(-1494.08,1598.67,.004)
 tile(gate,0,23.98,18.378,49.714,0x8b8a82,.173,1)
 for(const s of [-1,1]){
  tile(gate,s*4.212,21.357,.157,42.44,0xd1c5a1,.21,1)
  shrubs(gate.at(s*4.348,0,23.31),1.079,1.124,.581)
  for(let j=0;j<4;j++){
   const t=gate.at(s*4.31,0,4.289+j*3.215)
   t.pole(0,0,t.hill()+.164,t.hill()+.572,.407,0x91735b,7,1,.529)
   t.pole(0,0,t.hill()+.521,t.hill()+.918,.573,j%2?0x5d7737:0x834748,8,1,.384)
  }
 }
 tile(at(-1444.18,1613.2,.016),0,0,44.012,54.03,0xa8a59e,.19,1)
 for(const x of [-1452.32,-1436.4]){
  const q=at(x,1617.46,.015)
  for(const s of [-1,1]){
   tile(q,s*.996,0,.126,19.87,paint,.231,1)
   tile(q,0,s*10,2.1,.12,paint,.231,1)
  }
 }
 for(const [x,z,w,d]of [[-1422.92,1608.29,1.414,13.76],[-1458.99,1624,1.93,19.46]]){
  const q=at(x,z,PI/2)
  shrubs(q,d,w)
 }
 for(let j=0;j<4;j++){
  const t=at(-1420.87,1601.35+j*3.663)
  t.pole(0,0,.11,.816,.088,0xb6553d,7)
  t.pole(0,0,.426,.614,.092,paint,7)
 }
 const b=at(-1543.16,1590.34,PI+.011)
 shelter(b)
 for(const x of [-1562.43,-1592.28,-1618.44,-1643.14])shrubs(at(x,road(x)+11.64,.012),14.3,2.714,.598)
 for(const [x,z]of [[-1452.1,1596.17],[-1436.19,1596.39]]){
  const t=at(x,z,.018)
  t.box(0,.896,0,2.218,1.561,.853,0x536851)
  t.box(0,1.724,0,2.374,.117,.933,0x81947d)
  for(const s of [0,PI]){
   const a=t.radial(s,.457)
   a.panel(0,.883,.02,2.025,1.283,0x667965)
   a.panel(0,.871,.05,.061,1.232,0xbbbea3)
   for(let j=0;j<4;j++)a.panel(0,.568+j*.097,.079,1.733,.037,0x434d43)
   a.box(.135,1.19,.078,.041,.212,.068,steel)
  }
 }
}
const cars=[
 [-1444.52,1598.37,-1.557,0,.208],[-1460.1,1606.39,1.59,2,.21],
 [-1424.67,1619.47,1.511,3,.213],[-1449.18,1598.78,1.548,1,.212],
 [-1471.57,1610.77,1.6,0,.193],[-1481.27,1617.26,1.53,0,.196]
]
const eastBays=[1639.21,1645.17,1651.13,1657.09,1663.05,1676.8,1682.76,1688.72]
const twoWheelers=[
 [-1407.61,1593.27,.018,5],[-1399.04,1593.29,.018,3],
 [-1461.4,1593.4,.007,4],[-1529.21,1592.02,.009,5],
 [-1674.94,1589.602,.019,4],[-1698.48,1589.15,.016,5],
 [-1736.72,1587.96,.198,4],[-1761.96,1582.11,.195,3],
 [-1819.91,1563.54,.362,5],[-1857.73,1546.53,.392,3],
 [-1908.42,1522.31,.452,4],[-1961.14,1493.78,.455,4],
 [-1920.63,1644.61,1.952,3]
]
export function westParking(park){
 function place(X,Z,a,k,h){
  const x=round(X*3)/3,z=round(Z*3)/3,dx=cos(a),dz=sin(a)
  park(x,H(x,z)+h,z,atan2(dz,dx),.5*(H(x+dx,z+dz)-H(x-dx,z-dz)),k)
 }
 for(const c of cars)place(...c)
 for(let i=0;i<eastBays.length;i++){
  const z=eastBays[i]
  if(i!==2&&i!==4&&i!==5)place(shuangjing(z)+8.643,z,1.864,i%3,.264)
 }
 for(const [x,z,a,n]of twoWheelers)for(let j=0;j<n;j++){
  const d=1.467*j
  place(x+d*cos(a),z+d*sin(a),a+1.081+.049*(j%4),j%3?6:7,.346)
 }
}
export function westGround({at,tile,guard,zebra,arrow,strip}){
 for(const [a,b,width]of [[-2152.27,-2071.33,32.47],[-2071.33,-1959.71,29.61],[-1959.71,-1890.36,25.11],
  [-1872.1,-1853.7,16.36],[-1853.7,-1778.4,27.73],[-1778.4,-1729.4,21.55],[-1729.4,-1672.3,20.64],
  [-1672.3,-1499.5,20.36],[-1499.5,-1487.12,16.31],[-1487.12,-1464.23,31.31],[-1423.21,-1359.39,19.84]]){
  band(at,a,b,7.104,width,paving)
  band(at,a,b,7.434,10.698,rose,.338)
  band(at,a,b,11.153,11.429,0x988569,.347,1)
  band(at,a,b,12.047,12.344,0xc9a957,.348,1)
 }
 for(const [a,b]of [[-1855.49,-1782.85],[-1776.2,-1729.81],[-1727.26,-1684.49],[-1484.68,-1384.7]]){
  const center=x=>(road(x)+opposite(x))*.5
  const z=center(a),Z=center(b),l=hypot(b-a,Z-z),q=at((a+b)/2,(z+Z)/2,atan2(Z-z,b-a))
  tile(q,0,0,l,1.378,0x777779,.321,1)
  for(const s of [-1,1])tile(q,0,s*.419,l-.137,.126,0xd5a13d,.353,1)
  guard(q,l-.616,.344)
 }
 for(const x of [-1672,-1494.12]){
  const a=road(x),b=opposite(x)
  zebra(at(x,(a+b)/2,.01),(a-b)+8.21)
 }
 for(const x of [-2061.81,-2006.23,-1952.03,-1918.61]){
  const q=at(x,road(x)+11.762,.458)
  if(x===-2006.23||x===-1918.61)avenueLight(q)
  shrubs(q,23.217,2.139,.482)
 }
 for(const [x,s] of [[-1914.6,1],[-1846.22,-1],[-1807.2,-1]]){
  const a=x< -1878?.457:.366,t=at(x,s===1?road(x):opposite(x),s*PI/2+a)
  arrow(t.at(-1.997,0,0))
  arrow(t.at(1.997,0,0),1)
 }
 wallAndLane(at,tile)
 for(const [a,b,left,right]of [[1534.91,1562,25.14,17.63],[1562,1596,11.43,13.75],[1596,1626.8,10.52,19.55],
  [1626.8,1695.28,9.85,17.727],[1695.28,1703.9,9.843,16],[1703.9,1743.5,11.712,15.91],
  [1743.5,1791.74,10.793,14.486],[1791.74,1813.68,14.183,17.538]]){
  strip(at,shuangjing,a,b,-left,-5.762,0xb7af9f,.259)
  strip(at,shuangjing,a,b,5.762,right,0xb6ae9d,.255)
  for(const side of [-1,1])strip(at,shuangjing,a,b,6.177*side-.149,6.177*side+.149,0xa69165,.283,0,1)
 }
 for(const z of eastBays){
  const q=at(shuangjing(z)+8.643,z,1.866)
  tile(q,0,0,6.005,2.64,0x919389,.277,1)
  for(const side of [-1,1])tile(q,side*2.863,0,.101,2.537,paint,.307,1)
  tile(q,0,1.258,5.782,.097,paint,.309,1)
 }
 const greenCorner=at(-2156.4,1415.69,.121)
 tile(greenCorner,0,0,33.57,43.9,0xafa99b,.201)
 for(const k of [-1,1])tile(greenCorner,6.871*k,1.73,.226,27.62,0x8e887e,.231,1)
 shrubs(at(-2166.68,1411.73,1.7169),11.11,1.087,.547)
 const bend=at(-1897.6,1532.5,.467)
 tile(bend,0,0,12.936,10.673,0xad7259,.329)
 for(let j=0;j<3;j++){
  const x=-1896.14-j*1.35,z=1538.23-j*1.763
  const t=at(x,z,-.626)
  t.block(0,0,2.293,1.254,-.14,.38,0x8d745c,0xb59376)
 }
 sideSteps(at(-1902.2,1562.13,-1.245))
 for(const z of [1679.08,1734.64]){
  const q=at(shuangjing(z),z,.292)
  for(let s of [-1,1])tile(q,2.025*s,0,.122,3.813,paint,.185,1)
 }
}
