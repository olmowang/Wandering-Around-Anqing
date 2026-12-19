// Low shops on the last grade below the bridge. Principal massing from
// rooflines; the stepped thresholds and concealed returns are estimates.
import {ordinary,sash,ac,fascia,windows,rand,tint} from './street-walls.mjs'
import {grille,shopWindow} from './market-fronts.mjs'
import {facesInClear} from './frontage-space.mjs'
const white=0xddd9cc,brick=0xb26450,stone=0x999589,roof=0x504f4c,blue=0x315796
const colors={blue:0xbab5ad,brick,education:0xc5bba9,white,inn:0xd5cdbf,shop:0x8e867a}
function sill(q,w,y){
 q.block(0,.131,w,.389,y-.664,y+.058,0x78746f,stone)
 q.block(0,.321,w,.334,y-.256,y-.083,0x908c82,0xb1a899)
}
function blueFront(q,h){
 const w=q.width,N=5,b=w/N
 for(let j=0;j<N;j++){
  const x=(j-2)*b,y=q.hill(x,.416)+.344,p=q.at(x,y,0)
  sill(q.at(x,0,0),b,y)
  shopWindow(p,b,3.04-y,47+j)
  // Glazed strip spanning the doorway and stair at the lane corner.
  q.box(x,3.661,.261,b,1.742,.584,blue)
  windows(q,x,4.511,6.03,.172,b-.091,4,1,0x485d6c)
  q.box(x,6.31,.247,b,.648,.577,blue)
  for(const k of [-1,1]){
   const c=j===0&&k<0?0x99362c:white
   q.box(x+k*(b*.5-.102),(6.65+y)/2,.173,.191,6.65-y,.398,c)
  }
  if(j===0){
   p.block(-b*.5+.348,.607,.553,.712,0,4.311,0x94362d)
   p.block(-b*.5+.348,.607,.743,.884,-.194,.532,0xb69969)
  }
  for(let i=0;i<3;i++){
   const Y=6.735+(i+.467)*(h-6.831)/3
   sash(q,x,Y,.051,b*.699,1.761,3,white,0x59636b)
   if(i===1||j%2)grille(q,x,Y,b*.729,1.836,.381)
   if((i+2*j)%3===2)ac(q,x+b*.247,Y-1.184,.051)
  }
 }
 q.text('金 融 服 务',-.174,3.667,.651,6.174,.899,0xf2ead4,0,{modern:true})
 q.box(0,h-.251,.084,w,.189,.203,stone)
}
function books(q,h){
 const w=q.width,b=w/4
 for(let j=0;j<4;j++){
  const x=(j-1.5)*b,y=q.hill(x,.336)+.271,p=q.at(x,y,0)
  sill(q.at(x,0,0),b,y)
  shopWindow(p,b,2.635-y*.46,72+j)
  const c=j===0?0x92362b:j===3?0xc48838:white
  const Y=3.27+y*.54
  q.box(x,Y,.216,b,1.381,.457,c)
  q.box(x-b/2+.106,(Y+y)*.5,.116,.202,Y-y,.321,j===0?brick:white)
  if(j===0||j===3)q.text(j?'文 具':'酒 业',x,Y,.51,b*.58,.691,0xf1e8cb)
  for(let k=0;k<2;k++){
   const v=5.047+k*2.723
   sash(q,x,v,.052,b-.37,1.809,4,0xc4c2b5,0x4a5559)
   if((j+k)%3!==0)grille(q,x,v,b-.264,1.921,.444)
   ac(q,x-.791,v-.715,.518,0xb6b2a2)
  }
  q.box(x,h-.626,.176,b,.767,.457,0x544439)
 }
 const y=3.27+(q.hill(0,.336)+.271)*.54
 q.box(0,y,.473,2*b-.05,1.346,.071,white)
 q.text('安 庆 教 苑 经 贸',0,y,.541,7.878,.745,0x243e79,0,{modern:true})
}
function brickReturn(q,h){
 const N=Math.max(1,Math.round(q.width/3.688)),b=q.width/N
 const y=q.hill(0,.283)+.258
 for(let i=0;i<N;i++){
  const x=b*(i+.5-N*.5),Y=q.hill(x,.229)+.25
  const p=q.at(x,Y,0)
  sill(q.at(x,0,0),b,Y)
  p.panel(0,1.6,.057,b-.218,3.225,0xae9d7a)
  for(let k=1;k<26;k++)p.panel(0,k*.117,.081,b-.237,.022,0x766c55)
  p.box(-b/2+.087,1.724,.104,.179,3.47,.247,0x837d71)
  for(let j=0;j<4;j++){
   const Y=y+4.259+(h-4.549-y)*(j+.49)/4
   sash(q,x,Y,.06,b*.658,1.63,3,0x9c8e80,0x5a6365)
   grille(q,x,Y,b*.685,1.711,.266)
   q.box(x,Y-1.063,.285,b-.108,.277,.661,0xa55242)
  }
 }
 fascia(q,0,.056,y+3.58,q.width-.02,1.302,0x276456,.665)
 if(q.width>6)q.text('商   店',0,y+3.636,.751,2.164,.492,0xe4cd8c)
 q.box(0,h-.32,.068,q.width,.201,.182,0xd18c71)
}
function lantern(q,x,y){
 q.pole(x,.801,y-.23,y+.221,.061,0x423328,6)
 q.lathe(x,.801,[[y-.662,.116],[y-.61,.181],[y-.501,.254],[y-.209,.276],[y-.086,.212],[y,.119]],0xb03d29,10,1,true)
 for(const dy of [-.671,-.049])q.pole(x,.801,y+dy-.049,y+dy+.041,.144,0xc49b4f,9)
 for(let i=-1;i<=1;i++)q.pole(x+i*.029,.801,y-.921,y-.726,.017,0x994129,5)
}
function whiteFront(q,h,wing,first){
 const N=Math.max(2,Math.round(q.width/4.251)),b=q.width/N
 for(let i=0;i<N;i++){
  const x=b*(i+.5-N*.5),y=q.hill(x,.35)+.277,p=q.at(x,y,0)
  sill(q.at(x,0,0),b,y)
  const H=3.315-y
  p.panel(0,H/2,.023,b,H,0x61544a)
  if(wing&&i===2){
   p.panel(0,H*.5,.058,b-.357,H-.186,0xa6a096)
   for(let j=1;j<=22;j++)p.panel(0,H*j/23,.084,b-.381,.038,0x67645f)
  }else shopWindow(p,b-.184,H,85+i)
  for(const k of [-1,1]){
   const X=x+k*(b/2-.126)
   q.block(X,.243,.252,.491,y-.277,4.197,white)
   q.block(X,.253,.275,.548,y-.237,y+1.029,0x827e74)
  }
  q.box(x,3.758,.133,b,.975,.279,white)
  if(i%2===0){
   q.box(x,3.638,.312,b*.69,.772,.161,0x674237)
   q.text(wing?'茶 馆':'客 栈',x,3.651,.433,1.426,.493,0xe8c389)
   lantern(q,x+b*.39,3.607)
  }
  sash(q,x,5.823,.06,b*.691,1.629,3,white,0x4c5557,{shade:0x726d61})
  q.panel(x,4.866,.314,b-.08,.72,white)
  q.box(x,5.256,.219,b-.138,.111,.692,roof)
  if(i%3!==2)ac(q,x+b*.318,5.231,.589)
  if(!wing)sash(q,x,8.386,.056,b*.546,1.515,3,white,0x5c6567)
  else{
   q.panel(x,7.661,.156,b,1.982,0xcac5b9)
   q.panel(x,7.992,.177,b-.36,.45,0x756c5c)
   for(let j=1;j<9;j++)q.panel(x+(j/9-.5)*(b-.36),7.999,.202,.071,.453,0xb6ab94)
  }
 }
 for(const y of [4.242,h-.266]){
  q.box(0,y,.226,q.width+.071,.312,.714,roof)
  q.box(0,y+.164,.218,q.width+.15,.122,.847,0x666560)
  for(let x=-q.width/2+.14;x<q.width/2;x+=.261)q.beam([x,y+.285,.055],[x,y+.155,.778],.049,0x484849,5)
 }
 if(first){
  const x=-q.width*.5+1.285
  q.block(x,.601,2.41,.994,3.249,h+.445,white)
  q.box(x,h+.475,.713,2.78,.278,1.353,roof)
  for(let j=0;j<3;j++)q.text('龙山路'[j],x,h-.855-1.431*j,1.16,.972,1.166,0x793d33)
  q.box(x,4.324,.803,2.744,.154,1.284,0x786f61)
 }
}
export function riverShops({f,rings,h,lv,opts}){
 const s=opts.section,c=colors[s],r=rings[0],lo=Math.min(...r.map(p=>f.hill(...f.inv(...p))))-.533
 f.m.prism(rings,f.y+lo,f.y+h-.062,c,s==='brick'?0x8a7770:roof)
 for(let j=0;j<r.length;j++){
  const q=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length]))
  if(q.width<1.2)continue
  if(s==='blue'&&j===6){blueFront(q,h);continue}
  if(s==='shop'&&j===3){books(q,h);continue}
  if(s==='brick'&&j<=2){brickReturn(q,h);continue}
  if((s==='white'||s==='inn')&&(j===0||s==='white'&&j===3)){
   whiteFront(q,h,s==='inn',s==='white'&&j===0);continue
  }
  const y=q.hill(0,.132)+.184
  ordinary(q,0,y,h-.291,.027,q.width-.064,Math.max(1,Math.round(q.width/3.279)),lv,c)
  for(const t of facesInClear(q,1.295,2.57)){
   const w=t.width
   t.box(0,h-.212,.074,w-.11,.167,.211,stone)
   if(s==='education'&&w>5.502&&j!==4){
    const n=Math.max(2,Math.round(w/4.1))
    for(let i=0;i<n;i++){
     const x=((i+.5)/n-.5)*w,g=t.hill(x,.269)+.216
     if(i%5!==0&&j!==3)continue
     const a=t.at(x,g,.042)
     a.panel(0,1.767,.058,w/n-.067,3.56,tint(0xbba996,.9+rand(i+j)*.164))
     shopWindow(a,w/n,2.746,42+i)
     a.box(0,3.114,.153,w/n-.08,.728,.348,0x974132)
    }
   }
  }
 }
}
