// 孝肃路院区。正面按 2019 年照片，较早的院前圆球花坛不与新院牌叠放。
// 门厅、台阶和前场共用平面原点。高程按现有地形和照片台阶数估算。
import {PI,rand,tint} from './architecture.mjs'
import {ordinary,windows,sash,ac,pent,vent} from './street-walls.mjs'
import {facesInClear} from './frontage-space.mjs'
const {round,max}=Math
const tile=0xd5d2c5,slate=0x6c7472,al=0xbabbb4,brick=0x995543,red=0x91322c
const marble=0xb0aba0
export const foyer=[-1540.89,2284.611,-.02149],sill=22.966
function ward(q,n,skip=0){
 const w=q.width,b=(w-skip)/n
 for(let j=0;j<n;j++){
  const x=(j+.5)*b-w/2+skip,t=q.at(x,0,0),a=t.hill(0,.212)
  t.block(0,.059,b-.014,.22,a-.279,3.587,0xc5c2b5)
  const shade=rand(145+j)>.4?0x7c807d:0x5e6362
  sash(t,.021,1.817,.206,b*.536,1.956,4,al,shade)
  for(let k=0;k<5;k++){
   const y=5.244+k*3.24,S=k*53+17*j
   t.box(0,y-1.172,.153,b+.091,.138,.493,k<2?0xa9aaa0:0xbfbeb3)
   const Y=t.at(.097,y,0)
   sash(Y,0,0,.041,b*.607,1.816,4,tile,tint(0x768180,.736+.442*rand(S)),{flat:true})
   if(rand(S+43)>.12)ac(t,-b*.358,y-.679,.109,0xbcbab1)
   if(k===4)t.box(0,y+1.247,.167,b+.037,.099,.414,tile)
  }
  if(j%3===1)t.pole(-b*.458,.18,.573,20.17,.058,0x87877f,6)
 }
}
function eaves(q,length){
 const w=length/2
 q.box(0,20.391,.274,length+.147,.219,.737,0xc4c0b3)
 q.box(0,20.635,.424,length+.218,.154,1.212,0xa0978a)
 q.face([[-w,20.711,.977],[w,20.711,.977],[w,21.624,-.255],[-w,21.624,-.255]],brick,3,[[0,0],[length,0],[length,1.627],[0,1.627]])
 q.box(0,20.711,.981,length+.124,.149,.14,0x8f453a)
 q.box(0,21.638,-.178,length+.11,.111,.273,0xaa6e5a)
}
export function xsHospital({f,rings,wall,base,h}){
 const p=rings[0].map(v=>f.inv(...v))
 f.prism(p,base,21.355,wall,0x827b71)
 for(let j=0;j<p.length;j++){
  const q=f.edge(p[j],p[(j+1)%p.length])
  if(j===4||j===6){
   ward(q,5,j===6?10.837:0)
   eaves(q,q.width)
  }else if(j===5){
   windows(q,0,.465,19.763,.052,q.width-.19,4,12,0x5b6d71)
  }else for(const t of facesInClear(q,.627,1.47)){
   ordinary(t,0,.398,20.21,.043,t.width-.104,max(1,round(t.width/3.691)),6,0xc8c3b9)
   t.box(0,20.553,.036,t.width,.239,.377,tile)
   t.box(0,21.537,-.067,t.width,.408,.165,0xb6b1a3)
  }
 }
 // Centre bay. A wider entrance with a glazed lift lobby, recessed
 // double doors and a freestanding red vertical inscription.
 const [x,z]=f.inv(foyer[0],foyer[1]),q=f.at(x,0,z,foyer[2]-f.a)
 const g=sill-f.y
 q.block(-2.163,-1.157,6.061,3.042,base,20.437,0xc5c5ba)
 for(let j=0;j<5;j++){
  const low=4.246+3.252*j
  windows(q,-1.125,low,low+2.06,.468,6.721,6,2,j>2?0x5e8197:0x6a8696)
  q.box(-1.11,low-.113,.598,6.925,.153,.511,0xc2bfb6)
 }
 q.block(3.812,.326,3.774,1.211,6.062,21.848,0xddd9ce,marble)
 for(let j=0;j<9;j++)q.text('安庆市第一人民医院'[j],3.812,19.427-j*1.423,.984,1.171,1.061,0x8b302e,0,{edge:true})
 for(const a of [0,PI/2])q.box(3.812,20.91,.99,a?.361:1.071,a?1.071:.361,.085,red)
 for(const side of [-1,1]){
  const t=q.at(side*6.777,0,.517)
  t.block(0,-.492,2.317,1.901,base,6.272,0x849080)
  windows(t,0,.294,5.328,.502,1.993,4,2,0x587476)
  for(let k=-2;k<=2;k++)t.box(.475*k,2.937,.555,.1,4.97,.183,al)
 }
 q.block(0,-.454,11.291,1.989,base,4.809,0x3e4a4c)
 for(let i=-3;i<=3;i++){
  const t=q.at(i*1.434,g,.563)
  t.box(0,1.721,0,1.396,3.473,.078,i===0?0x253034:0x3c4b4c)
  t.box(-.716,1.681,.021,.074,3.327,.197,al)
  t.box(0,2.833,.078,1.423,.085,.096,slate)
  t.box(0,1.05,.084,1.405,.13,.076,0x704338)
 }
 q.block(0,.963,11.966,1.946,base,g,marble,0xc6bba8)
 q.box(0,4.191,.948,15.303,.392,2.269,al)
 for(const s of [-1,1])q.pole(5.394*s,1.749,g,4.186,.187,slate,10)
 q.box(.365,5.527,1.083,14.42,2.592,1.326,0x555454)
 q.panel(.365,5.548,1.767,14.15,2.231,0x292525)
 q.text('安庆市第一人民医院',.79,5.491,1.794,9.218,.757,0xce433b,0,{modern:true})
 q.beam([-5.339,5.51,1.766],[-5.339,5.51,1.843],.694,0xb0c1c1,16,1,.694,true)
 q.box(-5.339,5.51,1.859,.887,.207,.056,0x4c756d)
 q.box(-5.339,5.51,1.867,.207,.887,.047,0x4c756d)
 // The partial upper floor sits back from the terracotta drip.
 const roof=q.at(-.417,21.319,-7.966)
 roof.block(0,0,24.237,7.967,-.223,h-21.465,0xccc7bc)
 windows(roof,0,.791,2.471,4.014,23.616,19,1,0x667675)
 roof.box(0,3.312,0,24.746,.216,8.3,0xbab6a7)
 for(let i=-5;i<=5;i++)roof.box(i*2.172,1.66,4.055,.193,3.294,.194,tile)
 pent(f,-14.59,-1.671,5.341,5.16,21.39,2.074,0xbcb7ab)
 vent(f,12.404,2.77,4.913,1.421,21.41,.944)
}
// 2025 年报道给出 6 层、约 17.9 m、首层架空和两个存取口。
// 着重表达这种层间关系。百叶与色板为示意，未见竣工立面图。
export function xsParking({f,base,w,d,h}){
 const y=4.413,S=(h-y)/5,grey=0x9ea9a8
 for(let k=-2;k<=2;k++)for(let j=-1;j<=1;j++){
  f.block(k*(w-1.021)/4,j*(d-1.432)/2,.631,.741,base,y+.24,0x948e83)
 }
 f.block(0,0,w-.192,d-.204,y,h-.18,0x576267,0xa09f97,0,1,true)
 for(let i=0;i<4;i++){
  const W=i%2?d:w,p=f.at(0,0,0,i*PI/2).at(0,0,i%2?w/2:d/2)
  const count=i%2?5:8
  for(let j=0;j<count;j++){
   const x=(j+.5-count*.5)*W/count,a=p.at(x,0,0)
   for(let k=0;k<5;k++){
    const b=y+k*S
    a.panel(0,b+S*.523,.071,W/count-.048,S-.126,0x545f64)
    for(let m=1;m<=7;m++)a.box(0,b+S*m/8,.136,W/count+.012,.185,.173,m%2?grey:0xb1b8b3)
    a.box(0,b+.071,.074,W/count+.024,.168,.29,marble)
   }
   a.box(-W/count*.49,y+S*2.43,.16,.183,h-y+.557,.62,0xced0c6)
  }
  p.box(0,h-.132,0,W+.37,.267,.687,0xced2c7)
  p.box(0,y-.177,0,W+.149,.473,.539,0x40616a)
 }
 for(const s of [-1,1]){
  const q=f.at(s*4.008,0,d/2-1.023)
  q.block(0,-2.1,6.863,6.301,base,y,0x6d7775)
  q.panel(0,1.953,1.061,4.162,3.563,0x353e40)
  for(let j=0;j<12;j++)q.box(0,.363+j*.269,1.084,3.764,.19,.139,0x606863)
  for(let X of [-1,1])q.box(X*2.25,1.884,1.197,.284,3.911,.44,0xb9b9ad)
  q.box(0,3.825,1.155,5.649,.601,.562,0x2f515e)
  q.text(s<0?'01':'02',0,3.813,1.468,1.017,.438,0xe3d9c0,0,{modern:true})
 }
 const q=f.at(w*.362,0,d/2+.368)
 q.box(0,h-3.414,0,3.55,4.023,.402,0x2f627a)
 q.text('P',0,h-3.36,.223,2.036,2.551,0xe7e6d8,0,{modern:true})
}
