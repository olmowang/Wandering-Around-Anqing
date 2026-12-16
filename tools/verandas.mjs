import {PI,TAU,abs,ceil,sin,cos,tint,mix,lattice,quadUV,lantern,rand} from './architecture.mjs'
import {oval,stroke} from './ornaments.mjs'
const beam=0x4b2c22,mid=0x643427,pale=0xded3c4
// Curved mono-pitch tiled roof with raised gable ends. Width along the façade.
export function canopy(f,w,depth,rise,opts={}){
 let {tile=0x41464c,timber=beam,turn=.21,drip=.164,hip=0,caps=true,thick=.142,light=0}=opts
 const layers=f.hi?4:f.med?3:1,n=f.hi?12:f.med?8:4,l=Math.hypot(depth,rise),ribs=ceil(w/drip)
 const pt=(k,t)=>[k*(.5*w-hip*t),turn*Math.pow(abs(k),7)*(1-t*.71)+rise*t*(.42+.58*t),depth-t*(depth+.038)]
 const low=([x,y,z])=>[x,y-thick,z]
 for(let j=0;j<n;j++){
  let k=j*2/n-1,K=k+2/n,a=pt(k,0),b=pt(K,0)
  f.face([low(a),low(b),b,a],tint(tile,.74),light||1)
  if(f.med)f.bar(low(a),low(b),.142,.087,timber,light||1)
  for(let i=0;i<layers;i++){
   const u=i/layers,U=(i+1)/layers
   let p=[pt(k,u),pt(K,u),pt(K,U),pt(k,U)]
   f.face(p,tile,14,p.map(([x,y,z])=>[(x/w+.5)*ribs,(depth-z)/depth*l*4]))
   f.face(p.map(low).reverse(),timber)
   if(!j||j===n-1){
    let a=p[j?1:0],b=p[j?2:3]
    f.face([a,b,low(b),low(a)],tint(tile,.87))
    f.beam(a,b,.068,tile,6)
   }
  }
 }
 if(!f.hi)return
 for(let j=0;j<=ribs;j++){
  const k=j*2/ribs-1,[x,y,z]=pt(k,0)
  f.beam([x,y+.008,z+.052],[x,y+.048,z-.224],.052,tint(tile,j%3?1.12:1.01),6,1,.054,true)
  if(caps&&j<ribs){
   const X=x+w*.5/ribs
   f.face([[X-.062,y-.026,z+.016],[X,y-.127,z+.039],[X+.062,y-.026,z+.016]],tint(tile,1.24))
  }
 }
 if(turn>.213)for(const s of [-1,1]){
  let [x,y,z]=pt(s,0)
  stroke(f,[[x,y-.01,z-.087],[x+s*.063,y+.094,z+.068],[x+s*.109,y+.215,z+.117],[x+s*.134,y+.343,z+.103]],tile,.081,.033,6)
 }
}
function lampLine(f,u,y,z){
 f.pole(u,z,y-1.595,y,.013,0x423527,4)
 for(let j=0;j<3;j++){
  const a=y-j*.435-.338
  f.lathe(u,z,[[a-.204,.118],[a-.156,.163],[a+.14,.163],[a+.187,.118]],0xbd2b23,9,6)
  if(f.hi){
   for(let s of [-1,1])f.pole(u,z,a+s*.144-.013,a+s*.144+.011,.166,0xe9aa51,8,6)
   f.pole(u,z,a-.315,a-.195,.042,0x8c3922,6)
  }
 }
}
function brace(f,x,y,depth,timber){
 f.box(x,y-.072,depth/2,.159,.199,depth,timber)
 f.box(x,y-.197,.224,.229,.34,.32,tint(timber,1.2))
 f.bar([x,y-.664,.072],[x,y-.105,depth*.764],.116,.142,timber)
 if(f.hi){
  f.box(x,y-.286,depth*.311,.191,.082,depth*.56,tint(timber,1.35))
  f.box(x,y-.398,.2,.22,.083,.29,timber)
  f.box(x,y-.546,.126,.26,.083,.186,tint(timber,1.1))
 }
}
function cabinet(f,u,low,z,w,h,wood,glass,d=4,leaf=false){
 f.box(u,low+h*.5,z,w,h,.084,wood)
 if(!f.med)return
 for(let j=0;j<d;j++){
  let x=u+w*((j+.5)/d-.5),Y=low+h*.49,v=w/d
  f.panel(x,Y,z+.047,v-.062,h-.151,tint(glass,.639+rand(j+Math.round(f.z*11))*.55),5)
  if(!f.hi)continue
  f.box(x-v*.5+.011,Y,z+.076,.059,h,.073,tint(wood,1.096))
  const bar=(x1,y1,x2,y2,c=wood)=>f.beam([x+x1,Y+y1,z+.086],[x+x2,Y+y2,z+.086],.023,c,4)
  if(leaf){
   for(let s of [-1,1]){
    const m=h*.37*s
    f.box(x,Y+m,z+.085,v-.069,.041,.046,wood)
    f.box(x+s*v*.258,Y,z+.082,.025,h*.741,.039,wood)
    const y=h*.245*s
    bar(-.444*v,y,0,y+.114*s);bar(0,y+.114*s,.444*v,y)
    bar(-.263*v,y-.085*s,0,y-.195*s);bar(0,y-.195*s,.263*v,y-.085*s)
   }
  }else{
   f.box(x,Y+h*.255,z+.085,v,.045,.044,tint(wood,1.08))
   for(let s of [-1,1])f.box(x+v*.162*s,Y,z+.082,.027,h-.166,.044,wood)
  }
 }
 f.box(u,low-.031,z+.057,w+.293,.098,.274,tint(wood,1.097))
 f.box(u,low+h+.043,z+.026,w+.172,.091,.152,tint(wood,1.092))
}
export function shopWing(f,w,eave,woodSide,first){
 let timber=woodSide?0x63372a:0x412927,tile=woodSide?0x8c5949:0x424951
 let n=woodSide?(first?4:3):(first?4:2)
 const d=w/n
 const middle=first?3.24:3.111,canopies=[middle,(eave+middle)*.5,eave-.09]
 f.set(9,woodSide?143:170)
 f.box(0,.023,.371,w,.216,.955,0x82776c)
 f.box(0,.255,.053,w,.454,.206,0x817874)
 if(woodSide){
  f.box(0,(middle+eave)/2,.182,w+.054,eave-middle+.097,.418,0x572c21)
  f.box(0,middle-.274,.185,w,.523,.464,0x5a3228)
  f.box(0,1.389,.037,w,2.848,.132,0xdfd7c7)
 }else{
  f.box(0,middle/2+.17,.115,w,middle-.072,.235,0x623932)
  for(let s of [-1,1])f.box(s*(w/2-.278),eave/2,.072,.556,eave,.269,0xf6f2eb)
 }
 const upper=woodSide?.42:.04
 for(let j=0;j<n;j++){
  const u=d*((j+.5)-n/2),bay=f.at(u,0,0)
  if(f.med){
   let v=d-.601
   if(j===1||!first){
    cabinet(bay,0,.214,.254,v,2.193,timber,0x252125,4,false)
    bay.box(0,2.638,.278,v+.163,.347,.143,timber)
    for(let s of [-1,1])bay.box(s*v*.486,1.399,.363,.135,2.593,.238,timber)
   }else{
    const glass=woodSide?0x705243:0x423129
    bay.box(0,1.452,.237,v+.181,2.109,.045,0x40261f)
    bay.panel(0,1.428,.271,v-.068,1.873,glass,5)
    if(f.hi){
     for(const s of [-1,1])bay.box(s*v*.272,1.452,.297,.052,1.87,.064,timber)
     bay.box(0,.475,.313,v+.2,.145,.3,0xc8c2ba)
     bay.box(0,2.17,.282,v,.049,.077,beam)
    }
   }
   bay.box(0,2.784,.329,d-.122,.611,.145,woodSide?0x5d3426:0x762920)
   bay.box(0,3.057,.409,d-.109,.038,.061,tint(timber,1.4))
   if(f.hi){
    // Downlights fitted to the lower eave and the row of small lamps
    // on the upper timber cornice, visible from Longshan Road.
    for(let r=0;r<5;r++){
     let u=(r-2)*v*.226
     bay.pole(u,1.185,2.912,3.097,.048,0x554b39,7)
     bay.pole(u,1.185,2.863,2.922,.061,0xfff8db,7,7)
    }
    for(let r=0;r<3;r++)bay.box((r-1)*d*.27,eave-.346,upper+.727,.159,.067,.124,0xf3ddab,0,7)
    if(j!==1||!first){
     bay.box(0,.868,.356,v-.151,.558,.069,woodSide?0x64382a:0x562925)
     for(let r of [-1,1])bay.box(r*.139,1.274,.398,.033,.441,.095,0xb99d62)
    }
   }
   if(!woodSide&&first&&j===1)bay.text('五条人糖水铺',0,2.764,.407,2.346,.399,0xffe4c1,0,{neon:true})

  }
  for(let k=0;k<2;k++){
   let lo=canopies[k],hi=canopies[k+1],hh=hi-lo
   let y=lo+hh*.242,glaze=hh*.637
   if(woodSide){
    bay.box(0,lo+.297,upper,d,.55,.117,tint(timber,1.24))
    cabinet(bay,0,y,upper+.051,d-.14,glaze,0x583125,0x88a4ac,Math.round(d/.596),true)
    if(f.hi){
     for(let s of [-1,1])bay.box(s*(d*.5-.114),lo+hh*.517,upper+.098,.102,hh-.055,.125,timber)
     bay.box(0,hi-.15,upper+.13,d,.142,.193,tint(timber,1.22))
    }
   }else{
    let width=d*(k===1?.542:.715)
    if(first&&j===1&&k===1)width=d*.388
    bay.box(0,y+glaze*.495,.031,width+.164,glaze+.137,.101,0xe4dfd6)
    cabinet(bay,0,y,.1,width,glaze,0x412b24,0x474442,4,false)
   }
  }
 }
 for(let j=0;j<=n;j++){
  const x=d*(j-n/2)
  if(woodSide||j>0&&j<n){
   f.box(x,middle*.45,.264,.229,middle+.31,.289,timber)
   if(f.hi)f.box(x,.278,.289,.317,.459,.364,0x877467)
  }
  if(!f.med)continue
  for(let y of canopies){
   if(y===canopies[1]&&!woodSide&&j>0&&j<n)continue
   brace(f.at(0,0,y===middle?0:upper),x,y-.192,y===middle?1.064:.752,timber)
  }
 }
 for(let k=0;k<3;k++){
  let y=canopies[k],d=k===0?1.416:k===1?.816:1.082
  if(!woodSide&&k===1)continue
  canopy(f.at(0,y,k===0?0:upper),w+.134,d,k===2?.427:.485,{tile,turn:woodSide?.055:k===2?.551:.341,timber,drip:woodSide?.151:.17})
 }
 if(!woodSide&&first){
  for(let s of [-1,1]){
   let g=f.at(s*w*.335,0,0)
   if(f.med){
    g.box(0,eave-.706,.251,w*.27,1.36,.481,0xf2eee7)
    cabinet(g,0,eave-1.37,.495,w*.181,1.148,0x432723,0x5b5651,4)
   }
   canopy(g.at(0,canopies[1]+.138,.015),w*.31,1.07,.566,{tile,turn:.397})
   canopy(g.at(0,eave+.228,.018),w*.332,1.316,.679,{tile,turn:.537})
  }
 }
 if(f.med)for(let s of [-1,1]){
  lampLine(f,s*(w/2-.418),middle+.028,1.241)
  if(!woodSide)lampLine(f,s*(w/2-.469),eave-.11,1.017)
 }
}
export function westFacades(f){
 // Bearing relative to the first surveyed centreline segment. The four ordinary
 // shells are retained behind their dedicated shop elevations.
 shopWing(f.at(-8.112,30.716-f.y,-17.249,-PI/2),15.487,9.285,true,true)
 shopWing(f.at(-7.659,32.003-f.y,-29.949,-PI/2),9.49,8.543,true,false)
 shopWing(f.at(8.562,30.716-f.y,-17.602,PI/2),14.187,8.441,false,true)
 shopWing(f.at(7.821,32.003-f.y,-29.2,PI/2),8.36,8.067,false,false)
}
