// Anqing Hotel opposite the hospital. The 2020 and 2022 views agree on
// the dark stair bay and the angled grey front. Only the former shows the
// large roof lettering. Keep the lower entrance sign on the later façade.
import {ordinary,sash,ac,tint,rand} from './street-walls.mjs'
import {shopWindow} from './market-fronts.mjs'
const charcoal=0x514f51,brick=0x817976,stone=0xb4a79b,pale=0xcac4b9,metal=0xabaea9
function entrance(q,h){
 const w=q.width,y=q.hill(0,.52)+.258
 const f=q.at(0,y,0),e=h-y
 for(let k=0;k<3;k++)f.block(0,.557+.385*k,w-.118,.427,-.466,.292-.12*k,0x72665b,0xb9a890)
 f.box(0,2.315,.097,w-.164,4.622,.273,0x3b3534)
 const g=f.at(0,.285,.214)
 shopWindow(g,w-.916,3.037,71)
 for(const k of [-1,1]){
  f.block(k*(w/2-.225),.341,.424,.779,-.251,e-.103,0x907e73)
  f.box(k*(w/2-.487),e*.561,.503,.077,e*.863,.223,pale)
  f.box(k*1.296,3.371,.629,1.161,.08,.15,0xffe8ba,0,7)
 }
 f.box(0,3.697,.748,w-.472,.358,1.62,0x64514a)
 f.box(0,3.881,.754,w-.413,.094,1.701,0xb0a58a)
 f.box(0,4.522,.26,w-.976,1.148,.456,0x5f3f2e)
 f.text('安 庆 宾 馆',0,4.497,.531,w*.593,.623,0xe4bf7e,0,{edge:true})
 f.panel(0,(e+4.566)*.5,.186,w-.478,e-5.32,0x282929)
 for(let k=-16;k<=16;k++)f.box((w-1.094)*k/32,(e+3.179)*.5,.263,.065,e-7.245,.147,0x473738)
 f.box(0,e-1.87,.195,w-.996,2.436,.342,0x332f30)
 f.text('安庆宾馆',0,e-1.871,.414,w-.977,1.193,0xff5137,0,{edge:true,lit:true})
 for(const Y of [5.389,e-.532])f.box(0,Y,.287,w-.448,.153,.422,pale)
 f.box(0,e-.137,.151,w+.016,.268,.377,0x968981)
}
function hotelWall(q,h,west){
 const w=q.width,y=q.hill(0,.473)+.213,base=y+4.173
 const n=west?8:11,d=w/n,dy=(h-base-.41)/4
 for(let j=0;j<n;j++){
  const x=(j+.5-n*.5)*d,p=q.at(x,0,0),wide=j%4!==2
  // Narrow vertical recessed panels begin above the independent shop lintels.
  p.box(0,(base+h-.37)*.5,.023,d-.034,h-base-.37,.097,tint(brick,.91+.112*rand(59+j)))
  const W=d*(wide?.76:.844)
  p.panel(0,base+1.45*dy,.096,W,dy*2.838,0x726966)
  for(const k of [-1,1])p.box(k*W*.5,base+1.487*dy,.143,.097,dy*2.88,.183,0x91847c)
  p.box(0,base+2.915*dy,.144,W+.089,.114,.176,0x91847c)
  for(let r=0;r<4;r++){
   const Y=base+(r+.491)*dy
   sash(p,0,Y,.095,d*(r===3?.413:.384),r===3?1.446:1.55,2,0x625f58,rand(r*21+j)>.41?0x495863:0x69777b,{flat:true,sill:.156})
  }
  if(j%4===0){
   p.pole(-d*.452,.279,base-.122,h-.39,.061,metal,7)
   for(let k=0;k<3;k++)p.box(-d*.452,base+(k+.89)*dy,.22,.19,.064,.219,0x797571)
  }
 }
 const N=west?6:8,b=w/N
 const signs=west?['中 药','饮 片','中 成 药','药 房','参 茸','药 材']:['旅 行 社','票 务','便 利 店','文 具','书 店','药 房','影 印','小 吃']
 for(let j=0;j<N;j++){
  const x=(j+.5-N*.5)*b,g=q.hill(x,.318)+.234,p=q.at(x,g,0)
  const c=west?0xb58c30:[0x347167,0x315e65,0xc9c0ad,0xb9af96,0x426281,0x836048,0x864f46,0xb28a4c][j]
  p.block(0,.259,b-.031,.648,-.217,.062,0x87786b,0xb4aa99)
  shopWindow(p,b,base-g-1.162,84+j)
  p.box(-b*.5+.11,1.963,.177,.225,4.014,.38,west?0x7f372d:0x7b6a5b)
  p.box(0,base-g-.626,.193,b-.017,1.208,.46,c)
  p.text(signs[j],0,base-g-.619,.465,b*.676,.647,west?0x762b22:j===2||j===3?0x4a3430:0xe3e0d1)
 }
 for(const [Y,d,c]of [[base,.697,0x695e57],[h-.396,.376,0x625c58],[h-.166,.521,0xa39a8f]])q.box(0,Y,.148,w+.054,.169,d,c)
}
export function yichengHotel({f,h,base,lv,rings}){
 const r=rings[0]
 f.m.prism(rings,f.y+base,f.y+h-.117,brick,0x8b9599)
 for(let j=0;j<r.length;j++){
  const q=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length]))
  if(!j)entrance(q,h)
  else if(j===1||j===2)hotelWall(q,h,j===2)
  else{
   ordinary(q,0,.263,h-.425,.027,q.width-.11,Math.max(1,Math.round(q.width/3.398)),lv,0x9d9387)
   q.box(0,h-.231,.084,q.width-.073,.211,.182,stone)
   if(j===4)for(let k=1;k<lv;k++)ac(q,-q.width*.273,k*3.323+.184,.024)
  }
 }
 const b=f.edge(f.inv(...r[1]),f.inv(...r[2]))
 b.box(0,h-.061,-5.32,b.width*.909,.173,.521,0x93999a)
 for(let j=-3;j<=3;j++)b.box(j*4.445,h-.037,-5.33,.08,.19,8.67,0x98a3a7)
}
// The rounded bay is a return of the shop wing on Renmin Road. Curve
// only the exposed corner, keeping the original rear and neighbour break.
export function hotelWing(r){
 const a=r[8],b=r[9],c=r[0]
 const cut=v=>{const x=v[0]-b[0],z=v[1]-b[1],t=3.988/Math.hypot(x,z);return [x*t,z*t]}
 const [u,v]=cut(a),[U,V]=cut(c)
 const bend=Array.from({length:11},(_,i)=>{
  const t=i/10,s=1-t
  return [b[0]+s*s*u+t*t*U,b[1]+s*s*v+t*t*V]
 })
 return r.slice(0,9).concat(bend)
}
export function hotelWingFace(q,j,h){
 const w=q.width,y=q.hill(0,.267)+.22,H=h-y-.203,dy=(H-4.119)/3,f=q.at(0,y,0)
 f.panel(0,H*.5,.045,w+.019,H+.024,0x82776e)
 f.panel(0,1.544,.067,w,3.119,0x3d4544,5)
 f.box(0,3.592,.156,w+.097,1.037,.372,j<9?0xc3b6a1:0x993b34)
 for(let i=0;i<=3;i++){
  const Y=4.145+i*dy
  f.box(0,Y,.143,w+.074,.154,.493,pale)
  if(i===3)break
  f.panel(0,Y+.384,.071,w+.036,.176,0x988778)
  if(j!==8){
   for(let u=0;u<6;u++)f.panel(0,Y+.806+u*.522,.065,w,.031,charcoal)
  }
 }
 if(j===8){
  const N=5,b=w/N
  for(let i=0;i<N;i++){
   const x=(i+.5-N*.5)*b,a=f.at(x,0,.082)
   for(let r=0;r<3;r++){
    const Y=4.135+(r+.48)*dy
    sash(a,0,Y,.025,1.63,1.883,2,0x756958,0x54616b)
    a.box(0,Y+1.201,.267,1.9,.179,.538,0x484443)
    a.box(0,Y+1.329,.228,1.784,.126,.444,0x625959)
    for(let k=-2;k<=2;k++)a.pole(k*.302,.476,Y+1.172,Y+1.27,.059,0x514846,5)
    a.box(0,Y-1.697,.199,1.908,.103,.11,0xc5b488)
    a.box(0,Y-1.586,.189,.587,.12,.147,0xd1c191)
   }
   shopWindow(a,b,3.03,74+i)
   a.box(b*.5-.076,1.579,.159,.155,3.153,.346,0xbaad9e)
  }
  f.text('珠 宝',w*.277,3.582,.401,2.74,.69,0x886531)
  f.text('茶 庄',-w*.227,3.582,.401,2.74,.69,0x443a2d)
 }else if(j===19){
  shopWindow(f.at(0,0,.096),w,3.012,93)
  f.text('服 饰',0,3.647,.391,2.241,.679,0xf6e9cc)
  for(let i=0;i<3;i++)f.box(0,4.995+(i+.26)*dy,.071,w,.362,.142,0x867b72)
 }else if(j%2===0)f.box(-w/2,1.54,.096,.078,3.012,.095,pale)
}
