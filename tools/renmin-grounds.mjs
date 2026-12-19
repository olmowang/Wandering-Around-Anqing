import {yichengSquare} from './yicheng-square.mjs'
// Surfaces are fitted to the grid at short intervals. Lane markings follow
// the same grades as the parked models and stop at the pedestrian boundary.
import {Frame,H,rand,tint} from './architecture.mjs'
import {shoppingCrossing} from './renmin-crossing.mjs'
import {parkingRows,bikeRows} from './renmin-layout.mjs'
import {out,read} from './geometry.mjs'
import {shrubbery} from './planting.mjs'
const {sin,cos,PI,ceil,round,min,max,abs}=Math
const silver=0xa09e96,iron=0x484c49,cream=0xdddacb,paint=0xe0dfd9,blue=0x26589b
const yellow=0xdbab3c,cool=0x59686b,chrome=0xb8babb
function tile(f,x,z,w,d,c,y=.132){
 const cols=ceil(w/2.98),rows=ceil(d/2.98)
 const pt=(i,j)=>{
  const u=x+w*(i/cols-.5),v=z+d*(j/rows-.5)
  return [u,f.hill(u,v)+y,v]
 }
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)f.face([pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)],c,9)
}
function stoneBall(q){
 q.lathe(0,0,[[-.086,.262],[.082,.273],[.157,.192],[.284,.317],[.45,.34],[.58,.278],[.715,.104],[.73,.032]],0x9b9a90,10,1,true)
}
function hedgerow(q,w,deep,h=.541){
 q.block(0,0,w+.13,deep+.128,-.36,.25,0x9e8e77)
 q.box(0,.255,0,w+.223,.089,deep+.224,0xc3bbaa)
 q.box(0,.309,0,w,.044,deep,0x615543)
 shrubbery(q,w-.143,deep-.118,.327,h,round(q.x+1888),0x576e38)
}
function pots(q,n){
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*2.523,a=q.at(x,q.hill(x,0)+.15,0)
  a.box(0,.373,0,.792,.833,.819,0x844a34)
  for(const y of [.12,.714])a.box(0,y,0,.848,.084,.869,0x6d412e)
  a.pole(0,0,.776,1.241,.428,0x536831,8,1,.341)
  for(let i=0;i<7;i++){
   const t=i*.897
   a.pole(.269*cos(t),.269*sin(t),.993,1.323+.125*rand(i+j*41),.201,i%3?0x6c833e:0xa35f41,6,1,.109)
  }
 }
}
function parkingSign(q){
 q.pole(0,0,-.127,3.193,.046,silver,7)
 q.box(0,2.81,0,.726,.795,.074,0xd5d2bd)
 q.panel(0,2.81,.05,.661,.733,blue)
 q.panel(-.119,2.801,.073,.082,.512,cream)
 q.panel(.005,3.012,.073,.273,.076,cream)
 q.panel(.005,2.799,.073,.273,.077,cream)
 q.panel(.131,2.918,.072,.066,.239,cream)
 q.box(0,2.117,0,.817,.43,.079,cream)
 for(let i=-1;i<=1;i++)q.panel(0,2.113+i*.097,.06,i?.612:.434,.037,cool)
}
function cabinet(f,w=.935){
 f.block(0,0,w+.073,.581,-.228,.176,0x7b7b74)
 f.box(0,.847,0,w,1.36,.516,0x7f8a7f)
 f.box(0,1.579,0,w+.113,.106,.609,0x68776e)
 for(const s of [-1,1]){
  f.panel(s*w*.241,.839,.273,.439*w,1.215,0x8b9082)
  f.box(s*.08,.863,.296,.027,.134,.035,0x404542)
  for(let k=0;k<5;k++)f.panel(s*w*.241,.395+k*.071,.295,.343*w,.027,0x4d5c52)
 }
}
function bins(q){
 for(const k of [-1,1]){
  const a=q.at(.301*k,0,0),c=k===1?0x446c55:0x415160
  a.box(0,.487,0,.556,.991,.521,c)
  a.box(0,1.031,-.036,.577,.137,.531,tint(c,1.193))
  a.panel(0,.833,.278,.427,.182,0x2f3833)
  a.panel(0,.531,.273,.217,.146,0xc0c2b7)
  a.panel(0,.404,.279,.266,.044,0xd1cfc0)
 }
}
function stop(q,w){
 // Low green-framed panels on both sides with an abstract local map,
 // a route strip and poster colours. No timetable or sponsor claims.
 const r=w/2,n=3,span=(w-.18)/n
 for(let x of [-r+.082,r-.082]){
  q.block(x,0,.148,.148,-.22,2.284,0x25604f)
  for(let y of [.228,.485])q.box(x,y,0,.151,.096,.151,yellow)
  q.box(x,.054,0,.236,.108,.292,iron)
 }
 q.box(0,1.321,0,w-.203,1.678,.124,0x283e37)
 q.box(0,2.256,.052,w+.266,.152,.405,0x235444)
 q.box(0,2.371,.044,w+.293,.071,.442,0x428367)
 q.box(0,2.124,.173,w-.16,.037,.069,0xe8e2c9,0,7)
 for(const side of [0,PI]){
  const f=q.at(0,0,0,side)
  for(let j=0;j<n;j++){
   const a=f.at((j-1)*span,0,.091)
   a.panel(0,1.316,0,span-.053,1.539,[0xbbbaa7,0xb06454,0x8bafae][j])
   a.panel(0,1.946,.018,span-.069,.252,j===1?0x9d362e:0x28715f)
   for(let i=0;i<7;i++)a.panel((i-3)*.115,1.948,.036,.081,.108,0xe9e1cc)
   if(j===0){
    for(let i=-2;i<=2;i++){
     a.panel(i*span*.159,1.244,.023,.038,.937,i%2?0x695e58:0x8a5142)
     for(let m=-2;m<=2;m++)a.panel(i*span*.159,1.198+.221*m,.036,.083,.07,cream)
    }
   }else{
    for(let m=0;m<6;m++){
     const x=span*(m*.143-.355),h=.146+rand(m+j*13)*.555
     a.panel(x,.846+h*.5,.031,span*.127,h,j===1?0xd0aa7a:0x546c74)
    }
    for(let i=-1;i<=1;i++)a.panel(0,1.652+i*.073,.026,span*(i?.63:.801),.029,cream)
    a.panel(0,.689,.022,span-.086,.172,j===1?0x8c4440:0x407873)
   }
  }
 }
}
function gated(q,w,red=false){
 const n=ceil(w/3.21),span=w/n,base=red?0x923e33:0x89857d,top=red?0xa65642:0xb4aea3
 for(let j=0;j<n;j++){
  const x=span*(j+.5-n*.5),a=q.at(x,q.hill(x,0)+.141,0)
  a.block(0,0,span+.022,.322,-.209,.459,base)
  a.box(0,.476,0,span+.03,.103,.385,top)
  for(let k of [0,1]){
   if(k&&j!==n-1)continue
   const u=(k-.5)*span
   a.block(u,0,.389,.4,-.149,1.81,base)
   a.box(u,1.856,0,.493,.096,.493,top)
  }
  for(let h of [.662,1.628])a.box(0,h,0,span-.254,.055,.071,iron)
  for(let i=1;i<16;i++)a.box((i/16-.5)*(span-.291),1.097,0,.033,1.187,.043,iron)
 }
}
function courtyard(at){
 // The 234 entrance and oval green lie between two distinct driveways.
 const f=at(-627.58,2570.96)
 tile(f,-2.35,-12.2,27.94,39.87,0x989691)
 tile(f,-4.25,3.34,23.81,4.312,0xb4ad9f,.15)
 gated(at(-648.63,2571.783,-.028),27.83,true)
 cabinet(at(-638.24,2573.68))
 for(const u of [-6.41,-4.396,-2.416,-.451,4.38,6.349])stoneBall(at(-627.58+u,2576.947))
 const post=at(-616.877,2571.819,-.023)
 post.block(0,0,7.463,.362,-.312,2.24,0x989489)
 post.box(0,2.31,0,7.563,.152,.463,0x746755)
 post.panel(0,1.262,.223,7.184,1.838,0xaa5142)
 for(let i=0;i<2;i++)for(let j=-4;j<=4;j++)post.panel(j*.662,1.014+i*.543,.235,.493,.293,0xe3bc71)
 for(let j=-3;j<=3;j++){
  const x=j*.972,a=post.at(x,0,.665)
  a.bar([0,.063,-.338],[0,.063,.379],.059,.071,iron)
  a.box(0,.516,0,.073,1.047,.071,0x37669c)
  a.box(0,.623,0,.077,.211,.076,cream)
  if(j<3)for(let v of [.244,.972])a.box(.479,v,0,.983,.054,.063,0xb8c0c8)
 }
 for(let i=-7;i<=7;i++){
  const x=-626.4+.53*i
  tile(at(x,2577.78),0,0,.523,.358,i%2?yellow:iron,.194)
 }
 // Individual paving stripes stop before the two kerbs.
 zebra(at(-622.86,2590.13,-.005),15.74,3.862)
 const center=at(-639.791,2552.332,.202)
 const pos=(i,u,h)=>[u*5.25*cos(i*PI/16),h,u*9.789*sin(i*PI/16)]
 for(let i=0;i<32;i++){
  center.face([[0,.21,0],pos(i+1,.964,.21),pos(i,.964,.21)],0x647e47)
  center.face([pos(i,.963,.21),pos(i+1,.963,.21),pos(i+1,1.028,.21),pos(i,1.028,.21)],0xb2a68e)
  center.bar(pos(i,1,.176),pos(i+1,1,.176),.126,.235,0xa29a8d)
 }
 for(let j=0;j<12;j++){
  const [x,,z]=pos(j*8/3,.67,.3)
  center.pole(x,z,.209,.771,1.086,0x517140,7,1,.632)
 }
 pots(at(-630.991,2566.302),3)
 gated(at(-563.535,2573.35,-.022),51.752)
}
function zebra(q,w,d){
 const n=round(w/.893)
 for(let i=0;i<n;i++)tile(q,0,w*((i+.5)/n-.5),d,w/n*.489,0xe2dece,.204)
}
function median(q,w){
 // Narrow inverted-U modules with dark shoes, as seen from the hotel.
 const n=ceil(w/3.46),span=w/n,m=12
 for(let j=0;j<n;j++){
  const u=span*(j-n/2),a=q.at(u,q.hill(u,0)+.168,0)
  const z=0,dh=a.hill(span,0)+.168
  a.bar([0,.144,z],[span,.144+dh,z],.056,.074,paint)
  for(let i=0;i<=1;i++){
   if(i&&j<n-1)continue
   const x=span*i,y=i*dh
   a.box(x,y+.068,z,.254,.117,.301,iron)
   a.pole(x,z,y+.1,y+1.028,.051,paint,6)
   a.box(x,y+.905,z,.109,.126,.112,0x35577d)
  }
  for(let i=0;i<m;i++){
   const x=span*(i+.5)/m,y=x*dh/span,r=span*.401/m
   for(const k of [-1,1]){
    a.box(x+r*k,y+.518,z,.031,.718,.03,paint)
    a.bar([x+r*k,y+.877,z],[x,y+.975,z],.035,.035,paint)
   }
  }
 }
}
function forecourts(at){
 // Tall green enclosure on the island at the plaza corner. Leave a clear
 // drop-off lane between the two rows of parked cars and the low block.
 const q=at(-1494.7,2557.997,.081)
 tile(q,0,0,87.114,26.38,0x8d8b86)
 tile(q,-21.907,-12.17,43.313,7.892,0xb1aba2,.149)
 tile(q,27.69,-.381,51.17,8.479,0x65676a,.165)
 for(let i=-3;i<=3;i++)tile(q,27.18+i*6.3,-.291,3.786,.125,cream,.189)
 for(const side of [-1,1])tile(q,27.11,-.185+side*3.947,52.604,.136,paint,.189)
 const island=at(-1450.46,2572.206,.08)
 for(const [x,z,width,depth,y] of [[.1,.74,9.411,1.82,.977],[1.58,-1.632,7.19,1.242,1.14],[-2.973,-1.526,1.595,1.669,.883]]){
  hedgerow(island.at(x,0,z),width,depth,y)
 }
 for(let j=-3;j<=3;j++){
  const x=j*1.283,y=1.061+rand(j*17)*.564
  island.lathe(x,.911,[[.427,.327],[y,.863],[y+.396,.719],[y+.715,.324]],tint(0x56703f,.893+.217*rand(j+54)),8,1,true)
 }
 bins(at(-1439.664,2577.878,-1.034))
 parkingSign(at(-1465.78,2576.664,.079))
 const entrance=at(-1461.21,2556.87,-1.483)
 for(const k of [-1,1]){
  const a=entrance.at(k*4.482,0,0)
  a.box(0,.164,0,.859,.315,4.882,0xb8b4a3)
  a.box(0,.858,.89,.549,1.185,.582,0xe3a441)
  a.box(0,1.514,.89,.476,.156,.524,iron)
  a.box(0,1.607,.884,.233,.057,.366,0xc64933)
  a.pole(0,-.83,.2,2.461,.053,iron,7)
  a.box(0,2.257,-.867,.338,.188,.547,silver)
  for(let j=0;j<9;j++){
   const z=-.334+.371*j
   a.box(0,1.535+.317*j,z,.089,.428,.097,j%2?0xd35c34:cream)
  }
 }
 for(let i=-4;i<=4;i++)if(i)stoneBall(at(-1404.74+i*1.51,2576.84+i*.074))
 parkingSign(at(-1369.6,2580.17,.083))
 bins(at(-1341.75,2580.73))
 cabinet(at(-1375.61,2580.437),1.29)
 stop(at(-1355.328,2580.786,.015),4.23)
 hedgerow(at(-1376.8,2576.49,.017),4.459,1.776,.631)
 // Rental bicycle and scooter racks sit behind the tactile paving.
 for(const [x,z,a,n] of bikeRows){
  const p=at(x,z,a),length=n*1.364+.24
  if(x> -1400&&x< -250&&z<2583)continue
  tile(p,(n-1)*.682,0,length,2.183,0x8e908c,.17)
  for(const side of [-1,1])tile(p,(n-1)*.682,side*1.06,length,.063,cream,.185)
  for(let i=0;i<=n;i++)tile(p,(i-.5)*1.364,.788,.058,.492,cream,.187)
 }
 for(const [x,z,a,p,slots,turn=PI/2] of parkingRows){
  const t=at(x,z,a),w=slots.length*p,long=turn===0?2.71:5.36
  const start=(slots.length-1)*p*.5
  tile(t,start,0,w+.093,long,0x8e8a84,.154)
  for(const s of [-1,1])tile(t,start,s*(long-.116)*.5,w,.082,paint,.182)
  for(let i=0;i<=slots.length;i++){
   tile(t,(i-.5)*p,0,.093,long-.118,paint,.18)
   if(i===slots.length||!turn)continue
   const u=p*i
   const stop=t.at(u,t.hill(u,-1.625)+.167,-1.625)
   stop.box(0,.061,0,1.647,.127,.148,0x504d46)
   for(let j of [-1,1])stop.box(j*.451,.076,0,.253,.117,.159,yellow)
  }
 }
}
function easternEdge(at){
 // The brick and pale offices stand back from the kerb at different depths.
 for(const [x,z]of [[-1178.835,2577.42],[-1042.44,2579.163],[-905.17,2563.1],[-752.362,2577.932],[-274.021,2577.204],[-44.49,2574.66],[5.805,2575.109]]){
  parkingSign(at(x,z))
 }
 for(const [x,z]of [[-1228.8,2579.32],[-1069.924,2578.489],[-833.172,2579.172],[-700.171,2577.644],[-524.197,2576.113],[-304.131,2575.778],[-87.044,2575.261],[103.11,2573.18]])bins(at(x,z))
 for(const [x,z]of [[-1232.46,2579.14],[-1198.474,2577.37],[-777.491,2578.921],[-468.354,2575.41],[-159.85,2573.566],[76.552,2573.832]])cabinet(at(x,z),1.387)
 stop(at(-90.346,2574.99,-.007),5.139)
 stop(at(-14.449,2599.68,PI-.005),4.251)
 // Keep the central and side driveways open. The old construction fences
 // in the 2018 view have not been carried over to the completed buildings.
 // The later ground photographs show shops on the south side as well.
 // Follow their separate setbacks. The side street at x=-254 stays open.
 for(const [x,z,w,d,a] of [[-549.191,2604.848,57.16,6.669,-.017],
  [-474.118,2604.983,55.18,6.87,.0176],[-365.87,2606.217,61.68,9.342,.016],
  [-289.187,2607.068,55.18,12.591,-.03],[-201.465,2603.34,81.244,6.051,.008],
  [-105.385,2604.287,79.453,9.907,-.015],[-19.715,2602.311,64.218,7.897,-.01],
  [56.346,2601.726,66.875,6.977,-.007]]){
  const t=at(x,z,a)
  tile(t,0,0,w,d,0xaaa69b,.129)
  tile(t,0,d*.5-2.267,w,.244,0x787771,.161)
 }
 const portal=at(-326.193,2623.931)
 tile(portal,0,-.812,20.574,42.658,0xb6ad9b,.134)
 tile(portal,0,-.682,7.001,43.387,0x64696b,.162)
 tile(portal,-7.041,19.434,65.138,6.118,0x898a85,.094)
 for(const s of [-1,1]){
  tile(portal,3.24*s,-.635,.083,42.459,paint,.183)
  const curb=3.61*s
  for(let i=0;i<15;i++){
   const z=i*2.76-21.334,t=portal.at(curb,0,z)
   t.bar([0,t.hill()+.219,0],[0,t.hill(0,2.78)+.219,2.78],.222,.142,silver)
  }
  hedgerow(portal.at(7.248*s,0,9.231,PI/2),6.671,1.34,.446)
 }
 for(let k of [-1,1]){
  const t=at(-254.43+k*5.041,2640.8,PI*.5)
  tile(t,0,0,78.411,3.119,0xaba69d,.121)
 }
 tile(at(-511,2622.513),0,0,21.91,39.835,0xa69f93,.122)
 tile(at(-511,2623.091),0,0,6.145,39.832,0x737271,.17)
 tile(at(-154,2618.561),0,0,14.612,31.848,0x9f988f,.119)
 for(const x of [-158.738,-151.232])hedgerow(at(x,2621.983,PI*.5),5.928,1.14,.531)
 for(const x of [-332.46,-319.86])stoneBall(at(x,2606.228))
 const walk=at(17.996,2621.64)
 tile(walk,0,.521,10.793,43.574,0x848586,.141)
 tile(walk,0,.421,6.432,42.841,0x6c7072,.161)
 for(const k of [-1,1]){
  tile(walk,k*2.912,.41,.101,42.39,cream,.198)
  hedgerow(walk.at(k*4.028,0,-14.764,PI/2),3.831,1.282,.623)
  hedgerow(walk.at(k*4.15,0,1.423,PI/2),6.049,1.393,.711)
  const door=walk.at(k*2.918,0,-2.321)
  door.box(0,.824,0,.279,1.611,.393,0x4e5955)
  door.box(0,1.688,0,.331,.182,.439,0xbdb5a7)
  door.box(0,.174,0,.472,.283,.498,0x999482)
 }
 tile(walk,0,-16.589,5.653,.117,yellow,.189)
 for(let k=0;k<5;k++){
  const z=-16.157+.801*k
  walk.bar([-2.786,walk.hill(-2.786,z)+.197,z],[2.786,walk.hill(2.786,z+2.645)+.197,z+2.645],.066,.034,yellow)
 }
 const green=at(-418,2619.953,.004)
 tile(green,0,0,43.881,31.765,0xaaa69b)
 tile(green,1.411,.132,6.646,31.78,0x948b7b,.175)
 for(const side of [-1,1]){
  const x=1.421+side*9.862
  tile(green,x,.043,12.07,9.68,0x727d58,.171)
  for(const k of [-1,1])hedgerow(green.at(x,0,4.24*k),11.883,1.159,.548)
  pots(at(-416.34+side*16.972,2620.235,PI/2),4)
 }
 for(const x of [-418.752,-416.981,-414.711,-412.766]){
  const f=at(x,2633.996)
  f.pole(0,0,.012,.807,.091,iron,8)
  f.pole(0,0,.639,.801,.096,yellow,8)
 }
 pots(at(-264.461,2606.235,PI/2),3)
 zebra(at(-254.791,2588.476),15.29,3.832)
 zebra(at(-61.696,2586.817),15.14,3.845)
 // Closely spaced divider loops only on the photographed approach. Use
 // the two actual axes to keep the posts clear of the innermost lanes.
 const roads=read(out+'roads.json')
 function axis(id){
  const path=roads.find(row=>row[0]===id)[7].slice().sort((a,b)=>a[0]-b[0])
  return x=>{
   const k=path.findIndex(v=>v[0]>x)
   const [u,v]=path[k-1],[X,Z]=path[k]
   return -v-(Z-v)*(x-u)/(X-u)
  }
 }
 const a=axis('w303897682'),b=axis('w547968829')
 const center=x=>(a(x)+b(x))*.5
 for(const [x,X] of [[-909.84,-879.33],[-875,-840.63]]){
  const s=(x+X)/2
  median(at(s,center(s),Math.atan2(center(X)-center(x),X-x)),X-x)
 }
}
export function renminGrounds(groups){
 const at=(x,z,a=0)=>{
  const cell=groups.get(round(x/624)*624+',2496')
  if(!cell)throw Error('人民路广场缺少地面网格 '+x)
  return new Frame({mesh:cell.m,lod:2},x,H(x,z)+.156,z,a).set(9,44)
 }
 courtyard(at)
 yichengSquare(at)
 shoppingCrossing(at)
 forecourts(at)
 easternEdge(at)
}

// These two forecourts lie beyond the last 624 m centre cell. Use the
// bridge's dedicated tile for the surfaces so their origins stay nearby.
export function xinheGrounds(mesh){
 const at=(x,z,a=0)=>new Frame({mesh,lod:2},x,H(x,z)+.156,z,a).set(9,44)
 const g=at(320,2547.961)
 tile(g,0,9.432,7.346,26.032,0x8b8c87,.19)
 tile(g,-4.929,-4.709,73.757,9.151,0x96938a,.169)
 tile(g,.463,-13.819,14.535,24.449,0x918f88,.139)
 for(const side of [-1,1]){
  const x=side*2.332
  tile(g,x,5.078,.117,6.186,paint,.217)
  for(let j=0;j<3;j++){
   const z=2.071+j*2.168,t=g.at(side*2.784,g.hill(side*2.784,z)+.184,z)
   t.pole(0,0,-.132,.816,.078,iron,8)
   t.pole(0,0,.472,.678,.085,yellow,8)
   t.pole(0,0,.775,.858,.093,silver,8)
  }
 }
 cabinet(at(315.55,2556.176,PI*.5),1.884)
 hedgerow(at(326.936,2548.74),5.759,1.133,.762)
 hedgerow(at(309.775,2549.666),6.575,1.161,.762)
 for(const k of [298.1,301.02,303.94,306.86,309.78])
  tile(g,k-320,4.181,.096,5.17,paint,.161)
 for(const k of [-1,1]){
  const p=at(320+k*8.705,2536.834,PI*.5)
  hedgerow(p,9.229,1.497,.914)
 }
 pots(at(325.008,2530.363,PI*.5),3)
 bins(at(327.693,2547.118,PI))
 for(const side of [-1,1]){
  const q=at(320+side*1.04,2554.711)
  for(const sign of [-1,1]){
   const x=.417*sign
   q.bar([0,q.hill(0,-.554)+.212,-.554],[x,q.hill(x,.183)+.212,.183],.099,.026,cream)
  }
  tile(q,0,.562,.138,1.992,cream,.218)
 }
 // Driveway at the south-west corner of Dujiang Road. Keep the exit
 // towards both streets clear. The small pylon carries no fuel prices.
 // Paving in front of the separated riverfront buildings and the bow.
 const shops=at(557.44,2562.704,-.067)
 tile(shops,-18.051,.002,116.03,10.15,0x999388,.147)
 tile(at(594.545,2558.157,-.648),0,0,37.134,13.975,0x9b978e,.149)
 tile(at(610.072,2544.425,-1.18),0,0,34.683,14.926,0x99958e,.151)
 tile(at(617.973,2543.339),0,0,11.854,38.195,0x9c978b,.152)
 tile(at(535.77,2592.426,-.049),0,0,95.553,6.711,0x9d9b96,.154)
 tile(at(667,2596.661),2.49,.123,45.99,13.281,0x9a9690,.153)
 tile(at(650.229,2611.943),0,0,8.98,43.698,0x999796,.149)
 tile(at(685.624,2561.983,-.06),0,0,83.112,8.61,0x9d9890,.143)
 tile(at(740.613,2558.357,-.057),0,0,59.164,8.571,0x9d9890,.143)
 tile(at(730.249,2599.853,-.06),0,0,84.429,11.472,0x9a9690,.143)
 for(const x of [653.72,658.41,673.32,680.43,686.13])stoneBall(at(x,2590.406))
 for(const x of [565.147,576.104,591.874])pots(at(x,2561.641),2)
 const a=at(603.461,2607.887)
 tile(a,1.008,-.966,44.457,38.291,0x9a9993,.125)
 tile(a,22.311,2.76,9.71,25.809,0xaaa69e,.14)
 tile(a,.757,-19.417,44.731,5.683,0xaba69c,.14)
 const pole=at(618.036,2594.219,-2.314)
 pole.block(0,0,1.687,.55,-.259,5.521,silver)
 pole.box(0,5.203,0,1.837,.996,.716,0xd7d1c4)
 for(const k of [0,PI]){
  const side=pole.radial(k,.377)
  side.panel(0,5.222,0,.835,.295,0x9d332c)
  for(let i=0;i<4;i++){
   side.panel(0,4.34-i*.54,0,1.62,.492,i===3?0x757574:0xa92c27)
   side.panel(-.481,4.331-i*.54,.02,.453,.118,0xdcd7c7)
  }
 }
 for(const x of [613.522,621.509]){
  hedgerow(at(x,2593.476,-.06),4.02,2.018,1.026)
 }
 hedgerow(at(624.842,2596.771,1.55),6.614,1.667,.923)
 cabinet(at(625.739,2591.835,1.554))
 for(const s of [1,-1])for(let i=0;i<4;i++){
  const t=at(586.644+i*4.45,2589.438,-.07)
  t.bar([s*1.96,0,0],[0,0,0],.053,.036,cream)
 }
 for(let i=0;i<8;i++)tile(a,-20.019+i*5.306,14.861,.097,5.31,cream,.156)
}
