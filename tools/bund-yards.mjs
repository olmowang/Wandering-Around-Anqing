// 宜城路口的两片前场。环纹、北侧开廊和车列来自街景和俯视对读。
// 与江堤分开，以街北实际地面为基准。树冠使用全城同一套实例。
import {Frame,H,PI,rand,sin,cos,tint} from './architecture.mjs'
import {axis,bearing} from './bank-shape.mjs'
const grey=0xb9b4a6,marble=0xd7cfbf,bronze=0x846552,cream=0xddd7c9,iron=0x464c4a
function frame(groups,x,z,a=0){
 const {m}=groups.get(Math.round(x/624)*624+','+Math.round(z/624)*624)
 return new Frame({mesh:m,lod:0},x,H(x,z),z,a).set(9,61)
}
function facing(groups,x,u){
 const a=bearing(x,p=>p.road)
 return frame(groups,x,axis(x)[1]-u/cos(a),a)
}
// The slope across the car court is small but visible where the kerb drops.
// Sample both edges of every length of stone rather than floating a level slab.
function surface(f,x,z,w,d,h,c,flag=9){
 const p=(x,z)=>[x,f.hill(x,z)+h,z]
 f.face([p(x-w/2,z+d/2),p(x+w/2,z+d/2),p(x+w/2,z-d/2),p(x-w/2,z-d/2)],c,flag)
}
function bollard(f,x,z){
 const y=f.hill(x,z)+.137
 f.lathe(x,z,[[y-.016,.184],[y+.047,.231],[y+.124,.184],[y+.21,.271],[y+.353,.302],[y+.498,.248],[y+.596,.155],[y+.633,.047]],0xa09d95,8)
}
function bed(f,w,d,h=.61,tone=0x51672d){
 f.block(0,0,w,d,-.151,.239,0x817564,grey)
 f.box(0,.255,0,w+.03,.117,d+.04,grey)
 f.box(0,.304,0,w-.372,.064,d-.325,0x604a3b)
 const n=Math.ceil(w/1.75),b=(w-.294)/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*b,y=.332+h*(.91+.17*rand(j+w)),c=tint(tone,.9+rand(j+228)*.21)
  f.box(x,(.283+y)*.5,0,b+.024,y-.283,d-.346,c,0,1,false,tint(c,1.175))
 }
}
function portCourt(groups){
 const f=frame(groups,-1606,2961.03,.033)
 for(let i=-9;i<=5;i++)for(let j=i< -4?2:0;j<6;j++){
  const x=(i+.5)*5.4,z=(j+.5)*4.57
  surface(f,x,z,5.407,4.578,.151,(i+j)%3?0xc2b7a7:0xbeb3a4)
  surface(f,x-2.7,z,.305,4.56,.172,0x847f73)
  surface(f,x,z+2.281,5.395,.265,.173,0x847f73)
 }
 // Set the edge in front of the crescent wing back to the entrance.
 for(let x=-46;x<23;x+=2.17){
  if(Math.abs(x)<4.15||x< -26&&x> -35||x>13)continue
  bollard(f,x,26.31)
 }
 for(const [x,z,w]of [[-30.6,12.12,15.3],[-12,1.335,8.86],[12,1.335,8.86],[16.1,25.225,6.1]]){
  bed(f.at(x,f.hill(x,z),z),w,1.784,.599,0x45642e)
 }
 const pole=f.at(.03,0,6.32)
 pole.block(0,0,2.42,1.914,.013,.317,0x988977,grey)
 pole.block(0,0,2.2,1.681,.317,.56,0x7b6859,0xbcaa92)
 pole.pole(0,0,.48,12.11,.103,0xbabcb2,8,1,.062)
 for(let j=0;j<5;j++){
  const p=(j,k)=>[.049+j*.461,11.896-k*1.468-j*.112+.075*sin(j*1.55+k),.237*sin(j*2-k)+j*.141]
  pole.face([p(j,0),p(j+1,0),p(j+1,1),p(j,1)],0xb3261e)
 }
 for(const [x,z,n]of [[-25.5,21.62,6],[6.32,8.59,4],[-14.1,8.59,4]]){
  for(let j=0;j<=n;j++)surface(f,x+2.612*j,z,.089,5.29,.195,cream,1)
  surface(f,x+1.306*n,z-2.613,n*2.612,.098,.195,cream,1)
 }
}
function plaza(groups){
 const f=frame(groups,-1500.42,2963.81,-.031)
 // The pale fan meets the north footway at two openings in the planted arc.
 surface(f,0,.1,56.82,37.641,.128,0xb8b09e)
 const point=(a,r,h)=>[sin(a)*r,h,cos(a)*r]
 const n=48,T=2*PI/n
 function annulus(r,R,y,c,first=0,last=n){
  for(let j=first;j<last;j++)f.face([point(j*T,r,y),point(j*T,R,y),point((j+1)*T,R,y),point((j+1)*T,r,y)],c)
 }
 f.pole(0,0,.023,.156,19.005,0xd4c6ad,n,9)
 for(const [r,R]of [[.82,1.363],[2.29,2.826],[3.876,4.486],[5.372,5.958],[6.877,7.51],[14.651,14.819],[18.134,18.39]])annulus(r,R,.176,0x7d5443)
 for(let j=0;j<n;j+=2){
  const a=j*T
  f.face([point(a-.003,7.514,.183),point(a-.003,18.2,.183),point(a+.003,18.2,.183),point(a+.003,7.514,.183)],0x998976)
 }
 for(const side of [-1,1]){
  const p=f.at(0,0,0,side===1?0:PI)
  for(let j=0;j<5;j++){
   const a=(j+.5)*.18+(side===1?.28:PI+.28)
   const q=p.radial(side*a,17.186)
   bed(q,3.128,2.025,.596,j%3===1?0x65752e:0x53682a)
  }
 }
 // Gaps between the columns look into the planted backdrop. The roof
 // and its underside follow the same eleven chords to avoid seams.
 const a0=PI-.924,da=.168,r=10.89
 for(let j=0;j<=11;j++){
  const a=a0+j*da
  for(const d of [-.997,.997]){
   const [x,,z]=point(a,r+d,0)
   f.pole(x,z,.029,.452,.295,0x8a7f6c,8)
   f.pole(x,z,.422,3.659,.193,cream,10)
   f.pole(x,z,3.571,3.893,.242,marble,10,1,.309)
  }
  if(j===11)break
  const [X,,Z]=point(a,r,0),[x,,z]=point(a+da,r,0),p=f.edge([X,Z],[x,z])
  p.box(0,3.971,0,p.width+.27,.387,3.232,marble)
  p.box(0,4.204,0,p.width+.33,.126,3.451,cream)
  p.box(0,3.854,1.605,p.width+.291,.084,.071,bronze)
  if(j===2||j===5||j===8){
   p.box(0,.571,0,1.851,.126,.613,bronze)
   for(const s of [-1,1])p.block(s*.672,0,.236,.558,.131,.515,grey)
  }
 }
 // High mast with the compact rectangular group of four floodlights.
 const lamp=f.at(-13.451,0,2.91)
 lamp.pole(0,0,.12,17.25,.161,0xb9b9af,10,1,.082)
 for(let j=0;j<4;j++){
  const p=lamp.at(0,16.91,0,j*PI*.5)
  p.box(0,0,.243,.147,.157,.671,iron)
  p.box(0,.084,.595,.924,.577,.327,0x777e75)
  p.box(0,.078,.776,.802,.457,.055,0xdddac9,0,7)
 }
 for(const [x,z,w]of [[-1521,2943,12.1],[-1469,2967,13.26],[-1455,2980,17.3],[-1434,2974,16.89],[-1412,2980,14.82]]){
  bed(frame(groups,x,z,-.024),w,1.852,.602)
 }
}
// Dark advertising cases, maroon roofs and stop plates seen on the north
// side. The graphic fields are invented blocks, not advertisements.
function busStop(groups,x){
 const f=facing(groups,x,14.725)
 f.job.lod=2
 f.job.inscriptions=f.m.inscriptions??=[]
 surface(f,0,0,20.56,5,.149,0xb9ac97)
 for(let i=-1;i<=1;i++){
  const q=f.at(i*5.057,0,-.216)
  for(let s of [-1,1])q.pole(s*2.19,0,.069,3.322,.088,iron,8)
  q.box(0,1.586,0,4.285,1.985,.15,iron)
  q.panel(0,1.58,.085,4.064,1.815,0xccc6ad)
  q.panel(-1.198,1.578,.104,1.632,1.79,[0x55777a,0x796251,0x984736][i+1])
  for(let j=0;j<5;j++)q.panel(.818,2.116-j*.199,.112,1.954-j*.13,j?.051:.112,j?0x9b9180:0x7c3931)
  q.box(0,3.239,.649,4.998,.16,2.112,0x53382f)
  q.box(0,3.373,.636,5.076,.141,2.28,0x753729)
  for(const s of [-1,1])q.bar([s*2.19,2.558,0],[s*2.19,3.192,1.31],.073,.089,iron)
  q.box(0,.614,.532,2.934,.092,.428,0x80523b)
  for(let j of [-1,1])q.block(j*1.24,.53,.13,.327,.082,.578,iron)
 }
 f.block(-8.676,0,1.016,.216,.094,2.874,0x344b45)
 f.panel(-8.676,1.572,.122,.906,2.428,0xc8cfba)
 f.text('公交',-8.676,2.411,.173,.707,.257,0x2d5549,0,{modern:true})
 f.text('沿 江 中 路',-.023,3.209,1.772,2.854,.217,0xf6e4c0,0,{modern:true})
 for(let j=0;j<4;j++)f.panel(-8.676,2.656-j*.58,.143,.873,.137,0x376d63)
 f.block(8.741,0,1.177,.672,.134,1.18,0x434c47)
 for(let s of [-1,1])f.panel(8.741+s*.266,.672,.349,.47,.799,s<0?0x305c78:0x396443)
 f.box(8.741,1.218,0,1.344,.1,.757,grey)
}
// On the plots west of the temple the street view looks into a deep
// stand of trees. Break the low wall at the access on the west end.
function grove(groups){
 for(const [x,w]of [[-1174.2,9],[-1135.16,48.26],[-1101.244,18.216]]){
  const f=facing(groups,x,15.74)
  const n=Math.round(w/3.897),b=w/n
  for(let j=0;j<n;j++){
   const a=(j+.5-n/2)*b,y=f.hill(a,0)
   const t=f.at(a,y,0)
   t.block(0,0,b+.024,.283,-.269,2.19,0xbfbbaa,grey)
   t.box(0,2.205,0,b+.034,.129,.493,0x6c6860)
   t.box(-b*.5,.994,0,.254,2.363,.341,0x93887a)
   t.box(0,.275,.09,b,.391,.196,0x676c65)
   // The narrow framed boards are intentionally unlettered.
   if(j%4!==3){
    t.panel(0,1.322,.182,b-.335,1.297,(j%3?0x98706a:0x81969b))
    t.panel(0,1.263,.194,b-.574,.845,0xcfc5af)
   }
   const z=3.009
   surface(t,0,z,b+.02,5.765,.139,0xa9a292)
  }
 }
 for(const [x,w] of [[-1164.56,10.39],[-1110.698,1.016]]){
  const q=facing(groups,x,19.186)
  surface(q,0,0,w,12.835,.155,0x8e877d)
 }
 const g=facing(groups,-1141.61,14.695)
 for(let j=0;j<3;j++){
  const t=g.at(j*1.279,0,0)
  t.block(0,0,1.263,.721,-.115,.297,0x888477)
  t.box(0,1.064,0,1.183,1.56,.616,0xb4b6ad)
  t.box(0,1.891,0,1.259,.111,.738,0x6b7373)
  t.panel(0,1.057,.315,.029,1.354,iron)
  for(let i=0;i<4;i++)t.panel(-.281,.514+i*.059,.32,.373,.026,0x676c63)
 }
 // The return wall to the west of Sunshine Garden ends at the shops.
 for(let j=0;j<5;j++)surface(facing(groups,-839.17+j*5.261,21.007),0,0,5.294,14.592,.181,0xa99e8b)
}
export function bundYards(groups){
 grove(groups)
 const gate=facing(groups,-759.3,23.241)
 for(let j=0;j<8;j++){
  surface(gate,0,6.143-j*4.112,13.437,4.14,.209,0x7e7c73)
  for(const i of [-1,1])surface(gate,i*4.449,6.143-j*4.112,.097,4.14,.225,0xd3c9b4,1)
 }
 for(let j=0;j<5;j++)surface(facing(groups,-673.39,18.857+j*3.52),0,0,7.347,3.53,.212,0x857e72)
 portCourt(groups)
 plaza(groups)
 busStop(groups,-1317.7)
 busStop(groups,-1281)
 for(const [x,u,w]of [[-786,18.68,51.4],[-725,18.16,63.99],[-645,17.86,77.84],[-577,17.57,55.51]]){
  const f=facing(groups,x,u)
  const n=Math.ceil(w/5.26)
  for(let j=0;j<n;j++){
   const a=(j+.5-n/2)*w/n
   surface(f,a,0,w/n+.012,7.342,.173,0xb09e85)
   if(Math.abs(x+a+759)<7.189||Math.abs(x+a+674)<5.04)continue
   surface(f,a,1.05,.067,4.266,.201,cream,1)
   surface(f,a,3.24,w/n,.074,.202,cream,1)
  }
 }
}
export function bundParking(park){
 function place(x,z,a,k,y){
  x=Math.round(x*3)/3;z=Math.round(z*3)/3
  const t=(H(x+cos(a),z+sin(a))-H(x-cos(a),z-sin(a)))*.5
  park(x,H(x,z)+y,z,a,t,k)
 }
 for(let [x,z,n]of [[-25.5,21.62,6],[6.32,8.59,4],[-14.1,8.59,4]]){
  for(let j=0;j<n;j++){
   if(j===2||x>0&&j===1)continue
   const X=x+2.612*(j+.5)
   place(-1606+X*cos(.033)-z*sin(.033),2961.03+X*sin(.033)+z*cos(.033),.033+(j%2?1:-1)*PI/2,[0,2,1,3][j%4],.18)
  }
 }
 for(const [x,z,a,n]of [[-1646,2986,.842,5],[-1582,2983,1.15,4],[-1526,2977,1.12,3],[-1270,2978,1.54,3],
  [-1124.66,2980.84,1.24,7],[-839.65,2954.512,1.194,4]]){
  for(let j=0;j<n;j++)place(x+1.126*j,z,a+j*.042,j%2?6:7,.19)
 }
}
