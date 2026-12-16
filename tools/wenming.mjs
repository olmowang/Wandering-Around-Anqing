// The red-roofed entrance in the private frontal and oblique views.
// All four façades, the lower passage, the apron and roof share one measured local frame.
import {PI,cos,sin,tint,clamp,mix,rand,quadUV} from './architecture.mjs'
const W=5.253,D=5.079,J=.706,A=5.64,B=7.553,C=8.104,H=9.418
const porcelain=0xdedace,pink=0xc0b2aa,shade=0x8d8178,edge=0xb9978c,red=0x95432d
const steel=0x464343
export const cameraOrigin=[-2439.18,0,2982.77,.247]
export const entryCentre=[28.273,16.582,-17.105,.00543]
export function masonry(f){
 // Four quadrants of the same stone-clad structure.
 f.set(6,21)
 for(let k of [-1,1]){
  f.box(k*(W-J)/2,A/2-.086,0,J,A+.172,D,pink)
  // Opposite jambs close the corners. Above the lintel all openings have a shallow arc.
  for(let s of [-1,1])f.box(k*(W-J)/2,(H-.383+A)/2,s*(D-J)/2,J,H-.383-A,J,pink)
 }
 const low=4.176
 f.box(0,(A+low)/2,0,W-2*J+.017,A-low,D,pink)
 // Recessed steps in the ceiling are visible through the throat.
 f.box(0,3.977,0,W-2*J+.01,.412,D-1.097,0x978f84)
 f.box(0,3.66,-.89,W-2*J+.01,.312,2.84,0x8f8779)
 f.box(0,3.352,-2.082,W-2*J+.027,.393,.904,0x898074)
 f.set(15,2);f.box(0,-.019,0,W+1.284,.114,D+.775,0xb4a999,0,15)
 for(let j=0;j<4;j++){
  const g=f.at(0,0,0,j*PI/2)
  const w=j%2?D:W,d=j%2?W:D
  const y=d/2,p=g.at(0,0,y)
  const n=17,half=w*.5-J
  const span=(t,delta=0,depth=0)=>[(2*t-1)*half,C-(C-B)*(2*t-1)**2+delta-(j===2?.274:0),depth]
  g.set(6,21)
  for(let i=0;i<n;i++){
   const t=i/n,T=(i+1)/n,a=span(t),b=span(T),u=span(t,0,-J),v=span(T,0,-J)
   p.face([a,b,[b[0],H-.309,0],[a[0],H-.309,0]],pink,1)
   p.face([u,a,b,v],0x92887f)
   p.face([v,u,[u[0],H-.344,-J],[v[0],H-.344,-J]],0xaba096)
   {
    g.set()
    p.face([span(t,0,.009),span(T,0,.009),span(T,.089,.011),span(t,.089,.011)],edge)
    p.bar(span(t,.079,.015),span(T,.079,.015),.033,.022,0xc8b5a5)
    g.set(6,21)
   }
  }
  g.set()
  p.box(0,A+.034,-.153,w-2*J,.092,.277,0x544c47)
  p.box(0,A+.267,-.207,w-2*J,.079,.077,0x6b6762)
  for(let i=-3;i<=3;i++)p.box(i*half/3.4,A+.154,-.208,.048,.249,.064,0x655e58)
  for(let k of [-1,1]){
   p.box(k*(half+.042),(A+B)*.5,.006,.076,B-A,.021,0xbba59b)
   if(!j)p.box(k*(half+.041),2.063,-.387,.122,4.152,.133,0x716960)
  }
 }
 f.set()
 f.box(0,H-.436,0,W-.036,.225,D-.036,0x9e9283)
 f.box(0,H-.382,0,W+.311,.151,D+.323,0xc8bbab)
 f.box(0,H-.244,0,W+.678,.167,D+.68,0xdfd6c7)
 f.box(0,H-.106,0,W+.897,.123,D+.888,0xbdb4a5)
 f.box(0,H-.042,0,W+1.005,.063,D+1.002,0x8d7866)
 const roof=H+1.875
 const p=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([x,z])=>[x*(W/2+.542),H,z*(D/2+.542)])
 for(let j=0;j<4;j++){
  const a=p[j],b=p[(j+1)%4],t=[0,roof,0],width=j%2?D+1.087:W+1.087
  f.face([b,a,t],red,3,[[width,0],[0,0],[width/2,3.56]])
  f.bar(a,b,.139,.102,0x7c4334)
  f.beam(a,t,.063,0x773928,7)
  f.beam([a[0],H+.064,a[2]],[0,roof+.05,0],.035,0xb36a4a,7)
 }
 const hat=0x978977
 f.pole(0,0,roof-.125,roof+.892,.127,hat,8,1,.097)
 f.pole(0,0,roof+.887,roof+1.248,.017,steel,6)
 for(let j=0;j<5;j++)f.pole(0,0,roof+j*.183,roof+j*.183+.041,.141-.006*j,0x695b51,8)
 // Two different wall returns. The channel sides are continuous with the main wall.
 for(let s of [-1,1]){
  f.box(s*(W/2+.662),1.813,.017,1.386,3.889,D-.693,0x9e9688)
  f.box(s*(W/2+.608),4.201,-1.803,1.342,1.329,.314,porcelain)
  f.box(s*(W/2+.582),4.869,-1.803,1.396,.092,.37,0xc0b9ae)
  f.box(s*(W/2+2.689),4.272,D/2-.145,5.402,1.58,.83,porcelain)
  f.box(s*(W/2+2.674),5.065,D/2+.043,5.37,.127,.549,0xc5c1b2)
  f.box(s*(W/2+2.735),4.723,D/2+.275,5.511,.081,.088,0xc6beb2)
 }
}
export function finish(f){
 // Narrow masonry joints, inset ceiling and whitewashed lintel.
 for(let j=0;j<4;j++){
  const w=j%2?D:W,d=j%2?W:D,p=f.at(0,0,0,j*PI/2).at(0,0,d/2)
  for(let t=0;t<3;t++){
   const y=H-.041-.144*t
   p.box(0,y,.488-t*.131,w+.986-t*.251,.031,.085,t?0xcac5b9:0x624538)
  }
  if(j%2===0)for(let x of [-1.681,-.652,.47,1.613])p.box(x,4.964,.004,.012,1.292,.009,0x938277)
  for(let s of [-1,1]){
   for(let i=0;i<5;i++)p.box(s*(w/2-.351),.877*i+.091,.003,.685,.011,.008,0x9b8e85)
  }
 }
 f.box(0,H-.66,0,.106,.309,3.776,steel)
 for(let j=-1;j<=1;j++)f.box(0,H-.88,j*1.142,.16,.201,.195,0x413d38)
 // Short segmented sill and two horizontal rails inside the river-facing arch.
 const n=6,G=W-2*J
 f.box(0,A+.172,D*.5-.179,G,.29,.17,0x454448)
 f.box(0,A+.327,D*.5-.081,G,.062,.063,0xd5d1c8)
 f.box(0,A+.151,D*.5-.081,G,.042,.068,0xa6a7a2)
 for(let i=0;i<=n;i++)f.box(G*(i/n-.5),A+.149,D*.5-.079,.067,.296,.071,0xc5c1bb)
 f.box(0,A+.343,D*.5-.078,G,.028,.038,0xe7ddc7)
 for(let u of [-.777,.777])f.box(0,H-.602,u,4.714,.194,.117,0xc4b9a5)
 f.box(0,H-.676,0,.126,.144,4.45,0x3a3732)
 f.box(0,H-.72,-.089,.244,.269,.171,steel)
 for(let s of [-1,1])f.box(.098*s,H-.988,-.089,.043,.351,.068,0x282725)
 for(let s of [-1,1]){
  const x=s*(W/2-J+.161)
  f.box(x,3.593,D/2+.018,.076,1.001,.05,0x8b786c)
  f.box(x,4.091,D/2+.051,.099,.049,.133,0x917766)
 }
 f.bar([-8.16,4.613,2.821],[8.16,4.613,2.821],.041,.046,0x5b534b)
 for(let s of [-1,1])f.bar([s*2.749,3.036,2.108],[s*14.653,3.022,2.108],.061,.051,0x5e564f)
 for(let i=-13.01;i<14;i+=1.563)if(Math.abs(i)>2.78)f.box(i,3.089,2.034,.054,.191,.384,0x494844)
 // Keep the full central opening clear of crosspieces below the ceiling.
}
export function controlBay(g){
 // Short curved observation bay west of the service bridge. The rail returns around the bay.
 const x=-4.71,v=-14.164,R=2.43,level=20.511
 const n=g.hi?36:18
 const P=(t,h=level,r=R)=>[x+r*cos(t*PI),h,v+r*sin(t*PI)]
 if(g.hi){
  for(let i=0;i<n;i++)g.bar(P(i/n,level+.895),P((i+1)/n,level+.895),.254,.064,0xc9c6b8)
  return
 }
 g.set(14,1)
 for(let j=0;j<n;j++){
  const t=j/n,u=(j+1)/n
  g.face([[x,level,v-.25],P(u),P(t)],0xb8b5aa)
  g.face([P(t,level-.617),P(u,level-.617),P(u,level+.846),P(t,level+.846)],0xe5e0d6)
  g.face([P(t,level,R-.222),P(u,level,R-.222),P(u,level+.862,R-.222),P(t,level+.862,R-.222)],0xe2ddcf)
  g.bar(P(t,level+.848,R-.116),P(u,level+.848,R-.116),.274,.094,0xcfccc1)
 }
 g.box(x,level-.245,v-.137,R*2,.486,.641,0xb0a497)
 g.box(x,18.348,v+.379,R*1.458,3.998,.744,0x9f9285)
 g.set()
}

// In gate-2026-23 the iron gate sits just to the right of a recessed retail
// opening. A red band beside the same passage recurs in food-20. Endpoints
// and lamp balls are estimates. Only the clearly visible business name is
// transcribed. No adjacent commercial branding and no inventory inside.
export function streetBay(f){
 const g=f.at(5.197,.185,-2.31,PI),cap=3.603
 const chalk=0xb0a49a,grey=0x8a807c,bronze=0x343133,slate=0x4d5055
 const a=-1.167,b=1.565,mid=(a+b)*.5,w=b-a
 if(!f.hi){
  g.set(6,5)
  for(let [u,v]of [[-2.545,a],[b,2.584]])g.block((u+v)/2,-.632,v-u,1.261,-.151,cap,chalk)
  g.box(mid,2.91,-.632,w+.077,1.353,1.261,chalk)
  g.box(mid,.033,-.608,w,.162,1.241,0x867e72)
  g.box(mid,1.136,-.873,w+.103,2.281,.244,0x383339)
  g.box(.187,3.007,.047,4.321,.896,.094,0x963332)
  g.box(.183,2.518,.27,4.273,.095,.618,0x436884)
  g.box(0,cap-.043,.028,5.16,.149,.153,0x757065)
  g.box(-.145,cap-.096,-.616,4.802,.209,1.17,0x988d7e,0,1,true,0xc4b7a6)
  return
 }
 g.set(6,5)
 for(let x of [-2.531,a,b,2.537]){
  g.box(x,1.123,.028,.095,2.285,.082,grey)
  g.box(x,.173,.061,.136,.313,.119,0x74716c)
 }
 g.text('安林商贸',.384,3.002,.132,2.936,.604,0xf2cd77,0,{modern:true,faded:.13})
 g.box(mid,2.243,-.122,w+.064,.288,.392,0x999589)
 for(let j=0;j<7;j++)g.box(mid,2.067+j*.046,.091,w-.033,.033,.071,j%2?0xbcb7a8:0xaba599)
 for(let i of [-1,1]){
  const X=mid+.672*i
  g.panel(X,1.091,-.739,1.282,1.891,i<0?0x232932:0x282523)
  g.box(X,.168,-.686,1.293,.119,.075,grey)
  g.box(X,1.971,-.69,1.293,.063,.076,slate)
  g.box(X+.083,1.234,-.688,.08,1.466,.055,i<0?0x735c43:0x5d635f)
  g.box(X,.872,-.694,1.288,.052,.052,slate)
  g.box(X,.607,-.702,1.268,.046,.069,grey)
  g.box(X*.289+.132,1.094,-.691,.057,1.794,.083,0x817563)
  g.box(.187,3.007+i*.442,.103,4.32,.032,.043,0xb9aca0)
 }
 g.box(mid,1.033,-.638,.069,1.996,.101,0x776e61)
 g.box(mid,1.997,-.399,2.617,.038,.106,0xe2dec6,0,7)
 g.box(.185,2.456,.566,4.349,.114,.073,0x395068)
 for(let i=0;i<5;i++)g.box(-2.545,2.701-i*.548,.023,.025,.02,.024,grey)
 // Handrail over the plate rises gently towards the red roof. Return both
 // ends into the straight-run railing instead of doubling its lower bars.
 const base=.148,upper=t=>.845+.211*(1-cos(PI*t))
 for(let i=0;i<=26;i++){
  const t=i/26,x=-2.291+4.888*t,h=upper(t)
  g.box(x,cap+(h+base)*.5,.007,.037,h-base,.037,steel)
  if(i<26)g.bar([x,cap+h,.007],[x+4.888/26,cap+upper(t+1/26),.007],.069,.064,bronze)
 }
 g.box(.164,cap+base,.009,4.949,.063,.063,bronze)
 for(let x of [-2.292,-1.745]){
  g.box(x,cap+.162,.043,.173,.33,.164,slate)
  g.pole(x,.045,cap+.299,cap+.474,.051,steel,8)
  g.lathe(x,.045,[[.387,.041],[.42,.083],[.485,.114],[.559,.105],[.622,.046]].map(([y,r])=>[y+cap,r]),0xe5d7af,9,7,true)
 }
 for(let y of [.156,.865]){
  g.bar([-2.285,cap+y,0],[-2.163,cap+y,-1.165],.061,.058,steel)
  g.bar([-2.163,cap+y,-1.165],[-3.069,cap+y,-1.165],.061,.058,steel)
 }
 for(let i=1;i<=5;i++)g.box(-2.161-i*.178,cap+.507,-1.165,.038,.737,.038,steel)
 g.box(-2.161,cap+.512,-1.163,.127,.988,.127,0x44443e)
 g.box(-3.011,cap+.493,-1.156,.111,1.157,.111,0x504f47)
 for(let i=0;i<6;i++)g.box(-2.289+i*.019,cap+.467,-.182*i,.032,.747,.03,bronze)
 // Folded open leaves stay inside the reveals, clear of the walking route.
 for(let s of [-1,1]){
  const j=f.at(s*1.832,.253,-1.488,s*PI/2)
  for(let h of [.19,1.32,2.127])j.box(0,h,0,1.832,.064,.065,steel)
  for(let i=-4;i<=4;i++)j.box(i*.224,1.089,.008,.043,2.194,.052,0x393c40)
 }
 g.set()
}
