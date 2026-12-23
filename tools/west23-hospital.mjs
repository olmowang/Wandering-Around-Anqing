// The Guanyuemiao Street frontage of the Second People's Hospital.
// The older outpatient porch and the burgundy gateway stand forward of
// separate main blocks; do not fill the opening with a projected window.
import {H,split,tint} from './geometry.mjs'
import {ac,ordinary,sash} from './street-walls.mjs'
import {vault} from './brickwork.mjs'
import {arch} from './architecture.mjs'
const {abs,max,min,round,PI,hypot}=Math
const red=0x77382e,gold=0xd0ad72,stone=0xbfb5a5,silver=0xb7c3c1,blue=0x385e70

function throughWing({f,h,base,rings,wall,roof,opts,lv}){
 const [x,z,angle]=opts.pass
 const along=p=>(p[0]-x)*Math.cos(angle)+(p[1]-z)*Math.sin(angle)
 const cap=f.y+h,threshold=H(x,z)+5.086
 f.m.prism(rings,threshold,cap,wall,roof,1,true)
 for(const k of [-1,1]){
  const segment=split(rings[0],p=>k*along(p)-3.326)
  f.m.prism([segment],f.y+base,threshold,wall,null)
 }
 for(const r of rings)for(let i=0;i<r.length;i++){
  const A=r[i],B=r[(i+1)%r.length]
  const a=f.edge(f.inv(...A),f.inv(...B))
  if(a.width<1.43)continue
  ordinary(a,0,threshold-f.y+.09,h-.238,.021,a.width-.17,max(1,round(a.width/3.4)),lv-1,wall)
  if(along(A)*along(B)>0&&min(abs(along(A)),abs(along(B)))>3.4)
   ordinary(a,0,a.hill()+.14,threshold-f.y-.09,.023,a.width-.16,max(1,round(a.width/3.71)),1,tint(wall,.86),0)
  if(a.width>8.6)a.box(0,h-.195,.023,a.width-.172,.187,.286,stone)
 }
}

function upperFloor(q,w,low,high,levels,wall,gate){
 const b=w/(gate?7:8),rise=(high-low)/levels
 const frame=0xa9a59a
 for(let i=0;i<(gate?7:8);i++){
  const x=-w/2+(i+.5)*b
  if(gate&&i===5)q.box(x,(low+high)*.5,.071,b*.731,high-low,.203,0xb9b1a5)
  for(let j=0;j<levels;j++){
   const y=low+rise*(j+.531)
   const glass=tint(0x697373,.863+.056*((j*11+i*7)%5))
   if(!gate&&j===0&&i>0&&i<7)continue
   if(gate&&i===5&&j===levels-1)continue
   sash(q,x,y,.116,b*(gate?.544:.502),min(1.59,rise*.536),2,frame,glass,{flat:true})
   if((i+2*j)%4===1&&j>0)ac(q,x+.229*b,y-1.018,.185)
  }
  q.panel(x-b/2+.051,(low+high)*.5,.048,.041,high-low,tint(wall,.81))
 }
 for(let i=0;i<levels;i++){
  const y=low+i*rise
  q.panel(0,y+.073,.052,w-.14,.059,tint(wall,.774))
 }
 if(gate){
  const a=q.at(b*2,high,0)
  a.box(0,.326,.113,b*.8,1.804,.353,0xc9bfaa)
  a.box(0,1.254,.134,b+.517,.173,.949,stone)
  for(const [u,v] of [[1.111,.266],[.266,1.111]])a.box(0,-1.233,.291,u,v,.143,0xa25144)
 }
}

function gate(q,w,depth,base,top,wall,roof){
 const opening=5.832,half=opening/2
 const lintel=5.974,fc=0x853e33
 const low=q.hill(0,.71)+.228
 const offset=3.352,a=q.at(offset,low,0)
 for(const k of [-1,1]){
  const width=w/2-k*offset-half,x=k*(half+width/2)
  q.block(x+offset,-depth/2,width,depth,base,low+lintel,wall)
  const span=width*.593
  a.panel(x,1.744,.044,span,2.944,0x41484b,5)
  for(let i=-3;i<=3;i++)a.panel(x+i*span*.155,1.799,.083,.058,2.852,silver)
  a.box(x,.235,.053,span+.206,.472,.165,0x645e54)
  a.box(k*6.149,2.861,.696,.541,5.881,.707,red)
  a.box(k*half+.104*k,1.576,.589,.443,3.364,1.224,red)
  a.box(k*(half+1.523),3.387,.586,3.081,.263,1.031,red)
  a.box(k*6.149,.416,.682,.697,.837,.843,0x663229)
  a.box(k*6.149,5.579,.629,.762,.354,.97,fc)
 }
 q.block(0,-depth/2,w,depth,low+lintel,top-.241,wall,roof)
 q.box(0,top-.159,-depth/2,w+.226,.2,depth+.432,stone)
 vault(a.at(0,0,-depth*.5),opening,depth,lintel,2.908,1.543,tint(wall,.814),{key:0,t:.189,flag:1})
 vault(a.at(0,0,.599),opening,1.193,4.852,2.908,1.543,red,{t:.263,flag:1,voussoir:fc,lip:.021})
 a.box(0,5.203,.503,12.854,1.709,1.387,red)
 a.box(0,6.132,.639,13.263,.16,1.789,0x542e29)
 a.box(0,6.239,.641,13.237,.076,1.453,0xa0614b)
 a.text('安庆市第二人民医院',0,5.259,1.235,11.453,.996,gold,0,{bold:true,edge:true})
 for(const k of [-1,1])a.box(k*2.185,.495,.629,.119,.996,.119,0xa36a44)
 a.box(.03,.787,.64,4.517,.087,.103,0xb9976e)
 upperFloor(q,w,low+lintel,top-.258,5,wall,true)
}

function clinic(q,w,depth,base,top,wall,roof){
 q.block(0,-depth/2,w,depth,base,top-.198,wall,roof)
 q.box(0,top-.102,-depth/2,w+.108,.2,depth+.193,0xbab5ad)
 const entrance=q.hill(0,1.991)+.98
 const a=q.at(0,entrance,0)
 upperFloor(q,w,entrance,top-.19,4,wall,false)
 for(const k of [-1,1]){
  for(let i=0;i<2;i++){
   const x=k*(6.451+i*2.739)
   arch(a,x,.393,.103,1.304,2.527,0x4d5b5c,stone,.091,5,.528,.096)
   for(let j=-2;j<=2;j++)a.panel(x+j*.214,1.393,.263,.051,2.018,silver)
  }
  a.box(k*4.523,1.805,.524,.545,3.579,.987,stone)
  a.box(k*4.523,.451,.548,.578,1.033,1.021,blue)
  a.bar([k*4.503,2.457,.506],[k*4.502,3.248,1.912],.389,.358,stone)
  ac(a,k*10.973,.624,.189)
 }
 a.box(0,1.449,.169,8.531,2.912,.374,0x394a4c)
 for(let i=-3;i<=3;i++){
  a.panel(i*1.168,1.47,.377,1.085,2.752,0x455f65,5)
  a.box(i*1.168-.563,1.467,.412,.069,2.788,.082,silver)
 }
 a.box(0,3.474,1.071,10.683,.692,2.437,0xa5aeac)
 a.box(0,4.249,2.157,10.578,1.561,.383,0xbac6c2)
 for(let i=-5;i<=5;i++){
  a.box(i*.971,4.184,2.363,.031,1.695,.042,0x829189)
  a.box(i*.862,3.093,1.691,.116,.067,.164,0xeee6cd,0,7)
 }
 a.text('门 诊 部',0,4.537,2.419,4.231,.781,blue,0,{bold:true,edge:true})
 a.text('安庆市第二人民医院',0,3.817,2.416,7.097,.468,blue)
 a.block(0,.527,w-.234,1.237,base-entrance,0,0x867973,0xb4a497)
 for(let j=0;j<5;j++){
  const y=-(j+1)*.152
  a.block(0,1.266+j*.306,11.549,.311,base-entrance,y,0x815145,0xb68773)
 }
 for(const k of [-1,1]){
  a.bar([1.389*k,.044,1.013],[1.389*k,-.692,2.961],.119,.142,stone)
  for(let j=0;j<3;j++)a.box(k*1.392,.436-j*.349,1.002+j*.931,.046,.901,.043,silver)
  for(const y of [.51,.865])a.bar([k*1.392,y,1.003],[k*1.392,y-.727,2.964],.062,.054,silver)
 }
 a.face([[-1.417,.027,1.011],[-1.417,-.674,2.962],[1.417,-.674,2.962],[1.417,.027,1.011]],0xd0c5a9)
}

export function westHospital(context){
 const {f,h,base,rings,wall,roof,opts}=context
 if(opts.pass)return throughWing(context)
 const [a,b,,d]=rings[0],q=f.edge(f.inv(...a),f.inv(...b))
 const depth=hypot(a[0]-d[0],a[1]-d[1]),w=q.width
 if(opts.entry)gate(q,w,depth,base,h,wall,roof)
 else clinic(q,w,depth,base,h,wall,roof)
 for(const k of [-1,1]){
  const face=q.at(k*w/2,0,-depth/2,-k*PI/2)
  ordinary(face,0,.234,h-.338,.036,depth-.28,max(1,round(depth/3.65)),opts.entry?6:4,wall)
 }
 for(const k of [-1,1]){
  const a=q.at(k*(w*.25+1.65),0,-depth,PI)
  ordinary(a,0,.242,h-.421,.029,w*.5-3.59,2,opts.entry?6:4,wall)
 }
}
