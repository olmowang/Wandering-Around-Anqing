// Eight-face water tower. Nominal LED array 79.36 x 15.36 m. Absolute elevations are visual estimates.
import {PI,TAU,cos,sin,tan,step,tint,circle,quadUV,rect} from './architecture.mjs'
import {intakeRoom} from './intake-rooms.mjs'
import {profile} from './bank-shape.mjs'
const apothem=9.92/(2*tan(PI/8)),lower=22.78,upper=lower+15.36
const black=0x2f2c2a,brass=0x8e6243,beam=0x4a3931,clad=0x726560,ivory=0xcbbba6
const oct=(r)=>circle(0,0,r/cos(PI/8),8,PI/8).reverse()
const fmt=([x,z])=>[x,z]
const origin=[-829.41,0,3011.23],rot=-.1432
export function tank(f,retro=false){
 const deck=(r,y,h,c,flag=1,bt=false)=>f.prism(oct(r),y,y+h,c,c,flag,bt)
 const ring=(r1,r2,y,height,c,flag=1)=>f.loft(oct(r1),oct(r2),y,y+height,c,flag)
 const collar=(y,r,h,c,n=32)=>f.pole(0,0,y,y+h,r,c,n,1,r,true)
 const foundation=0x655c51,white=0xc5b7a6,oxide=0x71543e
 // Legacy cylindrical intake chamber. The river penetrates the outer column bay.
 collar(5.4,10.358,1.826,foundation,24)
 collar(7.193,10.457,.464,0x827567,24)
 const intake=(r,y,h,c)=>{const arc=step(33,i=>{const a=-.06+(PI+.12)*i/32;return [cos(a)*r,-sin(a)*r+1.044]});f.prism(arc,y,y+h,c,c)}
 intake(8.855,7.63,11.897,white)
 intake(8.936,7.925,1.06,0x998f7e)
 if(f.med)for(let i of [-1,0,1]){
  f.box(i*3.01,12.292,.996,2.79,5.855,.124,0x635d56)
  f.box(i*3.01,12.28,1.078,2.526,5.59,.131,0x897d6c)
 }
 if(f.med)for(let i=-2;i<=2;i++){
  f.pole(i*1.7,3.57,7.52,18.61,.134,0x5f6461,10)
  f.pole(i*1.7,3.57,8.18,8.48,.173,0x715f4a,10)
  f.beam([i*1.7,18.261,3.57],[i*1.7,18.261,1.02],.145,0x685f57)
 }
 collar(18.47,9.56,.844,0x877868,32)
 for(let i=0;i<16;i++){
  const g=f.radial(i*PI/8,9.509)
  const light=i%4===0
  g.block(0,0,.843,.928,7.52,19.16,light?0xcbbb9f:0xa89a85,0xb8a78f,0,1)
  if(f.med){
   g.block(0,0,.91,.99,7.45,8.503,0x807567)
   g.block(0,0,.91,.98,8.42,8.65,0x958777)
   g.block(0,0,1.19,1.62,18.247,19.14,0x867868)
   g.box(0,13.52,.477,.74,9.664,.057,i%3?0xbaa992:0xab9d8c)
   if(i>=5&&i<=11&&i%8!==0&&i%4!==3){
    g.panel(0,16.241,-.588,2.82,2.45,0x665f51)
    for(let j=-1;j<=1;j++)g.panel(j*.814,16.27,-.574,.728,2.21,0x46535a,5)
   }
  }
 }
 if(f.med)for(let s of [-1,1]){
  let a=f.radial(s*PI/2,9.63)
  a.box(0,12.93,0,5.985,9.62,.607,0xbfb19f)
  a.box(0,8.1,.071,6.302,.424,1.219,0x817063)
  a.box(0,16.15,.331,1.607,2.32,.066,0x8a7869)
  a.box(0,16.222,.374,1.351,2.113,.038,0xd3c1a1)
 }
 if(retro)intakeRoom(f)
 else{
 deck(11.84,18.81,.481,0x605347,1,true)
 ring(10.08,11.85,18.347,.559,0x665749)
 deck(11.994,19.193,3.595,0x40322c)
 // Each display facet is a separate face. UVs are in multiples of 64 to preserve texel precision.
 for(let i=0;i<8;i++){
  const g=f.radial(i*PI/4,apothem)
  g.set(12,0)
  const n=(11-i)%4
  g.panel(0,(upper+lower)*.5,.033,9.929,upper-lower,0x6eb1c4,15,quadUV(112,174,n*112,0))
  g.set()
  if(f.med){
   g.box(0,lower-.063,.011,9.929,.121,.107,0x1e2021)
   g.box(0,upper+.105,.01,9.929,.257,.293,0x493429)
   g.box(0,upper+.607,.084,9.996,.671,.23,0x39332f)
   g.box(-4.952,upper+.522,.116,.218,1.745,.32,black)
   g.box(0,19.464,.046,9.928,.075,.064,0xe8a031,0,7)
   if(f.hi){
    g.box(0,20.096,.067,10,.146,.049,0x845537,0,11)
    for(let j=-3;j<4;j++)g.box(j*1.42,21.04,.033,.026,3.321,.022,0x48352b)
    g.box(0,38.468,.182,9.92,.074,.094,0x966938)
    g.box(-4.952,29.97,.047,.045,15.76,.07,0x39322d)
   }
  }
 }
 deck(11.985,38.139,1.174,0x342e2a)
 deck(12.296,39.243,.204,0x54402f,1,true)
 ring(12.38,12.22,39.436,.211,0x785939)
 deck(12.38,39.682,.081,0xf8ab49,7)
 deck(12.34,39.773,.116,0x3d3832)
 deck(12.28,39.889,.125,0x887c6e)
 deck(8.847,40.016,.274,0x4c453e)
 deck(7.371,40.293,.106,0x887e74)
 if(f.med){
  for(let i=0;i<8;i++){
   const t=f.radial(i*PI/4,8.479),w=8.479*tan(PI/8)*2
   t.box(0,41.44,0,w+.066,.113,.138,beam)
   t.box(0,40.502,0,w,.074,.094,black)
   t.box(0,41.506,0,w+.051,.058,.077,0xfbb254,0,7)
   for(let j=0;j<6;j++){
    t.box(-w*.5+w*j/6,40.937,0,j?.066:.171,1.221,.118,beam)
    if(f.hi)t.box(-w*.5+w*(j+.5)/6,40.943,0,.032,.945,.047,beam)
   }
   for(let d of [-1,1]){
    let b=t.at(d*w*.454,0,0)
    b.pole(0,0,41.473,41.738,.082,0x807061,6)
    b.pole(0,0,41.736,41.803,.114,0x46362a,6)
   }
  }
  f.pole(0,-.091,40.02,44.52,.062,0x43545d,6,1,.023)
  f.box(0,41.672,0,1.181,.181,.423,0x68594c)
  f.box(0,41.846,0,.476,.27,.332,0x4b4d49)
 }
 }
 // Old service bridge rises above the stone slope. Pipe and tread are separate.
 const zBack=retro?-25.36:-25.152,zFront=retro?-10.68:-11.802,len=zFront-zBack
 const q=profile(retro?-835.06:-832.94),deckY=q.crest
 const b=f.at(0,deckY,(zFront+zBack)/2)
 b.box(0,-.221,0,3.24,.469,len,0x999286)
 b.box(0,.023,0,3.019,.097,len,0xb9b4a6,0,9)
 for(let s of [-1,1]){
  b.box(s*1.497,-.157,0,.245,.561,len,0x706c68)
  b.beam([s*1.055,-.679,-len*.5],[s*1.055,-.679,len*.5],.447,0x999b92,f.hi?16:8,1,.447,true)
  if(f.med){
   b.box(s*1.496,1.15,0,.077,.074,len,0x565e60)
   for(let i=0;i<=9;i++){
    let u=-len*.5+i*len/9
    b.box(s*1.501,.596,u,.062,1.121,.061,0x5a6363)
    if(f.hi&&i%2===1)b.beam([s*1.053,-.681,u],[s*1.053,-.681,u+.12],.495,0x6d7473,12)
   }
   for(let j=0;j<3;j++)b.box(s*1.486,.342+j*.251,0,.04,.036,len,0x626460)
  }
 }
 if(f.med){
  for(let s of [-1,1]){
   let g=f.at(s*1.481,0,-21.08)
   g.pole(0,0,11.25,19.458,.218,0xa59785,8)
   g.pole(0,0,18.24,19.02,.347,0x887c68,8)
   g.box(-s*.37,18.57,0,.981,.394,.754,white)
  }
  const walkway=f.at(0,0,0)
  for(let i=-4;i<=4;i++){
   const rail=walkway.radial(i*PI/16,10.367),w=2.06
   rail.box(0,7.846,0,w,.157,.961,0x716459)
   for(let h of [8.27,8.936])rail.box(0,h,.392,w+.112,.055,.064,0x75563a)
   rail.box(0,8.43,.389,.06,1.12,.061,0x634a34)
  }
 }
 f.box(0,21.304,retro?-11.054:-12.048,2.122,2.55,.151,0x352f2b)
 f.box(0,21.267,retro?-11.143:-12.149,1.78,2.408,.088,0x696559)
}
const build=f=>tank(f)
export const waterTower={id:'prism',title:'滨江之光',area:'沿江东路',category:'江岸',keywords:'水塔 取水塔 八面屏 安庆新地标 迎江寺',origin,a:rot,focus:[-829.4,23.99,3011.23],pose:[-776,27,3061,-829.4,23.57,3011.23,41],range:46,priority:4,near:183,medium:945,
 story:'迎江寺东侧的取水塔在 2026 年点亮了八面环屏。老水塔留下的柱脚和连桥，仍能在屏幕下方看到。',dimensions:'屏幕展开 79.36 × 15.36 米',detail:'屏幕规格来自项目资料。基座和总高以改造前后照片及不同年份的俯视影像估算。显示内容为原创山水示意。',build}
