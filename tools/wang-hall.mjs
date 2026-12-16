// The hall on the visitor route and the second timber front are deliberately
// different. The latter's court assignment is inferred. No source pixels used.
import {PI,sin,cos,tint,rand,mix,rect,stairs} from './architecture.mjs'
import {plinth,oval,scroll,stroke} from './ornaments.mjs'
import {boxLamp,lime} from './compound.mjs'
import {roof} from './traditional.mjs'
const plum=0x3b2927,sable=0x2a2321,walnut=0x57372a,ochre=0x85583d,plaster=0xf1e8d6,tile=0x62605a
function valve(f,w,h,wood,open,reed=false){
 const y=h*.568,a=w*.5-.055,top=h-.145,base=h*.411
 const d=top-base
 if(!f.hi){
  f.box(0,h*.5,0,w-.024,h,.061,wood)
  f.panel(0,(base+top)/2,.034,w-.081,top-base,0x362a25)
  return
 }
 f.box(0,h*.181,-.018,w-.028,h*.355,.042,tint(wood,.81))
 for(let k of [-1,1]){
  f.box(k*(w*.5-.025),h*.5,0,.055,h,.105,tint(wood,.93))
  f.box(k*(w*.5-.069),h*.178,.026,.018,h*.318,.024,tint(wood,1.27))
 }
 for(let v of [.038,.331,.414,.929,.972])f.box(0,h*v,0,w-.013,h*(v===.414?.067:.046),.096,wood)
 if(!open)f.panel(0,(base+top)*.5,-.014,w-.101,d,0x2e2a26,5)
 f.box(0,h*.368,-.003,w-.091,.048*h,.043,wood)
 const b=tint(wood,1.264),c=tint(wood,1.096)
 const band=(x,y,x2,y2,cl=c,th=.024)=>f.face([[x-th,y,.023],[x+th,y,.023],[x2+th,y2,.023],[x2-th,y2,.023]],cl)
 const across=(x,y,X,cl=b)=>f.panel((x+X)*.5,y,.025,X-x,.027,cl)
 for(let k of [-1,1])band(a*.604*k,base,a*.604*k,top,b,.015)
 band(0,base,0,top,wood,.016)
 for(let i=0;i<4;i++){
  const lo=base+i*d*.25,hi=lo+d*.25,v=(lo+hi)/2
  across(-a,lo,a);across(-a,v,a)
  for(let k of [-1,1]){
   band(-a*k,v,0,v+(hi-lo)*.417,c,.021)
   band(-a*k,v,0,v-(hi-lo)*.417,c,.021)
   band(-a*k,v,-a*k*.837,v+(hi-lo)*.24,b,.012)
  }
  if(reed){
   across(-a*.51,lo+.044,a*.51,b)
   across(-a*.51,hi-.044,a*.51,b)
  }
 }
 if(reed){
  // Incised stems and leaves, intentionally simplified.
  const p=f.at(0,h*.198,.024)
  for(let k of [-1,1]){
   let P=[[k*.041,-.22,.008],[k*.063,-.068,.012],[-.032*k,.082,.009],[k*.061,.24,.006]]
   stroke(p,P,b,.013,.006)
   for(let i=0;i<4;i++){
    const q=-.178+i*.113,s=i%2?-k:k
    p.face([[s*.01,q,.013],[s*.109,q+.028,.017],[s*.191,q+.122,.007],[s*.088,q+.054,.019]],tint(b,.884+rand(i+1)*.25))
   }
  }
  p.box(0,-.296,0,.157,.119,.025,tint(c,1.055))
 }
}
// A rotated leaf is pivoted on its fixed jamb. A partly folded pair meets
// edge-to-edge and casts real shadows into the opening.
function fold(g,x,y,w,h,angles,wood,reed=false){
 let u=x,v=-.016
 for(let turn of angles){
  const t=turn*PI/180
  const X=w*cos(t),Z=w*sin(t)
  valve(g.at(u+X*.5,y,v+Z*.5,t),w,h,wood,true,reed)
  u+=X;v+=Z
 }
}
function post(f,x,z,y,Y,c,d=.114){
 f.pole(x,z,y+.108,Y,d,c,9,1,d*.957)
 f.pole(x,z,y-.014,y+.254,d*1.279,0xbdbaae,9,1,d*1.19)
 if(f.hi)f.pole(x,z,y+.203,y+.254,d*1.316,0xd5c9b3,10,1,d*1.186)
}
function trim(f,w,h,a,b,c,y0,y1){
 // Lime wall with two clear window openings and a through-door.
 for(let s of [-1,1]){
  for(let [x,X]of [[a,b],[c,w*.5]])lime(f).block((x+X)*.5*s,-.135,X-x,.267,-.033,h,plaster)
  f.block((b+c)*s*.5,-.135,c-b,.269,-.033,y0,plaster)
  f.block((b+c)*s*.5,-.135,c-b,.269,y1,h,plaster)
  f.set()
  const v=b+.046,d=c-b-.092
  for(let u of [b+.029,c-.029])f.box(s*u,(y0+y1)*.5,-.13,.078,y1-y0,.183,plum)
  f.box(s*(b+c)*.5,y0,-.091,d+.071,.073,.189,walnut)
  // Dark reveal and two open multi-light casements behind each sill.
  for(let i=0;i<(d<2.2?3:4);i++){
   const n=d<2.2?3:4,L=d/n,hinge=(i===1?67:i===2?-34:0)*s
   let x=b+.046+L*(i+.5)
   const a=hinge*PI/180
   const g=f.at(s*x,y0+.038,-.156-Math.abs(sin(a))*.439*L,a)
   valve(g,L,y1-y0-.083,walnut,hinge!==0)
  }
 }
 f.set()
}
function storey(f,w,h,top,bay,secondary){
 // Vertical boards forming the closed lower part of the wooden upper storey.
 const c=secondary?0x544339:0x362d2a
 f.box(0,h+.553,-.097,w,1.115,.213,c)
 const U=h+1.112,Y=top-.291,H=Y-U
 for(let k of [h+.036,U,Y])f.box(0,k,.008,w,.133,.094,tint(c,.907))
 if(f.hi){
  const n=Math.floor(w/.188)
  for(let i=0;i<n;i++){
   const x=w*((i+.5)/n-.5)
   f.panel(x,h+.562,.019,w/n-.012,1.013,tint(c,.94+.142*rand(i*189+3)))
   f.panel(x+w/n*.5,h+.562,.024,.008,1.008,sable)
  }
 }
 for(let [x,X,n]of [[-w*.5,-bay,6],[-bay,bay,6],[bay,w*.5,6]]){
  const width=X-x,span=width/n
  f.panel((x+X)/2,(U+Y)/2,-.893,width,H,0x211d1d)
  for(let i=0;i<n;i++){
   const a=x+(i+.5)*span,close=(i===1||i===2||i===5)
   if(i%2===0)f.box(x+i*span,(U+Y)*.5,-.067,.073,H,.129,c)
   if(close)valve(f.at(a,U+.018,-.061),span,H-.072,tint(c,1.041),false)
   else if(i===3)fold(f,x+span*i+.084,U+.028,span-.035,H-.094,[-76],c)
  }
 }
 for(let k of [-1,1])f.box(bay*k,(h+top)*.5,.044,.141,top-h,.154,tint(c,.897))
 f.box(0,top-.169,-.139,w,.361,.337,c)
}
function shell(f,w,h,depth,c){
 f.block(0,-depth*.496,w,depth+.213,-.841,.012,0x8a7e6d,c,0,9)
 lime(f);f.block(0,-depth+.083,w,.248,-.072,h,plaster)
 f.set()
 for(let k of [-1,1])f.box(k*3.935,1.643,-1.837,1.918,3.271,.104,0x352f28)
 f.box(0,1.508,-depth+.216,1.471,3.021,.129,0x402d22)
 f.box(0,3.28,-depth*.499,w-.216,.165,depth-.251,0x504139)
 f.box(0,h*.751,-depth*.511,w-.157,h*.423,depth-.942,0x372f2b)
 for(let k of [-1,1]){
  lime(f).block(k*3.014,-depth*.551,.182,depth*.767,.0,h-.142,plaster)
  f.set()
 }
}
export function innerHall(s){
 const p=s.at(-6.573,.544,14.576)
 const h=7.003,w=12.353
 shell(p,w,h,8.838,0x736761)
 trim(p,w,3.391,1.827,2.016,4.586,1.151,3.274)
 storey(p,w,3.486,h,1.93,false)
 roof(p.at(0,h,-4.074),12.688,10.844,2.101,{tile,edge:0x686665,turn:.14,ornament:.357,end:plaster,under:plum,rib:.211})
 for(let k of [-1,1]){
  const x=k*1.869
  p.box(x,1.692,0,.181,3.475,.216,plum)
  fold(p,k*1.753,.124,.617,3.211,k===1?[-108,-76]:[-70,-99],plum)
  p.box(k*1.423,1.578,-.613,.061,3.18,.078,0x282424)
  p.box(k*.587,1.588,-.486,.068,3.162,.078,0x71675a)
  p.box(k*1.177,1.553,-.511,1.162,3.133,.009,0x292a28)
  p.box(k*1.332,1.057,-.501,.412,.787,.013,0x706754)
  p.box(k*1.01,1.657,-.507,.457,1.941,.019,0x3f3532)
  // Posts in the lower eave, in front of the door.
  for(let u of [1.949,5.233])post(p,u*k,1.059,-.119,4.328,0x39312f,.087)
  const g=p.at(1.949*k,0,1.059)
  g.box(0,1.736,.084,.147,2.713,.029,0x962924)
  for(let i of [-1,1])g.box(.071*i,1.736,.103,.008,2.713,.017,0xc28742)
  boxLamp(p,3.547*k,3.108,.637,1.095)
  if(p.hi)p.box(4.223*k,1.015,-.606,1.722,1.336,.033,0x68462f)
 }
 p.box(0,1.366,-.897,1.107,2.686,.059,0x1e2944)
 p.box(0,1.912,-.863,.552,.057,.015,0x9a8568)
 p.box(0,.035,.146,3.61,.151,.326,0x41372d)
 p.box(0,3.583,-.022,w,.356,.248,0x3d3230)
 p.box(0,3.529,.111,1.385,.303,.047,0xc39144)
 p.text('安庆近代史陈列',0,3.517,.143,1.227,.197,0xfee9b8)
 p.box(0,3.943,1.038,w,.546,.158,0x372c28)
 p.box(0,3.573,1.051,w,.091,.213,tint(walnut,.781))
 // Lower eave, visible through the hanging lamp in the video.
 const d=1.625,Y=4.461
 p.face([[-w/2,Y,d],[w/2,Y,d],[w/2,Y+.537,-.014],[-w/2,Y+.537,-.014]],tile,14,[[0,0],[58,0],[58,5.21],[0,5.21]])
 p.face([[-w/2,Y-.084,d],[w/2,Y-.084,d],[w/2,Y+.454,-.014],[-w/2,Y+.454,-.014]],sable)
 p.box(0,Y-.087,d-.035,w,.151,.123,0x706c68)
 p.box(0,Y-.221,1.233,w,.196,.193,walnut)
 if(p.hi)for(let i=0;i<58;i++){
  const x=(i-28.5)*w/58
  p.beam([x,Y+.087,1.415],[x,Y+.011,d+.048],.062,0x726f6a,6,1,.071,true)
  if(i%2===0)p.bar([x,Y-.156,d],[x,Y+.361,.012],.081,.117,plum)
 }
}

export function rearHall(s){
 const p=s.at(-6.573,.882,.219)
 const h=6.639,w=12.319
 shell(p,w,h,8.265,0x8d8171)
 trim(p,w,3.255,1.729,2.127,4.101,1.188,2.917)
 storey(p,w,3.223,h,1.823,true)
 roof(p.at(0,h,-3.54),12.661,10.764,2.014,{tile,edge:0x6c6967,turn:.136,end:plaster,ornament:.376,rib:.204})
 // Paired door jambs, high threshold, two outward-folded leaves.
 p.box(0,.179,-.046,3.676,.294,.197,walnut)
 p.box(0,3.251,.019,3.677,.158,.156,walnut)
 p.box(.021,.164,.062,.358,.181,.018,0xb19870)
 for(let k of [-1,1]){
  p.box(k*1.764,1.73,.011,.156,3.23,.172,walnut)
  p.box(k*1.664,1.714,-.187,.081,3.204,.296,tint(walnut,.772))
  p.box(k*1.78,.144,.022,.217,.28,.231,0xbfb5a5)
  p.bar([1.811*k,5.937,-.026],[1.811*k,6.148,1.715],.152,.19,plum)
  p.box(k*5.337,1.213,-.001,.744,2.399,.11,tint(walnut,.802))
  valve(p.at(k*5.33,.043,.128),.771,2.331,0x48332c,false)
 }
 // Hinge directions fixed to the street elevation in the photograph.
 fold(p,-1.664,.307,.734,2.853,[-84],0x66472f,true)
 fold(p,-.413,.307,.752,2.853,[134],0x68472f,true)
 fold(p,.562,.307,.753,2.853,[127],0x654632,true)
 valve(p.at(1.271,.311,.001,.063),.764,2.853,0x66472e,false,true)
 p.box(0,6.259,1.242,w,.137,.142,plum)
 if(p.hi){
  for(let j=0;j<47;j++){
   let u=(j-23)*w/47
   p.bar([u,6.438,1.822],[u,6.857,.011],.085,.094,walnut)
  }
  p.box(0,2.864,-2.636,1.012,.052,.19,0xeee7d3,0,6)
  p.box(-2.201,1.096,.04,.314,.123,.031,0xb59261)
 }
}
// The side walk and the transverse covered walk form a frame inside the first court.
export function crossWalk(s){
 const f=s.at(-6.573,.212,14.576)
 for(let k of [-1,1]){
  for(let u of [2.072,4.03]){
   post(f,k*u,5.611,0,3.691,0x3b2726,.101)
  }
  const x=k*2.583
  boxLamp(f,x,2.892,5.572,1.008)
  const g=f.at(x,2.862,5.574)
  if(f.hi)for(let i=0;i<6;i++){
   let a=i*PI/3+.202
   g.pole(.288*sin(a),.288*cos(a),-.841,.141,.012,i%2?0xb52328:0x9a2023,4,1,.018)
  }
 }
 f.box(0,3.531,5.611,10.501,.223,.214,sable)
 f.box(0,3.758,6.282,10.411,.121,1.382,0x402d27)
 f.box(0,3.843,6.837,10.429,.191,.189,plum)
 const p=(u,t)=>[u,3.782+.317*t,5.443+t*1.542]
 f.face([p(-5.262,0),p(5.262,0),p(5.262,1),p(-5.262,1)],0x605f5f,14,[[0,0],[48,0],[48,7.3],[0,7.3]])
 f.box(0,3.786,5.431,10.629,.114,.097,0x444342)
 if(f.hi)for(let j=0;j<36;j++){
  const u=(j-17.5)*.289
  f.bar([u,3.642,5.442],[u,3.923,6.951],.089,.109,0x4e332a)
 }
 for(let k of [-1,1]){
  let g=f.at(k*4.731,0,3.306)
  post(g,0,0,.086,3.398,plum,.078)
  g.box(0,3.35,0,.124,.116,5.626,0x30231e)
  if(k>0){
   const box=f.at(k*5.938,0,5.204,PI/2)
   box.box(0,1.431,0,.624,.776,.148,0x776b5f)
   box.panel(0,1.444,.081,.537,.662,0xaca196)
   box.panel(0,1.626,.086,.398,.146,0x93292c)
  }
 }
}
