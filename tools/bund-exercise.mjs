// Physical cues from the 2024 park photographs: the paved workout area,
// coloured rubber mats, horizontal bars and blue posts with yellow arms.
// The precise inventory and stationing within this broad apron are inferred.
import {profile,bearing} from './bank-shape.mjs'
import {PI,cos,sin,mix,clamp} from './architecture.mjs'
const {hypot,atan2}=Math
const blue=0x29558c,yellow=0xd9a036,brown=0x956541,rail=0x544a40,alu=0xacaea4
const rose=0xad4443,aqua=0x4c8c80,stone=0xb69f7f
function floor(p,u){
 const start=p.lip+.711
 if(u<=p.patio)return mix(p.foot+.046,p.entry,clamp((u-start)/(p.patio-start),0,1))
 return mix(p.entry,p.benchLevel,clamp((u-p.patio)/(p.head-p.patio),0,1))
}
export function exerciseFloor(p,u){return floor(p,u)+.127}
function shoulder(q,x,z){
 q.pole(x,z,-.142,.19,.131,0x797878,8)
 q.pole(x,z,.124,1.597,.079,blue,8)
 q.pole(x,z,1.55,1.664,.094,0x5278a2,8,1,.032)
}
function airWalker(q){
 for(const s of [-1,1]){
  const x=s*.684
  shoulder(q,x,0)
  q.beam([x,1.484,0],[x,1.365,.37],.051,yellow)
  q.beam([x,1.366,.368],[0,1.366,.368],.049,yellow)
  q.beam([x,1.047,0],[x*.691,1.043,0],.084,yellow)
  q.beam([x*.76,1.063,0],[x*.76,.238,-s*.198],.044,alu)
  q.box(x*.434,.221,-s*.198,.472,.062,.211,yellow)
  q.box(x*.372,.257,-s*.198,.347,.019,.177,rail)
 }
}
function shoulderWheel(q){
 shoulder(q,0,0)
 for(let s of [-1,1]){
  const x=s*.433,z=.267
  q.beam([0,.921,0],[x,1.324,z],.054,yellow)
  for(let i=0;i<14;i++){
   const rim=k=>[x+.342*cos(k*PI/7),1.324+.342*sin(k*PI/7),z]
   q.beam(rim(i),rim(i+1),.037,yellow,5)
   if(i%7===0)q.beam([x,1.324,z],rim(i),.033,yellow,5)
  }
  q.beam([x,1.324,z],[x,1.324,z+.121],.067,blue)
  q.beam([x+.318,1.324,z],[x+.318,1.324,z+.152],.038,rail)
 }
}
function twist(q){
 shoulder(q,0,0)
 for(let i=0;i<3;i++){
  const a=q.at(0,0,0,i*PI*2/3)
  a.pole(0,.826,-.091,.134,.124,steel,8)
  a.pole(0,.826,.121,.218,.257,yellow,13)
  a.pole(0,.826,.217,.248,.217,0x5b6968,13)
  a.bar([0,1.141,0],[0,1.263,.422],.071,.074,yellow)
  a.beam([-.337,1.271,.413],[.337,1.271,.413],.037,yellow)
 }
}
const steel=0x646663
function pullups(q){
 for(let j=0;j<6;j++){
  const f=q.at(0,0,0,j*PI/3)
  f.pole(0,1.657,-.134,2.366,.119,brown,9)
  f.pole(0,1.657,2.353,2.425,.117,steel,9,1,.063)
  const h=2.038+(j%3)*.136,X=1.435
  f.beam([0,h,1.657],[X,h,.829],.04,steel,8)
  if(j%3===0)for(let k=1;k<7;k++)f.beam([0,h-k*.284,1.657],[X,h-k*.284,.829],.035,steel)
 }
 for(let s of [-1,1]){
  q.beam([0,2.29,s*1.657],[0,2.725,s*1.657],.038,steel)
  q.beam([0,2.725,s*1.657],[0,2.725,0],.038,steel)
 }
}
function rack(f){
 for(const s of [-1,1]){
  for(const x of [-1,1])f.pole(x*.916,s*.324,-.079,1.312,.066,brown)
  f.beam([-1.237,1.312,s*.324],[1.237,1.312,s*.324],.042,steel,8)
 }
}
function paving(anchor,l,r,u,v){
 const n=Math.ceil((r-l)/2.864),steps=7
 for(let j=0;j<n;j++){
  const p=profile(mix(l,r,j/n)),q=profile(mix(l,r,(j+1)/n))
  const m=anchor(p.x,p.road,p.y,0,1).m
  for(let k=0;k<steps;k++){
   const a=k/steps,b=(k+1)/steps
   function at(t,x){
    const d=mix(u(t),v(t),x)
    return t.P(d,exerciseFloor(t,d))
   }
   m.face([at(p,b),at(q,b),at(q,a),at(p,a)],k===1||k===5?0x977461:stone,9)
  }
 }
}
function parapet(anchor){
 for(const [x,z]of [[-755.72,-724.22],[-718.88,-652.13]]){
  const n=Math.ceil((z-x)/2.895),d=(z-x)/n
  for(let j=0;j<n;j++){
   const p=profile(x+j*d),q=profile(x+(j+1)*d)
   const Z=p.road+p.head-.569,dz=q.road+q.head-.569-Z
   const w=hypot(d,dz),dy=q.benchLevel-p.benchLevel
   const f=anchor(p.x,Z,p.benchLevel+.062,atan2(dz,d),1)
   f.block(0,0,.232,.244,-.169,1.125,0x645949)
   f.box(0,1.147,0,.289,.107,.288,0x958877)
   for(let h of [.135,1.014])f.bar([0,h,0],[w,h+dy,0],.079,.07,rail)
   for(let i=1;i<13;i++)f.panel(w*i/13,.569+dy*i/13,0,.048,.862,rail)
   if(j===n-1)f.block(w,0,.24,.24,dy-.094,dy+1.113,rail)
  }
 }
}
export function exerciseCourt(anchor,addTree){
 paving(anchor,-755.61,-724.354,()=>13.69,t=>t.head-.473)
 paving(anchor,-718.637,-650.707,()=>13.707,t=>t.patio-.106)
 parapet(anchor)
 const stations=[
  [-751.19,28.747,4.451,4.217,pullups],[-745.859,28.63,3.12,2.107,rack],
  [-741.992,29.02,2.342,2.153,twist],[-737.37,28.82,2.419,2.149,airWalker],
  [-732.615,29.04,2.297,2.198,shoulderWheel],[-728.201,28.51,2.453,2.162,airWalker],
  [-711.2,24.267,2.416,2.31,twist],[-704.586,24.16,2.327,2.124,airWalker],
  [-697.66,24.127,2.337,2.111,shoulderWheel],[-690.181,24.265,2.351,2.124,twist],
  [-681.306,24.074,2.164,2.136,airWalker],[-673.18,24.159,2.16,2.135,shoulderWheel],
  [-665.78,24.102,2.142,2.107,airWalker],[-657.023,24.114,2.328,2.189,twist]
 ]
 for(let [i,[x,u,w,d,draw]]of stations.entries()){
  const p=profile(x),angle=bearing(x,t=>t.road)
  const f=anchor(x,p.road+u,exerciseFloor(p,u)+.061,angle,2)
  f.block(0,0,w,d,-.271,.016,i%4===0?aqua:rose)
  draw(f.at(0,.022,0,PI))
 }
 for(let x of [-753.698,-744.044,-733.715,-715.253,-706.31,-694.413,-677.212,-662.48]){
  const p=profile(x),d=x< -722?p.head-1.763:27.374
  const f=anchor(x,p.road+d,exerciseFloor(p,d),0,1)
  f.block(0,0,1.311,1.381,-.158,.039,0x685643)
  for(let s of [-1,1]){
   f.box(s*.721,.017,0,.132,.137,1.594,stone)
   f.box(0,.017,s*.727,1.419,.137,.135,stone)
  }
  addTree(x,p.road+d,f.y,6.747+(x%7)*.153,1,.738,.91)
 }
}
