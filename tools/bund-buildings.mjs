// 沿江西路至三孔桥巷。每一临街段以原地块边为基线，转角、台阶和凸窗
// 随地形放样。只在朝向道路且未被邻楼占用的墙段生成沿街细部。
import {rand,tint,PI} from './architecture.mjs'
import {ordinary,curtain as windows,ac,sash} from './street-walls.mjs'
import {facesInClear,insidePlan} from './frontage-space.mjs'
import {split} from './geometry.mjs'
import {retailBay} from './renmin-shops.mjs'
import {portFacade,roofAerial} from './bund-port.mjs'
const {min,max,round,abs,sin,cos}=Math
const stone=0xbcb4a6,frame=0x968f81,light=0xd5d0c4,iron=0x515756,glass=0x445d65
const fascia=[0x864038,0x664e41,0x475d71,0x944135,0x554541,0x737262,0x3b584d]
// Generic trades fill illegible signs. Keep the colour and spacing of
// neighbouring fascias independent, even on a continuous shopfront.
const shopNames=['百货','副食','五金','商行','商店','家常菜','便利店','餐馆','超市','早点','烟酒']
const trades={
 blueShop:['名酒','烟酒商行','茶叶','酒类批发','食品','商行'],
 redCorner:['小吃','百货','茶庄','面馆','批发部','水暖五金','修理'],
 sand:['建材','杂货','餐馆','五金商行','劳保用品','烟酒'],
 retail:['茶叶','养生馆','便利店','生活超市','茶庄','商行','烟酒','药房','广告'],
 round:['烟酒商行','百货','商店','超市','名烟名酒'],wine:['烟酒','干货','商贸','酒类批发']
}
const palettes={
 redCorner:[0x71392a,0x7b3b30,0x8c3930],sand:[0x775238,0x814138,0x3d3b36],cage:[0x404c48,0x6f5340,0x5c483a],
 green:[0x933128,0x8e2824,0x315335],inn:[0x862b2c,0x733029,0x973c36],
 blueShop:[0x254579],lowRow:[0x514135,0x735535],wine:[0x902728,0x85442a],fluted:[0x2f6e44,0x8c3a34,0x96392e],
 retail:[0x443f39,0x6c4a3d,0x303e44],ribbon:[0x56565e,0x3c5273],porch:[0xb4903d,0x76482b]
}
function shops(q,height,seed,style,n=round(q.width/5.47)){
 const pal=palettes[style]??fascia,w=q.width
 n=max(1,n)
 const b=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n*.5)*b,s=seed*53+31*j+round(abs(q.x)*11)
  const c=pal[(seed+j)%pal.length],shut=rand(s)<.218
  const names=trades[style]??shopNames
  const label=style==='inn'&&j===0?'美林宾馆':names[(j+round(abs(q.x)*7))%names.length]
  const gate=q.at(x,0,0)
  retailBay(gate,b-.024,q.hill(x,.43)+.302,height,s,{
   color:c,shut,sign:shut&&j%3||rand(s+197)<.184?'':label,stock:!shut&&j%3===1,ink:j%2?0xf1dfbd:0xf1e9d8,
   awning:!shut&&['sand','cage','redCorner','blueShop'].includes(style)&&j%3===1})
 }
}
function safety(q,x,y,z,w,h,shade){
 const g=q.at(x,y,z)
 for(let s of [-1,1]){
  g.box(0,s*h*.5,.216,w+.032,.051,.43,shade)
  g.box(s*w*.5,0,.217,.049,h,.416,iron)
 }
 for(let j=-1;j<=1;j++)g.panel(0,j*h*.252,.439,w,.036,shade)
 const n=max(4,round(w/.211))
 for(let j=0;j<=n;j++)g.panel((j/n-.5)*w,0,.443,.025,h,shade)
}
function homes(q,h,floors,style,seed,wall,low){
 const w=q.width,n=max(1,round(w/(style==='pearl'?3.38:3.983))),b=w/n
 const step=(h-low-.316)/floors,red=style==='redCorner',saw=style==='saw',green=style==='green'
 for(let i=0;i<n;i++){
  const x=b*(i+.5-n*.5),t=i*97+seed
  const bay=saw||i%4===1||i%5===3||red&&i%4!==2
  const proj=saw?.323:bay?.541:.034
  const glaze=green&&i%5!==3?0x487168:style==='ribbon'?0x577781:glass
  if(bay)q.block(x,proj*.5,b-.104,proj-.007,low,h-.313,tint(wall,.963))
  for(let k=0;k<floors;k++){
   const j=t+219*k,Y=low+k*step,span=b*(bay?.87:.614),y=Y+step*.545
   const glassColor=tint(glaze,.693+rand(j+3)*.527)
   if(saw){
    const f=q.at(x,0,.141)
    f.prism([[-b*.5,.13],[-b*.5,1.122],[b*.5,.273],[b*.5,.13]],Y+.17,Y+1.03,tint(wall,.837),stone)
    windows(q,x,Y+1.035,Y+step-.21,.378,b-.246,4,2,glassColor)
    for(const s of [-1,1])q.box(x+s*(b*.5-.06),Y+step*.508,.622,.083,step,.978,light)
    continue
   }
   const yy=bay?step*.617:step*.506
   const a=q.at(x,y,proj)
   a.panel(0,0,.032,span+.163,yy+.153,tint(wall,.621))
   a.panel(0,0,.058,span,yy,glassColor,5)
   const count=max(2,round(span/.765)),metal=rand(j+5)>.522?0xa7a49b:0xc3beb0
   for(let m=0;m<=count;m++)a.panel(span*(m/count-.5),0,.092,.052,yy,metal)
   a.panel(0,yy*.242,.094,span,.053,metal)
   if(bay||rand(j)>.493)a.box(0,-yy*.5-.095,.091,span+.266,.119,.263,tint(wall,1.027))
   if(bay)a.panel(0,-yy*.5-.428,.036,b-.196,.466,green?0x517d72:red?0x91554d:tint(wall,.859))
   if((style==='cage'||style==='bridgeR'||style==='sand'||red||style==='stoneBalcony')&&rand(j+82)>.394)
    safety(q,x,y,proj+.057,span+.172,yy+.204,metal)
   if(!bay&&b>2.97&&rand(j-49)>.54)ac(q,x-b*.277,y-yy*.5-.522,.042)
   else if(bay&&rand(j+9)>.74)q.box(x,Y+step-.159,.453,b-.114,.113,1.154,rand(j+12)>.532?0x646a6b:0x79564b)
  }
  if((i+1)%4===0)q.box(x+b*.5,(h+low)/2,proj+.078,.083,h-low,.105,tint(wall,.692))
 }
 q.box(0,h-.309,.248,w-.067,.219,.747,tint(wall,1.04))
 q.box(0,low+.023,.25,w-.079,.152,.647,tint(wall,.829))
}
function fluted(q,h,seed){
 const w=q.width,r=w*.5
 shops(q,4.042,seed,'fluted',7)
 q.block(0,.194,w-.11,.523,4.04,8.16,0xc8cbcb)
 windows(q,0,4.431,7.889,.487,w-.573,round(w/1.584),3,0x688696)
 const n=max(2,round(w/3.558)),d=(w-1.117)/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*d,p=q.at(x,0,0),b=d*.351
  p.panel(0,13.339,.044,d-.093,11.51,0x8b9498)
  p.box(0,13.054,.436,b*2,11.271,.813,i%2?0xbfc7c8:0xc9cecc)
  p.prism([[-b,0],[-b,.856],[0,1.137],[b,.856],[b,0]],8.242,18.323,0xc6cccc)
  for(let k=0;k<5;k++)p.panel(0,9.017+2.201*k,1.14,.048,.034,frame)
  p.bar([-b,18.368,.889],[0,19.104,1.131],.088,.151,light)
  p.bar([0,19.104,1.131],[b,18.368,.889],.088,.151,light)
  windows(p,0,h-2.712,h-1.06,.069,d-.356,4,1,glass)
 }
 q.box(0,h-.752,.573,w+.222,.342,1.31,0x67757b)
 q.box(0,h-.526,.532,w+.122,.116,1.167,light)
 const g=q.at(-w*.156,0,0),size=w*.37
 g.block(0,1.027,size,1.881,4.009,8.62,0x947d63)
 for(let side of [-1,1])g.box(side*(size*.5-.387),5.979,2.038,.538,4.037,.432,0xc3ae8d)
 g.panel(0,6.376,2.081,size-1.382,2.979,0x65554a)
 for(let j=-20;j<=20;j++)g.panel(j*size*.021,6.356,2.112,.071,2.938,0xb5a28a)
 g.text('休闲娱乐',0,6.371,2.196,min(7.24,size*.567),1.245,0x952e2c,0,{modern:true,edge:true})
 for(const s of [-1,1])q.box(s*(r-.182),h*.571,.282,.344,h*.752,.684,0xc9c9c6)
}
function retail(q,h,style,seed){
 const w=q.width,dark=style==='retail'||style==='glass',post=dark?0x524943:0xb3afa5
 const first=style==='lowRow'?3.746:min(h*.517,4.193)
 shops(q,first,seed,style,max(1,round(w/(dark?6.975:5.201))))
 if(h-first<1.489)return
 const n=max(1,round(w/(dark?7.38:4.73))),b=w/n
 for(let j=0;j<n;j++){
  const p=q.at((j+.5-n*.5)*b,0,0)
  const high=h-(style==='lowRow'?1.232:.911)
  windows(p,0,first+.213,high,.074,b-.223,round(b/1.004),2,style==='glass'?0x425763:0x535857)
  p.block(-b*.5+.183,.22,.352,.503,first-.095,h-.184,post)
  p.box(0,first+.136,.314,b-.043,.177,.702,post)
  if(dark){
   p.box(0,h-.522,.284,b-.038,.65,.601,post)
   for(let i=-1;i<=1;i++)p.panel(i*b*.211,(first+high)/2,.153,.066,high-first,0x98958a)
   if(j%2===1)p.box(0,first+.098,.674,b-.231,.128,1.577,0x718688)
  }
 }
 q.box(0,h-.139,.251,w+.021,.237,.821,post)
}
function arcSlot(q,h,level){
 const w=q.width
 for(let i=0;i<7;i++){
  const x=w*(i/7-.5),X=x+w/7,z=.198+.788*sin(PI*i/7),Z=.198+.788*sin(PI*(i+1)/7)
  const r=q.edge([x,z],[X,Z])
  windows(r,0,level+.172,h-.191,.05,r.width+.011,2,2,0x4c7286)
  for(const y of [level+.075,h-.081])r.box(0,y,.08,r.width+.045,.202,.208,0xb7b4ac)
  r.box(-r.width*.5,level+(h-level)*.5,.117,.073,h-level,.091,light)
 }
}
function row(q,h,lv,style,seed,wall){
 const w=q.width
 if(style==='flowerShed'){
  // A dark sign band unifies two low roofs immediately west of the
  // red apartment towers. Preserve the small gap between the buildings.
  const n=max(1,round(w/4.173)),b=w/n,head=h-1.401
  q.box(0,h-.706,.208,w-.02,1.256,.462,0x493932)
  for(let i=0;i<n;i++){
   const t=q.at((i+.5-n/2)*b,0,0),y=t.hill(0,.478)+.222
   const c=i%2?0x9a9b92:0xaaa99e
   t.block(0,.161,b-.177,.215,y-.185,head,c)
   for(let j=1;j<24;j++)t.panel(0,y+(head-y)*j/24,.28,b-.136,.021,tint(c,.65))
   t.box(-b*.5+.043,head*.48,.224,.148,head+.519,.38,0x554136)
   t.box(0,y+.071,.301,b-.181,.099,.107,iron)
   t.block(0,.471,b+.007,1.021,y-.437,y,0x817b70,stone)
   if(i%2===0)t.text(['商  行','百  货','茶  叶'][(seed+i)%3],0,h-.706,.482,min(2.874,b-.376),.567,0xd3b672,0,{edge:true})
  }
  for(const y of [head,h-.061])q.box(0,y,.376,w+.047,.121,.906,y===head?0x443a34:0x75675a)
  return
 }
 if(style==='fluted'&&w>31)return fluted(q,h,seed)
 if(['retail','glass','lowRow','round','blueShop','inn','stripe','wine'].includes(style)){
  retail(q,h,style,seed)
  if(style==='inn'&&w>7){
   q.box(w*.13,5.557,.548,5.72,4.08,.83,0xc2c4c0)
   q.text('美林宾馆',w*.13,5.98,1.013,4.699,.921,0x997341,0,{edge:true})
   q.box(w*.13,3.479,.671,5.96,.295,1.622,0x922f2e)
  }
  return
 }
 if(portFacade(q,h,lv,style,seed,wall))return
 const tall=style==='lookout',tea=style==='templeRow'
 const low=tall?7.836:style==='bridgeR'||style==='bridgeL'?7.32:4.077
 const extra=low>5
 if(extra)retail(q,low,style,seed)
 else shops(q,low,seed,style)
 if(h>low+1.62)homes(q,h,max(1,lv-(extra?2:1)),style,seed,wall,low)
 if(tea&&w>8){
  q.box(0,h-.623,.583,w-.034,1.291,1.471,0x5b5e5a)
  for(let j=0;j<3;j++)q.box(0,h-.38+j*.201,.737,w+.04,.098,1.536,0x83867e)
 }
 if(tall){
  for(let j=0;j<5;j++)q.block((j/4-.5)*(w-.638),.705,.634,.473,low-.119,h+.437,0xad7a5e)
  q.box(0,low-.145,.603,w,.355,1.265,0xc4bbaa)
 }
}
function opening(f,path,base,h,lv,wall,roof){
 // The shops straddle a passage with a curved blue-glass room above it.
 // The aperture goes through the mesh, including the back wall.
 const A=-2124.99,B=-2119.54,y=3.814
 const x=p=>f.xz(...p)[0]
 for(const side of [-1,1]){
  const p=split(path,v=>side*(x(v)-(side<0?A:B)))
  if(p.length>=3)f.prism(p,base,y+.034,wall)
 }
 f.prism(path,y,h,wall,roof,1,true)
 return [A,B]
}
export function bundBlock({f,h,lv,base,rings,opts,seed,wall,roof}){
 const p=rings[0].map(v=>f.inv(...v)),style=opts.section,front=opts.fronts
 const gap=style==='bridgeR'?opening(f,p,base,h,lv,wall,roof):null
 if(!gap)f.prism(p,base,h,wall,roof)
 if(style==='antenna')roofAerial(f,h)
 for(let i=0;i<p.length;i++){
  const q=f.edge(p[i],p[(i+1)%p.length])
  if(q.width<.81)continue
  if(h>6.74&&style!=='fluted'&&style!=='navy'){
   q.block(0,-.115,q.width+.014,.194,h-.033,h+.378,tint(wall,.886),stone)
   q.box(0,h+.387,-.115,q.width+.114,.091,.29,tint(wall,1.033))
   if(q.width>17&&front.includes(i)&&h>11.7){
    const n=max(1,round(q.width/26.4)),width=q.width/n
    for(let j=0;j<n;j++){
     const a=q.at((j+.5-n/2)*width,h,-4.631)
     if(![[-2.382,-1.72],[2.382,-1.72],[2.382,1.72],[-2.382,1.72]].every(t=>insidePlan(rings[0],...a.xz(...t))))continue
     a.block(0,0,4.037,2.835,-.064,1.827,tint(wall,.867),roof)
     a.box(0,1.923,0,4.421,.174,3.224,0x928a7c)
     a.panel(.593,.884,1.437,1.231,.854,0x595950)
     a.pole(-1.414,-.765,1.859,2.757,.096,0x9d9384,6)
    }
   }
  }
  if(gap&&i===5){
   const a=q.inv(gap[0],q.z)[0],b=q.inv(gap[1],q.z)[0]
   const [l,r]=[-q.width/2,q.width/2]
   const g=q.at((a+b)/2,0,0)
   g.width=b-a+.814
   arcSlot(g,7.238,3.798)
   for(const [L,R] of [[l,a],[b,r]]){
    const t=q.at((L+R)*.5,0,0);t.width=R-L
    if(t.width>2)retail(t,7.32,style,seed+37)
   }
   homes(q,h,lv-2,style,seed,wall,7.32)
   continue
  }
  if(front.includes(i)&&q.width>1.75){
   for(let z of facesInClear(q,style==='fluted'?2.511:1.641,1.94))row(z,h,lv,style,seed+17*i,wall)
  }else{
   const low=gap?4.317:.484
   for(let u of facesInClear(q,.198,1.88)){
    ordinary(u,0,low,h-.281,.026,u.width-.11,max(1,round(u.width/3.75)),gap?lv-1:lv,wall)
    u.box(0,h-.163,.031,u.width-.025,.193,.176,tint(wall,.931))
   }
  }
 }
}
