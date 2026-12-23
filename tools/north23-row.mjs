// Yicheng Road from the little triangular garden to the Baihuating turn.
// Only the observed outward runs have display cases. A side lane or rear
// service wall retains its own ordinary windows and original party lines.
import {facesInClear} from './frontage-space.mjs'
import {ordinary,windows,ac,sash,vent,rand,tint} from './street-walls.mjs'
import {retailBay} from './renmin-shops.mjs'
const {PI,max,min,round,ceil}=Math
const silver=0xb4b7b0,cream=0xe4ddc9,iron=0x4f5353,green=0x2a6550,red=0xa44131
const board={
 turn:[[red,0x99532e,0x285c88,0x438865,0x95352b],['早 点','小 吃','眼 镜','茶 叶','花 店']],
 pink:[[0x886441,0x426548,0x76382a,0x994331],['餐 馆','文 印','小 吃','烟 酒']],
 cages:[[0x7e332d,0x896441,0x345d82,0x814432],['五 金','茶 叶','电 器','车 行']],
 bands:[[0xb77524,0x9a3630,0x75493c,0xb8ab97],['电 动 车','摩 配','车 行','修 理']],
 red:[[0x93332b,0x8f352b,0x912f24],['广 告','图 文','文 印']],
 sand:[[0x263f5c,0x8d3429,0x65625b],['茶 叶','门 窗','五 金']],
 laundry:[[0x2c7b85],['洗 衣']],
 orange:[[0x19639a,0xbab9ae,0xb7b3a4,0x293e55,0xad4636],['自行车','摩托车','车 行','花 店','电 动 车']],
 moto:[[0x353940,0x37393b,0xa12b2c,0x982d26],['机 车','摩 托','摩托车','维 修']],
 kiosk:[[0x2c6282,0x3b5d94,0x8a5329],['烟 酒','便 民 店','干 货']],
 copper:[[0xbabcb7,0x984633,0x508048,0x44453f],['美 容','门 诊','服 务 站','社 区']],
 pharmacy:[[green,0x8e372b,0xab5a32],['大 药 房','便 利 店','水 果']]
}
function shopfront(q,y,pattern,seed){
 const w=q.width,[colors,labels]=board[pattern],ramps=pattern==='moto'||pattern==='orange'
 const n=max(1,round(w/(ramps?7.299:pattern==='laundry'?7.513:5.91))),b=w/n
 if(b<2.23)return
 for(let k=0;k<n;k++){
  const v=seed+41*k,x=b*(k+(1-n)*.5),t=q.at(x,0,0)
  const g=t.hill(0,.437)+.336,c=colors[(k+seed)%colors.length]
  const wording=labels[(k+seed)%labels.length]
  retailBay(t,b-.057,g,y,v,{
   stock:!ramps&&k%3===2,shut:k%5===3||pattern==='red'&&k===0,
   sign:pattern==='laundry'||(n>3&&k===n-2)?'':wording,color:c,
   ink:c===0xbabcb7||c===0xb8ab97||c===0xbab9ae||c===0xb7b3a4?0x633d2f:cream,
   awning:!ramps&&k%5===1&&b>3.5&&pattern!=='laundry',jamb:0x9c998a
  })
  if(ramps&&b>4.4){
   t.box(0,1.094+g,.465,b-.374,.278,.104,0x6d7370)
   t.box(0,y-1.041,.447,b-.106,.093,.855,silver)
  }
 }
 if(pattern==='laundry'&&w>6)q.text('洗 衣 · 护 理',0,y-.467,.633,min(w*.71,8.253),.74,cream,0,{modern:true})
 q.box(0,y+.022,.232,w-.035,.156,.552,0xaca492)
}
function bars(q,x,y,w,h,z){
 const m=max(5,ceil(w/.245))
 for(let k=0;k<=m;k++)q.panel(x+(k/m-.5)*w,y,z+.23,.038,h,0x8c908a)
 for(const s of [-1,1]){
  q.box(x+s*w/2,y,z+.112,.049,h,.248,iron)
  q.box(x,y+s*h*.507,z+.108,w+.119,.071,.272,iron)
  q.panel(x,y+s*h*.243,z+.257,w,.051,silver)
 }
}
function balcony(t,w,h,v,p){
 const blue=p==='blue',cage=p==='cages',warm=p==='pink'
 const col=tint(blue?0x748a91:warm?0xb4927c:0xada794,.875+.19*rand(v+31))
 const out=blue?.708:cage?.626:.473
 t.box(0,-h*.284,out*.426,w-.088,h*.364,out+.151,col)
 t.box(0,-h*.442,out*.427,w+.026,.118,out+.28,0x888779)
 for(const side of [-1,1])t.box(w*.467*side,0,out*.371,.128,h,out+.202,col)
 const B=w-.422,H=h*.598
 sash(t,0,h*.082,out-.087,B,H,4,silver,tint(0x4d6167,.696+rand(v)*.661),{flat:true,sill:.136})
 if(cage||rand(v+91)<.315)bars(t,0,h*.082,B+.183,H+.127,out+.021)
 if(blue&&v%2===1||v%6===3)t.box(0,h*.436,.569,w+.113,.13,1.319,v%3===1?0x597987:0x817461)
}
function home(q,low,top,nf,pattern,seed){
 const w=q.width,n=max(1,round(w/(pattern==='blue'?3.86:3.513))),b=w/n,dy=(top-low)/nf
 for(let j=0;j<nf;j++){
  const y=low+(j+.507)*dy
  for(let i=0;i<n;i++){
   const x=(i+(1-n)*.5)*b,t=q.at(x,y,0),v=seed+i*13+j*79
   const wide=pattern==='blue'?i%3!==2:pattern==='cages'?i%4!==1:(i+seed)%5===1
   if(wide&&b>2.64)balcony(t,b,dy,v,pattern)
   else{
    const W=b*.577,H=min(dy*.553,1.839)
    sash(t,0,.072,.057,W,H,3,0xbebcaf,tint(0x46555b,.787+rand(v)*.57),{flat:true})
    if(rand(v+74)<.31)bars(t,0,.068,W+.208,H+.146,.237)
    if(b>3&&rand(v+21)<.32)ac(t,b*.281,-dy*.361,.074)
   }
  }
 }
 if(w>5){
  const x=w*.5-.187
  q.pole(x,.177,low-.094,top,.066,iron,6)
  for(let j=1;j<=nf;j++)q.box(x,low+j*dy-.379,.164,.179,.067,.254,silver)
 }
 q.box(0,top-.13,.138,w+.077,.277,.411,0xa8a69c)
}
function bandWindows(q,low,top,nf,pattern,wall){
 const w=q.width,n=max(1,round(w/(pattern==='bands'?4.04:3.537))),b=w/n,dy=(top-low)/nf
 for(let j=0;j<nf;j++){
  const y=low+(j+.532)*dy
  if(pattern==='copper'){
   // The east shop block has long continuous openings with a
   // tiled spandrel, divided only at the vertical window frames.
   windows(q,0,y-.27*dy,y+.27*dy,.121,w-.252,n*3,1,0x535e61)
   q.box(0,y-.321*dy,.091,w,.159,.296,0x8f7b65)
   for(let k=0;k<n;k++){
    const x=(k+(1-n)*.5)*b
    q.panel(x,y,.187,.059,dy*.532,silver)
    if(k%3===1)q.panel(x+.409,y,.191,.656,dy*.51,0x7f7767,5)
   }
   continue
  }
  for(let k=0;k<n;k++){
   const x=(k+(1-n)*.5)*b,a=q.at(x,y,0),d=pattern==='bands'
   if(d)a.panel(0,.009,.061,b*.844,dy*.647,0x9f624c)
   const z=d?.113:.06
   sash(a,0,.004,z,b*(d?.591:.617),dy*(d?.471:.523),3,0xc4c3b8,0x4d5b5e,{flat:true,sill:.123})
   if(pattern==='orange'&&k%3===0)bars(a,0,.01,b*.683,dy*.58,.221)
  }
  if(pattern!=='bands')q.box(0,y+dy*.368,.114,w,.137,.436,tint(wall,.867))
 }
 q.box(0,top-.089,.071,w+.088,.216,.289,tint(wall,.872))
 if(pattern==='laundry'){
  const span=w*.37
  for(const side of [-1,1]){
   q.box(side*w*.254,top+.355,-.26,span,.846,.811,0xb5b4a7)
   q.box(side*w*.254,top+.751,-.284,span+.134,.121,.897,silver)
  }
 }
}
function cornerStone(q,top,lv,pattern){
 const w=q.width,n=max(1,round(w/4.42)),b=w/n,bank=pattern==='post',front=bank?5.167:4.115,dy=(top-front)/(lv-1)
 const stone=bank?0x493e37:0xbfb8a8,reveal=bank?0x333431:0x9a9182
 for(let k=0;k<n;k++){
  const x=b*(k+(1-n)*.5),p=q.at(x,0,.055),g=p.hill(0,.48)+.365
  const door=k===Math.floor(n/2)
  p.block(0,.397,b-.046,.873,g-.529,g,0x827d74,0xb2ac9d)
  windows(p,0,g,front-1.29,.116,b-.189,4,1,0x3c4747)
  if(door&&b>2.2){
   for(let j=-1;j<=1;j++)p.box(j*.764,(g+front-1.277)/2,.212,.073,front-g-1.264,.182,steel)
   for(const s of [-1,1])p.box(s*.092,g+1.077,.346,.062,.681,.097,cream)
  }
  const x0=-b*.5+.158
  p.box(x0,(top+g)/2,.183,.329,top-g,.471,reveal)
  if(bank){
   p.box(x0+.072,top/2+.709,.471,.299,top-.294,.552,stone)
   p.panel(x0+.017,top/2+.94,.784,.081,top-1.291,0x857262)
   p.box(x0+.081,top+.272,.432,.497,.156,.689,0x726052)
  }
  for(let j=0;j<lv-1;j++){
   const y=front+dy*(j+.487)
   if(bank){
    p.panel(0,y,.132,b*.691,dy-.079,stone)
    windows(p,0,y-.28*dy,y+.32*dy,.19,b*.576,3,1,0x465254)
    p.box(0,y-.315*dy,.184,b*.597,.145,.284,0x9f8f7d)
   }else{
    if(w>5)sash(p,0,y,.118,b*.482,dy*.518,2,0xb8b4ad,0x4d565a,{flat:true})
    p.box(0,y-.37*dy,.091,b,.128,.23,stone)
   }
  }
 }
 q.box(0,front-.626,.557,w+.017,1.447,1.177,bank?0x185d46:0x77736d)
 q.box(0,front+.12,.549,w+.042,.11,1.351,stone)
 q.box(0,top-.189,.154,w+.08,.328,.451,stone)
 if(w>8&&(bank||w>13)){
  const label=bank?'中国邮政储蓄银行':'口腔门诊'
  q.text(label,0,front-.639,1.204,min(w*.738,11.424),.931,cream,0,{modern:true,edge:true})
 }
}
function rounded(q,i,h,lv){
 const w=q.width,base=4.038,dy=(h-base)/(lv-1)
 const y=q.hill(0,.46)+.34
 windows(q,0,y,3.045,.097,w+.016,max(2,round(w/1.24)),1,0x49504b)
 q.box(0,3.434,.314,w+.284,1.121,.72,0x613639)
 if(i===3||i===4||i===5)q.text(['图','文','社'][i-3],0,3.455,.739,.749,.74,0xeac579)
 if(i===3||i===4){
  const p=q.at(0,y,0)
  p.box(0,1.223,.135,w-.021,2.471,.316,0x4b3430)
  for(const s of [-1,1]){
   p.panel(.669*s,1.286,.337,1.189,2.37,0x374349,5)
   p.box(.096*s,1.205,.401,.063,.661,.091,0xb7a167)
  }
 }
 if(i===2||i===6)q.text(i===2?'刻 字 · 印 务':'印 务',0,3.445,.734,w*.737,.719,0xe0b354)
 if(i===2)for(const s of [-1,1])q.box(s*(w*.5-.265),1.654,.196,.319,3.137,.496,0x582e35)
 for(let j=0;j<lv-1;j++){
  const Y=base+(j+.483)*dy
  windows(q,0,Y-dy*.263,Y+dy*.262,.126,w+.05,max(2,round(w/1.085)),1,0x50736d)
  q.box(0,Y-.48*dy,.114,w+.247,dy*.409,.468,0xd6d4ca)
  q.box(0,Y-.268*dy,.159,w+.233,.081,.423,0xa19f92)
 }
 q.box(0,h-.344,.098,w+.261,.752,.397,0xd8d6ca)
}
const steel=0xafb1ab
function dress(q,i,ctx,top){
 const {opts:{pattern},wall,seed,lv}=ctx
 if(pattern==='post'||pattern==='stone')return cornerStone(q,top,lv,pattern)
 if(pattern==='green')return rounded(q,i,top,lv)
 const shop=board[pattern],low=shop?min(top*.666,pattern==='moto'||pattern==='orange'?4.677:4.064):.362
 if(shop)shopfront(q,low,pattern,seed+i*13)
 const nf=max(1,lv-(shop?1:0))
 if(['orange','bands','kiosk','turn','red','laundry','copper','moto'].includes(pattern)){
  bandWindows(q,low+.104,top,nf,pattern,wall)
 }else home(q,low+.097,top,nf,pattern,seed+i*23)
}
function serviceRoof({f,rings,h,opts,wall}){
 const r=rings[0],{pattern}=opts
 if(pattern==='green'){
  const [u,v]=f.inv(-1338.53,1993.09),q=f.at(u,h-.149,v,.194-f.a)
  q.box(0,.81,0,6.241,1.937,4.471,0xc1c0b6)
  q.box(0,1.827,0,6.582,.166,4.848,0x8a8a81)
  q.pole(1.87,.371,1.864,7.563,.073,steel,7,1,.03)
  for(let j=0;j<3;j++)q.box(1.84,4.478+j*.717,.314,1.316-j*.225,.047,.051,iron)
  return
 }
 // Keep tanks, shed roofs and vents on the inward face of a long wall.
 const length=j=>Math.hypot(r[j][0]-r[(j+1)%r.length][0],r[j][1]-r[(j+1)%r.length][1])
 const j=opts.front.reduce((a,b)=>length(a)>=length(b)?a:b)
 if(length(j)<15||['stone','kiosk','moto','turn','red','laundry','pharmacy'].includes(pattern))return
 const q=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length]))
 if(pattern==='post'){
  for(let k=-2;k<=2;k++)vent(q,q.width*k*.155,-9.21,4.117,2.84,h-.178,.843)
  q.block(q.width*.215,-13.449,12.53,5.119,h-.431,h+2.257,tint(wall,.801),0x847e72)
  return
 }
 const wide=pattern==='bands'||pattern==='blue'
 if(wide){
  q.box(-q.width*.196,h+.942,-4.051,4.957,2.288,3.546,tint(wall,.852))
  q.box(-q.width*.196,h+2.145,-4.051,5.264,.156,3.753,0x696c66)
 }
 if(pattern==='orange'){
  q.box(0,h+.021,-1.351,q.width*.857,.21,2.634,0xa5a498)
  for(let k=-5;k<=5;k++)q.box(q.width*.075*k,h+.133,-1.351,.059,.065,2.633,0xc3bfb2)
  return
 }
 for(let k=0;k<2;k++){
  const x=(.15+k*.149)*q.width,a=q.at(x,h-.211,-3.567,-q.a)
  a.beam([-1.039,1.069,-.566],[1.039,1.069,-.566],.244,silver,8,1,.244,true)
  a.face([[-.97,.89,-.47],[-.97,.21,.836],[.97,.21,.836],[.97,.89,-.47]],0x3b515b)
  for(const s of [-1,1]){
   a.bar([s*.896,1.047,-.562],[s*.896,.013,.83],.055,.06,iron)
   a.box(s*.896,.48,-.553,.04,.957,.061,iron)
  }
 }
}
export function northRow(ctx){
 const {f,rings,h,base,wall,roof,lv,opts,seed}=ctx
 const top=h-.211,r=rings[0]
 f.m.prism(rings,f.y+base,f.y+top,wall,roof)
 if(['post','green','stone','copper'].includes(opts.pattern))f.set(5,131+seed%55,f.m.id)
 for(let i=0;i<r.length;i++){
  const q=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length]))
  if(q.width<1.93)continue
  if(opts.front.includes(i)){
   for(const a of facesInClear(q,1.83,2.162))dress(a,i,ctx,top)
  }else if(q.width>3.94){
   ordinary(q,0,.306,top-.353,.051,q.width-.19,max(1,round(q.width/3.899)),lv,tint(wall,.947))
  }
 }
 serviceRoof(ctx)
}
