// Jianshe crossing. The two rows of scissor gates are drawn retracted.
// Their wheels and the separate planters sit outside the full walking band.
import {PI,cos,sin,rand,tint} from './architecture.mjs'
import {shrubbery} from './planting.mjs'
const steel=0x959690,aluminium=0xb7b5a9,rubber=0x353834,rock=0x89857a
function scissors(q,width,count){
 const pitch=width/count,r=width/2
 for(let j=0;j<=count;j++){
  const u=j*pitch-r,y=q.hill(u)+.125
  const a=q.at(u,y,0)
  for(const s of [-1,1]){
   a.box(0,.646,s*.199,.059,1.079,.072,steel)
   a.box(0,.674,s*.191,.031,1.088,.044,aluminium)
   if(j===count)continue
   const h=q.hill(u+pitch)-q.hill(u),t=s*.252
   a.bar([0,.246,t],[pitch,.943+h,t],.039,.107,steel)
   a.bar([0,.943,t+s*.042],[pitch,.246+h,t+s*.042],.039,.107,aluminium)
   a.beam([pitch*.5,.595+h*.5,t],[pitch*.5,.595+h*.5,t+.059*s],.038,rubber,7,1,.038,true)
  }
  a.box(0,1.186,0,.062,.066,.471,aluminium)
  a.box(0,.163,0,.067,.059,.496,steel)
  if(j%2===0||j===count){
   for(let k of [-1,1])a.beam([0,.103,k*.211],[0,.103,k*.287],.101,rubber,9,1,.101,true)
  }
 }
 const t=q.at(r+.148,q.hill(r)+.125,0)
 t.box(0,.663,0,.337,1.112,.527,steel)
 t.box(0,1.243,0,.384,.081,.603,aluminium)
 for(const k of [-1,1]){
  const s=t.radial(k>0?0:PI,.273)
  s.panel(0,.984,0,.241,.221,0x353b3b)
  for(let j=0;j<3;j++)s.panel(0,.336+j*.105,0,.237,.047,0x666662)
  s.box(0,.129,0,.276,.213,.102,rubber)
 }
}
function tub(q){
 const red=0x946350
 q.block(0,0,1.147,1.144,-.136,.842,red)
 q.box(0,.805,0,1.217,.128,1.213,0x7f543e)
 q.box(0,.873,0,1.059,.011,1.059,0x5a4630)
 for(let j=0;j<4;j++){
  const t=q.radial(j*PI/2,.579)
  for(let k=-3;k<=3;k++)t.box(k*.146,.423,.003,.133,.651,.028,tint(red,.734+.349*rand(k+j*7)))
  for(const y of [.175,.687])t.box(0,y,.034,1.153,.062,.051,0x744d3d)
 }
 q.pole(0,0,.823,2.142,.099,0x514030)
 for(let i=0;i<7;i++){
  const a=i*PI/3,r=i?.546:0,x=r*cos(a),z=r*sin(a),c=tint(0x476032,.839+.415*rand(i*341))
  q.beam([0,1.12,0],[x,2.104,z],.042,0x5b4737,6,1,.021)
  q.pole(x,z,1.617,2.162,.226,c,7,1,.431)
  q.pole(x,z,2.154,i?2.605:2.856,.437,tint(c,1.116),8,1,.263)
  for(let j=0;j<13;j++){
   const m=i*19+j,angle=2*PI*(j/13)+i*.39
   const X=x+.459*cos(angle),Z=z+.428*sin(angle)
   const y=(i?1.972:2.365)+.319*rand(m*127),r=.179+.146*rand(m*21)
   q.pole(X,Z,y-.281,y+.027,r*.357,tint(c,.836+.423*rand(m*41)),6,1,r)
   q.pole(X,Z,y+.023,y+.247+.177*rand(m*387),r,tint(c,.941+.36*rand(m*73)),6,1,r*.474)
  }
 }
}
function lowGarden(q,w){
 q.block(0,0,w,1.45,-.249,.337,0x8c887d)
 q.box(0,.359,0,w+.117,.099,1.562,0xb9b4aa)
 q.box(0,.418,0,w-.279,.066,1.137,0x695741)
 shrubbery(q,w-.441,.94,.454,.389,134,0x718244)
 for(let j=0;j<15;j++){
  const x=(j/14-.5)*(w-.703)
  q.pole(x,.306,.729,.954,.137,j%5===3?0xae483b:0xbe803c,6,1,.062)
 }
}
function turn(q){
 const dark=0x494641
 q.block(0,0,.389,.593,-.222,4.981,dark)
 q.box(-.137,2.505,.291,.033,4.742,.063,0xba815b)
 q.box(.918,4.883,0,2.053,.34,.587,dark)
 q.box(1.862,4.625,0,.207,.421,.574,dark)
 q.box(.981,4.697,0,1.322,.053,.227,0xf6d997,0,7)
 q.box(0,.134,0,.536,.36,.79,rock)
 q.box(0,2.098,.314,.276,.578,.037,0x574839)
 for(let i=0;i<3;i++)q.panel(0,2.256-.153*i,.339,.129,.023,0xbeae8b)
}
function kiosk(q){
 q.block(0,0,3.054,2.377,-.278,3.043,0x666f74)
 q.box(0,2.997,0,3.528,.159,2.843,0x464b4c)
 q.box(0,3.118,0,3.681,.138,2.976,0xa6a5a0)
 for(let j=0;j<4;j++){
  const w=j%2?2.357:3.023
  const u=q.radial(PI*j/2,j%2?1.527:1.189)
  u.panel(0,1.877,.026,w-.169,1.451,0x384d54,5)
  u.panel(0,.588,.029,w-.235,.901,0x415e78)
  for(const side of [-1,0,1])u.box(side*(w/2-.102),1.878,.068,.098,1.592,.087,aluminium)
  for(let y of [1.121,2.598])u.box(0,y,.082,w-.076,.094,.172,steel)
  if(!j){
   u.box(.67,1.249,.097,1.087,2.524,.097,0x555f63)
   u.panel(.67,1.67,.151,.936,1.496,0x34474f,5)
   u.box(.302,1.106,.209,.057,.283,.073,aluminium)
  }
 }
}
export function shoppingCrossing(at){
 scissors(at(-1881.196,2523.801,.40891+PI/2),3.84,12)
 scissors(at(-1888.135,2534.784,.40891-PI/2),3.657,11)
 scissors(at(-1861.304,2529.634,.22206+PI/2),3.821,12)
 scissors(at(-1861.18,2542.704,.22206-PI/2),3.797,12)
 tub(at(-1880.361,2519.358,.40891))
 lowGarden(at(-1882.786,2518.225,.409),3.164)
 lowGarden(at(-1890.829,2534.038,.364),3.401)
 tub(at(-1862.018,2546.049,.222))
 kiosk(at(-1860.337,2525.284,.222))
 turn(at(-1878.79,2518.624,.409+PI/2))
 turn(at(-1862.061,2519.11,.222-PI/2))
}
