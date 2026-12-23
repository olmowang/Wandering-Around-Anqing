import {east23Lanes} from './east23-lanes.mjs'
import {out} from './geometry.mjs'
// East district: placement follows the two independent road axes, with
// stationing by x along Huazhong West and by z along both north-south roads.
import {Frame,H,read,rand,PI,sin,cos,atan2,round,ceil,hypot} from './architecture.mjs'
const ivory=0xdddccd,yellow=0xc4933d,black=0x484a47,stone=0x9c968c
function road(key,axis){
 const p=read(out+'roads.json').find(r=>r[0]===key)[7].map(([x,n])=>[x,-n])
 return s=>{
  const i=p.findIndex((v,k)=>k>0&&(s-v[axis])*(s-p[k-1][axis])<=0)
  if(i<1)throw Error('华中西路周边道路超出采样范围 '+key+' '+s)
  const [x,z]=p[i-1],[u,v]=p[i],t=(s-p[i-1][axis])/(p[i][axis]-p[i-1][axis])
  return [x+(u-x)*t,z+(v-z)*t,atan2(v-z,u-x)]
 }
}
// All horizontal surfaces follow the same height field as the route.
// A few short pieces replace a single tilted plane on a longer slope.
function tile(q,x,z,w,d,y,c,flag=1){
 const n=ceil(w/3.5),m=ceil(d/3.5)
 function p(i,j){
  const a=x+w*(i/n-.5),b=z+d*(j/m-.5)
  return [a,q.hill(a,b)+y,b]
 }
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)q.face([p(i,j),p(i,j+1),p(i+1,j+1),p(i+1,j)],c,flag)
}
function paint(q,pts,c=ivory){
 q.face(pts.map(([x,z])=>[x,q.hill(x,z)+.237,z]),c)
}
function line(q,x,z,a,b,w=.127,c=ivory){
 const dx=a-x,dz=b-z,d=hypot(dx,dz),u=dz*w*.5/d,v=-dx*w*.5/d
 paint(q,[[x+u,z+v],[x-u,z-v],[a-u,b-v],[a+u,b+v]],c)
}
function arrow(q,offset,turn=0){
 const p=q.at(0,0,offset)
 tile(p,-.489,0,3.482,.213,.236,ivory)
 paint(p,[[.927,.673],[2.439,0],[.927,-.673]])
 if(turn){
  line(p,-1.22,0,-.267,turn*.901,.207)
  paint(p,[[-.845,turn*.736],[-.035,turn*1.432],[.091,turn*.482]])
 }
}
function diamond(q){
 for(const i of [-1,1])for(const j of [-1,1])line(q,1.39*i,0,0,.637*j,.107)
}
function crossing(q,w){
 const n=round(w/.91)
 for(let i=0;i<n;i++)tile(q,0,(i+.5-n*.5)*.886,3.641,.416,.269,ivory)
 for(const k of [-1,1])tile(q,k*2.633,-k*w*.242,.187,w*.438,.267,ivory)
}
function grate(q,x,z){
 tile(q,x,z,.643,.358,.223,0x4f5150)
 for(let i=-3;i<=3;i++)tile(q,x+i*.078,z,.041,.271,.248,0x7f8075)
}
function cover(q){
 q.pole(0,0,.093,.219,.409,black,12)
 q.pole(0,0,.216,.233,.367,0x747571,12)
 for(let i=-1;i<=1;i++)q.panel(0,.234,.088*i,.449,.011,black)
}
function pole(q){
 q.pole(0,0,-.125,6.76,.128,0x8d8c85,7,1,.091)
 for(let i=0;i<7;i++)q.pole(0,0,.17+i*.199,.37+i*.199,.138,i%2?black:yellow,7)
 q.box(0,6.46,0,1.533,.082,.105,black)
 for(let j=-1;j<=1;j++)q.box(.651*j,6.597,0,.08,.204,.084,0xaaa598)
}
function litter(q){
 for(let k of [-1,1]){
  const x=k*.304,c=k<0?0x364f5c:0x396044
  q.block(x,0,.555,.546,-.11,.952,c)
  q.box(x,.997,0,.612,.118,.586,0x52645c)
  q.panel(x,.781,.281,.461,.146,0x2d3835)
  q.panel(x,.439,.291,.199,.105,0xb8c2ad)
 }
}
function walkingSign(f){
 f.pole(0,0,-.131,2.951,.051,0x7c8485,7)
 f.pole(0,0,.029,.839,.063,0x28557a,7)
 f.box(0,2.592,0,.771,.776,.074,ivory)
 f.panel(0,2.592,.062,.714,.72,0x1f5681)
 f.face([[-.326,2.374,.076],[.326,2.374,.076],[0,2.919,.076]],ivory)
 for(let i=-1;i<=1;i++)f.panel(.123*i,2.422,.094,.082,.042,black)
 f.panel(0,2.587,.096,.053,.169,black)
 f.panel(0,2.716,.096,.075,.076,black)
 for(const i of [-1,1])f.bar([0,2.535,.091],[i*.099,2.462,.091],.042,.047,black)
}
function bicycleStand(t,w){
 const n=round(w/1.243)
 for(let i=0;i<=n;i++){
  const x=w*(i/n-.5),a=t.at(x,t.hill(x,0)+.182,0)
  for(const k of [-1,1])a.box(0,.302,.394*k,.045,.731,.046,black)
  a.box(0,.655,0,.053,.056,.818,black)
 }
}
const carBay=[-564.19,2290.33,-.064,2.687,'203-00120-10--301']
const scooters=[
 [-788.4,2335.04,-.062,4],[-604.98,2323.584,-.059,3],[-499.12,2316.39,-.058,5],
 [-440.41,2312.736,-.064,4],[-289.46,2303.846,-.062,3],[-111.64,2297.27,-.058,4],
 [-81.252,2296.186,-.058,3],[-50.614,2291.498,-.058,5],[24.632,2287.64,-.06,4]
]
export function east23Parking(park){
 function add(x,z,a,k,y){
  const u=round(3*x)/3,v=round(3*z)/3,dx=cos(a),dz=sin(a)
  const pitch=(H(u+dx,v+dz)-H(u-dx,v-dz))*.5
  park(u,H(u,v)+y,v,atan2(dz,dx),pitch,k)
 }
 const [x,z,a,d,list]=carBay
 for(let i=0;i<list.length;i++)if(list[i]!=='-')
  add(x+i*d*cos(a),z+i*d*sin(a),a+(i%4?-1:1)*PI*.5,+list[i],.178)
 for(const [x,z,angle,n] of scooters)for(let j=0;j<n;j++){
  const dx=(j+.5-n*.5)*1.149
  add(x+dx*cos(angle),z+dx*sin(angle),angle+1.27+.216*rand(j+11),6+j%2,.184)
 }
}
function forecourt(at){
 const [x,z,a,d,list]=carBay,p=at(x,z,a),w=d*list.length
 tile(p,22.284,2.878,53.97,13.932,.152,0xaa9f8b,9)
 tile(p,21.43,-3.186,51.781,1.764,.177,0xb9ae9d,9)
 for(let i=0;i<=list.length;i++)tile(p,(i-.5)*d,0,.084,5.073,.198,ivory)
 tile(p,(w-d)*.5,2.541,w,.095,.196,ivory)
 for(let j=0;j<list.length;j++){
  const u=d*j,b=p.at(u,p.hill(u,-1.89)+.166,-1.89)
  b.box(0,.075,0,1.59,.153,.239,black)
  for(const k of [-1,1])b.box(.513*k,.085,0,.326,.161,.25,yellow)
 }
 litter(at(-534.9,2298.57,-.063))
 pole(at(-521.44,2297.767,-.063))
}
function schoolApron(at){
 const q=at(-94.88,2297.202,-.041)
 tile(q,0,.468,57.431,11.481,.164,0x9f9b92,9)
 tile(q,0,.53,6.437,11.707,.182,0x877f75,9)
 for(let k of [-1,1]){
  tile(q,k*3.298,.74,.114,10.275,.218,0xc1b18e)
  const t=q.at(k*7.78,0,-1.282)
  bicycleStand(t,3.352)
 }
 const gate=q.at(0,q.hill(0,1.442)+.185,1.442)
 for(let j=-2;j<=2;j++){
  const x=.91*j
  gate.box(x,.07,0,.09,.11,.881,black)
  gate.box(x,.537,0,.065,.917,.066,black)
  gate.box(x,.646,0,.08,.273,.076,yellow)
 }
 for(const y of [.201,.957])gate.box(0,y,0,3.761,.079,.091,yellow)
 for(let j=0;j<4;j++){
  const x=.91*(j-1.5)
  gate.bar([x-.417,.265,0],[x+.415,.874,0],.056,.077,black)
  gate.bar([x+.417,.265,.056],[x-.415,.874,.056],.056,.077,black)
 }
}
function huazhong(at){
 const east=road('w458969028',0),west=road('w547968831',0)
 function mid(x){
  const a=east(x),b=west(x)
  return at(x,(a[1]+b[1])*.5,a[2])
 }
 for(const x of [-723.4,-637.42,-230.54,-99.72]){
  const q=mid(x),w=east(x)[1]-west(x)[1]+7.389
  crossing(q,w)
  diamond(at(...east(x-21)).at(0,0,-1.817))
  diamond(at(...west(x+21)).at(0,0,-1.835))
  walkingSign(at(...east(x-3.88)).at(0,0,5.38).at(0,0,0,PI*.5))
  walkingSign(at(...west(x+3.88)).at(0,0,4.575).at(0,0,0,PI*.5))
 }
 // Straight and turning arrows are confined to the approaches. Keep
 // the imported crossings and unobstructed paths through all junctions.
 for(const [way,x,turn] of [[west,-895,1],[west,-862,1],[east,-658,0],
    [west,-556,1],[east,-416,-1],[west,-338,1],[east,77,-1],[east,43,-1]]){
  const q=at(...way(x))
  arrow(q,-1.862,turn<0?-1:0)
  arrow(q,1.912,turn>0?1:0)
 }
 for(const [a,b] of [[-847,-758],[-701,-671],[-555,-505],[-485,-431],[-279,-244],[-78,-36],[4,40]]){
  const n=round((b-a)/6.01),d=(b-a)/n
  for(let j=0;j<n;j++){
   const q=at(...east(a+d*(j+.5)))
   tile(q,0,3.857,d-.32,.096,.225,ivory)
   tile(q,d*.5,3.232,.088,1.354,.229,ivory)
   if(j%3===1)grate(q,-.888,3.747)
  }
 }
 for(const x of [-873,-776,-692,-618,-499,-397,-324,-254,-131,-64,29,61]){
  const a=at(...west(x))
  cover(a.at(0,0,1.222))
  grate(a,5.219,3.781)
 }
 // Short returns and access strips on the south apron, ending at the
 // side streets. A continuous walking strip lies in front of the bays.
 for(const [x,u,depth] of [[-832,-766,2.7],[-710,-658,3.32],[-642,-548,4.14],
    [-538,-481,4.116],[-474,-396,2.72],[-372,-339,2.52],[-310,-266,3.29],
    [-239,-166,6.83],[-62,5,7.58],[10,93,6.55]]){
  const a=at(...east((x+u)*.5))
  tile(a,0,7.15+depth*.5,u-x,depth,.159,0xa59f92,9)
  for(let j=1;j<(u-x)/5.9;j++)tile(a,5.9*j-(u-x)*.5,7.93,.068,.715,.28,0x827974)
 }
 for(const x of [-838,-775,-683,-612,-474,-422,-297,-215,-118,-40,16,68]){
  const q=at(...west(x)).at(0,0,5.259)
  pole(q)
 }
 for(const x of [-762,-554,-333,-209,7])litter(at(...east(x)).at(0,.023,8.013).at(0,0,0,PI))
 forecourt(at)
 schoolApron(at)
}
// Short sections of the white median, each interrupted before a crossing.
// Hoop rails are ribbons on two planes rather than solid bars at this scale.
export function medianRail(q,w){
 const n=ceil(w/3.183),span=w/n
 for(let j=0;j<n;j++){
  const s=span*(j-n*.5),a=q.at(s,q.hill(s,0)+.168,0),rise=a.hill(span,0)+.168
  a.bar([0,.145,0],[span,.145+rise,0],.066,.076,ivory)
  a.box(0,.063,0,.327,.149,.254,black)
  a.box(0,.58,0,.105,1.03,.117,ivory)
  a.box(0,.966,0,.116,.13,.13,0x315483)
  const count=9,p=span/count
  for(let k=0;k<count;k++){
   const u=p*(k+.5),y=rise*u/span
   const b=a.at(u,y,0)
   for(const side of [-1,1]){
    const x=side*p*.399
    b.panel(x,.474,0,.037,.72,ivory)
    b.face([[x-.021,.815,0],[x+.021,.815,0],[x*.62+.026,.915,0],[x*.62-.026,.915,0]],ivory)
   }
   b.panel(0,.915,0,p*.563,.041,ivory)
  }
 }
}
function verge(q,length){
 const n=ceil(length/3.11),span=length/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n*.5)*span,a=q.at(x,q.hill(x,0)+.27,0)
  a.block(0,0,span+.016,1.279,-.266,.171,stone,0x70614b)
  a.box(0,.384,0,span+.026,1.203,.431,j%4===0?0x68544a:0x4f603a)
  for(let i=-1;i<=1;i++){
   const k=j*11+i*313+253
   a.pole(i*span*.297,.021,.513,.673+rand(k)*.157,.548,j%4===0?0x795651:0x65753d,6,1,.314)
  }
 }
}
function busStop(q){
 const blue=0x295d8d
 for(const s of [-1,1]){
  q.box(s*3.866,1.46,0,.162,3.051,.199,blue)
  q.box(s*3.868,.012,0,.352,.398,.461,0x757471)
  const b=q.at(s*1.937,0,0)
  b.box(0,1.557,0,3.724,1.789,.182,blue)
  b.panel(0,1.556,.101,3.493,1.553,s<0?0xb7c6c5:0xe2d0b8)
  b.panel(0,1.004,.126,3.47,.369,s<0?0x41688a:0x9f3e32)
  for(let i=-3;i<=3;i++)b.panel(i*.414,1.717,.131,.237,.727-.218*rand(i+4),s<0?0x748c94:0xba8962)
  if(s<0){
   b.box(0,.477,.469,2.964,.103,.477,blue)
   for(const u of [-1.247,1.247])b.box(u,.191,.468,.102,.628,.137,blue)
  }
 }
 q.box(0,2.887,.207,8.374,.195,1.846,blue)
 q.box(0,2.748,.638,7.423,.067,.328,0xd5d9c9,0,7)
}
function huxin(at){
 const north=road('w547968832',1),south=road('w58754715',1)
 const mid=z=>(north(z)[0]+south(z)[0])*.5
 for(const [a,b] of [[1706,1799],[1902,1939],[1947,2001],[2002,2048],[2050,2076],[2104,2154],[2155,2227],[2228,2301]]){
  const l=mid(a),r=mid(b)
  medianRail(at((l+r)/2,(a+b)/2,atan2(b-a,r-l)),hypot(b-a,r-l))
 }
 for(const [a,b] of [[1697,1719],[1757,1777],[1786,1809],[1905,1934],[1962,1990],[2012,2035],
  [2051,2071],[2112,2149],[2154,2183],[2195,2217],[2239,2271]]){
  const length=hypot(b-a,south(b)[0]-south(a)[0])
  verge(at(...south((a+b)*.5)).at(0,0,5.442),length)
 }
 for(const z of [1778,2011,2122,2220,2261]){
  const t=at(...south(z))
  arrow(t,-1.764,z>2200?-1:0)
  arrow(t,1.898,z>2200?1:0)
  if(z!==2261)diamond(t.at(-13,-.028,-1.759))
 }
 for(const z of [1684,1852,1943,2008,2054,2150,2286]){
  const t=at(...north(z))
  grate(t,2.141,3.811)
  cover(t.at(4.023,0,1.063))
 }
 for(let k=-3;k<=3;k++){
  const z=2089+k*1.853,t=at(mid(z),z)
  t.pole(0,0,-.062,.743,.064,0xa03e33,6)
  t.pole(0,0,.41,.594,.069,ivory,6)
 }
 // Smooth secondary paving behind the eastern tree row. Stop at each
 // side street. Retain the original road width and camera collision mask.
 for(const [a,b] of [[1698,1753],[1768,1812],[1834,1863],[1909,1962],[1986,2012],[2030,2074],
  [2101,2142],[2144,2178],[2182,2214],[2226,2264],[2266,2302]]){
  const x=north(a)[0],u=north(b)[0],l=hypot(b-a,u-x)
  const q=at((x+u)*.5,(a+b)*.5,atan2(a-b,x-u))
  tile(q,0,12.944,l,11.209,.153,0x99988f,9)
  tile(q,0,9.553,l,4.237,.172,0x797a75)
  tile(q,0,11.852,l,.248,.201,0xb6b09f)
  tile(q,0,14.578,l,.281,.189,0xb19869,9)
 }
 const t=at(...south(1743.563))
 busStop(t.at(0,.086,6.32).at(0,0,0,PI))
 litter(t.at(6.21,.098,6.394).at(0,0,0,PI))
}
export function east23Ground(groups){
 const at=(x,z,a=0)=>{
  const cell=groups.get(round(x/624)*624+','+round(z/624)*624)
  if(!cell)throw Error('华中西路周边缺少铺地 '+x+' '+z)
  return new Frame({mesh:cell.m,lod:2},x,H(x,z)+.181,z,a).set(9,44)
 }
 huazhong(at)
 huxin(at)
 east23Lanes(at,{tile,road,crossing,diamond,grate,litter,walkingSign})
}
