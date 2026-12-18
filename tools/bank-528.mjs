// 人民路528号可见整楼研究。参考下方临街主角度、ATM门牌及后院实拍。
// 模块刻意不负责猜测地块：输入轮廓、已校对街面边及塔楼局部矩形。
import {faces,fascia,windows,sash} from './street-walls.mjs'
import {stairs,tint} from './architecture.mjs'

const stone=0xc5baaa,trim=0xded3be,shade=0x9d9283,roofDark=0x66625c,glass=0x4b6470,shadow=0x444141
const incl=(r,x,z)=>{
 let a=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [p,q]=r[j],[u,v]=r[i]
  if((q>z)!==(v>z)&&x<p+(u-p)*(z-q)/(v-q))a=!a
 }
 return a
}
function frontEdge(f,r,i){
 if(!Number.isInteger(i)||i<0||i>=r.length)throw Error('bank528 needs confirmed edge')
 const q=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length]))
 if(incl(r,...q.xz(0,.08)))return f.edge(f.inv(...r[(i+1)%r.length]),f.inv(...r[i]))
 return q
}
// Keep the stone, glass and shadow planes separate. Near views show reveal thickness,
// not a colored window painted over a block. Set out the cornices in physical courses.
const deepStone=0xafa194,pale=0xd8cbb6,mortar=0x9a8e80,iron=0x65717a
const plane=(q,l,r,b,t,z,c)=>{ if(r-l>.005&&t-b>.005)q.panel((l+r)/2,(b+t)/2,z,r-l,t-b,c) }
function columns(q,y0,y1,w,z,n,slender=.35){
 const r=Math.max(.21,Math.min(.57,w/n*slender)),length=y1-y0
 for(let j=0;j<n;j++){
  const x=(j/(n-1)-.5)*w
  const scale=length>5?1:.76
  q.block(x,z,r*2.88,r*2.86,y0,y0+.14*scale,deepStone,trim)
  q.block(x,z,r*2.57,r*2.55,y0+.14*scale,y0+.29*scale,pale,trim)
  const profile=[[y0+.29*scale,1.18],[y0+.39*scale,1.22],[y0+.47*scale,1.13],[y0+.57*scale,1.11],[y0+.64*scale,1]]
  const b=y0+.64*scale,t=y1-.56*scale
  for(let k=1;k<=4;k++){
   const y=b+(t-b)*k/5, rr=1-.095*k/5
   profile.push([y-.012,rr,stone],[y,rr-.015,mortar],[y+.018,rr,stone])
  }
  for(const [y,rr] of [[t,.896],[y1-.47*scale,.932],[y1-.42*scale,.99],[y1-.34*scale,1.01],[y1-.24*scale,1.18],[y1-.15*scale,1.22]])profile.push([y,rr])
  q.lathe(x,z,profile.map(([y,k,c])=>[y,r*k,c]),stone,20,1)
  q.block(x,z,r*2.58,r*2.56,y1-.151*scale,y1-.067*scale,pale,trim)
  q.block(x,z,r*2.69,r*2.72,y1-.067*scale,y1,trim)
 }
}
function jointedWall(q,l,r,b,t,z=0,c=stone){
 if(t-b<.58||r-l<.18){plane(q,l,r,b,t,z,c);return}
 const rows=Math.ceil((t-b)/.985)
 for(let j=0;j<rows;j++){
  const lo=b+(t-b)*j/rows,hi=b+(t-b)*(j+1)/rows
  const cuts=[l]
  for(let x=l+1.30+(j%2)*.50;x<r-.26;x+=1.95)cuts.push(x)
  cuts.push(r)
  plane(q,l,r,lo,hi,z-.02,mortar)
  for(let i=0;i+1<cuts.length;i++)plane(q,cuts[i]+(i?.012:0),cuts[i+1]-(i+2<cuts.length?.012:0),lo+(j?.016:0),hi-(j+1<rows?.011:0),z,tint(c,.978+((i*7+j*3)%7)*.008))
 }
}
function windowRecess(q,x,b,w,h,dep=.37,archRise=0){
 const l=x-w/2,r=x+w/2,u=b+h,n=archRise?14:1,v=u-archRise
 const P=(a,y,z)=>[a,y,z]
 q.face([P(l,b,0),P(r,b,0),P(r,b,-dep),P(l,b,-dep)],trim)
 q.face([P(l,b,0),P(l,b,-dep),P(l,v,-dep),P(l,v,0)],deepStone)
 q.face([P(r,b,-dep),P(r,b,0),P(r,v,0),P(r,v,-dep)],stone)
 if(v-b>.009)plane(q,l,r,b,v,-dep,glass)
 let outline=[]
 for(let i=0;i<=n;i++){
  const a=Math.PI*(1-i/n),s=Math.sin(a)
  outline.push([archRise?x+Math.cos(a)*w/2:l+(r-l)*i/n,archRise?v+s*archRise:u])
 }
 if(archRise)for(let i=1;i<=n;i++){
  const [a,A]=outline[i-1],[c,C]=outline[i]
  q.face([P(a,v,-dep),P(c,v,-dep),P(c,C,-dep),P(a,A,-dep)],glass)
 }
 for(let i=1;i<=n;i++){
  const [a,A]=outline[i-1],[c,C]=outline[i]
  q.face([P(a,A,0),P(a,A,-dep),P(c,C,-dep),P(c,C,0)],tint(deepStone,.97+(i%3)*.022))
 }
 const lit=iron
 q.box(x,b-.035,.038,w+.22,.073,.27,deepStone)
 q.box(x,b+.004,.026,w+.29,.046,.235,trim)
 for(const a of [l+.033,x,r-.033]){
  const yy=archRise?(a===x?u-.061:v-.02):u-.02
  if(yy>b+.024)q.box(a,(yy+b)/2,-dep+.034,.061,yy-b,.064,lit)
 }
 for(let j=1;j<4;j++)q.box(x,b+(v-b)*j/4,-dep+.04,w-.065,.046,.072,lit)
 return outline
}
function rectangularBay(q,l,r,b,t,x,bottom,w,h,dep=.4){
 const left=x-w/2,right=x+w/2,top=bottom+h
 jointedWall(q,l,left,b,t)
 jointedWall(q,right,r,b,t)
 jointedWall(q,left,right,b,bottom)
 jointedWall(q,left,right,top,t)
 windowRecess(q,x,bottom,w,h,dep)
}
function archBay(q,l,r,b,t,x,width){
 const y=b+1.10,h=t-b-2.52,rise=width*.49,v=y+h-rise,L=x-width/2,R=x+width/2
 jointedWall(q,l,L,b,t);jointedWall(q,R,r,b,t);jointedWall(q,L,R,b,y)
 const outline=windowRecess(q,x,y,width,h,.54,rise)
 for(let i=1;i<outline.length;i++){
  const [a,A]=outline[i-1],[d,D]=outline[i]
  q.face([[a,A,0],[d,D,0],[d,t,0],[a,t,0]],stone)
  const a0=Math.PI*(1-(i-1)/(outline.length-1)),a1=Math.PI*(1-i/(outline.length-1))
  for(const [delta,z,c] of [[.085,.075,deepStone],[.189,.134,pale],[.265,.087,i%3?stone:trim]]){
   const G=(a,extra)=>[x+Math.cos(a)*(width*.5+delta+extra),v+Math.sin(a)*(rise+delta+extra),z]
   q.face([G(a0,0),G(a1,0),G(a1,.079),G(a0,.079)],c)
  }
 }
 for(const a of [L-.115,R+.115]){
  q.box(a,(v+y)/2,.092,.199,v-y,.223,pale)
  q.box(a,y+.10,.131,.292,.16,.277,shade)
 }
}
function smallRound(q,x,y,z,r){
 const n=24,inner=r*.72,at=(a,R,Z)=>[x+Math.cos(a)*R,y+Math.sin(a)*R,Z]
 for(let i=0;i<n;i++){
  const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n
  q.face([at(a,r,z+.064),at(b,r,z+.064),at(b,inner,z+.134),at(a,inner,z+.134)],i%3?trim:stone)
  q.face([at(a,inner,z+.134),at(b,inner,z+.134),at(b,inner,z+.019),at(a,inner,z+.019)],deepStone)
  q.face([[x,y,z+.018],at(a,inner,z+.018),at(b,inner,z+.018)],glass)
 }
 q.box(x,y,z+.051,.048,inner*1.94,.046,iron)
 q.box(x,y,z+.052,inner*1.94,.048,.052,iron)
}
function pediment(q,w,y,rise,z){
 const face=(a,b,c,Z,ink)=>q.face([[a[0],a[1],Z],[b[0],b[1],Z],[c[0],c[1],Z]],ink)
 const A=[-w/2,y],B=[w/2,y],C=[0,y+rise]
 face(A,B,C,z-.06,deepStone)
 face([-w*.42,y+.19],[w*.42,y+.19],[0,y+rise*.79],z-.037,stone)
 for(const [D,Z,w1,H,c] of [[.0,z+.14,.30,.117,trim],[.115,z+.105,.23,.093,pale],[-.062,z+.066,.20,.088,deepStone]])
  for(const [a,b] of [[A,C],[C,B],[A,B]])q.bar([a[0],a[1]+D,Z],[b[0],b[1]+D,Z],w1,H,c)
 q.box(0,y-.107,z+.058,w+.14,.142,.405,pale)
 for(let i=0;i<Math.floor(w/.43);i++)q.box(w*((i+.5)/Math.floor(w/.43)-.5),y-.199,z+.133,.18,.097,.237,trim)
}
function continuousCornice(q,w,level,offset,color){
 for(const [dy,W,H,D,C] of [[-.29,.0,.16,.31,deepStone],[-.12,.03,.19,.40,color],[.015,.08,.081,.56,pale],[.095,.134,.104,.67,trim],[.169,.168,.052,.69,pale]])
  q.box(0,level+dy,offset+D*.5,w+W,H,D,C)
}
export function bank528({f,rings,base,h,opts}){
 const r=rings[0],P=opts.podium,front=frontEdge(f,r,opts.front),side=frontEdge(f,r,opts.side)
 if(front.width<13||side.width<7||!(h>P+15&&P>6&&Array.isArray(opts.pavilions)&&opts.pavilions.length===2))throw Error('bank528: invalid host dimensions')
 // Only the outside walls actually described by photographs get the landmark-detail cutouts.
 // The roof/podium envelope, side streets, gallery positions and modeled datum are unchanged.
 f.m.flat(rings,f.y+P,roofDark)
 for(let i=0;i<r.length;i++){
  const q=frontEdge(f,r,i),W=q.width
  if(W<1)continue
  q.box(0,base+.23,-.065,W,.46,.17,shade)
  q.box(0,base+.48,-.041,W,.085,.22,deepStone)
  continuousCornice(q,W,P-.20,-.38,stone)
  if(i===opts.side){
   const left=-W/2, stay=left+1.40, bw=Math.min(6.08,(W-5)/4.8)
   jointedWall(q,left,stay,base,P)
   for(let j=0;j<4;j++){
    const l=stay+bw*j,r=l+bw,x=(l+r)/2
    archBay(q,l,r,base,P,x,bw*.62)
   }
   for(const k of [1,3]){
    const x=stay+bw*k,y=P-1.67
    smallRound(q,x,y,.02,.51)
    const start=x-bw*.94,end=x+bw*.94
    q.bar([start,P-.96,.061],[end,P-.96,.061],.11,.11,pale)
   }
   jointedWall(q,stay+4*bw,W/2,base,P)
  }else if(i===opts.west){
   const bw=Math.min(5.85,W*.14),cut=W*.296
   jointedWall(q,-W/2,cut-bw,base,P)
   for(const j of [-1,1]){
    const x=cut+j*bw/2,l=x-bw/2,r=x+bw/2
    archBay(q,l,r,base,P,x,bw*.64)
   }
   smallRound(q,cut,P-1.66,.032,.54)
   jointedWall(q,cut+bw,W/2,base,P)
  }else if(i!==opts.front){
   jointedWall(q,-W/2,W/2,base,P)
   if(W>4)windows(q,0,base+2.45,P-1.53,.029,W*.77,Math.round(W/2.65),2,glass)
  }
 }
 const fw=front.width
 front.block(0,.93,fw*.91,2.06,P-1.50,P-.83,stone,trim)
 continuousCornice(front,fw*.91,P-.70,1.48,stone)
 const lip=-fw*.43, span=fw*.172
 jointedWall(front,-fw/2,lip,base,P)
 const Back=front.at(0,0,-.31)
 for(let i=0;i<5;i++){
  const L=lip+i*span,R=L+span,x=(L+R)/2
  rectangularBay(Back,L,R,base,P-.89,x,base+.91,span*.61,P-base-3.16,.42)
 }
 jointedWall(front,lip+5*span,fw/2,base,P)
 front.box(0,base+.21,1.05,fw*.88,.37,2.15,shade)
 columns(front,base+.45,P-1.49,fw*.79,1.18,6,.18)
 for(let j=0;j<Math.floor(fw/.56);j++)front.box(((j+.5)/Math.floor(fw/.56)-.5)*fw*.89,P-1.45,1.97,.19,.23,.31,trim)
 const cut=front.hill(0,2.77),dh=base+.37-cut
 if(dh>.10&&dh<.85)stairs(front.at(0,cut,2.77),fw*.56,dh,.83,{n:3,c:shade,side:.105})
 const towers=opts.pavilions.map(([x,z,w,d,drop=0])=>{
  const t=f.at(x,0,z)
  for(const p of [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]])if(!incl(r,...f.xz(...p)))throw Error('bank528: pavilion outside podium')
  return {t,w,d,top:h-drop}
 })
 // Broad recessed room block between the two outer pavilions. No third tower.
 const [a,b]=opts.pavilions
 const mid=(a[0]+b[0])/2,left=Math.min(a[0],b[0]),right=Math.max(a[0],b[0]),wd=right-left-Math.min(a[2],b[2])*.6
 if(wd>2){
  const core=f.at(mid,0,(a[1]+b[1])/2-Math.min(a[3],b[3])*.075),D=Math.min(a[3],b[3])*.79,ceiling=Math.min(...towers.map(v=>v.top))-4.1
  if([-1,1].every(s=>[-1,1].every(u=>incl(r,...core.xz(s*wd/2,u*D/2))))){
   core.block(0,0,wd,D,P-.09,ceiling,stone,roofDark)
   const r=Math.min(opts.cupola??0,wd*.34,D*.31)
   if(r>1.4){
    const z=-D*.07,dome=ceiling+.92
    core.pole(0,z,ceiling-.04,dome,r*1.13,trim,32)
    core.pole(0,z,dome-.04,dome+.22,r*1.16,shade,32)
    const profile=Array.from({length:10},(_,i)=>{const a=(i/9)*(Math.PI/2-.009);return [dome+.21+Math.sin(a)*r*.54,r*Math.cos(a)]})
    core.lathe(0,z,profile,0x4f5e68,32,1,true)
   }
   for(const q of faces(core,wd,D)){
    const n=Math.max(2,Math.round(q.width/3)),step=(ceiling-P-.81)/5
    for(let i=0;i<n;i++)for(let j=0;j<5;j++){
     const x=(i/(n-1)-.5)*q.width*.76,y=P+.50+(j+.47)*step
     sash(q,x,y,.021,Math.min(1.43,q.width/n*.63),Math.min(1.62,step*.66),2,stone,glass,{flat:true,sill:.14})
    }
   }
  }
 }
 for(const {t,w,d,top} of towers){
  const loggiaY=top-4.9,corniceY=top-1.45,loggiaDepth=.77
  t.block(0,-loggiaDepth*.5,w,d-loggiaDepth,P-.07,top-1.14,stone,roofDark)
  // Front upper body stops at the open loggia sill; the back wall remains set in.
  for(const sign of [-1,1])t.block(sign*(w*.5-.095),d*.5-loggiaDepth*.5,.19,loggiaDepth,P-.07,loggiaY,stone,stone)
  const q=faces(t,w,d)[0]
  q.block(0,-loggiaDepth*.35,w,loggiaDepth*.73,loggiaY-.04,loggiaY+.16,trim)
  q.block(0,-loggiaDepth*.36,w,loggiaDepth*.76,corniceY,top-1.10,trim)
  columns(q,loggiaY+.11,corniceY,w*.86,-.08,4,.12)
  q.panel(0,(corniceY+loggiaY)/2,-loggiaDepth+.034,w*.82,(corniceY-loggiaY)*.83,shadow)
  pediment(q,w*.91,top-1.36,1.23,.105)
  const hh=loggiaY-P-.83,step=hh/5
  jointedWall(q,-w/2,w/2,P-.07,P+.63)
  for(let j=0;j<5;j++){
   const y=P+.63+j*step,n=Math.max(2,Math.round(w/2.92))
   for(let k=0;k<n;k++){
    const L=-w/2+k*w/n,R=L+w/n,x=(L+R)/2
    rectangularBay(q,L,R,y,y+step,x,y+step*.19,Math.min(1.26,w/n*.55),Math.min(step*.61,1.57),.37)
   }
  }
  jointedWall(q,-w/2,w/2,P+.63+5*step,loggiaY)
  continuousCornice(q,w,loggiaY+.01,-.25,stone)
  continuousCornice(q,w,corniceY+.005,-.23,stone)
  for(const [i,side] of faces(t,w,d).entries()){
   if(!i)continue
   const n=Math.max(2,Math.round(side.width/3.26))
   for(let k=0;k<n;k++)for(let j=0;j<5;j++){
    const x=(k/(n-1)-.5)*side.width*.74,y=P+.75+(j+.48)*step
    sash(side,x,y,.021,Math.min(1.17,side.width/n*.55),Math.min(1.54,step*.65),2,stone,glass,{flat:true,sill:.115})
   }
  }
  t.box(0,top-.91,0,w+.18,.30,d+.14,trim,0,1,true,roofDark)
  t.block(0,-.43,w*.80,d*.80,top-1.10,top-.08,shade,roofDark)
 }
}
