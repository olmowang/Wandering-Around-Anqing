// 孝肃路与宜城路西侧两个街角。街景可辨的窗数、伸缩缝及檐口
// 比例作为建模依据，背墙、楼顶设备及被路树遮住的底商为估算。
import {PI,rand,tint} from './architecture.mjs'
import {split} from './geometry.mjs'
import {ordinary,sash,windows,ac,pent} from './street-walls.mjs'
import {facesInClear} from './frontage-space.mjs'
import {retailBay} from './renmin-shops.mjs'
const {sin,cos,round,max,min}=Math
const white=0xd9d4c7,ivory=0xe0d8c7,al=0xadaea4,steel=0x575953,glass=0x425766
const pink=0xc99086,rim=0xd7a396,beige=0xc7b69d
function plain(q,h,wall,lv,low=.573){
 for(const t of facesInClear(q,.263,1.177)){
  const b=t.width
  ordinary(t,0,low,h-.284,.037,b-.071,max(1,round(b/3.25)),lv,wall)
  t.block(0,.029,b-.01,.216,h-.386,h-.128,wall)
  t.box(0,h+.161,-.083,b,.361,.151,al)
 }
}
function smallShops(q,w,style,seed){
 const n=max(1,round(w/5.612)),b=w/n
 const labels=style===1?['百货','药房','便利店','眼镜']:['大药房','文印','商店','烟酒']
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*b,t=q.at(x,0,0)
  retailBay(t,b-.087,t.hill(0,.43)+.211,3.969,j+172*seed,{
   color:[0x40474a,0x8c4339,0x42485b,0x3e6a50][(j+seed)%4],
   sign:rand(j+seed)>.26?labels[(j+seed)%4]:'',shut:j===1&&seed%4===0
  })
 }
}
function westShops(q,h){
 // Recessed yellow shops and the low grey upper storey interrupt the
 // tower at the west return. The steps follow the change in pavement level.
 const w=q.width,n=max(2,round(w/4.2)),b=w/n
 for(const s of [-1,1])q.block(s*(w/2-.161),.112,.283,.315,-.447,h,0xaf9071)
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*b,t=q.at(x,0,0),y=t.hill(0,.394)+.397
  t.block(0,.227,b,.523,y-.777,y,0x766d62)
  t.block(0,.697,b-.028,.551,y-.774,y-.164,0xa7917c)
  windows(t,0,y,2.941,.067,b-.283,4,2,0x444a48)
  t.box(0,3.452,.231,b-.041,1.027,.572,j%3===2?0x365777:0xe2b347)
  t.text(['文具','眼镜','图文','小吃','商店'][j%5],0,3.442,.543,min(b*.75,2.264),.521,j%3===2?0xf3ead5:0x832d21,0,{modern:true})
  sash(t,0,5.6,.032,b*.6,1.46,3,al,0x5a5b53,{flat:true})
  if(j%3!==0)ac(t,-b*.231,4.363,.051)
  if(j%2)sash(t,0,8.579,.021,b*.61,1.547,3,steel,glass,{flat:true})
  else windows(t,0,7.555,9.449,.016,b*.786,4,1,0x786e5f)
 }
 q.box(0,4.108,.417,w+.073,.161,1.036,0xd4bc83)
 q.box(0,h-.241,.132,w+.136,.229,.503,0xada086)
}
function spireBay(q,h,w,n){
 const b=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*b,t=q.at(x,0,0)
  t.block(0,.08,b-.18,.326,4.309,h-.591,0xcac7b9)
  t.block(0,.287,b*.741,.218,5.376,h-1.339,0x8a8c83)
  for(let k=0;k<5;k++){
   const y=5.191+3.047*k
   windows(t,0,y,y+1.927,.417,b*.726,3,2,0x50606a)
   t.box(0,y+1.976,.427,b*.792,.089,.311,al)
   if(k<4)for(let i=0;i<6;i++)t.panel(0,y+2.05+.153*i,.419,b*.699,.041,0xb6b6ac)
  }
  t.block(-b*.457,.178,b*.157,.721,4.274,h-.366,ivory)
  t.box(-b*.457,h-.26,.147,b*.196,.318,.91,white)
 }
 for(let y of [4.287,h-.879,h-.323])q.box(0,y,.179,w+.291,.22,1.032,white)
 for(let j=0;j<=n;j++)q.box((j/n-.5)*w,h+.454,.232,.068,1.017,.071,al)
 q.box(0,h+.939,.232,w+.059,.065,.079,al)
}
export function xsSpire({f,rings,base,wall}){
 const p=rings[0].map(a=>f.inv(...a)),h=20.93,c=-1397.89,lower=10.149
 // The narrower white corner is a separate high part of the same unit.
 // Clip at each setback instead of extruding the entire L to the spire.
 const cut=q=>f.xz(...q)[0]-c
 const east=split(p,cut),upper=split(east,q=>f.xz(...q)[1]-2292.93)
 f.prism(p,base,lower,0xc9b177,0x8f8576)
 f.prism(east,lower-.044,12.165,0xb1aa9d,0x77756d)
 f.prism(upper,12.117,h,wall,0x89877e)
 for(let i=0;i<p.length;i++){
  const q=f.edge(p[i],p[(i+1)%p.length])
  if(i===4){westShops(q,lower);continue}
  if(i===5){
   const west=c-rings[0][i][0],w=q.width-west
   const a=q.at(-(q.width-west)/2,0,0);a.width=west
   westShops(a,lower)
   const t=q.at((west-2.183)/2,0,0)
   smallShops(t,w-2.123,1,31)
   spireBay(t,h,w-2.183,5)
  }else if(i===6){
   const w=17.796,t=q.at((w-q.width)/2+1.477,0,0)
   smallShops(t,w,1,22)
   spireBay(t,h,w,5)
   windows(q,w*.5+.682,1.05,11.01,.051,q.width-w-1.161,5,4,0x667577)
  }else plain(q,i===7||i===8||i===9?12.165:lower,0xb7af99,3)
 }
 // Lighter return walls facing the flat roof of the adjoining shop row.
 for(let i=0;i<upper.length;i++){
  const q=f.edge(upper[i],upper[(i+1)%upper.length])
  if(q.xz(0,1)[0]-q.x<-.2||q.xz(0,1)[1]-q.z<-.65)plain(q,h,0xc7c1b2,3,12.315)
 }
 // The blue glass drum faces diagonally across both carriageways.
 const [x,z]=f.inv(-1380.468,2310.468),t=f.at(x,0,z,-PI/4)
 t.pole(0,0,base,4.28,2.538,0x8c8170,20)
 t.pole(0,0,4.171,h+.211,3.106,white,28)
 for(let i=-5;i<5;i++){
  const q=t.radial((i+.5)*PI/16,3.095)
  q.panel(0,12.198,.053,.644,15.271,0x34444e,5)
  q.box(-.307,12.185,.089,.042,15.383,.09,steel)
  for(let j=0;j<=5;j++)q.box(0,4.621+j*3.025,.091,.662,.06,.104,0x69747a)
 }
 for(const [y,r]of [[4.226,3.255],[20.11,3.313],[20.849,3.39],[21.113,3.532]])t.pole(0,0,y,y+.224,r,ivory,28)
 t.block(0,-.861,4.329,4.253,20.977,24.883,0xd7d2c3)
 t.block(0,-.971,3.082,3.324,24.625,26.001,white,al)
 t.block(0,-.926,2.047,2.226,25.978,26.888,ivory,white)
 for(const s of [-1,1])t.box(s*1.719,23.132,1.362,.389,3.574,.24,0x9c493c)
 t.beam([0,23.114,1.287],[0,23.114,1.452],.814,0x97352f,16,1,.814,true)
 t.box(0,23.113,1.476,1.162,.187,.056,white)
 t.box(0,23.113,1.498,.187,1.154,.056,white)
 t.lathe(0,-.955,[[26.691,1.023],[27.327,.657],[30.733,.036],[31.063,.01]],0xb2b5a9,10)
}
const bands=[0x676460,0x2d684b,0x345973,0x9f3531,0xab9a7a]
function pinkSection(q,w,h,k){
 // One angular chord per window stack. The exposed facade is laid out
 // with the same angular stations on the podium and the six upper floors.
 const dy=(h-7.344)/6
 for(let j=0;j<6;j++){
  const a=q.at(0,7.116+(j+.503)*dy,0)
  a.block(0,.045,w+.021,.201,-dy*.507,dy*.502,j===5?0xc68f81:pink)
  sash(a,0,.143,.133,min(1.96,w*.559),1.53,3,0xd5c8bb,tint(0x667074,.86+.259*rand(j*93+k)),{flat:true})
  a.box(0,-1.129,.162,w+.149,.102,.339,rim)
  if(rand(k*12+j*97)>.31)ac(a,(k%3?1:-1)*w*.319,-1.009,.226)
 }
 q.block(0,.236,w+.47,.726,h-3.782,h-2.906,0xb47971,rim)
 q.box(0,h-.36,.059,w+.312,.193,.597,0xd3a99e)
 q.box(0,h+.161,-.114,w+.194,.427,.223,0xb99284)
 const c=bands[(k>>1)%5]
 const y=q.hill(0,.881)+.264
 q.block(0,.133,w+.153,.387,y-.358,y+.046,0x898276)
 windows(q,0,y,3.033,.041,w-.124,3,2,0x46565a)
 q.box(0,3.621,.231,w+.024,1.117,.637,c)
 q.block(0,.146,w+.19,.514,4.201,7.236,k<5?0x2d6839:pink)
 if(k>=5)windows(q,0,4.67,6.625,.432,w*.839,3,2,0x525965)
 q.box(0,7.164,.16,w+.195,.136,.642,beige)
 if(k===2||k===3)q.text(k===2?'格林':'豪泰',0,5.889,.428,w*.707,.829,0xeee1c2,0,{modern:true})
 if(k===7||k===10)q.text(k===7?'药房':'便利店',0,3.65,.583,w*.872,.56,ivory,0,{modern:true})
}
function greyHotel(q,w,h){
 const b=w/5
 for(let i=0;i<5;i++){
  const x=(i+.5-2.5)*b,t=q.at(x,0,0)
  t.block(0,.166,b-.103,.474,7.311,h-.127,i?0xa0988b:0x635f58)
  t.block(-b*.386,.353,b*.287,.652,7.31,h+.319,0x423f40)
  for(let j=-2;j<=2;j++)t.box(-b*.385+j*.199,(h+7.3)/2,.697,.057,h-7.246,.122,0x78736b)
  for(let j=0;j<6;j++){
   if(i===0)windows(t,0,7.565+j*3.114,10.473+j*3.114,.427,b-.171,5,2,0x485860)
   else sash(t,b*.099,9.084+j*3.097,.419,2.203,1.794,2,0x635d54,0x4a5054)
  }
 }
 const W=w*.842
 q.block(0,.437,w+.239,1.061,-.277,7.863,0xd7d0c3)
 windows(q,-w*.08,.297,3.435,.998,W-.244,17,2,0x393738)
 windows(q,-w*.081,4.031,6.073,1.019,W,19,2,0x4c504f)
 q.box(-w*.08,3.483,1.237,W,.452,1.012,0x66564b)
 for(let j=0;j<5;j++)q.box(-w*.083+(j-2)*W/4,1.819,1.33,.477,4.192,.742,0xb1a18f)
 for(let i=-18;i<=18;i++)q.box(-w*.089+i*W*.026,3.944,1.767,.112,.784,.071,0x574d40)
 const f=q.at(w*.316,0,1.208)
 f.block(0,0,7.57,1.435,-.321,8.881,white)
 f.panel(0,4.713,.761,6.173,6.989,0x968b7e)
 f.panel(0,4.696,.787,5.81,6.561,ivory)
 f.block(0,.877,5.591,.201,-.27,2.296,0x484344)
 for(let [j,c]of [...'美宿酒店'].entries())f.text(c,1.577,7.061-1.111*j,.882,1.029,1.032,0x3d3834)
 const tower=q.at(-w*.177,h-.183,-2.459)
 tower.pole(0,0,-.237,3.588,3.159,0xb3aea4,24)
 for(let j=0;j<20;j++){
  const p=tower.radial(j*PI/10,3.14)
  p.panel(0,1.784,.033,.77,1.462,0x49494a)
  if(j%3===1)p.pole(0,-.219,3.297,4.664,.044,steel,5)
 }
 tower.pole(0,0,3.614,3.781,3.351,0xa69e8f,24)
 q.box(0,h-.086,.079,w+.16,.217,.967,white)
}
export function xsRainbow({f,rings,base,wall}){
 const p=rings[0].map(a=>f.inv(...a)),h=26.773
 f.prism(p,base,h-.148,wall,0x746c64)
 for(let i=0;i<p.length;i++){
  const q=f.edge(p[i],p[(i+1)%p.length])
  if(i===5)greyHotel(q,q.width,h)
  else if(i>=6&&i<=18){
   pinkSection(q,q.width,h,i-6)
   if(i===13){
    const t=q.at(0,h-.37,-1.747)
    t.block(0,0,9.083,3.93,-.14,3.186,pink)
    t.box(0,3.187,0,9.572,.209,4.397,rim)
    for(let j=-1;j<=1;j++)sash(t,j*2.742,1.413,1.989,1.121,1.442,2,ivory,0x515357)
   }
  }else if(i===19){
   smallShops(q,q.width,2,32)
   plain(q,h,pink,7,4.221)
  }else plain(q,h,0xab998b,8)
 }
 pent(f,-6.694,3.661,6.071,5.462,h-.06,1.793,0xa8a092)
}
