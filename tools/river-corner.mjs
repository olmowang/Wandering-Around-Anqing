// West side of the Longshan / Yanjiang junction. The 2022 views resolve
// the glazed lantern above the parapet and the restaurant on the long face.
// The original survey remains the parcel and picking envelope.
import {sash,ac,windows,ordinary,tint,rand} from './street-walls.mjs'
import {shopWindow} from './market-fronts.mjs'
import {longshanPlinth} from './longshan-plinth.mjs'
const porcelain=0xcac3b7,silver=0x999f9c,steel=0x606665,green=0x1c564b,glass=0x526b73
const n=12
export function roundRiverEnd(rings){
 const r=rings[0],p=r[3]
 const step=b=>{const dx=b[0]-p[0],dz=b[1]-p[1],t=8.78/Math.hypot(dx,dz);return [t*dx,t*dz]}
 const [x,z]=step(r[2]),[X,Z]=step(r[4])
 const curve=Array.from({length:n+1},(_,i)=>{
  const t=i/n,s=1-t
  return [p[0]+x*s*s+X*t*t,p[1]+z*s*s+Z*t*t]
 })
 return [[...r.slice(0,3),...curve,...r.slice(4)],...rings.slice(1)]
}
function lantern(f,h){
 // Flat-topped cylindrical glazing. Radial mullions and two layers of
 // circular transoms break up the reflections at street and aerial scale.
 const cx=4.286,cz=-4.962,r=3.281,count=24
 const p=j=>[cx+r*Math.sin(j*2*Math.PI/count),cz+r*Math.cos(j*2*Math.PI/count)]
 for(let j=0;j<count;j++){
  const u=p(j),v=p(j+1)
  f.wall(u,v,h-.157,h+2.815,tint(0x678389,.82+rand(j+541)*.27),5)
  f.pole(...u,h-.19,h+2.867,.05,steel,6)
  for(const y of [.054,.892,1.966,2.815])f.beam([u[0],h+y,u[1]],[v[0],h+y,v[1]],.051,steel,5)
 }
 f.pole(cx,cz,h+2.79,h+2.91,r+.04,silver,count)
 f.pole(cx,cz,h+2.901,h+2.942,r-.21,0xc4c6bd,count)
}
function curvedWindow(q,h,j){
 const w=q.width,g=q.hill(0,.12)+.214,lo=5.775,dy=(h-lo-.34)/5
 q.block(0,.043,w+.034,.117,g-.37,g+.18,0x716b62)
 windows(q,0,g+.144,lo-.229,.054,w+.038,1,3,0x638088)
 q.box(-w/2,lo*.5+g*.5,.133,.099,lo-g,.209,silver)
 for(let k=0;k<5;k++){
  const y=lo+k*dy
  if(j<4){
   q.box(0,y+.038,.098,w+.061,.306,.222,porcelain)
   windows(q,0,y+.359,y+dy-.29,.031,w-.104,1,1,glass)
  }else{
   windows(q,0,y+.042,y+dy-.075,.067,w+.027,1,2,j<9?0x506771:0x667b80)
   q.box(0,y+.03,.106,w+.029,.135,.166,steel)
   q.box(0,y+dy*.71,.116,w+.016,.075,.128,steel)
  }
 }
 q.box(-w/2,(h+lo)*.5,.097,j%4?.093:.239,h-lo,.231,j%4===0?porcelain:silver)
 for(const y of [lo-.112,h-.222])q.box(0,y,.155,w+.066,.341,.313,porcelain)
}
function entrance(f,r){
 // The entrance faces diagonally into the junction, below the lantern.
 // A flat frame spans four glass panels. Fit its back to the tangent of
 // the convex frontage, so that the doors stay outside the reveal.
 const q=f.edge(f.inv(...r[7]),f.inv(...r[11])),w=q.width
 const d=Math.max(...r.slice(7,12).map(v=>q.inv(...v)[1]))+.091
 const y=q.hill(0,d+.36)+.25,h=5.68-y,p=q.at(0,y,d)
 p.block(0,-d/2,w,d+.051,-.334,h,0xb8b2a6)
 p.block(0,.47,w-.096,1.258,-.356,-.059,0x847c70,0xa69f93)
 p.block(0,.315,w-.161,.83,-.17,.065,0x967f68,0xb9ad98)
 shopWindow(p,w-.468,3.084,83)
 p.box(0,3.34,.246,w-.336,.489,.547,0x8e312d)
 p.box(0,3.655,.358,w-.089,.16,.955,0x83796e)
 for(const s of [-1,1]){
  p.block(s*(w/2-.13),.181,.375,.512,-.194,h+.021,porcelain)
  p.box(s*(w/2-.129),.476,.251,.469,1.011,.54,0x908778)
  p.box(s*(w/2-.57),2.916,.158,.13,1.274,.128,0xe7cc89,0,7)
 }
 p.beam([0,5.268,.027],[0,5.268,.156],1.047,porcelain,28,1,1.047,true)
 p.beam([0,5.268,.153],[0,5.268,.177],.936,0x334d69,28,1,.936,true)
 // A simple abstract relief in place of an unreadable emblem.
 for(let j=-2;j<=2;j++){
  const u=j*.203
  p.bar([u-.224,5.056-.065*j,.222],[u+.226,5.508-.065*j,.222],.098,.087,0xddded3)
 }
}
function restaurant(q,w){
 const N=6,b=w/N
 for(let j=0;j<N;j++){
  const x=(j+.5-N/2)*b,g=q.hill(x,.36)+.196,p=q.at(x,g,.04)
  const high=3.071-g
  p.block(0,.265,b-.018,.55,-.452,.106,0x74695c,0xa2998b)
  p.panel(0,high/2,.033,b,high,green)
  if(j===3){
   shopWindow(p,b-.222,high-.282,92)
   p.box(0,high-.147,.337,b-.025,.271,.732,0x34392f)
   for(const side of [-1,1]){
    const x=side*(b*.5-.182)
    p.pole(x,.353,0,high,.16,0x44312a,9)
    for(let k=0;k<6;k++)p.pole(x,.353,.29+k*.436,.515+k*.436,.172,0xc1994c,9)
   }
  }else{
   sash(p,0,high*.537,.061,b-.566,Math.min(2.04,high*.75),3,0x71664a,0x465958)
   p.panel(0,.339,.156,b-.192,.468,0x2b6258)
  }
  q.box(x-b*.5+.058,(g+5.987)*.5,.247,.159,5.987-g,.505,green)
  q.panel(x,4.801,.092,b,2.24,green)
  sash(q,x,4.96,.16,b-.304,1.638,4,0xb7a47b,0x394e4d)
  q.box(x,5.787,.216,b-.133,.143,.386,0xb6b3a3)
  for(let i=-6;i<7;i++){
   const X=x+i*(b-.51)/13
   q.bar([X-.081,5.571,.347],[X+.06,5.769,.347],.023,.026,porcelain)
  }
 }
 q.box(0,3.458,.405,w+.04,1.22,.863,green)
 for(const y of [2.847,4.074,5.969])q.box(0,y,.493,w+.127,.089,1.075,0x417568)
 // Category only. No business name, phone number or current occupancy.
 q.text('清 真',-w*.236,3.482,.881,3.876,.875,0xcb463a)
 q.text('回 回',w*.236,3.482,.881,3.876,.875,0xd14b3a)
 q.beam([0,3.472,.831],[0,3.472,.92],.589,0xb09a68,20,1,.589,true)
 q.beam([0,3.472,.912],[0,3.472,.95],.51,0x155246,20,1,.51,true)
 q.text('食',0,3.472,.987,.637,.695,0xdfc177)
 const X=-w*.267
 q.box(X,2.591,.581,w*.441,.431,.441,0x332b27)
 q.text('欢 迎 光 临',X,2.591,.839,w*.34,.32,0xff4f34,0,{lit:true})
}
function eastWall(q,h){
 const w=q.width,a=q.at(-w/2,0,0),N=11,b=w/N,step=(h-6.33)/5
 for(let j=0;j<N;j++){
  const x=(j+.5)*b,y=a.hill(x,.17)+.234
  a.block(x,.076,b-.016,.19,y-.539,y+.094,0x7f7669)
  if(j<2||j>=8){
   const p=a.at(x,y,.024)
   if(j<2){
    windows(p,0,.219,5.867-y,.124,b-.135,3,3,0x667e85)
    p.box(0,3.252,.136,b-.013,.161,.303,silver)
   }else{
    shopWindow(p,b,2.832,12+j)
    p.box(0,3.209,.179,b-.016,.832,.417,[0xb7b2a1,0x984436,0x374864][j-8])
    p.text(['餐 饮','商 店','酒 业'][j-8],0,3.204,.433,2.223,.589,0xeee6c9)
    sash(p,0,4.891,.048,b-.233,1.514,3,silver,glass)
   }
   a.box(x-b/2+.037,(y+5.912)/2,.113,.198,5.912-y,.256,porcelain)
  }
  for(let k=0;k<5;k++){
   const Y=6.046+k*step
   if(j===0){
    windows(a,x,Y+.012,Y+step-.035,.047,b-.06,4,2,glass)
    a.box(x,Y,.133,b,.104,.27,steel)
   }else{
    const g=rand(271+j+k*173)
    sash(a,x,Y+1.448,.049,b-.146,1.814,4,silver,g>.65?0x697a7f:0x495a60,{flat:true})
    const d=j===1||k===4?.217:.5
    a.box(x,Y+.229,d/2,b-.017,.922,d,tint(porcelain,.897+.105*g))
    a.box(x,Y+.719,d/2,b,.125,d+.093,0xb9b7ad)
    if(g>.729)ac(a,x-.81,Y+.382,d+.083)
    if(k>1&&j%4===0)a.box(x-b/2,Y+step*.5,.191,.135,step,.424,silver)
   }
  }
 }
 restaurant(a.at(5*b,0,0),6*b)
 a.box(w/2,6.05,.222,w,.154,.483,silver)
 a.box(w/2,h-.133,.261,w,.227,.61,0x958e85)
 for(let i=1;i<=4;i++)a.pole(i*w/4-.082,.529,6.146,h-.19,.061,silver,7)
}
export function riverCorner({f,rings,h,lv,wall}){
 const r=rings[0]
 entrance(f,r)
 for(let i=0;i<r.length;i++){
  const q=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length]))
  if(i===3+n){
   eastWall(q,h);continue
  }
  if(i>=3&&i<3+n){
   curvedWindow(q,h,i-3);continue
  }
  const width=q.width,N=Math.max(1,Math.round(width/2.885))
  if(i<=2){
   const g=q.hill(0,.06)+.2
   windows(q,0,g+.123,5.357,.041,width-.11,N*3,3,0x597079)
   for(let j=0;j<=N;j++)q.box((j/N-.5)*width,(g+5.47)*.5,.139,.225,5.47-g,.31,porcelain)
   for(let j=0;j<5;j++){
    const y=5.547+j*(h-5.747)/5
    q.box(0,y,.16,width+.069,.266,.339,porcelain)
    for(let k=0;k<N;k++)sash(q,((k+.5)/N-.5)*width,y+1.5,.031,width/N*.72,1.775,2,porcelain,glass)
   }
   q.box(0,h-.11,.224,width+.114,.294,.486,silver)
  }else if(width>1.19){
   ordinary(q,0,.17,h-.25,.029,width-.097,N,lv,wall)
   q.box(0,h-.043,.027,width-.06,.137,.099,0xafa899)
  }
 }
}
export function cornerTop(f,rings,h,wall){
 const r=rings[0],o=r[3+n],p=r[4+n]
 const [x,z]=f.inv(...o),a=Math.atan2(p[1]-o[1],p[0]-o[0]),q=f.at(x,0,z,a-f.a)
 lantern(q.at(-8.78,0,0),h)
 longshanPlinth(f.m,'cm4601',r,f.y,wall,o)
}
