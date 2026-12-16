import {Frame,PI,sin,cos,step,clamp,mix,rand,tint,rect,stairs,lattice,H} from '../architecture.mjs'
import {roof} from '../traditional.mjs'
import {lime,timberWing,boxLamp,tiledWall} from '../compound.mjs'
import {entrance} from '../wang-entry.mjs'
import {panelSculpt,stroke} from '../ornaments.mjs'
const origin=[-2480.44,28.341,2638.1],a=.426336
const wall=0xeee7d8,tile=0x464848,wood=0x46342f,ground=0x9d9788,stone=0xc3baab
function gable(f,w,h,rise,s,show){
 const g=f.at(0,0,0,-s*PI/2)
 lime(g)
 panelSculpt(g,[[-w*.5,-.26],[w*.5,-.26],[w*.5,h-.041],[w*.26,h+rise*.351],[0,h+rise],[-w*.26,h+rise*.351],[-w*.5,h-.041]],-.153,.201,0xdcd4c2)
 g.set()
 g.box(0,.235,.134,w,.443,.135,0x847c6b)
 for(let k of [-1,1]){
  let p0=[0,h+rise-.117,.146],p1=[w*.26*k,h+rise*.283,.154],p2=[w*.55*k,h-.388,.161]
  g.bar(p0,p1,.177,.206,wood)
  g.bar(p1,p2,.177,.206,wood)
  g.bar([0,h+rise+.251,.254],[.114*k,h+rise+.492,.256],.184,.133,tile)
 }
 if(!show)return
 for(let i=-3;i<=3;i++){
  const u=w*i*.152,t=1-Math.abs(i*.309)
  const y=h+rise*(.477*t+.523*t*t)-.17
  g.block(u,.144,.185,.194,.116,y,tint(wood,i===0?.72:1.03))
  if(f.hi)g.box(u+.042,.7+y*.273,.249,.011,.725,.017,0x674430)
 }
 for(let y of [h-.074,h-1.61,h+.624])g.box(0,y,.138,w*(y>h?.569:.934),y>h?.139:.299,.167,wood)
 if(f.hi)for(let q of [-.93,-.77,-.61,-.458])g.box(0,h+q,.122,w*.924,.086,.173,tint(wood,1.18+q*.163))
}
function court(g,w,d,bottom,top,h=3.479,doors=false){
 // Local +Z is the street. Floors rise in separate courts to follow the surveyed street grade.
 g.set()
 g.block(0,0,w,d+.236,-.55,bottom,ground,0x978e7d,0,9)
 let side=1.626
 for(let s of [-1,1]){
  let r=g.at(s*(w-side)*.5,bottom,0,-s*PI/2)
  r.block(0,0,d,side,-.314,.133,0x898072,0xb5a890,0,9)
  lime(r);r.block(0,side*.39,d,.329,0,h+.547,wall)
  r.set()
  for(let t of [-1,1]){
   let X=t*(d*.5-.38)
   r.pole(X,-side*.36,.117,h-.053,.138,wood,9)
   r.pole(X,-side*.36,.064,.386,.171,0x928679,9)
   if(doors)r.box(X,h-.41,-side*.36,.241,.229,1.971,wood)
  }
  r.box(0,h-.328,-side*.376,d+.455,.283,.268,wood)
  for(let j=0,n=Math.ceil(d/.32);j<n;j++)if(g.hi)r.box((j+.5)*d/n-d*.5,h-.14,0,.079,.114,side+.51,wood)
  r.face([[-d*.5,h,-side*.674],[-d*.5,h+.563,side*.5],[d*.5,h+.563,side*.5],[d*.5,h,-side*.674]],tile,3,[[0,0],[0,side*1.32],[d,side*1.32],[d,0]])
  r.box(0,h-.077,-side*.674,d,.17,.137,tile)
  if(doors&&g.med)boxLamp(r,0,h-.775,-.746,1.183)
 }
 if(g.med){
  g.box(0,bottom+.019,d*.382,w-3.3,.073,.257,0x797975)
  for(let k of [-1,1]){
   const v=g.at(k*2.988,bottom+.008,-d*.272)
   v.lathe(0,0,[[0,.464],[.094,.492],[.191,.505],[.67,.691],[.715,.723],[.80,.715],[.807,.656],[.637,.597]],0x777069,12)
   v.pole(0,0,.603,.652,.629,0x566556,13,5)
  }
 }
 const h1=top-bottom
 if(h1>.086)stairs(g.at(0,bottom,-d*.5+h1*2.04),4.733,h1,h1*2.04+.291,{side:.141,c:stone})
}
import {innerHall,rearHall,crossWalk} from '../wang-hall.mjs'
function eastFront(f){
 const W=14.327
 const r=f.at(6.11,-.071,25.663,-.043)
 lime(r)
 r.block(0,0,W,5.61,-1.03,4.11,wall)
 r.set()
 roof(r.at(0,4.124,0),W+.231,6.122,1.553,{tile,under:wood,turn:.089,ornament:.038,crest:.121,rib:.227,end:wall})
 for(let j of [-1,1]){
  let u=r.at(j*(W*.5-.151),0,2.64)
  lime(u);u.block(0,0,.377,.44,-.417,4.302,wall);u.set()
  for(let i=0;i<5;i++)u.box(0,3.545+i*.124,.219+i*.048,.389,.147,.129,tint(wall,.917))
 }
 r.box(0,3.973,2.873,W+.271,.174,.176,0x3c3731)
}
function rail(g,x,X,z){
 // Black tubular rails seen in both recent frontal and oblique views, with yellow reflective bands.
 if(!g.hi)return
 let n=Math.max(1,Math.round((X-x)/1.85)),w=(X-x)/n
 const ink=0x323339,yellow=0xd0b030
 for(let j=0;j<n;j++){
  let r=g.at(x+(j+.5)*w,0,z)
  const P=(u,y)=>[u,r.hill(u,0)+.125+y,0]
  for(let s of [-1,1]){
   const a=s*(w*.5-.027),b=a-s*.142
   r.beam(P(a,0),P(a,.731),.017,ink,5)
   for(let z of [-1,1])r.beam(P(a,.18),[a,P(a,.009)[1],z*.202],.013,ink,4)
   r.beam(P(a,.317),P(a,.414),.0188,yellow,6)
   let p=P(a,.731)
   for(let k=1;k<=4;k++){
    let q=P(b+s*.142*cos(k*PI/8),.731+.144*sin(k*PI/8))
    r.beam(p,q,.018,ink,5)
    p=q
   }
  }
  for(let y of [.144,.872]){
   let x2=w*.5-(y<.5?.028:.17)
   r.beam(P(-x2,y),P(x2,y),.017,ink,5)
   for(let s of [-1,1])r.beam(P(s*.438,y),P(s*.553,y),.0187,yellow,5)
  }
  for(let k=1;k<7;k++){
   let u=w*(k/7-.5)
   r.beam(P(u,.14),P(u,.877),.009,ink,4)
  }
 }
}
function rise(f){
 const a=f.at(-6.573,-.02,29.012,-.043)
 rail(a,-6.341,-1.962,1.893)
 rail(a,2.465,15.846,1.771)
 const points=[-6.831,-5.421,-2.202,0,2.202,5.429,13.9,20.17]
 const face=(u,off,h)=>[u,h,off]
 for(let j=1;j<points.length;j++){
  let x=points[j-1],X=points[j]
  const B=t=>1.442-.0154*t
  const surf=(u,k)=>[u,mix(-.006,a.hill(u,B(u))+.168,k),mix(.462,B(u),k)]
  const slab=(u,k)=>[u,mix(-.039,a.hill(u,B(u))+.061,k),mix(.462,B(u),k)]
  f.set()
  a.face([surf(x,0),surf(x,1),surf(X,1),surf(X,0)],ground,9)
  a.face([surf(x,1),slab(x,1),slab(X,1),surf(X,1)],0x696052)
  a.bar(surf(x,.834),surf(X,.834),.188,.019,0xc1b9aa)
  if(j===3||j===4)for(let m=0;m<6;m++){
   let p=surf(mix(x,X,(m+.5)/6),.962)
   a.box(p[0],p[1]+.019,p[2],.045,.018,.092,0x3c3630)
  }
 }
}
import {eastTruss,eastCourt} from '../wang-east.mjs'
function build(f){
 const west=f.at(-6.573,0,0),east=f.at(6.217,0,0)
 rise(f);eastFront(f)
 entrance(west.at(0,-.02,29.012,-.043))
 for(let s of [-1,1]){
  const F=s>0?east:west
  const first=F.at(0,0,s<0?19.205:18.996)
  court(first,12.628,s<0?8.15:7.657,.212,.543,3.416,s<0)
  if(s>0)tiledWall(F.at(0,0,22.731),12.94,4.301)
  const row2=F.at(0,.449,10.502)
  if(s<0){innerHall(f);crossWalk(f)}
  else for(const [i,z]of [10.502,-3.321,-17.789].entries())eastTruss(F.at(0,0,z),i)
  court(F.at(0,0,3.631),12.611,4.425,.536,.862,3.467)
  const row3=F.at(0,.742,-3.321)
  if(s<0)rearHall(f)
  court(F.at(0,0,-10.263),12.698,4.706,.851,1.146,3.726)
  const row4=F.at(0,1.029,-17.789)
  if(s<0)timberWing(row4,12.387,10.204,6.899,2,{rise:2.274,base:.14})
  if(s<0)for(let [r,h,d,H,show] of [[row2,7.098,9.542,2.101,true],[row3,6.779,9.46,2.014,true],[row4,6.899,10.204,2.274,true]])gable(r.at(s*6.235,0,0),d,h,H,s,show)
  // Tie the ends of the courtyards into the timber-framed flanks.
  for(let [z,d,h] of [[19.15,8.496,s>0?4.943:4.63],[3.664,4.643,s>0?4.817:4.671],[-10.317,4.813,s>0?5.245:5.131]]){
   tiledWall(F.at(s*6.217,0,z,s*PI/2),d,h)
   if(s<0)tiledWall(F.at(-s*6.212,0,z,-s*PI/2),d,h)
  }
 }
 tiledWall(f.at(-12.49,0,26.117,PI/2),6.121,4.373)
 tiledWall(f.at(-.391,0,25.745,PI/2),5.884,4.51)
 eastCourt(f)
}
export default [{id:'yingwang',title:'太平天国英王府',origin,a,category:'古迹',area:'任家坡街',keywords:'英王府及壁画 屺园 任家坡街47号 陈玉成 安庆近代史陈列',priority:4,focus:[-2498.374,30.84,2661.676],pose:[-2502.919,30.068,2669.179,-2498.374,30.84,2661.676,54],near:121,medium:536,range:39,
 story:'任家坡街上，两面窄窄的山墙夹着一方蓝底金字的匾。院里保留有壁画，修缮后在这里开设了安庆近代史陈列。',dimensions:'临街门罩约宽 4 米，内院有两层木楼',detail:'按文保登记名标注。参照修缮后实拍、OSM 和两期俯视影像推定屋列。历史范围与今天可见建筑群有别，天井、檐高和侧墙尺寸为估计。',build}]
