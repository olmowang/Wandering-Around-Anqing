import {facesInClear} from './frontage-space.mjs'
// The dated street views give shop colours, balcony types and relative
// spacing, not the current occupants. Record which edge faces the road,
// so a side lane or a retained courtyard is never treated as shop frontage.
import {arch} from './architecture.mjs'
import {ordinary,windows,sash,ac,rails,rand,tint} from './street-walls.mjs'
import {grille} from './market-fronts.mjs'
import {retailBay} from './renmin-shops.mjs'
const {min,max,round,sin,cos,PI,abs}=Math
const dark=0x485053,trim=0xd2cec1,silver=0xadaeaa,red=0x9f3a2d
const finishes={
 olive:[0xaaa68b,0x74736d],slate:[0x979998,0x646768],grey:[0xb7b6ac,0x65655d],
 pharmacy:[0xaeae9e,0x6c716d],bright:[0xc5b6a6,0x7e7162],clay:[0x956855,0x786259],
 slim:[0xd0cabc,0x797771],hotel:[0xb3a898,0x746e62],round:[0xb7ab98,0x7b6f69],sand:[0xcab696,0x90786a],
 yard:[0xb6aca1,0x696461],plain:[0xbdb6a7,0x77736a],annex:[0xc9c3b3,0x767673]
}
const shopTypes={
 local:['小吃','日 杂','糕点','面 馆','水 果','文 印','茶 叶','小 超 市','早 点','文 具','服 装','理 发'],
 food:['餐 馆','土菜','面食','小 吃','茶 叶','熟 食','饭 店','酱菜','早点'],
 auto:['汽 配','轮 胎','汽车用品','维修','电 机','轴 承','五 金','工具','门 窗'],
 book:['书 店','文 具','文 印','阅读','画材','眼 镜','文体用品','美术','书 刊'],
 cloth:['服 饰','鞋 履','衣饰','鞋 店','针 织','箱 包','布 艺'],
 counter:['花店','快递','便民店','家 政','五 金','文 印','家 电','日 用'],
 hotel:['宾 馆','餐 厅','茶 座'],alarm:['诊所','药房','便利店','眼 镜','花 店']
}
const fascia={
 local:[0x7c3532,0xa6522c,0x295473,0x246752,0x44484a,0x8f372d],
 food:[0xa34330,0x99332c,0xbe7b34,0x7d4130,0x634338],blue:[0x28569b,0x235393,0x285787],
 auto:[0xb35430,0x984125,0xb15030,0x284d80,0x994a2a,0x315585],
 book:[0x2c5278,0x953f31,0x824833,0x526a48],cloth:[0x984130,0x46566a,0x805f51,0x8d5a3d],
 counter:[0x395362,0x8d584a,0xab753c,0x44504b],hotel:[0x785c4f,0x795246],alarm:[0x336951,0x395d77,0x944435]
}
// These compact, shallow frames keep the north pavement clear. A few long
// continuous signs, shuttered bays and building entries interrupt the units.
function groundLevel(q,top,pattern,seed,offset=.154){
 const w=q.width,n=max(1,round(w/(pattern==='hotel'?5.977:pattern==='auto'?4.88:4.531)))
 const colors=fascia[pattern]||fascia.local,words=shopTypes[pattern]||shopTypes.local
 const widths=Array.from({length:n},(_,i)=>.808+.406*rand(seed+66*i))
 const scale=w/widths.reduce((a,b)=>a+b,0)
 let left=-w*.5
 for(let i=0;i<n;i++){
  const r=seed%281+i*103,x=left+widths[i]*scale*.5,W=widths[i]*scale
  left+=W
  const t=q.at(x,0,offset),low=t.hill(0,.453)+.233
  const front=colors[(i+seed)%colors.length]
  if(W>2.61&&i===Math.floor(n/2)&&n>=6&&pattern!=='blue'){
   t.box(0,(low+top)*.5,.013,W-.105,top-low,.218,0x353935)
   t.box(0,top-.317,.32,W,.71,.65,tint(0xa29886,.884))
   for(const v of [-1,1]){
    t.box(v*W*.411,(low+top)*.5,.14,.267,top-low,.4,0x988b79)
    for(let k=0;k<7;k++)t.box(v*(k+.47)*W*.054,low+1.101,.198,.03,2.178,.047,0x6c716d)
    t.box(v*W*.205,low+1.395,.201,W*.384,.057,.059,0x94958a)
   }
   t.box(0,top-.694,.419,.763,.071,.109,0xffefc5,0,7)
   continue
  }
  const shut=rand(r+11)<.164,sign=rand(r+313)<.219||W<3.29?'':words[(i*7+seed)%words.length]
  retailBay(t,W,low,top,r,{tone:2,stock:!shut&&rand(r+123)>.519,shut,sign,color:front,
   awning:!shut&&rand(r+21)>.856&&top-low>3.224,blade:!shut&&r%12===1&&W>3.512})
  if(!shut&&i%3===0&&sign){
   const width=min(W-.687,2.916)
   for(const k of [-1,1])t.panel(k*(W*.425),top-.49,.634,.041,.372,tint(trim,.713))
   t.box(0,top-.942,.561,width,.046,.141,0xe8c37a,0,7)
  }
 }
 q.box(0,top+.088,offset+.184,w+.083,.134,.537,0xbeb7ab)
}
function airWell(q,low,top){
 q.box(0,(low+top)/2,.21,.462,top-low,.44,0xb2b3ac)
 q.pole(0,.483,low+.021,top,.072,0x7d7c74,7)
 for(let i=low+.61;i<top;i+=2.71)q.box(0,i,.48,.212,.069,.153,0x494e52)
}
function flats(q,low,top,nf,v,kind){
 const w=q.width,n=max(1,round(w/3.693)),p=w/n,step=(top-low)/nf
 for(let j=0;j<nf;j++){
  const a=low+j*step
  for(let i=0;i<n;i++){
   const u=(i+.5-n/2)*p,t=v+i*17+j*79
   const y=a+step*.531,bay=kind==='screen'?(i%5!==3):i%4<2
   const b=q.at(u,0,.202)
   if(i%7===4){
    b.box(0,a+.51*step,.032,p-.093,step-.034,.319,0xa4a499)
    sash(b,0,y,.222,p*.498,step*.427,2,silver,0x566060,{flat:true})
    if(j===0)airWell(b.at(p*.424,0,0),low,top)
    continue
   }
   const c=tint(0xadb0a4,.84+.16*rand(t+38))
   const W=p*(bay?.916:.685),wh=step*(bay?.578:.516),depth=bay?.447:.122
   if(bay){
    b.box(0,a+.432,.186,p-.057,.811,.646,c)
    b.box(0,a+.861,.293,p,.111,.691,trim)
    b.box(0,a+.075,.34,p+.061,.144,.871,tint(silver,.92))
    for(let k of [-1,1])b.box(p*.468*k,a+step/2,.121,.128,step,.699,c)
   }
   sash(b,0,y,depth,W-.123,wh,3+Number(bay),silver,tint(0x506065,.74+.51*rand(t+17)),{flat:true,sill:.12})
   if(kind==='screen'&&rand(t+5)<.757||rand(t+9)<.253){
    const face=b.at(0,0,depth+.02)
    grille(face,0,y,W+.089,wh+.196,.357)
    if(rand(t+1)<.12)face.panel(-W*.19,y-.21,.372,.693,.997,rand(t+8)<.386?0xc19d98:0x989789)
   }
   if(rand(t+32)<(kind==='screen'?.484:.216))ac(b,p*.226,a+.377,depth-.028,rand(t+29)<.7?0xc3c2b7:0xb9b4a2)
   if(rand(t+79)<.23)b.box(0,y+.597*wh+.105,.416,W+.222,.093,1.04,t%7===0?0x4b6875:0x8f8980)
  }
 }
}
function greenGlass(q,low,top){
 const n=Math.max(5,round(q.width/1.42)),w=q.width,cols=w/n
 const d=(top-low)/4
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*cols
  q.panel(x,low+d*(j+.51),.152,cols-.044,d-.035,tint(0x365e56,.9+.178*rand(i+67*j)),5)
  q.box(x-cols*.492,low+d*(j+.51),.21,.061,d,.142,0xb5bdb8)
  q.box(x,low+d*(j+.76),.205,cols,.059,.105,0x9ca39c)
  if((i+3)%4===0)q.box(x,low+d*(j+.093),.218,cols,.047,.101,silver)
 }
 q.box(w*.405,(low+top)*.5,.355,min(2.219,w*.158),top-low,.439,0xe7e2cb)
 q.text('宾馆',w*.407,(low+top)*.5,.61,.948,4.05,0x37574c,0,{vertical:true})
 q.box(0,low-.521,.824,w-.038,1.221,.412,0x235548)
 q.text('药 房',-1.78,low-.495,1.069,4.231,.834,0xf6f0d6,0,{modern:true,edge:true})
}
function stoneEntry(q,h){
 const y=q.hill(0,.41)+.263,w=q.width
 q.box(0,(h+y)/2,.268,w-.151,h-y,.204,0xbfb29b)
 const n=max(2,round(w/4.683))
 for(let j=0;j<n;j++){
  const x=w*((j+.5)/n-.5)
  windows(q,x,y+.067,y+2.986,.411,w/n-.237,4,2,dark)
  for(const k of [-1,1])q.box(x+k*.121,y+1.353,.615,.044,.708,.117,0xc2b68c)
  q.box(x-w/n*.5,y+1.524,.349,.191,3.14,.518,0x877d6e)
 }
 q.box(0,y+3.214,.791,w-.1,.282,1.383,0x828381)
 q.box(0,y+3.421,.748,w+.08,.164,1.584,trim)
 q.box(0,y+4.147,.473,w-.117,1.434,.287,0xaa9c85)
 q.box(0,y+4.126,.665,w-.693,1.105,.147,0x66564c)
 for(let k=0;k<n;k++){
  q.box(w*((k+.5)/n-.5),y+3.137,1.123,1.745,.041,.172,0xf7deb2,0,7)
  for(let m=-4;m<=4;m++)q.box(w*((k+.5+m*.096)/n-.5),y+4.126,.749,.054,1.093,.114,0xaa906d)
 }
 for(const k of [-1,1])q.pole(k*w*.426,.996,y-.228,h,.216,0x9e8576,10)
}
function brownShops(q,first,top,n,seed){
 const w=q.width,count=max(2,round(w/4.464)),span=w/count
 const darkBase=0x554337
 for(let i=0;i<count;i++){
  const x=span*(i+.5-count*.5),g=q.hill(x,.402)+.197,high=first+2.052
  const a=q.at(x,0,.31)
  a.box(0,(high+g)/2,-.071,span-.03,high-g,.571,darkBase)
  windows(a,0,g+.06,g+2.839,.265,span-.416,4,2,0x3a4746)
  for(let k=-2;k<=2;k++)a.box(k*(span-.424)*.248,g+1.477,.318,.068,2.947,.066,0x726653)
  a.box(-span*.478,(high+g)/2,.177,.263,high-g,.327,0x786255)
  a.box(0,first-.141,.292,span-.237,.976,.202,i%5===1?0x9d3e35:0xb49b53)
  if(i%3===1)a.text(['茶饮','便民店','家居','餐饮'][(seed+i)%4],0,first-.156,.413,span*.562,.521,0xffecd0,0,{modern:true})
  windows(a,0,first+.597,high-.218,.241,span*.706,3,1,0x405055)
  a.box(0,high-.134,.309,span,.168,.431,0x947664)
 }
 const plinth=first+2.052,rise=(top-plinth)/(n-2)
 if(n<=2||rise<1.35)return
 for(let j=0;j<count;j++){
  const x=(j+.5-count/2)*span
  q.box(x-span/2,(plinth+top)*.5,.292,.296,top-plinth,.656,0x8d604c)
  for(let k=0;k<n-2;k++){
   const y=plinth+rise*k
   const t=k*37+j*7+seed,bay=span-.492
   q.box(x,y+.216,.209,span,.436,.414,0x996e55)
   const col=tint(0x50606a,.706+.467*rand(t))
   const a=q.at(x,0,.248),height=rise-.739
   sash(a,0,y+rise*.56,.064,bay-.149,height,4,0x5b5551,col,{sill:.114,flat:true})
   a.box(0,y+.414,.161,bay,.152,.412,0x735442)
   a.box(0,y+rise-.096,.184,bay+.164,.174,.319,0x7e563e)
   if(t%5===1||t%11===3)grille(a,0,y+rise*.561,bay-.082,height+.14,.405)
   else{
    a.box(0,y+.981,.273,bay,.053,.051,0x474441)
    for(let i=-3;i<=3;i++)a.panel(i*bay*.132,y+.749,.278,.026,.532,0x554c44)
    if(t%7===1){
     a.bar([-.264,y+1.797,.416],[1.221,y+1.797,.416],.029,.031,0x655044)
     a.panel(.218,y+1.405,.422,.746,.784,t%3?0x9e7366:0xaab1b8)
    }
   }
   if(t%9===1)ac(q,min(1.05,bay*.28),y+.812,.563)
  }
 }
}
function oldWindows(q,start,cap,lv,v,hue){
 const n=max(1,round(q.width/3.017)),width=q.width/n,rows=max(lv-1,1),step=(cap-start)/rows
 for(let j=0;j<rows;j++){
  const y=start+(j+.525)*step
  q.box(0,y-step*.47,.147,q.width,.152,.314,tint(hue,.86))
  for(let i=0;i<n;i++){
   const x=width*(i+.5-n*.5),t=v+j*199+i*17
   sash(q,x,y,.059,width*.686,step*.545,3,trim,tint(0x52656c,.784+.465*rand(t)),{flat:true})
   if(t%6===3)ac(q,x+.33,y-.537*step+.43,.142)
  }
 }
}
export function avenueHouse({f,h,base,lv,rings,seed,opts}){
 const r=rings[0],cap=h-.284,s=opts.tone,[wall,roof]=finishes[s]
 f.m.prism(rings,f.y+base,f.y+cap,wall,roof)
 for(let i=0;i<r.length;i++){
  for(const q of facesInClear(f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length])),2.12)){
   const w=q.width
   if(w<.641)continue
   q.box(0,h-.247,.136,w+.061,.182,.326,tint(wall,.86))
   q.box(0,h-.107,.151,w+.123,.112,.487,trim)
   const bottom=q.hill(0,.212)+.232
   if(!opts.front.includes(i)||w<2.63){
    ordinary(q,0,bottom,cap-.203,.035,w-.179,max(1,round(w/3.357)),lv,wall)
    if(w>11.7){
     const x=w*.311
     for(let k=1;k<lv;k+=2)ac(q,x,bottom+(k-.06)*(cap-bottom)/lv,.04)
     q.pole(w*.5-.162,.168,min(bottom-.14,q.hill(w*.5)),cap,.051,silver,6)
    }
    continue
   }
   const Y=bottom+min(3.644,(cap-bottom)*.468)
   if(s==='annex'){
    oldWindows(q,bottom,cap,lv+1,seed,wall)
    if(w>9.67)q.box(-w*.236,bottom+2.735,.544,5.132,.184,1.093,0x7d8d91)
    continue
   }
   if(s==='round'){
    oldWindows(q,Y,cap,lv,seed,wall)
    if(i===0)q.box(0,(cap+Y)/2,.111,w-.247,cap-Y,.133,0xa9937b)
   }else if(s==='pharmacy'&&w>14){
    groundLevel(q,Y,'alarm',seed)
    greenGlass(q,Y,cap)
    continue
   }else if(['grey','olive','clay','slate'].includes(s)&&lv>2){
    flats(q,Y+.106,cap,lv-1,seed,s==='slate'?'screen':'cages')
   }else oldWindows(q,Y,cap,lv,seed,wall)
   groundLevel(q,Y,s==='hotel'?'hotel':s==='bright'?'food':s==='pharmacy'?'alarm':'local',seed+i*3)
  }
 }
}
// The southwest-facing curved bay at Huxin Road has two tall piers, a
// recessed sign and six courses of bowed glass above the three-storey foot.
export function lakeCorner({f,h,rings,seed,base}){
 const ring=rings[0],cap=h-.481,apron=10.79,stone=0xc7bba4
 f.m.prism(rings,f.y+base,f.y+cap,stone,0x716f6a)
 for(let j=0;j<ring.length;j++){
  const q=f.edge(f.inv(...ring[j]),f.inv(...ring[(j+1)%ring.length])),w=q.width
  if(w<.479)continue
  q.box(0,cap-.131,.087,w+.073,.529,.364,trim)
  q.box(0,cap+.279,.042,w+.032,.373,.219,0xb7ada0)
  if(j===3){
   const y=q.hill(0,1.29)+.18,W=w*.766
   q.box(0,(apron+y)/2,.176,W+.661,apron-y,.367,0x968e82)
   for(let i=0;i<3;i++){
    const low=y+i*(apron-y)/3.19
    windows(q,0,low+.12,low+2.587,.478,W-.497,12,2,0x35475a)
    for(let k=-6;k<=6;k++)q.box(k*(W-.39)/12,low+1.36,.545,.075,2.46,.068,dark)
    q.box(0,low+2.627,.493,W,.168,.201,trim)
   }
   q.box(0,7.522,.551,W-.124,1.962,.448,0xd8cdc0)
   q.text('金凤凰大酒店',0,7.511,.804,9.422,1.184,0x863931,0,{edge:true})
   q.box(0,3.177,.56,W*.678,.944,.412,0x393733)
   for(let m=-11;m<=11;m++)for(let k=0;k<3;k++)q.box(m*.379,3.04+k*.131,.778,.114+rand(m*81+k)*.149,.064,.027,red,0,6)
   q.box(0,3.823,1.46,W*.728,.125,2.62,0x7e9599,0,5)
   for(let k=-5;k<=5;k++){
    const x=k*W*.067
    q.box(x,3.917,1.523,.089,.142,2.479,silver)
    if(k%2===0)q.bar([x,4.879,.574],[x,3.924,2.669],.033,.033,dark)
   }
   for(const s of [-1,1]){
    q.pole(s*W*.392,.651,base,apron,.397,0xb48475,12)
    q.block(s*(w*.5-.809),.314,1.572,.715,base,cap,stone)
    q.box(s*(w*.5-1.631),20.832,.324,.186,21.433,.821,0x8c897e)
    q.box(s*1.255,y+1.423,.576,2.416,2.74,.231,0x354455,0,5)
    q.box(s*.091,y+1.29,.754,.06,.86,.11,0xd5bc8e)
   }
   const levels=6,dy=(cap-apron)/levels,n=16
   const pt=(i,y,z=0)=>[(i/n-.5)*W,y,.486+1.818*Math.sin(i*PI/n)+z]
   for(let j=0;j<levels;j++){
    const a=apron+dy*j,b=a+dy*.64
    for(let i=0;i<n;i++){
     const plane=(a,b,z,c,flag=1)=>q.face([pt(i,a,z),pt(i+1,a,z),pt(i+1,b,z),pt(i,b,z)],c,flag)
     plane(a,b,0,tint(0x506787,.893+.183*rand(89*i+j)),5)
     plane(b,a+dy,.042,0xa19b92)
     q.bar(pt(i,a,.054),pt(i,b,.054),.057,.063,0x4b4d50)
     q.bar(pt(i,b,.089),pt(i+1,b,.089),.125,.116,0x747371)
     q.bar(pt(i,a,.076),pt(i+1,a,.076),.146,.141,0x91877a)
     if(!j){
      plane(a-.443,a,.163,0xd1caba)
      q.face([pt(i,a-.443,.163),pt(i+1,a-.443,.163),pt(i+1,a-.443,-2.27),pt(i,a-.443,-2.27)],0x84796c)
     }
    }
   }
   const crown=q.at(0,cap,-5.478)
   crown.pole(0,0,0,1.21,4.914,0x8c8376,22)
   crown.lathe(0,0,[[1.18,4.916],[2.31,3.66],[3.38,.64],[3.43,.078]],0x4d5d63,20,1,true)
   crown.pole(0,0,2.24,7.95,.141,dark,7,1,.053)
   for(const k of [-1,1])crown.beam([k*1.07,.11,0],[0,7.102,0],.062,0x904f44)
   for(let k=0;k<4;k++)crown.box(0,3.11+k*.921,0,2.08-.351*k,.073,.165,0xc0b29c)
   continue
  }
  if(j===2||j===4){
   const rise=(cap-apron)/6
   if(j===4)groundLevel(q,3.937,'blue',seed+13)
   else stoneEntry(q,apron)
   windows(q,0,5.112,8.043,.197,w-.986,round(w/1.35),3,0x455363)
   q.box(0,8.129,.144,w,.211,.674,trim)
   for(let k=0;k<6;k++){
    const lo=apron+k*rise
    windows(q,0,lo+.364,lo+rise-.687,.089,w-.738,round(w/1.34),2,0x4f5e70)
    for(let i=1;i*1.552<w-.35;i++)q.box(-w/2+.19+i*1.552,lo+rise*.426,.148,.069,rise-.897,.093,dark)
    q.box(0,lo+.214,.101,w,.074,.303,0xa49a8d)
   }
  }else ordinary(q,0,.323,cap-.478,.04,w-.12,max(1,round(w/3.332)),9,stone)
 }
}
function residential(q,top,seed,closed){
 const w=q.width,n=max(1,round(w/4.311)),p=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*p,a=q.at(x,0,.213),low=a.hill(0,.21)+.121
  const main=j===Math.floor(n*.411)&&n>3
  if(main){
   a.box(0,(top+low)/2,.063,p-.161,top-low,.173,0x474b48)
   for(const s of [-1,1]){
    a.panel(s*.682,low+1.267,.19,1.249,2.513,0x374646,5)
    a.box(s*.085,low+1.169,.269,.071,.557,.083,0xc9c8bf)
    a.box(s*1.391,low+1.252,.197,.159,2.644,.223,trim)
   }
   a.box(0,top-.071,.598,p+.881,.289,1.571,0x9e9582)
   a.box(0,top-.236,1.026,1.921,.073,.079,0xe8ca8f,0,7)
  }else if(closed||rand(seed+j)<.456){
   sash(a,0,low+1.523,.135,p*.619,1.448,3,silver,0x535d5a)
   grille(a.at(0,0,.111),0,low+1.54,p*.659,1.616,.376)
  }else{
   a.box(0,low+1.28,.063,p-.157,2.461,.213,0x878377)
   for(let i=0;i<13;i++)a.panel(0,low+.146+i*.187,.199,p-.377,.019,0x595751)
   a.box(0,low+2.538,.221,p-.032,.163,.584,0x746d61)
  }
 }
}
function glassShops(q,top,v){
 const n=max(1,round(q.width/4.651)),span=q.width/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*span,y=q.hill(x,.54)+.238,a=q.at(x,y,.532),h=top-y
  const c=v%2===0?0x73553c:0x4a4a4a
  for(let i=-1;i<2;i++)a.box(span*.422*i,h*.426,.021,.047,h*.842,.069,c)
  for(const t of [-1,1]){
   a.box(t*.135,1.346,.141,.038,.844,.06,0xb6a983)
   a.box(t*span*.21,1.023,.081,span*.395,.061,.049,0xd1c5b1)
   a.panel(t*span*.326,1.694,.116,span*.118,.904,j%2?0x967458:0x7b5c55)
  }
  a.box(0,h-.383,.079,span-.024,.683,.251,c)
  a.box(0,h-.769,.258,span-.413,.046,.115,0xf6daa8,0,7)
  if((j+v)%3===0)a.text(['服 装','餐 饮','家 居','茶 饮','眼 镜'][(j+v)%5],0,h-.364,.231,2.083,.439,0xf7ecd9,0,{modern:true})
 }
}
// Additional details attach to existing dedicated buildings. These retain
// their original volumes, pitched roofs, courtyards and level metadata.
export function fitStreet({f,rings,h,lv,seed,opts}){
 const plan=opts.streetFinish
 if(!plan)return
 const r=rings[0],cap=h-.484
 for(const edge of plan.edges){
  if(!r[edge])throw Error('missing frontage edge '+edge+' at '+f.x+','+f.z)
  for(const q of facesInClear(f.edge(f.inv(...r[edge]),f.inv(...r[(edge+1)%r.length])),2.06)){
   const w=q.width
   if(w<2.041)continue
   const s=plan.row,y=q.hill(0,.396),top=y+(plan.top??3.675),v=seed+edge*97
   if(s==='glass'){glassShops(q,top,v);continue}
   if(s==='podium'){brownShops(q,top,cap,lv,v);continue}
   if(s==='porch'){
    for(let i=0;i<lv-1;i++){
     const dy=(cap-top)/(lv-1),cy=top+dy*(i+.534)
     q.box(0,cy,.24,w-.11,dy*.673,.15,0x434849)
     q.box(0,cy-dy*.332,.257,w,.44,.574,trim)
     for(let j=0;j<=w/5.54;j++)q.box(w*.5-.57-j*5.54,cy,.324,.304,dy,.267,0xb8b6ae)
    }
    q.box(0,top+.083,.587,w,.436,1.15,0x706e65)
    if(w>14)q.text('停 车 场',0,top+.08,1.192,3.12,.392,0xf0dec5,0,{modern:true})
    continue
   }
   if(s==='residential'||s==='campus')residential(q,top,v,s==='campus')
   else groundLevel(q,top,s,v)
   if(lv<2||cap-top<1.85)continue
   const upper=plan.upper,rows=lv-1
   if(upper==='cages'||upper==='screen')flats(q,top+.263,cap,rows,v,upper)
   if(upper==='office'){
    const n=max(1,round(w/4.173)),p=w/n,step=(cap-top)/rows
    for(let j=0;j<rows;j++){
     const y=top+step*j
     for(let i=0;i<n;i++){
      const x=p*(i+.5-n/2)
      q.box(x,y+.547*step,.27,p*.696,.056,.073,0x919589)
      if(rand(v+i+53*j)<.147)ac(q,x+.74,y+.532,.257)
     }
     q.box(0,y+.214,.218,w,.098,.451,0x898a81)
    }
   }
   if(upper==='mould'){
    const n=max(1,round(w/4.05)),p=w/n,step=(cap-top)/rows
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
     const a=q.at(p*(i+.5-n/2),top+step*j,.157)
     const W=.73*p
     arch(a,0,.674,.141,W,step*.624,0x495053,0xccbea7,.13,5,.413,.105)
     for(let k=-1;k<=1;k++)a.box(W*k*.24,.669+step*.266,.246,.044,step*.531,.058,0x59574c)
     a.box(0,.692+step*.466,.254,W,.071,.076,0x6d6550)
     a.box(0,.617,.153,W+.451,.223,.446,trim)
     if(j===0&&i%2)rails(a,0,.604,.719,W+.229,.629,.201,dark)
    }
   }
   if(w>7&&upper!=='mould')airWell(q.at(w*.5-.326,0,0),top+.183,cap)
  }
 }
}
