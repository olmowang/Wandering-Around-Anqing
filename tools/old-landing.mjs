// Looking from above 文明渡口 toward the west, 2021 photograph by Zhao Jingyi.
// Dimensions inferred by fitting the cylinder, not an as-built civil drawing.
import {mix,clamp,sin,cos,PI,rand,tint} from './architecture.mjs'
const C=0xbeb2a0,R=0x988c7d,D=0x988574,iron=0x393936,top=16.599,mid=15.567
function posts(f,pts,stone=true,metal=false){
 const p=pts.map(([x,z,y])=>[x,y??top,z])
 for(let i=0;i<p.length;i++){
  let [x,y,z]=p[i]
  const h=stone?.984:1.022
  if(stone){
   f.box(x,y+.473,z,.224,1.073,.237,0xaba08c,0,10)
   f.box(x,y+.992,z,.239,.066,.248,0x926451)
   if(f.hi)f.box(x,y+.971,z+.119,.114,.037,.012,0x614438)
  }else f.box(x,y+.498,z,.068,1.091,.069,0x594139)
  if(i===0)continue
  let [X,Y,Z]=p[i-1]
  if(metal){
   f.bar([X,Y+h-.015,Z],[x,y+h-.015,z],.049,.044,iron)
   if(f.hi){
    const n=Math.ceil(Math.hypot(X-x,Z-z)/.29)
    for(let j=0;j<n;j++)f.box(mix(X,x,j/n),mix(Y,y,j/n)+.484,mix(Z,z,j/n),.021,.984,.021,iron)
   }
   continue
  }
  const P=t=>[mix(X,x,t),mix(Y,y,t)+h-.102-1.128*t*(1-t),mix(Z,z,t)]
  const n=f.hi?10:5
  for(let j=1;j<=n;j++)f.beam(P((j-1)/n),P(j/n),.022,iron,4)
 }
}
// Both red posts and the steps around the corner constrain the upper end of the apron.
export function oldLanding(f){
 const cx=28.263,a=18.244,b=24.941,y0=16.603,y1=14.527
 const zi=-10.561,width=4.035
 // The return stair runs alongside a retaining wall. Photographs from either
 // side constrain its diagonal coping and the kerb at the foot of the main run.
 f.set(7,58)
 f.block(14.938,-8.15,6.666,5.258,12.381,y0,0x99886f,C,0,9)
 f.block(10.005,-9.238,3.786,4.432,12.019,y0-.036,0x9f927e,C,0,9)
 f.block(21.942,-10.706,8.984,.837,10.552,16.563,0x89785e,C,0,10)
 f.block(33.634,-10.819,6.625,1.011,11.121,16.577,0x99876d,C,0,10)
 const n=16,s0=-8.164,s1=-6.326
 const slope=x=>mix(y0,y1,(x-a)/(b-a))
 for(let j=0;j<n;j++){
  let x=mix(a,b,(j+.5)/n),y=mix(y0,y1,(j+1)/n)
  f.block(x,(s0+s1)/2,(b-a)/n+.015,s1-s0+.114,11.981,y,0x84755e,tint(0xc0b8a8,.898+.124*rand(j+103)),0,9)
  if(f.hi)f.box(x+.184,y-.018,(s0+s1)/2,.044,.043,s1-s0,0x9f9080)
 }
 for(const z of [s0-.413,s1+.395]){
  const w=z<s0?.91:.83
  f.bar([a,y0-.163,z],[b,y1-.163,z],w,.415,0xa09480)
  for(let s of [-1,1])f.face([[a,11.81,z+s*w/2],[b,11.81,z+s*w/2],[b,y1-.033,z+s*w/2],[a,y0-.027,z+s*w/2]],0x96866e,10)
  if(f.hi)for(let i=0;i<62;i++)f.box(mix(a,b,(i+.5)/62),mix(y0,y1,(i+.5)/62)+.063,z,.044,.036,w*.953,0x8f8373)
 }
 const L=a-.538
 f.face([[L,12.052,-5.465],[b,12.052,-5.465],[b,y1+.096,-5.465],[L,y0+.527,-5.465]],0x938572,10)
 f.bar([L,y0+.494,-5.508],[b,y1+.041,-5.508],.195,.126,0xb6a998)
 // Mortared courses, darker coping and a short return to the raised walkway.
 f.set(7,58)
 f.block(21.78,-9.823,7.519,1.631,11.35,16.571,0x8c7966,0xb8ac9d,0,10)
 f.bar([18.102,16.551,-9.069],[25.794,16.551,-9.069],.326,.294,0x928577)
 f.block(33.182,-10.003,6.221,.997,11.041,16.543,0x8d7e66,0xb5a794,0,10)
 for(let s of [-1,1]){
  let A=cx+s*(width*.5+.213),K=A+s*5.83
  f.bar([A,16.642,zi+1.045],[K,16.642,zi+1.045],.477,.399,0x8e8376)
 }
 for(let j=0;j<3;j++){
  const t=(j+.5)/3
  f.block(25.818,-9.34-.397*j,1.171,.401,11.05,16.197+.136*j,0x907f64,0xb1a38e,0,9)
 }
 // The landing at the foot of the flight is submerged in the summer photo.
 f.block(25.503,-7.358,1.231,3.37,11.169,y1-.035,0x93836c,C,0,9)
 f.block(33.359,-7.154,6.559,6.873,11.31,14.39,0x998776,0xa49582,0,9)
 for(const [u,U,v,V,h,c]of [[11.59,18.262,-5.489,-3.31,14.501,14.078],[18.236,24.941,-5.524,-3.293,14.193,13.824],[24.934,26.244,-5.683,-3.203,14.147,13.748],[30.434,36.533,-3.752,-1.331,14.126,13.413]]){
  const z=(v+V)/2
  f.bar([(u+U)/2,h-.579,v],[(u+U)/2,c-.579,V],U-u,1.135,0xa79b89,9)
  f.block((u+U)/2,z,U-u,V-v,10.921,c-.591,0x9c8f77,0xa49073,0,10)
 }
 f.set(15,88)
 // Concrete ramp from the April photograph. Curbs widen slightly at the turn.
 // The February side view bounds the top of the parapet as it clears the
 // tower. A long shallow ramp would block the beam and continue far into the river.
 const bend=5.548,rate=.2,Yb=16.61-rate*(bend-zi)
 const sections=[zi-.069,-9.601,-6.12,-2.65,.262,1.3,3.761,bend].map(z=>{
  let v=z-zi
  return [z,16.61-rate*v,.12*v/12,2.105-.0089*v/12]
 })
 for(let k=1;k<sections.length;k++){
  const [z,y,u,half]=sections[k-1],[Z,Y,U,H]=sections[k]
  const p=(s,t,dx=0,h=0)=>[cx+mix(u,U,t)+s*(mix(half,H,t)+dx),mix(y,Y,t)+h,mix(z,Z,t)]
  f.face([p(-1,1),p(1,1),p(1,0),p(-1,0)],0xb7ae9f,1)
  f.face([p(-1,1,0,-4.393),p(1,1,0,-4.393),p(1,1),p(-1,1)],R)
  for(let s of [-1,1]){
   f.face([p(s,0),p(s,1),p(s,1,0,-4.41),p(s,0,0,-4.41)],0x9e8d76)
   f.bar(p(s,0,-.028,-.902),p(s,1,-.028,-.902),.213,2.117,0xa5967f)
   f.bar(p(s,0,.023,.133),p(s,1,.023,.133),.234,.059,0xbbb19c)
   f.bar(p(s,0,-.191,.009),p(s,1,-.191,.009),.037,.019,0x514539)
   if(f.hi)f.bar(p(s,0,-.169,.001),p(s,1,-.169,.001),.017,.017,0x554732)
  }
 }
 for(let s of [-1,1]){
  const x=cx+s*1.893
  f.pole(x,zi+.429,16.58,17.681,.053,0x7d4036,9)
 }
 f.pole(cx,zi+.426,16.58,17.681,.056,0x844135,9)
 // Water covers the lower steps at the summer setting.
 const stop=20.378,m=36,bottom=7.305
 for(let j=0;j<m;j++){
  const v=(j+.5)/m,V=(j+1)/m,z=mix(bend,stop,v),h=mix(Yb,bottom,V)
  f.block(cx+.161,z,4.313,.425,Math.max(5.9,h-4.25),h,0x8f8069,tint(C,.925+.102*rand(j)),0,9)
 }
 for(let s of [-1,1]){
  const X=cx+.161+s*2.109
  f.bar([X,Yb-.229,bend],[X,bottom-.285,stop],.207,.625,R)
 }
 if(!f.med)return
 f.set()
 posts(f,[[-10.5,-7.218,16.736],[-8.255,-6.901,16.688],[-5.818,-6.796,16.665],[-3.773,-6.861,16.631]])
 posts(f,[[4.281,-6.807],[6.97,-6.801],[9.229,-6.812],[11.932,-5.689],[14.724,-5.687],[17.883,-5.697]])
 posts(f,[[11.931,-5.688],[11.931,-7.58],[14.107,-9.157],[16.824,-9.271],[19.373,-9.749]])
 f.pole(18.137,-8.028,16.555,17.615,.051,0x784136,8)
 // At summer water level two removable chains close the head of the submerged ramp.
 // Animate only the loose links, leaving all masonry and posts anchored.
 const first=f.m.total
 for(const s of [-1,1]){
  const P=t=>[cx+s*(.047+1.8*t),17.582-1.456*t*(1-t),zi+.429+.021*sin(PI*t)]
  for(let j=0;j<12;j++)f.beam(P(j/12),P((j+1)/12),.018,iron,5)
  if(f.hi)for(let j=0;j<31;j++){
   const [x,y,z]=P((j+.5)/31)
   f.box(x,y,z,.039,j%2?.045:.025,j%2?.023:.044,0x594838)
  }
 }
 ;(f.m.motion??=[]).push([first,f.m.total-first,42,'chain'])
 // The movable rack in the 2021 photograph is absent in the April 2020 view.
 posts(f,[[20.83,-9.583,16.835],[23.531,-9.611,16.835]],true)
 posts(f,[[32.189,zi],[34.981,zi],[37.371,zi]],true)

 for(const x of [23.531,32.189]){
  const X=cx+Math.sign(x-cx)*1.893
  const P=t=>[mix(x,X,t),mix(x<cx?17.718:17.534,17.566,t)-1.112*t*(1-t),mix(x<cx?-9.611:zi,zi+.429,t)]
  for(let j=0;j<9;j++)f.beam(P(j/9),P((j+1)/9),.019,iron,4)
 }
}
