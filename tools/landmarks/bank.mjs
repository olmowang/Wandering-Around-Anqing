import {PI,TAU,step,circle,rect,cos,sin,mix,max,min,abs,tint,rand} from '../architecture.mjs'
import {bench,parkY} from '../garden-grade.mjs'
import {profile} from '../bank-shape.mjs'
const p=profile(-126.3),z0=p.road+42.2,level=p.foot+.09
// Pale circular plaza beside the path, measured ~29 m across on b10. The two riprap and garden
// strips, crest, colonnade and the full paths are the continuous map mesh from old-bank.mjs.
function plaza(f){
 const n=f.hi?80:f.med?48:24
 f.prism(circle(0,0,14.72,n),-.69,-.005,0x968c7c,0xc3ad96,9)
 function arc(r,R,c,y=.004){
  for(let i=0;i<n;i++){
   const pt=(j,k)=>[sin(TAU*j/n)*k,y,cos(TAU*j/n)*k]
   f.face([pt(i,R),pt(i+1,R),pt(i+1,r),pt(i,r)],c,9)
  }
 }
 arc(13.611,14.51,0xd4bd9e)
 arc(12.94,13.56,0x9d816d)
 arc(12.62,12.94,0xdbc7a8)
 arc(2.44,2.682,0xa88c74)
 arc(2.121,2.476,0xe1c8a2)
 if(f.hi){
  for(let j=0;j<16;j++){
   const a=TAU*j/16
   f.bar([sin(a)*2.7,.013,cos(a)*2.7],[sin(a)*12.63,.013,cos(a)*12.63],.061,.016,0xb69a81)
  }
 }
 // Walkway widens into a fan at the south end of the disk.
 const pt=(x,z)=>{
  const q=profile(p.x+x),d=z0+z-q.road
  const h=parkY(q,d)
  return [x,h+.207-f.y,z]
 }
 for(let j=0;j<31;j++){
  const x=-20.152+j,y=x+1,low=X=>X< -13?7.47+(-X-13)*.78:6.3,high=X=>{const q=profile(p.x+X);return q.road+bench(q)[2][0]+.86-z0}
  const lipA=pt(x,high(x)),lipB=pt(y,high(y)),under=([X,Y,Z])=>[X,Y-.235,Z]
  f.face([lipB,lipA,under(lipA),under(lipB)],0xb9a892)
  for(let k=0;k<8;k++){
   const A=(x,k)=>pt(x,mix(low(x),high(x),k/8))
   f.face([A(x,k+1),A(y,k+1),A(y,k),A(x,k)],0xd1c1a7,9)
  }
 }
 if(!f.med)return
 for(const a of [1.77,2.42,3.29,4.12,4.68,5.08]){
  const q=f.radial(a,14.15,0)
  for(let s of [-1,1])q.box(.812*s,.144,0,.223,.328,.404,0x998f80)
  q.box(0,.366,0,2.17,.14,.543,0xcfc2aa)
  if(f.hi){
   q.box(0,.423,0,2.23,.079,.573,0xe1d5be)
   q.box(0,.457,0,2.14,.035,.5,0xcfc0a8)
  }
 }
 for(let a of [1.72,2.172,2.65,2.986,3.706,4.489,4.955,5.13])f.tree(-sin(a)*18.11,cos(a)*18.11,-.384,5.76+2*rand(Math.round(a*467)),a>3?2:1,.925)
}
export default [{id:'riverside',title:'江滩公园',category:'江岸',area:'沿江东路',keywords:'长江 长江大堤 观江平台 江滩公园 东段 步道 亲水平台',origin:[p.x,level,z0],focus:[-124,17,2920],pose:[-195,65,3027,-123,17,2918,42],range:96,priority:3,near:121,medium:444,
 story:'从城里穿过沿江路的闸口，可以走上观江平台，也可以到下层步道散步。这里是棋盘山路以西的江滩公园，圆形小广场紧挨着弯曲的园路。',dimensions:'圆形场地直径约 29 米',detail:'按沿江影像判读地面形状，用实拍校正护坡和走廊。栏杆间距、铺装花纹、植物与江水高度均为近似。',build:plaza}]
