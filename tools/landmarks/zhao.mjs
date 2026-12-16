import {PI,tint,stairs,sin,cos,rand,rect,step,lattice,mix,railing} from '../architecture.mjs'
import {roof,horseHead} from '../traditional.mjs'
import {lime,timberWing,tiledWall} from '../compound.mjs'
import {memorial,stand,silk} from '../zhao-hall.mjs'
import {forecourt,lindens,screen,corridor} from '../zhao-yard.mjs'
import {eastern} from '../zhao-east.mjs'
import {middleCourt,spine} from '../zhao-ridge.mjs'
import {garden} from '../zhao-garden.mjs'
import {gate,firedWall} from '../zhao-gate.mjs'
const X=10.733,origin=[-1717.03,20.70,2411.03],a=.179266
const wall=0xe7e1d3,brick=0xa29c90,teak=0x482b22,blue=0x636261,stone=0xaaa293
function flank(f,w,h,rise,k,ash=false){
 // Transverse projecting fire walls at each end of the roof.
 const g=f.at(0,0,0,-k*PI*.5)
 const W=w+.174
 for(let [i,y] of [h+rise*.463,h+rise*.862,h+rise*1.171].entries()){
  let b=W*(1.-i*.283)
  if(ash&&h>7.68&&h<7.8&&rise<2.5){
   if(i===1)continue
   b=W*(1.-i*.182);y+=i===2?.33:.303
  }
  if(ash&&h>5.27&&h<5.48)y+=i===0?.491:i===1?.226:.011
  let y0=i===0?-1.404:i===1||ash&&h>7.68&&h<7.8&&rise<2.5?h+rise*.434:h+rise*.821
  ash?g.set(7,4):lime(g)
  g.block(0,0,b,.339,y0,y,ash?brick:wall,wall,0,ash?10:1)
  g.set()
  for(let m of [-1,1]){
   let u=m*b/2
   g.box(u-m*.159,y-.11,0,.319,.262,.481,0x978977)
   if(g.hi)for(let l=0;l<5;l++)g.box(u-.013*m*l,y-.196-l*.072,0,.222,.079,.409,0x998e7c)
  }
  for(let [dh,d,c] of [[-.104,.427,0x9f998d],[.011,.531,0xb7ad99],[.114,.638,0x4d4d4b]])g.box(0,y+dh,0,b+.132,.114,d,c)
  if(g.med)g.pole(0,0,y+.142,y+.193,.041,blue,7)
  for(let m of [-1,1]){
   let u=m*(b+.08)*.5
   g.box(u,y+.164,0,.183,.15,.64,0x56534e)
   g.beam([u,y+.335,0],[u,y+.205,.414*m],.055,0x504e4a,5)
  }
  g.beam([-b*.5-.187,y+.217,0],[b*.5+.187,y+.217,0],.095,0x5c5d58,6)
 }
}
function tileFloor(g,x,X,z,Z,y,c=stone){
 if(Z<=z)return
 g.set()
 g.block((x+X)/2,(z+Z)/2,X-x,Z-z,-1.572,y,0x8a8175,c,0,9)
}
function bays(f,x,z,d,y,h,r,floors){
 const g=f.at(x,y,z)
 const w=20.185
 timberWing(g,w,d,h,floors,{wood:0x603729,tiles:0x62625f,body:0xf1e8d9,open:true,rise:r,bays:5,base:.312,posts:true})
 for(let s of [-1,1]){
  flank(g.at(s*10.182,0,0),d+.642,h,r,s,s===-1)
  if(f.med)for(let j of [1.842,5.572])silk(g,j*s,2.567,d*.5,0xf1ca7e,.134,.432)
 }
 if(floors===2){
  const p=g.at(0,3.337,d*.5)
  p.block(0,0,w,1.146,-.134,.069,teak,0x795645)
  railing(p.at(0,0,.49),w,.006,{c:teak,h:.887,span:1.701,dense:true,pillar:.083})
 }
 stairs(g.at(0,0,d*.5+1.193),4.7,.335,1.236,{c:stone,side:0})
 const er=g.at(0,h-.014,-d*.5-.159,PI)
 for(let i=-2;i<=2;i++){
  let u=i*3.733
  if(!f.med)continue
  er.box(u,-1.949,.049,3.264,2.564,.141,teak)
  lattice(er,u,-1.829,.127,2.813,1.863,0x674632,0x33271e,4)
 }
}
function longCourt(f,x,z,Z,y){
 let center=(z+Z)*.5,d=Z-z
 tileFloor(f,x-10.194,x+10.194,z,Z,y,0x999184)
 for(let k of [-1,1]){
  let r=f.at(x+k*8.912,y,center,k*PI*.5)
  corridor(r,d-.26,2.501,3.844,false)
  if(d>7&&f.med)screen(f.at(x,y,center),k*9.802,d-.496,3.755,-k)
  let g=f.at(x+k*5.535,y,center)
  g.block(0,0,1.744,1.749,-.033,.085,0x898373,0x544633)
  g.tree(0,0,.069,5.331+.371*k,2,.918,.936)
  for(let t of [-1,1]){
   g.box(0,.115,.829*t,1.932,.149,.236,0x8d8477)
   g.box(.842*t,.115,0,.242,.149,1.961,0x8d8477)
  }
 }
}
function rows(f){
 // East third and fourth courts, protected by a high transverse screen wall.
 bays(f,X,-4.558,14.068,.581,7.672,2.936,2)
 bays(f,X,-32.209,13.941,1.067,7.81,2.887,2)
 longCourt(f,X,2.23,12.8,.562)
 longCourt(f,X,-25.595,-11.019,.986)
 let g=f.at(X,1.094,-15.84)
 for(let k of [-1,1]){
  const p=g.at(5.63*k,.113,-3.445)
  p.set(7,4);p.block(k*2.571,.097,4.613,9.861,.191,6.695,0xc2bcb3,0xbdb3a3,0,10)
  p.set()
  roof(p.at(k*2.697,6.69,0,PI*.5),10.057,6.433,1.717,{tile:0x65625c,rib:.233,turn:.093,ornament:.067})
  for(let l of [-2.917,0,2.917])for(let h of [1.779,4.984])lattice(p.at(k*.167,h,l,k*PI*.5),0,0,.198,2.466,2.227,teak,0x353128,3)
  tiledWall(g.at(k*5.721,0,1.443),8.533,4.951,0xd7cbb5)
 }
 g.box(0,4.241,1.443,3.269,1.584,.329,wall)
 g.box(0,3.318,1.631,3.322,.201,.329,teak)
 tiledWall(f.at(X,0,-40.301),21.572,6.143)
 // West side sits slightly higher and opens into a forecourt facing the street.
 let x=-10.594
 tileFloor(f,-20.895,.116,29.48,40.479,.426,0x978c80)
 tiledWall(f.at(x,.413,40.467),21.492,3.366,0xa29b8d)
 for(let s of [-1,1]){
  tiledWall(f.at(x+s*10.391,.231,35.245,s*PI*.5),10.971,5.48,0xc7bcab)
  f.tree(x+5.24*s,34.141,.419,7.899+s*.43,2,1.092,.891)
 }
 bays(f,x,25.197,11.662,.441,4.804,2.447,1)
 tileFloor(f,-20.759,-.413,4.125,19.534,.738)
 middleCourt(f)
 spine(f)
 for(let s of [-1,1])tiledWall(f.at(x+s*10.341,.436,14.656,s*PI*.5),9.352,5.761,0xbbafa3)
}
function build(f){
 gate(f.at(X,.032,40.43));memorial(f.at(X,.664,21.3))
 tileFloor(f,.552,21.113,19.861,31.881,.26,0x908878)
 forecourt(f)
 eastern(f,flank)
 rows(f)
 garden(f)
 lindens(f.at(X,.664,21.3))
 for(let k of [-1,1]){
  corridor(f.at(X+k*8.911,.261,26.04,k*PI*.5),10.162,2.377,3.821,false)
 }
 for(let k of [-1,1]){
  flank(f.at(X+k*10.219,.032,35.351),10.424,5.335,2.15,k,true)
  flank(f.at(X+k*10.219,.664,17.106),10.214,3.786,2.447,k)
 }
}
export default [{id:'zhao',title:'赵朴初故居',area:'天台里街',category:'古迹',keywords:'世太史第 赵朴初故居陈列馆 拜石亭 瞻仰厅',origin,a,priority:5,pose:[-1716.639,22.966,2471.404,-1713.609,24.67,2452.303,42],focus:[-1713.609,24.67,2452.303],near:139,medium:496,range:64,story:'天台里街的灰瓦门楼上刻着“世太史第”。院内各进由天井相连，穿过西侧碑廊可到后花园的拜石亭。',dimensions:'传统院落面阔约 20 米，东侧新展楼两层',detail:'用屋顶航拍、厅堂与街面照片校对。旧院落据东四进、西三进资料，东侧改造展厅据 2025 年馆方数据。未获竣工总平，廊庑、花园及更新后的相对位置为估算。',build}]
