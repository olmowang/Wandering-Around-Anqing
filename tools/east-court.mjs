// Huxin South Road / Yanjiang East Road. Dimensions from roof outlines on two
// dates and the view from the sixth gallery, 2019. No independent site name assumed.
import {Frame,PI,H,rand,tint,cos,sin,quadUV} from './architecture.mjs'
const chalk=0xd5d4cb,edge=0xb7b8b2,soot=0x62686a,lintel=0xa7aaab
function glazing(f,x,y,L,h,n=4){
 f.box(x,y,.039,L+.144,h+.16,.125,soot)
 f.box(x,y,.121,L,h,.075,0x34444e,0,5)
 f.box(x,y-.5*h-.112,.152,L+.26,.109,.372,edge)
 f.box(x,y+.5*h+.082,.122,L+.205,.103,.235,lintel)
 for(let j=1;j<n;j++)f.box(x+L*(j/n-.5),y,.186,.049,h,.07,soot)
 f.box(x,y+.239*h,.181,L,.054,.066,soot)
}
function hall(f,L,D,h,green){
 const W=D/2,face=green?0xc0c3b8:0xc8c7c0,cover=green?0x94bba9:0xd8d8d1
 const g=h-(green?1.41:1.56)
 f.box(0,(g-1.094)*.5,0,L,g+1.094,D,face,0,1,false,soot)
 for(let s of [-1,1]){
  const p=f.at(0,0,W*s,s<0?PI:0)
  p.box(0,.568,.031,L,1.32,.18,0x9a9990)
  p.box(0,g-.136,.029,L,.269,.372,0x858e8b)
  p.box(0,g-.448,.043,L,.117,.262,0xc5c6bc)
  const n=green?7:4
  for(let i=0;i<n;i++){
   const x=L*((i+.5)/n-.5)
   glazing(p,x,g-(green?2.12:2.392),L/n*(green?.625:.719),green?1.823:2.387,green?4:6)
   if(green){
    p.box(x,1.523,.074,L/n-.146,2.514,.168,0xd2c9a6)
    p.box(x,3.011,.167,L/n-.048,.229,.387,soot)
   }
  }
  for(let j=0;j<=n;j++)p.box((j/n-.5)*L,g*.487,.056,.141,g,.224,0xa0a5a2)
  const side=f.at(L*.5*s,0,0,-s*PI/2)
  side.face([[-W,g,0],[W,g,0],[0,h,0]],face)
  for(let j=-2;j<=2;j++)glazing(side,j*D*.167,g-2.135,D*.094,1.471,3)
  side.box(0,1.732,.055,4.639,3.69,.198,0x657077)
  side.box(0,3.563,.453,5.372,.126,1.007,soot)
  const y=g-.042,dx=L/2+.385,dz=W+.469
  const pos=(u,v)=>[dx*u,y+(h-y)*v,(1-v)*s*dz]
  let ps=[pos(-1,0),pos(1,0),pos(1,1),pos(-1,1)]
  if(s<0)ps.reverse()
  f.face(ps,cover,4,quadUV(L,D*.5))
  f.box(0,g-.096,dz*s,L+.782,.24,.183,green?0x818e82:0x9d9d97)
  for(let i of [-1,1])f.bar(pos(i,1),pos(i,0),.156,.197,0xa1a79f)
  for(let j=1;j<8;j++){
   const k=-1+j*.25
   f.bar(pos(k,0),pos(k,1),.082,.079,tint(cover,.785))
  }
 }
 f.box(0,h+.052,0,L+.824,.144,.421,tint(cover,1.106))
}
export function adjacentHalls(mesh,kind,rect,g,h,id,style){
 const [x,z,w,d,a]=rect,n=+kind.slice(-2)
 // Long axis is north-south. White roof has nearly the same width and length.
 const f=new Frame({mesh,lod:2},x,g,z,a+(n===72?PI/2:0))
 f.set(6,style,id)
 if(n===71||n===72)hall(f,n===71?w:d,n===71?d:w,h,n===71)
}
export function terrace(mesh){
 const root=new Frame({mesh,lod:1}),blue=0x677b7e,stone=0xb0aa9c
 // The exposed grids have low rims. They are not pickable building volumes.
 for(const [x,z,a,b,i,n]of [[-895.6,2826,13.1,18,3,4],[-862.3,2824,34.6,16.5,10,4],[-880.8,2857,45.32,23.6,13,6],[-847,2855,10.21,18.36,3,4]]){
  const y=H(x,z)+1.73
  const f=root.at(x,y,z,.018)
  f.box(0,-1.98,0,a,3.984,b,0x9d9785,0,1,false,blue)
  for(let k=0;k<=i;k++)f.box((k/i-.5)*a,.22,0,k===0||k===i?.46:.253,.612,b+.514,stone)
  for(let k=0;k<=n;k++)f.box(0,.232,(k/n-.5)*b,a+.519,.603,k===0||k===n?.522:.24,0xbcb4a5)
  for(let k of [-1,1])f.box(0,.711,k*b*.5,a+.551,.267,.61,0xaca797)
 }
 // Courtyard paths with planting strips, terrain-following curbs and a low wall.
 const strip=(x,z,X,Z,w,level,c,h=.242)=>{
  const length=Math.hypot(X-x,Z-z),n=Math.ceil(length/4.5)
  const p=k=>[x+(X-x)*k/n,z+(Z-z)*k/n]
  let A=[x,H(x,z)+level-h*.5,z]
  for(let j=1;j<=n;j++){
   const [a,b]=p(j),B=[a,H(a,b)+level-h*.5,b]
   root.bar(A,B,w,h,c,9);A=B
  }
 }
 strip(-897,2873,-898,2946,7,.107,0xb0907c)
 strip(-904.6,2918,-876.7,2918,3.66,.135,0xbaac95)
 strip(-900.9,2932,-880,2932,2.24,.143,0xb2a58d)
 strip(-876,2871,-877,2956,5.387,.118,0x9b9b95)
 strip(-897,2871,-835,2871,3.1,.114,0xa59f95)
 // The two shuttered shops open directly onto the pavement. Return the
 // yard wall to the side of the first shutter and leave the shop apron free.
 for(const [x,z,X,Z] of [[-909.11,2812,-910.61,2949],[-882,2961,-873,2959],[-864,2956,-842.13,2953.697],[-842.13,2953.697,-842.51,2945.53],[-814.37,2950.776,-807,2950],[-837,2810,-832,2925]]){
  const n=Math.round(Math.hypot(X-x,Z-z)/5.24)
  strip(x,z,X,Z,.298,1.795,0xd6cfc0,2.127)
  strip(x,z,X,Z,.415,1.896,0x8a8476,.147)
  for(let i=0;i<=n;i++){
   let q=x+(X-x)*i/n,r=z+(Z-z)*i/n
   root.box(q,H(q,r)+.935,r,.436,2.211,.437,0xb7aea1)
  }
 }
}

// The lane-facing ends have two recessed window strips and broad opaque panels.
// Long elevations retain the residential shader and street-distance balconies.
export function redEnd(mesh,l,v,base,h,levels,colour,id,seed){
 const L=Math.hypot(v[0]-l[0],v[1]-l[1]),r=seed*71
 const g=new Frame({mesh,lod:2},(v[0]+l[0])*.5,base,(v[1]+l[1])*.5,Math.atan2(v[1]-l[1],v[0]-l[0]))
 g.set(4,seed,id)
 const brick=tint(colour,.934),plinth=tint(colour,.667),salmon=tint(colour,1.174)
 g.box(0,h-.452,.079,L+.225,.325,.472,plinth)
 g.box(0,h-.13,.087,L+.376,.306,.56,salmon)
 g.box(0,h-1.92,.037,L-.89,3.24,.259,salmon)
 g.box(0,h-3.802,.194,L+.31,.231,.512,plinth)
 g.box(0,h-3.637,.194,L+.59,.097,.688,salmon)
 g.box(0,1.362,.058,L,3.63,.198,0x887c72)
 g.box(0,2.983,.193,L+.075,.267,.47,0xaca094)
 for(let s of [-1,1]){
  const x=s*L*.263
  g.box(x,h*.469,.092,2.527,h*.936,.235,tint(brick,.736))
  g.box(s*(L*.5-.338),h*.481,.106,.595,h*.953,.37,brick)
  g.box(x-s*1.122,h*.459,.179,.404,h*.919,.469,plinth)
  g.box(x+s*1.188,h*.469,.196,.287,h*.938,.432,tint(colour,1.079))
  g.box(x,h-1.922,.256,.866,1.523,.164,0x515153)
  g.box(x,h-1.955,.362,.051,1.51,.05,0x8e8681)
  g.box(x,h+.256,-.53,1.372,.834,1.679,salmon,0,1,true,0x928a80)
  if(s>0)g.box(x,h+1.351,-.53,.882,1.606,1.061,brick)
  for(let j=0;j<levels-1;j++){
   let y=h/levels*(j+.528)
   g.box(x,y,.231,1.758,1.965,.091,0x494547)
   g.box(x,y+.14,.302,1.578,1.509,.132,0x3c464f,0,5)
   g.box(x+.042,y+.143,.392,.067,1.52,.091,0x676163)
   g.box(x,y-1.03,.277,1.918,.247,.55,j%5?0xa48676:0xc18d71)
   if(rand(r+j*591+s)>.333){
    const t=x-s*1.857
    g.box(t,y-.581,.235,.923,.642,.513,tint(0xafa8a0,.86+rand(j+r)*.14))
    g.box(t,y-.604,.512,.797,.457,.083,0x726962)
   }
  }
 }
}
export function whiteCorner(mesh,rings,h0,ground,height,id,seed){
 const f=new Frame({mesh,lod:2},0,ground,0).set(3,seed,id)
 const poly=rings[0],finish=0xe7e4da,roof=0x86827c
 f.prism(poly,h0-ground,height-.326,finish,roof)
 for(let j=0;j<poly.length;j++){
  const a=poly[j],b=poly[(j+1)%poly.length],g=f.edge(a,b),w=g.width
  g.box(0,height-.325,.048,w+.21,.565,.346,0xd1cfca)
  g.box(0,height+.031,.052,w+.353,.164,.485,0x969181)
  g.box(0,.357,.096,w,.918,.191,0x8e8b88)
  if(j===2||j===5){g.box(-w*.4,5.25,.152,.184,10.499,.232,0xb3b0a1);continue}
  const count=w>10?3:2
  for(let i=0;i<count;i++){
   const x=w*((i+.5)/count-.5)
   for(let l=0;l<3;l++){
    const horiz=j===3&&l===2
    if(l===0&&i===1&&(j===3||j===4)){
     g.box(x,1.477,.133,2.223,2.96,.32,soot)
     g.box(x,3.168,.377,3.544,.318,1.71,0xe4dfd8)
    }else glazing(g,x,2.16+l*3.067,w/count*(horiz?.811:.517),l===2?1.267:1.819,3)
   }
  }
 }
 f.box(-894.47,height+.58,2953.723,4.42,1.876,3.418,0xd5d0c5,0,1,true,0x827d76)
 f.box(-894.47,height+1.567,2953.723,4.79,.173,3.723,0xe3e1d8)
}
