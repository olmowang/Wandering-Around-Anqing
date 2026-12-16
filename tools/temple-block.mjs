// The south and east elevations share an OSM retail footprint. Roofs and
// eaves are kept independent in the two street frames. This is one pickable
// building group.
import {Frame,tint,rand} from './architecture.mjs'
import {roof} from './traditional.mjs'
const wall=0xe9e4d9,plaster=0xf3efe5,parapet=0xc7c0b3,shade=0x897f77
const bars=0xb2b3ac,glass=0x28444b,roofing=0x883d33,red=0x762f26,ridge=0x90463a
function sash(b,x,y,w,h,style=0){
 b.box(x,y,.071,w+.165,h+.168,.212,style?0x6c685f:0xa19a8e)
 b.box(x,y,.157,w,h,.104,0x545349)
 b.panel(x,y,.216,w-.093,h-.095,style?0x49524d:glass,5)
 b.box(x,y-h/2-.085,.148,w+.237,.16,.358,parapet)
 let count=style?5:4
 for(let j=0;j<=count;j++)b.box(x+w*(j/count-.5),y,.24,j===0||j===count?.071:.055,h,.059,style?0x948775:bars)
 for(let q of [-.5,.26,.5])b.box(x,y+q*h,.241,w+.078,.066,.071,bars)
}
function stores(b,left,right,n,seed,blue=false){
 const W=right-left,dx=W/n
 b.box((left+right)/2,.18,.091,W,.36,.282,0x898783)
 b.box((left+right)/2,4.285,.157,W+.18,.273,.588,parapet)
 for(let j=0;j<n;j++){
  const t=j+seed*712,u=left+(j+.5)*dx
  b.box(u,1.647,.138,dx-.174,2.937,.225,0x51483e)
  b.box(u,1.617,.283,dx-.437,2.761,.092,j%3?0x303c3e:0x474647,0,5)
  for(const k of [-1,0,1])b.box(u+k*(dx-.396)/4,1.596,.365,.061,2.828,.046,0x898378)
  b.box(u,2.432,.353,dx-.218,.081,.089,0xb4ab93)
  b.box(u,3.598,.283,dx+.005,1.094,.39,blue?(j===2?0xb0c1bd:tint(0x1e517e,.9+.25*rand(t))):[0x752f22,0xa28441,0x634e36,0x714334,0x5f6853][Math.floor(rand(t)*5)])
  b.box(u-dx/2,1.392,.197,.372,3.299,.386,0xa59e94)
  b.box(u,3.062,.38,dx,.099,.32,shade)
  if(!blue&&rand(t+31)>.47){
   b.bar([u-dx*.49,2.956,.691],[u+dx*.49,2.956,.691],1.126,.124,j%3?0x664136:0x80382c)
   b.box(u,2.826,1.228,dx,.22,.091,0x76523b)
  }
 }
 b.box(right,1.386,.198,.291,3.45,.366,0x969386)
}
function band(f,left,right,n,y,h,style=0){
 const dx=(right-left)/n
 for(let j=0;j<n;j++){
  const x=left+dx*(.5+j)
  sash(f,x,y,dx*(style?.858:.798),h,style)
 }
 for(let j=0;j<=n;j++)f.box(left+dx*j,y,.139,.21,h+.89,.314,0xd4d0c8)
 f.box((left+right)/2,y-.5*h-.166,.092,right-left,.201,.377,parapet)
}
function canopy(f,l,r,y,c=roofing,d=1.067,lift=.558){
 const N=Math.round((r-l)/3.6)
 for(let j=0;j<N;j++){
  const a=j/N,b=(j+1)/N
  const edge=t=>Math.pow(Math.abs(2*t-1),7)*.235
  const p=(t,v)=>[l+t*(r-l),y+edge(t)+lift*v,d-(d+.09)*v]
  f.face([p(a,0),p(b,0),p(b,1),p(a,1)],c,3,[[a*(r-l),0],[b*(r-l),0],[b*(r-l),d],[a*(r-l),d]])
  f.bar(p(a,0),p(b,0),.157,.187,red)
  const q=t=>[l+t*(r-l),y+edge(t)-.061,-.029]
  f.face([q(a),q(b),p(b,0),p(a,0)],0x55352b)
 }
}
function returnWall(f,x,d,h){
 f.box(x,h-.634,.239,.307,2.347,.476,plaster)
 f.box(x,h+.412,.334,.404,.353,.788,0x9e9182)
 f.box(x,h+.571,.334,.502,.114,.906,ridge)
 f.bar([x,h-.625,.51],[x,h-1.066,d],.388,.332,plaster)
 f.bar([x,h-.424,.51],[x,h-.804,d+.063],.413,.155,ridge)
}
function gable(f,x,y,w,h){
 const a=f.at(x,y,.012),l=w*.5
 a.face([[-l,0,0],[l,0,0],[0,h,0]],plaster,1)
 a.box(0,.104,.082,w+.22,.228,.309,0x9a5d45)
 for(let s of [-1,1]){
  a.bar([0,h,.12],[s*l,.052,.12],.292,.156,ridge)
  a.bar([0,h+.069,.186],[s*(l+.162),.096,.186],.133,.088,0xb87363)
 }
}
export function eaveCorner(m,poly,floorY,g,H,id,seed){
 const f=new Frame({mesh:m,lod:1},0,g,0).set(2,seed,id)
 const S=f.edge(poly[0],poly[1]),E=f.edge(poly[1],poly[2])
 const top=H-2.926,second=7.429
 f.prism(poly,floorY-g,second,wall,0x8e867a)
 // The diagonal at the elbow is internal. Do not force the whole L onto one axis.
 const sides=[[...E.xz(-10.48,0)],E.xz(-10.48,-15.618),S.xz(11.34,-13.2),S.xz(11.34,0),poly[1]]
 f.prism(sides,second-.036,top,wall,0x86594c)
 // Low street frontage, tall white gable, and a recessed grey flat span.
 const sl=-S.width*.5,sr=-sl,el=-E.width*.5,er=-el
 stores(S,sl,sr,14,6)
 stores(E,el,er,14,8,true)
 band(S,sl+.31,-12.5,5,5.901,2.043,1)
 band(S,-12.49,1.64,4,5.91,1.953,1)
 band(S,1.73,11.33,3,5.847,1.828,1)
 band(S,11.53,sr-.322,4,5.927,1.957)
 band(E,el+.283,-10.45,5,5.92,2.118)
 band(E,-10.39,5.705,4,5.92,1.896)
 band(E,5.786,er-.271,6,5.943,1.95)
 S.box(-8.78,7.66,.107,40.224,.536,.366,0xd1c9b7)
 S.box(-8.78,7.936,.107,40.437,.087,.443,shade)
 E.box(9,7.585,.106,38.791,.368,.329,parapet)
 E.box(9,7.803,.146,38.847,.103,.381,shade)
 // Two tilted roofs visible obliquely over the low southern row.
 const centre=S.at(-6.47,0,-8.13)
 centre.block(0,-.6,15.336,14.322,7.368,9.564,wall,0xbfb5a4)
 centre.block(0,3.949,14.044,6.881,7.325,10.139,plaster,wall)
 roof(centre.at(0,9.992,1.002),15.716,14.963,2.756,{tile:0x984339,end:wall,turn:.271,hip:4.327,crest:.195,ornament:.237})
 const upper=centre.at(0,0,7.556)
 for(let s of [-1,1]){
  upper.box(s*6.419,9.28,.092,.592,3.233,.507,plaster)
  returnWall(upper,s*6.49,.839,10.148)
 }
 upper.box(0,9.253,.154,11.995,1.897,.407,wall)
 gable(upper.at(0,0,.413),0,10.003,11.83,2.287)
 canopy(S,-15.86,2.67,7.296,0x9d493a,1.42,.898)
 canopy(S,-17.03,3.414,9.101,0x8c3c30,1.111,.591)
 S.box(-21.34,7.685,-7.2,14.238,.468,12.4,0xb9ad91,0,1,true,0xc1b9a3)
 S.box(6.28,7.711,-8.387,9.496,.694,15.029,0x9d9583,0,1,true,0xb3a38d)
 for(let j of [-26.29,-21.56,-16.83,2.15,10.739])S.box(j,8.04,-7.86,.164,.337,14.918,0x918571)
 // Corner pavilion: visible pair of repeated white window rows under the red eaves.
 band(E,el+.283,-10.52,5,8.976,1.908)
 band(S,11.541,sr-.343,4,8.965,1.923)
 for(const [face,l,r] of [[E,el-.048,-10.506],[S,11.339,sr+.048]]){
  canopy(face,l-.139,r+.139,7.108,roofing,1.005,.688)
  face.box((l+r)*.5,top-.258,.095,r-l+.507,.215,.371,0x978677)
  for(let x of [l+.115,r-.115])returnWall(face,x,1.135,top+.323)
 }
 const pavilion=E.at(-19.81,top,-7.74)
 roof(pavilion,21.21,17.68,2.584,{tile:0x8d3d32,turn:.223,hip:6.839,crest:.199,ornament:.325})
 canopy(E,el-.28,-10.229,top-.13,red,1.206,.771)
 E.box(-19.429,top+.434,.024,17.73,.885,.262,roofing)
 // The upper parapet has projecting white cheek walls at each change of height.
 for(const e of [el+.33,-10.425]){
  E.box(e,top-.698,.18,.371,3.118,.695,plaster)
  E.box(e,top+.73,.071,.482,.317,1.246,plaster)
  E.bar([e,top+.716,-.6],[e,top+1.021,1.178],.592,.197,roofing)
  E.bar([e,top+.876,.371],[e,top+1.347,1.284],.12,.124,red)
 }
 canopy(S,10.89,sr+.265,top-.265,roofing,1.139,.642)
 gable(E.at(-19.81,0,-16.51,Math.PI),0,top,10.816,1.998)
 // Narrower northern annexes and the secondary faces are estimates.
 E.box(17.62,7.781,-5.116,15.115,.808,8.774,0xbcb6aa,0,1,true,0xa69d86)
 E.box(23.1,8.713,-4.247,4.559,2.193,4.311,0xc9bdae,0,1,true,0x958d82)
 E.box(-2.269,7.856,-9.221,11.49,.878,12.08,0x92867a)
 for(let j=2;j<poly.length;j++){
  const D=f.edge(poly[j],poly[(j+1)%poly.length]),w=D.width
  D.box(0,7.396,.135,w+.194,.264,.352,parapet)
  if(w<4||j===4||j===7)continue
  const n=Math.max(1,Math.round(w/4))
  for(let k=0;k<n;k++){
   const x=w*((k+.5)/n-.5)
   for(let l=0;l<2;l++)sash(D,x,2.26+3.371*l,Math.min(2.134,w/n*.67),1.683)
  }
 }
}
