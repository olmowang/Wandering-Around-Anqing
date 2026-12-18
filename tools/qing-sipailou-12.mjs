// 四牌楼12: current three-level street front and restrained rear mass.
// Keep the surveyed ring and pre-existing height. No party-wall openings or street passage.
import {polyArea,split,triangles,tint} from './geometry.mjs'
const stone=0x93918a, dressed=0xb0aca1, arris=0x74746d, roof=0x494b4a
const glass=0x465459, glassShadow=0x2d3a3d, frame=0x494948, white=0xe3dfd2
function trim(q,x,z,w,start,end){
 const d=end-start
 q.block(x,z,w,.095,start,end,dressed)
 q.block(x,z+.019,w+.081,.095,start,start+.146,tint(dressed,.9))
 q.block(x,z+.043,w+.166,.130,end-.25,end-.147,tint(dressed,1.04))
 q.block(x,z+.057,w+.22,.153,end-.145,end-.064,tint(dressed,1.10))
 q.block(x,z+.073,w+.23,.145,end-.064,end,tint(dressed,.80))
 if(q.hi)for(let i=0;i<5;i++)q.box(x+(i-2)*w*.15,start+d*.84,z+.080,.030,.145,.045,tint(arris,.95))
}
function opening(q,x,y,w,h,z,panes,bright=1){
 q.box(x,y-.024,z,w+.138,h+.162,.082,frame)
 const col=w/panes
 for(let i=0;i<panes;i++){
  const xp=x+(i+.5-panes/2)*col
  q.panel(xp,y,z+.051,col*.935,h*.974,tint(glass,bright*(.88+(i%3)*.08)))
  q.panel(xp+col*.327,y+h*.055,z+.0524,col*.115,h*.714,tint(glass,bright*1.18))
  for(let j=0;j<2;j++)q.box(xp,y+(j-.5)*h*.82,z+.060,col*.976,.029,.041,tint(frame,.91))
 }
 q.box(x,y+.015,z+.062,w+.047,.041,.039,tint(frame,1.17))
 q.block(x,z+.028,w+.220,.204,y-h*.5-.068,y-h*.5+.027,dressed)
}
function capFace(q,x0,x1,zBack,zFront,yBack,yFront,c){
 q.face([[x0,yFront,zFront],[x1,yFront,zFront],[x1,yBack,zBack],[x0,yBack,zBack]],c,3)
}
export function qingSipailou12({f,rings,h,base,opts,lv}){
 const r=rings[0],street=opts.street
 if(r.length!==4||rings.length!==1||street?.length!==2||lv!==3||h<10||h>11)throw Error('expect reviewed Four Archways 12 ring and three levels')
 const near=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<.05
 const side=r.findIndex((a,i)=>{
  const b=r[(i+1)%r.length]
  return near(a,street[0])&&near(b,street[1])||near(a,street[1])&&near(b,street[0])
 })
 if(side<0)throw Error('Four Archways 12 street edge moved')
 const a=f.inv(...r[side]),b=f.inv(...r[(side+1)%r.length])
 let q=f.edge(a,b),local=r.map(p=>q.inv(...p))
 if(Math.max(...local.map(p=>p[1]))>.01){q=f.edge(b,a);local=r.map(p=>q.inv(...p))}
 if(Math.min(...local.map(p=>p[1]))>-8||Math.max(...local.map(p=>p[1]))>.01||q.width<11)throw Error('Four Archways 12 reversed street bearing')
 const w=q.width, wing=w-.42, eave=h-1.10, depth=-Math.min(...local.map(p=>p[1]))
 const capTop=h-.095, capStart=h-.62
 const step1=3.02, second=5.12, third=8.37
 const roofY=z=>eave+1.10*Math.max(0,1-Math.abs(z+depth/2)/(depth/2))
 f.m.prism(rings,f.y+base,f.y+eave,stone,roof)
 // Existing modest roof behind the photographed straight street cornice; the blue rear
 // roof belongs to a separate map ring and is never extended onto this building.
 for(let i=0;i<r.length;i++){
  if(i===side)continue
  const a=local[i],b=local[(i+1)%r.length],u=a[1]+depth/2,v=b[1]+depth/2
  const piv=u*v<0?[[a[0]+(b[0]-a[0])*u/(u-v),-depth/2]]:[]
  const seg=[a,...piv,b]
  for(let j=0;j+1<seg.length;j++){
   const [A,B]=seg.slice(j,j+2)
   if(Math.max(roofY(A[1]),roofY(B[1]))>eave+.005)
    f.m.panel(q.xz(...A),q.xz(...B),f.y+eave,f.y+roofY(A[1]),f.y+eave,f.y+roofY(B[1]),stone)
  }
 }
 const p=polyArea(local)<0?local:[...local].reverse()
 for(let front of [true,false]){
  const band=split(p,z=>z[1]+depth*.5,front)
  if(band.length<3)continue
  for(const t of triangles([band])){
   const v=t.map(([x,z])=>[x,roofY(z),z]),[a,b,c]=v
   const up=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])
   q.face(up>=0?v:v.reverse(),front?roof:tint(roof,.92),3)
  }
 }
 // Bond lines and dressed quoin returns, three genuine upper window banks, not generic balconies.
 for(const s of [-1,1]){
  q.block(s*(w*.5-.135),.026,.254,.094,base,capStart,arris)
  for(let y=.57,i=0;y<capStart;y+=.43,i++){
   q.block(s*(w*.5-(i%2?.216:.151)),.053,i%2?.40:.27,.088,y,y+.37,tint(stone,i%2?.92:1.10))
  }
 }
 for(const y of [6.43,6.72,7.09,7.45,9.55,9.76]){
  q.box(0,y,.022,wing,.026,.035,tint(stone,.78))
 }
 for(let i=0;i<3;i++){
  const x=(i-1)*wing/3
  opening(q,x,third,wing*.228,1.76,.051,3,1.15)
  opening(q,x,second,wing*.232,1.96,.092,3,1.02)
  if(i<2)trim(q,x+wing/6,.036,.205,7.17,9.39)
 }
 q.block(0,.033,wing,.182,6.344,6.508,tint(arris,.98))
 q.block(0,.087,wing,.248,6.506,6.60,dressed)
 q.block(0,-.048,w,.153,eave,capStart,stone)
 q.block(0,.024,wing,.202,capStart-.177,capStart-.064,arris)
 q.block(0,.015,wing,.266,capStart-.064,capStart+.035,dressed)
 if(f.med){const n=Math.round(wing/.35);for(let i=0;i<n;i++)q.box(((i+.5)/n-.5)*wing,capStart-.103,.145,.106,.087,.112,tint(arris,.92))}
 q.block(0,-.008,w,.253,capStart,capTop,stone)
 q.block(0,.032,w,.273,capTop-.111,capTop+.04,tint(dressed,.87))
 // Permanent shallow canopy/porch. Projection limited to 0.48 m so narrow route remains clear.
 const porch=wing*.90
 q.block(0,.073,porch,.54,step1,step1+.12,white)
 q.block(0,.167,porch,.572,step1+.12,step1+.61,white)
 q.block(0,.335,porch-.215,.066,step1+.238,step1+.574,0x4e4941)
 // Subtle geometric insets, without photographic textures or any temporary shop/event dressings.
 if(f.med)for(const s of [-1,1])for(let j=0;j<3;j++){
  const x=s*(porch*.414-j*.259),y=step1+.332,z=.377
  for(const k of [-1,1])q.box(x+k*.061,y,z,.030,.126,.028,0x92877a)
  q.box(x,y+.051,z,.141,.025,.029,0x92877a)
  q.box(x,y-.051,z,.141,.025,.029,0x92877a)
 }
 capFace(q,-porch*.50,porch*.50,-.145,.48,step1+.82,step1+.618,roof)
 q.block(0,.424,porch,.099,step1+.582,step1+.647,tint(roof,.91))
 if(f.hi){
  const n=Math.floor(porch/.17)
  for(let i=0;i<n;i++)q.box(((i+.5)/n-.5)*porch,step1+.649,.413,.093,.042,.080,tint(roof,.96+(i%3)*.044))
 }
 const posts=porch*.386
 for(const s of [-1,1]){
  trim(q,s*posts,.194,.38,base,step1)
  // Two compact wall-top shoulders found in the oblique 2023 reopening view.
  const center=s*(porch*.39),bw=.72
  q.block(center,.158,bw,.44,step1+.58,step1+.935,white)
  q.face([[center-bw/2,step1+.93,.38],[center+bw/2,step1+.93,.38],[center,step1+1.18,.38]],white)
  const a=step1+.947,b=step1+1.21
  q.face([[center-bw*.563,a,.445],[center,b,.445],[center,b,-.055],[center-bw*.563,a,-.055]],roof,3)
  q.face([[center,b,.445],[center+bw*.563,a,.445],[center+bw*.563,a,-.055],[center,b,-.055]],roof,3)
 }
 const doors=posts*2-.70,constY=1.56
 q.panel(0,constY,-.012,doors,2.70,glassShadow)
 for(let i=0;i<6;i++){
  const span=doors/6,x=(i-2.5)*span
  q.panel(x,constY,.013,span*.953,2.63,tint(glass,.78+(i%4)*.061))
  q.box(x-span*.468,constY,.055,.062,2.70,.12,frame)
  q.box(x,2.41,.046,span*.97,.067,.105,frame)
 }
 q.block(0,.018,doors,.117,.033,.153,tint(dressed,.87))
 q.block(0,.018,doors,.135,2.841,2.939,tint(arris,.93))
}
