// The 2018 deck and 2022 road views show three white rectangular supports
// per side sitting on the retaining walls. Keep the central span open.
import {H,rand,tint,mix} from './geometry.mjs'
import {Frame} from './architecture.mjs'
import {bridgeAngle,bridgeOrigin,bridgePoint,bridgeUV,bridgeWalk,approach,wallEdge,deckRise,deckHalf,deckSkew as slope} from '../anqing-river/dist/app/longshan.js'

const silver=0xbec4bf,blue=0x22577f,concrete=0xcac8be,kerb=0x9b9589
const deck=H(...bridgeOrigin)+deckRise
const level=(u,s)=>bridgeWalk(H,u,s)
const soil=(u,s)=>H(...bridgePoint(u,s))
const point=(u,s,y)=>[u,y,s]
function lampsAndFlowers(f){
 for(const side of [-1,1])for(const s of [-81,-48,-17,14,45,77,106]){
  const u=side*7.97,q=f.at(u,level(u,s),s),white=0xc1c7c1
  q.pole(0,0,-.06,.46,.175,0x555f66,8)
  q.pole(0,0,.35,7.44,.109,white,9,1,.068)
  q.bar([0,6.35,0],[-side*1.77,7.14,0],.081,.087,white)
  q.bar([side*.83,7.03,0],[-side*2.14,7.19,0],.066,.071,white)
  q.box(-side*2.01,7.134,0,.87,.155,.32,0xa2a9a8)
  q.box(-side*2.01,7.04,0,.78,.056,.26,0xffe2a4,0,7)
 }
 // Foliage above the side wall at the entrance, leaving room to pass.
 for(const side of [-1,1])for(let i=0;i<21;i++){
  const s=side*(.52+i*.39),u=side*(side>0?13.81:10.96)
  const q=f.at(u,level(u,s),s)
  q.box(0,.425,0,.73,.96,.393,0x857668)
  q.box(0,.935,0,.76,.084,.393,0xab9985)
  for(let j=0;j<7;j++){
   const y=1.1+.58*rand(50+i*17+j),dx=rand(i*16+j)-.55
   const z=.33*rand(i*11+j+3)-.17
   q.beam([0,.82,0],[dx,y,z],.019,0x435735,4,1,.011)
   for(let k=0;k<6;k++){
    const a=1.7*k+j*.73,b=.21*Math.cos(a),d=.21*Math.sin(a),v=y-.22+.039*k
    const leaf=[[dx*.76,v,z],[dx+b*.57-d*.29,v+.085,z+d*.57+b*.29],[dx+b,v+.21,z+d],[dx+b*.57+d*.29,v+.084,z+d*.57-b*.29]]
    q.face(leaf,tint(0x435e3c,.78+rand(i+j*23+k)*.59))
    q.face([...leaf].reverse(),0x395236)
   }
   if(j%3===0)for(let k=0;k<5;k++){
    const t=k*1.257,r=.056
    q.pole(dx+r*Math.cos(t),z+r*Math.sin(t),y-.02,y+.042+rand(k+j)*.051,.041,tint(0xde7fa0,.9+rand(i+j)*.25),5,1,.055)
   }
  }
 }
}
function rail(f,a,b,n,curve=0){
 const at=(r,y,dx=0)=>[mix(a[0],b[0],r)+dx,mix(a[1],b[1],r)+y,mix(a[2],b[2],r)]
 for(const [h,r] of [[.17,.037],[.76,.039],[.93,.034],[1.07,.051]])f.bar(at(0,h),at(1,h),r,r,silver)
 for(let j=0;j<=n;j++){
  const pos=at(j/n,.52)
  f.box(...pos,.112,1.12,.112,blue)
  f.box(...at(j/n,.08),.174,.157,.174,0x41596a)
  f.box(...at(j/n,1.072),.137,.083,.137,blue)
  if(j===n)continue
  for(let k=1;k<10;k++){
   const u=(j+k/10)/n
   if(curve){
    const mid=at(u,.49,curve*.058)
    f.bar(at(u,.17),mid,.025,.025,silver)
    f.bar(mid,at(u,.76),.025,.025,silver)
   }else f.box(...at(u,.464),.027,.598,.027,silver)
  }
 }
}
function shelf(f,side){
 const edge=side*wallEdge,back=side*(side>0?14.2:11.35)
 const end=side===1?124:120
 // Paving, tactile strip, stone facing and coping follow the same datum.
 const P=(u,s,dy=0)=>point(u,s,level(u,s)+dy)
 for(let s=-102;s<end;s+=2){
  const t=s+2
  const band=(a,b,y,c,flag=9)=>{
   const v=[P(a,s,y),P(a,t,y),P(b,t,y),P(b,s,y)]
   if(a>b)v.reverse()
   f.face(v,c,flag)
  }
  band(edge,back,0,0xa17b6c)
  band(edge+side*.23,edge+side*.34,.015,0xd1c5ad)
  band(edge+side*2.16,edge+side*2.52,.018,0xb89759)
  const face=(u,a,c)=>{
   const v=[point(u,s,soil(u,s)-.29),point(u,t,soil(u,t)-.29),P(u,t),P(u,s)]
   f.face(a?v.reverse():v,c,10)
  }
  face(edge,side<0,0x716f6a)
  face(back,side>0,0x887f74)
  const foot=side*(wallEdge+.09)
  f.bar(P(foot,s,-.063),P(foot,t,-.063),.35,.185,kerb,1,true)
  if(s>=-96&&t<=112){
   // A missing portion in the rail lines up with each set of bearing posts.
   if(s< -4||s>=4)rail(f,P(foot,s),P(foot,t),1,-side)
  }
  if(s%12===0&&Math.abs(s)>6)f.bar(P(edge,s,-.17),P(edge,s+.048,-.17),.14,.12,0x545954)
  if(s===6||s===-6){
   for(let j=0;j<23;j++){
    const u=edge+side*(.23+j*.162)
    f.bar(P(u,s,.012),P(u,s+.179,.012),.091,.023,0x4f5554)
   }
  }
 }
 for(const s of [-102,end]){
  const v=[P(edge,s),P(back,s),point(back,s,soil(back,s)-.11),point(edge,s,soil(edge,s)-.11)]
  f.face(v,kerb)
 }
}
// Stairs are behind the continuous through sidewalk. Their run, rise and
// landing width are visual estimates. Do not place a ramp in the traffic lane.
function flight(f,side){
 const u=side*12.43,dir=side>0?-1:1
 const start=dir*deckHalf+slope*u,span=5.88,n=18
 const foot=start+dir*span,y0=level(u,foot)
 const rise=(deck-y0)/n
 for(let i=0;i<n;i++){
  const s=foot-dir*span*(i+.5)/n,y=y0+rise*(i+1)
  f.block(u,s,2.07,span/n+.004,soil(u,s)-.2,y,0x8c867b,tint(0xc9c5b7,.979+.035*rand(9+i)))
  f.box(u,y+.009,s+dir*.119,2.07,.02,.048,0xe5dcca)
 }
 for(const x of [u-1.04,u+1.04]){
  const a=[x,y0+.09,foot],b=[x,deck+.07,start]
  f.bar(a,b,.169,.227,kerb)
  rail(f,a,b,3)
 }
}
function approachWalls(f,road){
 const west=road[0]==='w458969000'
 const path=road[7].map(([x,n])=>[x,-n])
 const axis=west?path.slice(-2):path.slice(0,3)
 for(let j=1;j<axis.length;j++){
  const [x,z]=axis[j-1],[X,Z]=axis[j],length=Math.hypot(X-x,Z-z)
  const N=Math.ceil(length/2)
  for(const sign of [-1,1]){
   let last
   for(let i=0;i<=N;i++){
    const a=mix(x,X,i/N)-sign*(Z-z)/length*3.24,b=mix(z,Z,i/N)+sign*(X-x)/length*3.24
    const [u,s]=bridgeUV(a,b),low=H(a,b)
    const y=approach(road[0],a,b,H,low+.119)
    const p=[u,y,s],bottom=[u,low-.17,s]
    if(last&&y-low>.13){
     f.face([last.bottom,bottom,p,last.p],0x928779,10)
     f.bar(last.p,p,.19,.14,concrete)
     if(y-low>.72&&Math.abs(u)>13.6)rail(f,last.p,p,1)
    }
    last={bottom,p}
   }
  }
 }
}
export function makeBinjiang(m,roads){
 const f=new Frame({mesh:m,lod:2},bridgeOrigin[0],0,bridgeOrigin[1],bridgeAngle)
 const top=(u,s,dy=0)=>[u,deck+dy,s+u*slope]
 const lo=-9.85,hi=23.35,D=deckHalf
 lampsAndFlowers(f)
 for(const sign of [-1,1]){
  shelf(f,sign)
  flight(f,sign)
  const u=sign*(wallEdge+.395)
  for(const s of [-3.16,0,3.16]){
   f.block(u,s+slope*u,.77,.79,level(u,s)-.16,deck-1.02,concrete)
   f.block(u,s+slope*u,.93,.97,deck-1.22,deck-.94,0xbab9b1)
  }
  f.block(u,slope*u,1.19,2*D+.43,deck-1.04,deck-.51,0xb5b5ac)
 }
 const corners=[top(lo,D),top(hi,D),top(hi,-D),top(lo,-D)]
 f.face(corners,0xc0af98,9)
 f.face(corners.map(([x,y,z])=>[x,y-.68,z]).reverse(),0x9b9d98)
 for(const sign of [-1,1]){
  const z=sign*D
  for(const [y,w,h,col] of [[-.397,.23,.584,0xb3b2a9],[-.093,.34,.188,0x8a8981],[.035,.36,.106,0xcec5b3]])
   f.bar(top(lo,z,y),top(hi,z,y),w,h,col)
  // Walkable breaks on the two stairs, with solid end returns on the landings.
  const x=sign<0?12.43:-12.43
  const a=sign>0?-13.55:lo
  if(sign>0){
   f.block(-11.64,.39,3.67,8.20,deck-.69,deck,0xa9a795,0xc0af98)
   f.block(-13.43,.39,.34,8.20,H(...bridgePoint(-13.43,0))-.11,deck,0x88867e)
  }
  for(const [left,right] of (sign>0?[[x+1.08,hi]]:[[a,x-1.08],[x+1.08,hi]])){
   rail(f,top(left,z,.08),top(right,z,.08),Math.ceil((right-left)/2.18))
  }
  for(const u of [-5.99,5.99]){
   const g=f.at(u,deck+.62,z+u*slope+sign*.08,sign<0?Math.PI:0)
   g.box(0,0,0,4.16,1.07,.097,0x657681)
   g.panel(0,0,.057,4.01,.92,0x94b3bb)
   for(let j=0;j<9;j++)g.panel((j-4)*.43,-.28,.073,.42,.23+.27*rand(82+j),0x637d78)
  }
 }
 for(const road of roads)if(['w458969000','w458969002'].includes(road[0]))approachWalls(f,road)
 // Narrow recessed strips and a light over each side walk.
 for(const s of [-2.76,-1.38,0,1.38,2.76])f.bar(top(-6.7,s,-.69),top(6.7,s,-.69),.04,.021,0x747471)
 for(const u of [-9.39,10.28]){
  f.box(u,deck-.738,0,.34,.093,1.57,0x60686a)
  f.box(u,deck-.792,0,.24,.043,1.42,0xf6e4bf,0,7)
 }
 // Bridge soffit separation across the full width, including the downhill edge.
 for(let s=-D-.3;s<=D+.3;s+=.25)for(let u=-wallEdge;u<wallEdge;u+=.25){
  if(deck-.68-soil(u,s)-.19<4.7)throw Error('滨江桥下净空不足')
 }
 return deck
}
