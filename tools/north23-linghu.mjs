// Linghu South Road and the head of Shuangjing Street. The frontage
// numbers are exterior edge indexes in the editable rings. On the two
// long stepped rows the threshold is sampled separately for every shop.
import {ordinary,windows,rand,tint,pent,ac} from './street-walls.mjs'
import {arch} from './architecture.mjs'
import {facesInClear} from './frontage-space.mjs'
const {max,min,round,ceil,PI}=Math
const bone=0xe4e1d7,marble=0xccc1ac,grey=0x8c8d84
const glass=0x526269,steel=0xb7b9b2,ink=0x383d3d,red=0xa23d2e
const local=[['服 饰','小 吃','早 点','修 理','商 店','五 金','理 发','窗 帘','茶 叶','图 文'],[0x384e59,0x96362d,0x69372f,0x93633c,0x41634a,0x85362c]]
const signs={
 square:[['文 具','家 电','眼 镜','电 脑','书 店','茶 叶','数 码','图 文'],[0x863934,0x354e71,0xb4a895,0xa84035,0x9f7b44]],
 orange:[['诊 所','眼 镜','图 文','文 印','茶 座','餐 馆'],[0x824234,0x395469,0x4b4941,0xa64929,0x4e6453]],
 ivory:[['小 吃','茶 座','眼 镜','日 杂'],[0x85422c,0x65483c,0x3e5875]],
 arched:[['餐 馆','超 市','面 馆','早点','书 店'],[0x774332,0xc48827,0xae7032,0x99322c]],
 brick:[['数 码','电 脑','手 机','水 果'],[0x275493,0x37558c,0x3a5879,0xc4c8b9]],
 steps:[['棉 絮','窗 帘','文 具','小 吃','五 金'],[0x383534,0x59382d,0x91412a,0x405263]],
 rose:[['文 具','小 吃','书 店','图 书','通 讯'],[0x384e73,0x9e422f,0x615442,0x8f422d]],
 chem:[['药 房','便 民 店','家 政'],[0x43695a,0x844128,0x324f69]],
 tea:[['茶 座','小 吃'],[0x684332,0xa04b2a]],
 bank:[['自 助','银 行','文 印','烟 酒'],[0xc8beae,0xaa3a2e,0x85372d]],
 ad:[['水 果','小 吃','便 民 店','超 市'],[0x27714d,0x93392a,0x6e402f]]
}
function shop(q,top,key,v,k){
 const n=max(1,round(q.width/(key==='small'?5.21:5.96))),w=q.width/n
 const [labels,palette]=signs[key]||local
 for(let j=0;j<n;j++){
  const seed=v%521+47*j+31*k,slot=q.at((j+(1-n)*.5)*w,0,0)
  const step=key==='steps'?.519+.401*rand(seed):0
  const y=slot.hill(0,.182)+.331+step
  const color=palette[(j+v+k)%palette.length]
  const tinting=tint(color,.929+.112*rand(seed+29))
  const h=top-.994-y
  if(h<1.57||w<2.018)continue
  slot.block(0,.261,w-.042,.627,y-step-.522,y,0x817b6f,0xbfb299)
  if(step){
   const b=ceil(step/.176)
   for(let i=0;i<b;i++)slot.block(0,.716+i*.223,w-.062,.248,y-step-.232,y-step*(i+1)/b,0x867d6e,0xb8aea0)
  }
  slot.panel(0,y+h/2,.089,w-.084,h,seed%7===1?0x85847e:tint(0x394649,.803+.32*rand(seed+113)),5)
  slot.box(-w/2+.096,(top+y)*.5,.129,.217,top-y,.325,0xa39a88)
  if(seed%7===1){
   for(let i=1;i<9;i++)slot.panel(0,y+h*i/9,.134,w-.18,.041,0x5e5c58)
  }else{
   for(const s of [-1,1]){
    slot.panel(s*.852,y+h/2,.172,.069,h,0x999b94)
    slot.box(s*.06,y+h*.481,.213,.036,.523,.072,marble)
    if(seed%4===2)slot.panel(s*w*.302,y+h*.531,.152,w*.251,h*.615,tint(tinting,.833))
   }
   slot.panel(0,y+h*.753,.162,w-.21,.074,0x989b94)
   slot.panel(0,y+h*.371,.194,w-.217,.053,0xb59f73)
  }
  slot.box(0,top-.486,.248,w-.045,1.037,.56,tinting)
  slot.box(0,top-1.044,.331,w-.023,.103,.721,tint(tinting,.814))
  const label=labels[(v+j*(labels.length%3?3:1)+k)%labels.length]
  if(seed%11!==4)slot.text(label,0,top-.476,.578,min(w*.729,label.length*.727),.684,
   color===0xb4a895||color===0xc4c8b9||color===0xc8beae?0x423e37:0xf0dfbc,0,{modern:true})
 }
 if(key==='arched'&&q.width>40){
  const x=w*(n*.133),t=q.at(x,top-.521,.655)
  t.box(0,0,0,w*1.956,1.298,.206,0xcc8d26)
  t.text('诚 信 超 市',0,.007,.151,5.52,.912,0xffefc6,0,{modern:true})
 }
 q.box(0,top+.019,.136,q.width-.023,.102,.379,0xbaad98)
}
function bayStack(t,w,base,hi,n,mode,seed){
 const dy=(hi-base)/n,bright=mode==='orange'
 const d=bright?.768:.46
 const glassBand=mode==='ivory'?0x4d5f68:0x515b5e
 t.block(0,d*.397,w,d,base,hi,0x827c73)
 for(let j=0;j<n;j++){
  const y=base+j*dy,v=seed+37*j
  const width=w-.074
  t.panel(0,y+dy*.533,d+.013,width,dy*.728,tint(glassBand,.708+.536*rand(v)),5)
  for(let i=-1;i<=1;i++)t.panel(i*w*.267,y+dy*.513,d+.062,.058,dy*.678,steel)
  t.panel(0,y+dy*.632,d+.074,width,.057,0x989993)
  if(!bright&&rand(v+31)<.474){
   for(let k=-3;k<=3;k++)t.panel(k*w*.134,y+dy*.562,d+.146,.042,dy*.614,iron)
   for(const k of [-1,1])t.panel(0,y+dy*(.532+k*.17),d+.164,w,.053,iron)
  }
  const C=bright?0x964637:mode==='square'?0x9e9c8f:0xb8b6aa
  t.box(0,y+.116,d*.599,w+.122,.478,d+.283,C)
  if(bright)t.box(0,y+.344,d*.616,w+.129,.122,d+.325,0xb05a45)
 }
 for(const s of [-1,1])t.box(s*w*.482,(base+hi)/2,.347,.124,hi-base,.894,mode==='rose'?0xb3907d:0xb9b7a8)
 t.box(0,hi-.091,.437,w+.169,.171,1.151,0x98978f)
}
const iron=0x727776
function homes(q,base,hi,n,key,seed,wall){
 const w=q.width,count=max(1,round(w/3.86)),b=w/count
 ordinary(q,0,base+.083,hi-.054,.081,w-.106,count,n,wall)
 for(let i=0;i<count;i++){
  const x=b*(i+(1-count)/2),p=q.at(x,0,.091),v=seed%541+i*59
  if((i+seed)%3===1&&b>2.69&&n>=3)bayStack(p,b*.768,base,hi,n,key,v)
  else if(n>2&&b>2.91){
   if(i%4===0)p.pole(b*.403,.109,base,hi,.057,0x766b60,6)
   const r=(hi-base)/n
   if(i%3===0)ac(p,-b*.231,base+r*(.163+v%n),.047)
   if(key==='square'&&i%3===2){
    p.box(.015,hi-.1,.023,b+.078,.307,.408,0xd2cfc7)
    p.box(-.066,hi+.376,-.396,b*.712,.759,.748,0xb9b6ad)
   }
  }
 }
 q.box(0,hi-.05,.092,w+.047,.182,.385,0xaba79b)
}
function upperDeck(q,low,top,key,wall){
 const w=q.width,b=q.at(0,low,0),h=top-low
 const count=max(2,round(w/2.889))
 b.panel(0,h*.46,.074,w-.081,h*.735,key==='arched'?0x465e72:0x455364,5)
 for(let j=0;j<=count;j++)b.panel((j/count-.5)*(w-.192),h*.464,.137,.083,h*.742,0xb6b2a9)
 b.box(0,h-.189,.139,w,.449,.423,key==='orange'?0x988346:wall)
 b.box(0,.156,.203,w,.275,.506,0x938474)
 if(key==='arched'&&w>22){
  const span=w*.333,gate=b.at(-.03*w,0,.173)
  arch(gate,0,.364,.102,span,4.14,0x41647a,0xbeb6a7,.382,5,3.912,.063,12)
  for(let j=-5;j<=5;j++)gate.panel(span*j*.084,1.688,.295,.071,2.164,silver)
  gate.panel(0,2.614,.302,span*.871,.064,silver)
 }
 if(key==='square'&&w>26){
  const n=max(1,round(w/18.53))
  for(let j=0;j<n;j++){
   const t=b.at((j+(1-n)/2)*w/n,h-.187,.512)
   t.face([[-1.644,.841,0],[0,-.731,0],[1.644,.841,0]],red)
   t.box(0,.841,0,3.395,.169,.197,red)
  }
 }
}
const silver=0xb8b8af
function simpleRoof(q,top,key){
 const w=q.width
 if(w<17)return
 if(key==='orange'||key==='square'||key==='flats'){
  const count=round(w/19)
  for(let j=0;j<count;j++){
   const x=(j+(1-count)*.5)*w/count
   const a=q.at(x,top,-5.79)
   a.block(0,0,3.16,2.36,-.038,1.635,0xbcb4a8,0x797669)
   a.box(0,1.696,0,3.537,.149,2.724,0xa6a598)
   a.box(0,1.976,0,1.651,.497,.776,0x706c62)
  }
 }
}
function apartments(ctx,q,i,top){
 const {lv,wall,seed,opts:{pattern:key}}=ctx,w=q.width
 const gallery=['orange','square','arched','rose','ivory','bank'].includes(key)&&w>11
 const y=min(top-1.246,4.056)
 shop(q,y,key,seed,i)
 if(lv===1||top-y<1.95)return
 const low=gallery?7.855:y
 if(gallery)upperDeck(q,y,low,key,wall)
 const nf=max(1,lv-(gallery?2:1))
 if(low<top-.406)homes(q,low+.056,top,nf,key,seed+i*41,wall)
 if(i===ctx.opts.front.at(-1))simpleRoof(q,top,key)
 if(key==='brick'&&w>11){
  for(let j=-1;j<=1;j++){
   const u=w*j*.303,b=w*.28
   q.box(u,y+2.55,.265,b,.154,.624,0x275e80)
   q.box(u,y+2.395,.587,b,.163,.071,0xc4ae66)
  }
 }
}
function lodge(ctx,q,top){
 const w=q.width
 ctx.f.set(5,144,ctx.f.m.id)
 const n=5,b=w/n
 for(let j=0;j<n;j++){
  const t=q.at((j+(1-n)*.5)*b,0,0)
  windows(t,0,.47,3.655,.097,b-.311,4,1,0x3e4c53)
  windows(t,0,5.051,top-6.05,.123,b-.642,3,7,0x6a8695)
  for(let k=0;k<2;k++)windows(t,0,top-5.571+k*2.708,top-3.837+k*2.708,.114,b*.473,3,1,0x617078)
  t.box(-b*.5+.144,top*.526,.121,.437,top-.712,.578,0xcebfa6)
 }
 q.box(0,4.213,.269,w,1.073,.794,0xae9f86)
 q.box(0,top-5.75,.193,w+.038,.477,.659,marble)
 q.box(0,top-.274,.152,w+.049,.467,.664,0xb5a78d)
 const lobby=q.at(0,q.hill(0,.951)+.321,0)
 lobby.box(0,1.617,.135,7.447,3.44,.452,0x655047)
 for(const s of [-1,1]){
  lobby.panel(s*.933,1.362,.417,1.784,2.681,0x415155,5)
  lobby.box(s*.138,1.253,.477,.071,.737,.127,0xd0a16d)
  lobby.box(2.172*s,1.538,.522,.468,3.181,.411,0x8a6c59)
  lobby.panel(s*2.984,1.532,.429,1.03,2.859,0x344248,5)
 }
 lobby.box(0,3.36,.89,7.884,.172,1.961,0x706b5a)
 for(let j=0;j<4;j++)lobby.block(0,.628+j*.284,7.426,.289,-.282,.123-.039*j,0x957f6d,0xb0997e)
 const t=q.at(0,4.073,.667)
 t.box(0,0,0,12.46,.918,.406,0x584232)
 t.text('宾 馆',0,0,.248,3.619,.722,bone,0,{modern:true})
 q.text('君怡精品酒店',0,top+.669,.124,11.413,1.197,0x8a2f24,0,{modern:true})
 for(let k=-2;k<=2;k++)q.box(k*2.227,top+.617,-.157,.078,1.418,.125,iron)
 pent(q,w*.17,-8.525,8.051,5.417,top,2.44,0xbcb3a3)
}
function billboard(q,top,seed){
 const w=q.width
 shop(q,3.719,'ad',seed,3)
 q.box(0,5.197,.068,w,2.856,.219,0x5e6b6e)
 const n=max(2,round(w/1.275))
 for(let k=0;k<n;k++)q.panel(w*((k+.5)/n-.5),5.093,.231,.064,2.626,steel)
 q.box(0,top-2.361,.467,w+.312,5.247,.953,0x7f647b)
 q.box(0,top-.072,.477,w+.341,.581,1.105,0x654669)
 for(let j=0;j<3;j++)q.panel(-w*.143,top-1.792-j*.591,.985,w*(.396-.085*j),.112,0xcac0ac)
 for(const s of [-1,1])q.panel(s*w*.461,top-2.38,.984,.068,4.992,0xbaa6a9)
}
function hotel(q,i,h,seed,wall){
 const w=q.width
 if(i===6){
  shop(q,4.091,'local',seed,i)
  homes(q,4.166,h,8,'rose',seed,wall)
  return
 }
 q.panel(0,4.236,.09,w+.031,7.859,0x745748)
 const n=max(4,round(w/.22))
 for(let j=0;j<n;j++)q.panel(w*((j+.5)/n-.5),5.016,.146,.053,5.728,0x937769)
 q.box(0,4.212,.287,w+.144,.83,.624,0xaf7451)
 q.box(0,7.559,.333,w+.216,.827,.783,marble)
 q.box(0,10.263,.437,w+.407,1.83,.927,0xd5cabe)
 if(i===3||i===4||i===5)q.text(['荣 御','商 务','宾 馆'][i-3],0,10.18,.978,w*.706,1.028,0x98362e,0,{edge:true})
 windows(q,0,.483,3.662,.177,w-.127,max(2,round(w/1.014)),1,glass)
 const dy=(h-11.142)/6
 for(let j=0;j<6;j++){
  const t=q.at(0,11.161+j*dy,0)
  windows(t,0,.495,dy-.467,.101,w-.115,4,1,0x6c7574)
  t.box(0,.187,.161,w+.151,.512,.574,0xaba396)
  if(i%2===0)t.panel(0,dy*.544,.181,.077,dy*.647,cream)
 }
 q.box(0,h-.224,.132,w+.333,.317,.671,wall)
}
const cream=0xe0d8c9
function glassCorner(q,top){
 const w=q.width,n=max(1,round(w/4.855))
 windows(q,0,.257,4.126,.106,w-.088,n*4,1,0x4a504b)
 windows(q,0,4.773,top-.496,.109,w-.064,n*3,8,0x567e7c)
 for(let k=0;k<=n;k++)q.box((k/n-.5)*(w-.288),top*.52,.137,.125,top-.158,.363,0x949c95)
 q.box(0,4.409,.268,w,.976,.607,0x485b59)
 q.box(0,top-.187,.131,w+.097,.492,.641,marble)
}
function filling(ctx,top){
 const {f,rings,base}=ctx,r=rings[0],q=f.edge(f.inv(...r[4]),f.inv(...r[0]))
 const w=q.width-.832,t=q.at(0,0,-13.663)
 t.box(0,top-.533,0,w,1.144,27.33,0xd9dad0,0,1,true,0x8f9791)
 for(const s of [-1,1])for(const v of [-1,1]){
  const x=s*7.992,z=v*6.212,a=t.at(x,0,z),g=a.hill()+.256
  a.block(0,0,1.288,6.743,base,g+.121,0x99968c,0xb3ac9a)
  a.block(0,0,.686,.712,g,top-.944,0xd0cbc0)
  for(const k of [-1,1]){
   const p=a.at(0,g,k*1.775)
   p.box(0,.456,0,.716,.828,.994,0xa24431)
   p.box(0,1.278,0,.654,.88,.968,0xd6d3c9)
   p.box(0,1.736,0,.836,.124,1.136,0x9c392b)
   for(const side of [-1,1]){
    const b=p.radial(side*PI*.5,.341)
    b.panel(0,1.37,.027,.612,.425,0x414746)
    b.panel(0,1.378,.051,.411,.126,0xbabeb1)
   }
  }
  for(let k=0;k<2;k++)a.box(0,g+3.39+k*.239,0,.699,.111,.721,red)
 }
 for(let i=0;i<4;i++){
  const p=t.radial(i*PI/2,(i%2?w:27.33)*.5)
  p.box(0,top-.433,.042,(i%2?27.33:w)+.052,.797,.153,red)
  p.box(0,top-.919,.071,(i%2?27.33:w)+.063,.145,.187,silver)
  if(i!==2)p.text('中 国 石 化',0,top-.43,.171,5.013,.572,bone,0,{modern:true})
 }
 for(const x of [-9,-3,3,9])for(const z of [-9,-3,3,9])t.box(x,top-1.142,z,1.167,.063,.254,0xe8e4d3,0,7)
 const a=q.at(0,0,-31.928)
 a.block(0,0,15.874,6.306,base,4.226,0xd7d2c4,0xaea9a0)
 windows(a,0,.476,3.211,3.196,14.16,11,1,0x505f5f)
 a.box(0,3.711,3.249,15.994,.754,.378,0x9f3e32)
}
function portal({f,rings,base},top){
 const r=rings[0],q=f.edge(f.inv(...r[3]),f.inv(...r[0]))
 for(const s of [-1,1]){
  const t=q.at(s*6.208,0,-2.485)
  t.block(0,0,3.811,4.942,base,top-.901,0x728987)
  t.block(0,0,3.886,5.04,base,4.367,0xbcb8af)
  windows(t,0,4.378,top-.738,2.518,3.772,4,5,0x406369)
  for(let j=-2;j<=2;j++)t.box(j*.958,top*.702,2.554,.088,4.608,.084,iron)
  t.box(0,top-.481,0,5.35,.162,6.163,0x829895)
  for(const k of [-1,1]){
   t.box(k*2.554,top-.347,0,.116,.174,6.197,ink)
   t.box(0,top-.347,k*3.056,5.216,.177,.135,ink)
   t.bar([1.677*k,top-2.093,2.441],[2.373*k,top-.343,3.044],.119,.093,ink)
  }
  t.box(-s*.536,1.372,2.548,2.075,2.772,.193,grey)
  for(let j=0;j<5;j++){
   t.box(0,4.476+j*.913,2.596,3.881,.082,.12,iron)
   t.box(0,top-.359,j*1.279-2.53,5.073,.103,.078,iron)
  }
  t.box(-s*.61,1.772,2.679,1.763,1.879,.095,0xb7b8af)
  for(let j=0;j<5;j++)t.panel(-s*.613,2.171-j*.162,2.766,1.244-j*.106,.037,0x656a64)
  for(let j=0;j<7;j++)t.box(s*1.067,1.244+j*.449,2.531,1.353,.048,.072,0x949487)
  q.block(5.783*s,-23.753,1.304,36.93,base,1.253,0xa59e8d,0xc7bdab)
  for(let j=0;j<=8;j++)q.block(s*5.76,-6.167-j*4.161,1.476,1.082,base,1.73,0xbfb8ac)
 }
 q.box(0,5.497,-1.198,9.852,1.702,1.094,0x526868)
 q.panel(0,5.509,-.624,9.21,1.437,0x84918a,5)
 for(let j=-6;j<=6;j++)q.box(j*.729,5.461,-.535,.045,1.68,.074,0x485c59)
 q.text('安庆市第二中学',0,5.456,-.434,8.027,.926,0xe0be74)
}
export function northLinghu(ctx){
 const {f,rings,base,h,opts:{front,pattern},wall,roof,lv,seed}=ctx
 const top=h-.233,r=rings[0]
 if(pattern==='station')return filling(ctx,top)
 if(pattern==='portal')return portal(ctx,top)
 f.m.prism(rings,f.y+base,f.y+top,wall,roof)
 for(let j=0;j<r.length;j++){
  const q=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length]))
  if(!front.includes(j)){
   if(q.width>3.53)ordinary(q,0,.219,top-.226,.051,q.width-.123,max(1,round(q.width/3.743)),lv,tint(wall,.963))
   continue
  }
  for(const a of facesInClear(q,1.892,2.087)){
   if(pattern==='lodge')lodge(ctx,a,top)
   else if(pattern==='ad')billboard(a,top,seed+j)
   else if(pattern==='rongyu')hotel(a,j,top,seed,wall)
   else if(pattern==='corner'&&j!==6){
    f.set(5,162,f.m.id)
    glassCorner(a,top)
   }else apartments(ctx,a,j,top)
  }
 }
}
