import {PI,TAU,step,tint,rand,mix,cos,sin,rect,stairs,lattice,lantern,railing} from './architecture.mjs'
import {plinth,oval,stroke,scroll} from './ornaments.mjs'
import {roof,horseHead} from './traditional.mjs'
import {silk,stand} from './zhao-hall.mjs'
import {boxLamp,tiledWall,lime,stoneDrum,timberWing} from './compound.mjs'
import {firedWall} from './zhao-gate.mjs'
const tile=0x565655,wood=0x503128,ash=0x8d877a,white=0xe9e0ce
function bush(g,seed,colour=0x59662a){
 g.lathe(0,0,[[0,.222],[.023,.25],[.063,.245],[.097,.211],[.261,.272],[.313,.334],[.346,.338],[.366,.269]],0x71522f,12)
 g.pole(0,0,.281,.323,.294,0x45352a,10)
 if(!g.hi)return
 g.pole(0,0,.292,.957,.033,wood,6,1,.025)
 const rnd=()=>rand(seed+=237)
 for(let j=0;j<8;j++){
  const a=j*2.401,s=(.416+.142*rnd())*(1-j*.049),h=.987+.437*rnd()+.026*j
  let G=g.at(-s*sin(a),h,s*cos(a),a)
  g.beam([0,.749+j*.021,0],[-s*sin(a),h,s*cos(a)],.019,0x53462d,4,1,.006)
  const count=18
  for(let i=0;i<count;i++){
   let b=i*2.4,H=G.at(0,.015*i-.146,0,b)
   let m=.211+.09*rnd(),y=rnd()*.139,t=.045+.052*rnd()
   const c=tint(colour,.884+.717*rnd()+i*.014)
   H.face([[0,0,0],[-.057,y,m*.46],[0,y-t,m],[.019,y+.008,m*.495]],c)
   H.face([[0,0,0],[.025,y+.024,m*.56],[0,y-t,m],[.062,y-.001,m*.439]],tint(c,.853))
  }
 }
}
function seat(g,s){
 // Square wood slats wrap a smaller depressed bed.
 g.box(0,.083,0,1.568,.194,1.568,0x716858)
 g.tree(0,0,.13,s,2,.78,.964)
 if(!g.med)return
 for(let i=0;i<4;i++){
  const p=g.at(0,0,0,PI*.5*i)
  for(let j of [-.709,.711])p.box(j,.227,.836,.065,.447,.069,0x4e4236)
  for(let j=0;j<5;j++){
   const l=.778+j*.087
   p.box(-.04,.466,l,l*2,.061,.079,tint(0x8b6442,.89+.209*rand(i*13+j*31)))
  }
  if(g.hi)for(let k=0;k<71;k++){
   let x=rand(k*697+i*43)*1.418-.711
   p.face([[x-.022,.178,.691],[x,.359,.633],[x+rand(k*45)*.204-.102,.303+rand(k*31)*.148,.797],[x+.023,.213,.677]],tint(0x45522d,.762+rand(k*31)*.541))
  }
 }
}
export function forecourt(f){
 // Western garden and southern approach in coordinates of the old two-axis footprint.
 // Continuous graded granite from the two entrances to Tiantaili; no floating hardscape slab.
 const U=[-21.548,-18,-15,-12,-8,-5,-1,1,6,10.7,14,19,22,25,31,37,45.2]
 const V=[39,41.05,42.08,44.336,46,49,52,55,57,59,60,62,64]
 const level=(x,z)=>Math.max(mix(.029,-.142,Math.min(1,Math.max(0,(x-20)*.214)))-Math.max(0,z-42)*.049,f.hill(x,z)+.101)
 const end=x=>59.58+.098*x
 const P=(x,z)=>[x,level(x,z),Math.min(z,end(x))]
 for(let i=1;i<U.length;i++)for(let j=1;j<V.length;j++){
  let x=U[i-1],X=U[i],z=V[j-1],Z=V[j]
  if(z>end(X))continue
  f.face([P(x,z),P(X,z),P(X,Z),P(x,Z)],0xa29e98,9)
 }
 if(f.med){
  for(let u of [1.267,20.29]){
   const z=41.177
   poleLight(f.at(u,level(u,z)-.022,z))
  }
  parkingMarker(f.at(5.772,level(5.772,46.119),46.119,.093))
  let b=f.at(21.613,-.044,41.367)
  b.set(7,4)
  b.block(0,0,3.755,1.104,-.376,.486,0x928372,0x51463c,0,10)
  b.set()
  for(let k of [-1,1])b.box(0,.492,.519*k,3.796,.085,.115,0xa79887)
  for(let j=0;j<16;j++){
   let x=(j-7.5)*.205
   oval(b,x,.544,.017,.326,.134+rand(57*j)*.148,.391,tint(0x606d3d,.771+.344*rand(j*133)),5)
  }
 }
 // Entrance apron and three residual white parking-line stubs visible on the western edge.
 for(let s of [-1,1]){
  let x=10.711+s*3.19
  for(let z=41;z<48;z++){
   if(s===1)continue
   f.face([[x,level(x,z)+.018,z],[x+.104,level(x+.104,z)+.018,z],[x+.104,level(x+.104,z+1)+.018,z+1],[x,level(x,z+1)+.018,z+1]],0xdeddd2)
  }
 }
 if(f.med)for(let x of [2.664,5.248]){
  for(let i=0;i<8;i++){
   let z=41.3+i*.82
   f.bar([x,level(x,z)+.018,z],[x,level(x,z+.713)+.018,z+.713],.091,.012,0xd9d4c5)
  }
  f.bar([x,level(x,48)+.014,48],[x+2.588,level(x+2.588,48)+.013,48],.112,.013,0xe8e2d6)
 }
 for(let u of [-18.6,-11.83,-3.816,2.421,18.332,23.59]){
  let z=55.7+u*.108,y=level(u,z)
  let g=f.at(u,y,z,.098)
  g.block(0,0,3.8,2.883,-.413,.255,0x746e60,0x57432d)
  for(let k of [-1,1]){
   g.box(k*1.886,.228,0,.298,.181,3.06,0x998f80)
   g.box(0,.228,k*1.437,3.839,.182,.292,0x998f80)
  }
  g.tree(0,0,.197,6.981+rand(Math.round(71*u))*2.895,2,.98,.875)
 }
 // The older oblique view puts the well almost on the dividing wall axis, in front of it.
 const g=f.at(.488,level(.488,46.006),46.006)
 g.block(0,0,3.694,3.553,-.555,.211,0x8f877b,0xaca79c,0,9)
 g.lathe(0,0,[[.21,.913],[.34,.948],[.381,.824],[.829,.801],[.875,.917],[.936,.922],[.985,.896],[.985,.598],[.264,.569]],0x82796c,8)
 g.pole(0,0,.21,.256,.596,0x1c1d1b,10)
 for(let i=0;i<4;i++){
  let p=g.radial(i*PI*.5,1.547,.201)
  railing(p,3.129,0,{pillar:.093,h:.821,dense:true,c:0x423a31,span:1.671})
 }
}
export function lindens(f){
 for(let k of [-1,1]){
  f.tree(k*4.486,1.253,-.391,5.117,3,.521,.748)
  if(f.med)bush(f.at(k*3.117,-.392,1.733),k<0?3119:4897,0x7b8d43)
  seat(f.at(k*5.414,-.404,5.174),6.8+.312*k)
  for(let z of [1.72,8.473]){
   let q=f.at(k*7.1,-.349,z)
   if(f.med)bush(q,1437+Math.round(k*72+z*13))
  }
 }
}
export function corridor(f,width,d,h,open=true,roofColor=tile){
 const c=0x6a392c
 let r=f.at(0,0,0)
 r.block(0,0,width,d,-.776,.144,0x7d7467,0xa59782,0,9)
 if(!open){lime(r);r.block(0,-d*.5+.085,width,.23,0,h+.736,white);r.set()}
 let n=Math.ceil(width/3.49)
 for(let k=0;k<=n;k++){
  let u=width*(k/n-.5)
  stand(r.at(u,.133,d*.436),h-.219,c,.094)
  if(k%2===1&&f.med)for(let s of [-1,1])r.bar([u,h-.684,d*.436],[u+s*.493,h-.362,d*.436],.108,.108,c)
 }
 r.box(0,h-.234,d*.443,width,.271,.206,wood)
 r.box(0,h-.09,d*.543,width,.182,.203,wood)
 let a=-d*.51,b=d*.649
 for(let j=0;j<2;j++){
  let k=mix(a,b,j*.5),K=mix(a,b,(j+1)*.5)
  let H=[h+.837,h+.28,h-.027]
  let p=[[-width*.5,H[j],k],[width*.5,H[j],k],[width*.5,H[j+1],K],[-width*.5,H[j+1],K]]
  r.face(p,roofColor,3,[[0,j*d*.58],[width,j*d*.58],[width,(j+1)*d*.58],[0,(j+1)*d*.58]])
  if(f.med)r.face(p.map(v=>[v[0],v[1]-.173,v[2]]),wood)
 }
 r.box(0,h-.112,b,width,.181,.088,roofColor)
 if(f.hi)for(let j=0;j<Math.ceil(width/.246);j++){
  let x=-width*.5+j*.246
  r.beam([x,h-.137,b+.012],[x,h-.033,d*.432],.053,wood,5)
 }
}
export function screen(f,x,w,h,s){
 const g=f.at(x,0,0,-s*PI*.5)
 const d=f.hi?.027:.035
 g.set(7,4)
 g.block(0,0,w,.214,-.379,1.05,ash,ash,0,10)
 g.set()
 g.box(0,1.059,.024,w,.112,.259,wood)
 let n=Math.ceil(w/3.23)
 for(let j=0;j<n;j++){
  const a=w*((j+.5)/n-.5)
  g.box(a,1.82,.066,w/n-.07,1.498,.113,0x352923)
  lattice(g,a,1.895,.14,w/n-.078,1.57,0x623929,0x302421,4)
 }
 g.box(0,h-.354,-.053,w,2*h-5.951,.367,wood)
}


// Two low-profile light standards and the triple strings of red lamps
// visible outside both corners of the walled forecourt in the newer view.
function poleLight(g){
 const metal=0x504c48
 g.pole(0,0,0,4.818,.083,metal,9,1,.059)
 g.pole(0,0,.061,.62,.123,metal,9)
 for(let s of [-1,1]){
  let b=g.at(.507*s,4.678,0,.043*s)
  b.box(0,.079,-.022,.853,.082,.346,0x676865)
  b.box(0,.013,-.015,.686,.066,.232,0xe8e0cc,0,8)
  b.box(-.383*s,.107,.041,.314,.075,.096,0xa9a49d)
  if(!g.med)continue
  b.bar([-.484*s,-.523,0],[.14*s,.037,0],.046,.043,metal)
  b.bar([-.49*s,-.059,0],[.429*s,.137,0],.041,.048,metal)
  b.bar([-.448*s,-.075,0],[.287*s,-.075,0],.038,.047,metal)
  if(g.hi){
   b.pole(-.029,0,-2.009,-.04,.011,0x914220,5)
   for(let j=0;j<3;j++){
    let d=-.873-.357*j
    b.lathe(0,0,[[d-.159,.046],[d-.124,.16],[d-.06,.208],[d+.044,.219],[d+.137,.149],[d+.161,.056]],0xbc291b,12,6)
    b.pole(0,0,d-.175,d-.152,.074,0xcd9b3d,6)
   }
   b.pole(0,0,-1.993,-1.742,.036,0xb93224,6)
  }
 }
}
// Discreet movable signs. These are generic street furniture, not POI records.
function parkingMarker(g){
 const steel=0x9d9b93
 for(let k of [-1,1]){
  for(let j of [-1,1])g.bar([k*.213,.02,.27*j],[k*.213,.732,0],.035,.028,steel)
  g.box(0,.055,k*.222,.398,.058,.06,steel)
 }
 g.box(0,.709,0,.473,.066,.071,steel)
 const p=(x,y,d)=>[x,y,.292-.368*y+d]
 const panel=(x,y,w,h,z,c)=>g.face([p(x-w/2,y-h/2,z),p(x+w/2,y-h/2,z),p(x+w/2,y+h/2,z),p(x-w/2,y+h/2,z)],c)
 panel(0,.409,.391,.545,.003,0xf6f4e2);panel(0,.419,.352,.502,.013,0x177299)
 panel(-.034,.463,.044,.182,.021,0xe9e7db)
 panel(.01,.54,.095,.027,.022,0xe9e7db);panel(.009,.45,.092,.029,.022,0xe9e7db)
 panel(.05,.499,.035,.089,.022,0xe9e7db);panel(0,.256,.262,.022,.022,0xe9e7db)
}
