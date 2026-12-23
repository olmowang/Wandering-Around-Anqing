// Yuhong Street. Each strip has paired vertices, north to south on the
// street face, then in reverse on the inner walk. The deck is in scene metres.
import {H,rand,mix,tint} from './architecture.mjs'
import {archivolt} from './brickwork.mjs'
const {abs,max,min,round,sin,cos}=Math
const brick=0x716e64,cap=0x827d6e,light=0xbeb8a8,dark=0x554f43

function parapet(q,start,end,key){
 const w=q.width,n=max(2,round(w/2.23)),step=w/n
 const top=x=>mix(start,end,x/w+.5)
 const rim=(dh,z,depth,h,c)=>{
  // Mitre the cap on the same transverse station as the footprint.
  // A square-cut bar would project into the next curved wall segment.
  function corner(side,v,y){
   return [side*w/2-v*q.c/q.s,(side<0?start:end)+dh+y,v]
  }
  const row=y=>[corner(-1,z+depth/2,y),corner(1,z+depth/2,y),
   corner(1,z-depth/2,y),corner(-1,z-depth/2,y)]
  const U=row(h/2),B=row(-h/2)
  for(let k=0;k<4;k++){
   const j=(k+1)%4
   q.face([B[k],B[j],U[j],U[k]],c)
  }
  q.face(U,c)
 }
 rim(-.15,.043,.124,.09,dark)
 rim(-.053,.025,.229,.119,cap)
 rim(.194,-.233,.53,.415,brick)
 rim(.408,-.209,.601,.066,light)
 for(let i=0;i<n;i++){
  const x=(i+.5)*step-w*.5,b=min(step*.656,1.536)
  const a=q.at(x,top(x),0),gap=b*.29,side=(b-gap)/2
  const c=tint(brick,.901+.165*rand(1337+key*231+i))
  // A real opening in every merlon. The skyline remains open at both
  // widths even at the elbows, where the bays are slightly narrower.
  a.box(0,.474,-.228,b,.196,.519,c)
  for(const k of [-1,1]){
   a.box(k*(b+gap)*.25,.885,-.23,side,.663,.526,c)
   a.panel(k*(b/2-.038),.843,.055,.071,.765,light)
  }
  a.box(0,1.285,-.228,b,.176,.522,c)
  a.box(0,1.389,-.225,b+.063,.063,.592,cap)
  a.panel(0,1.325,.057,b-.025,.059,light)
 }
}

// Dense hanging Virginia creeper at the north stair and the southern
// arch, with bare masonry on the straight run between them.
const leaves=[0x596332,0x4f642d,0x394924,0x526e38,0x7b803d,0x455932,0x666e32,0x67723a]
function ivy(q,x,y,length,key){
 const n=max(3,round(length/.185))
 let left=x-.13,right=x+.11
 for(let j=0;j<n;j++){
  const u=j/n,t=key+13*j,a=y-length*u,b=y-length*(j+1)/n
  const centre=x+.13*sin(u*9+key)+.063*(rand(t)-.5)
  const span=(.09+.48*rand(t+1))*(1-.65*u)
  const lo=centre-span,hi=centre+span*.91
  const z=.182+.073*rand(key*.34)+.044*u
  const color=leaves[Math.floor(rand(t+91)*leaves.length)]
  const pt=(X,Y,d)=>[X,Y,z+d]
  q.face([pt(lo,b,0),pt(hi,b,0),pt(right,a,0),pt(left,a,0)],tint(color,.71))
  for(const k of [-1,1]){
   const X=k<0?lo:hi
   const C=pt(centre,b-.039,.12*rand(t+k*3))
   q.face([C,pt(X+k*.065,b-.126,.129),pt(k<0?left:right,a+.053,.01)],color)
   if(j%2===0)q.face([pt(X,b+.08,.03),pt(X+k*.117,b+.128,.12),pt(X+k*.074,b-.111,.138)],tint(color,1.097))
  }
  left=lo;right=hi
 }
}

function faceLife(q,start,end,key){
 const w=q.width
 const count=[21,22,16,6,3,12,15,4,0,0,3,7,0][key]||0
 for(let j=0;j<count;j++){
  const v=key*2689+j*19+2,t=.097+.806*rand(v)
  const x=(t-.5)*w,level=mix(start,end,t)
  const run=max(.53,(level-q.hill(x,0)-.79)*(.16+.76*rand(v+2)))
  ivy(q,x,level+.573,run,v)
 }
 // Avoid covering the free-standing brickwork with a uniform decal.
 for(let j=0;j<w/2;j++){
  const v=319*key+j*11,t=.057+.886*rand(v),x=(t-.5)*w
  const y=q.hill(x,.03)+.419+.256*rand(v+4)
  q.panel(x,y,.023,.3+.64*rand(v+1),.105,tint(brick,.67+.52*rand(v+5)))
 }
}

function stairGate(q,width,deck){
 const centre=-.399,span=3.28,side=.5*span
 const floor=q.hill(centre,.195)+.245
 const a=q.at(centre,floor,0),top=deck-q.y-floor
 const depth=1.845,stop=3.238
 const left=-width*.5-centre,right=width*.5-centre
 // The outer piers flare at their feet. A short segmental vault spans
 // only the first run; the switchback behind the spandrel is open above.
 for(const k of [-1,1]){
  const end=k===-1?left:right,d=abs(end)-side,x=(end+k*side)/2
  a.block(x,-depth*.5,d,depth,-.771,top,brick,0x877d70,0,15)
  const bevel=(y,w,z)=>[[side*k,y,z],[(side+w)*k,y,z]]
  const [A,B]=bevel(-.38,1.62,.425),[C,D]=bevel(top+.032,.862,.203)
  a.face(k<0?[B,A,C,D]:[A,B,D,C],0x716e65,15)
  a.face([A,C,[C[0],C[1],-.01],[A[0],A[1],-.01]],0x555146,15)
  a.face([B,[B[0],B[1],-.01],[D[0],D[1],-.01],D],0x635f54,15)
  a.box(k*(side+.431),top-.044,.154,.94,.218,.458,cap)
 }
 const rise=.776,spring=3.39,R=(side*side+rise*rise)/(2*rise),angle=Math.asin(side/R)
 const at=(i,z)=>[R*sin(angle*(i/11-1)),spring+rise-R+R*cos(angle*(i/11-1)),z]
 for(let i=0;i<22;i++){
  const P=at(i,.024),Q=at(i+1,.024),A=at(i,-depth),B=at(i+1,-depth)
  a.face([P,A,B,Q],0x534e42,15)
  a.face([P,Q,[Q[0],top,.024],[P[0],top,.024]],brick,15)
  a.face([B,A,[A[0],top,-depth],[B[0],top,-depth]],brick,15)
 }
 a.box(0,top-.06,-depth/2,span,.135,depth,0x948977)
 archivolt(a,0,spring,.03,span,rise,.236,0x827a6e,{depth:.089,segments:22,stretcher:true,lip:.014})
 a.block(0,.116,span,1.068,-.41,.029,0x766e60,0x988c7a)
 const first=1.393,mid=3.172
 const step=(x,z,w,d,y)=>a.block(x,z,w,d,-.47,y,0x70695d,0xa69e89)
 const run=(stop-.399)/8
 for(let i=0;i<8;i++)step(0,-.399-run*(i+.5),span,run+.003,first*(i+1)/8)
 step(0,-(stop+5.02)/2,span,5.02-stop,first)
 // The visible flight turns left behind the knee wall, then doubles back
 // to the inner walk. Only the lower eight risers are clear in the photo.
 const leg=2.11
 for(let i=0;i<10;i++)step(-side-leg*(i+.5)/10,-(stop+5.02)/2,leg/10+.002,5.02-stop,mix(first,mid,(i+1)/10))
 step((left-side-leg)*.5,-(stop+8)*.5,-left-side-leg,8-stop,mid)
 for(let i=0;i<11;i++)step(-side-leg+3.66*(i+.5)/11,-6.541,3.66/11+.002,2.9,mix(mid,top,(i+1)/11))
 const landing=3.66-side-leg
 a.block((right+landing)/2,-6.535,right-landing,2.93,-.61,top,brick,0x968c78,0,15)
 a.block((right+side)/2,-3.467,right-side,3.27,-.61,top,brick,0x968c78,0,15)
 a.block((left-side)/2,-2.523,-left-side,1.39,-.61,top,brick,0x968c78,0,15)
 a.bar([-side-leg,mid+.628,-5.036],[.871,first+.479,-5.036],.178,1.008,0x757166,15)
 a.bar([-side-leg,mid+1.139,-5.036],[.871,first+.989,-5.036],.204,.097,0xa69882)
 a.bar([side-.11,.16,-.391],[side-.11,first+.219,-stop],.184,.321,light)
 for(const x of [-1.053,.248,1.302])ivy(a,x,top+.47,.77+rand(round(775*x))*1.761,round(x*49))
}

export function yuhongWall({f,rings,opts}){
 const ring=rings[0],{deck,base}=opts,n=deck.length
 if(ring.length!==2*n)throw Error('玉虹街城墙的踏面与外墙点数不符')
 // The custom weathered masonry uses flag 15 at phase 246 only.
 f.m.set(f.m.id,0,246)
 for(let i=0;i<n-1;i++){
  const A=ring[i],B=ring[i+1],C=ring.at(-1-i),D=ring.at(-2-i)
  const L=deck[i],R=deck[i+1],key=base+i
  const q=f.edge(f.inv(...A),f.inv(...B))
  const lo=min(H(...A),H(...B),H(...C),H(...D))-.674
  if(key===12){
   stairGate(q,q.width,L)
  }else{
   f.m.panel(A,B,lo,L,lo,R,tint(brick,.944+.093*rand(key+71)),15)
   f.m.panel(D,C,lo,R,lo,L,0x827660,10)
   f.m.quad([A[0],L,A[1]],[B[0],R,B[1]],[D[0],R,D[1]],[C[0],L,C[1]],0x9f9381,9)
   const a=f.edge(f.inv(...D),f.inv(...C)),r=a.width/2-.349
   a.bar([-r,R-f.y+.126,-.15],[r,L-f.y+.126,-.15],.28,.279,cap)
   a.bar([-r,R-f.y+.287,-.15],[r,L-f.y+.287,-.15],.34,.066,light)
   if(!key)f.m.wall(C,A,lo,L,brick,10)
   faceLife(q,L-q.y,R-q.y,key)
   if(key===11){
    q.box(-1.83,L-q.y-1.137,.084,.91,.652,.127,0x534d43)
    q.panel(-1.83,L-q.y-1.137,.163,.752,.487,0x756554)
    for(let k=-1;k<=1;k++)q.panel(-1.83,L-q.y-1.16+k*.087,.182,.431,.029,0xb69d6f)
   }
  }
  parapet(q,L-q.y,R-q.y,key)
  if([2,4,6,9,11].includes(key)){
   const a=q.at(0,(L+R)/2-f.y,-1.012)
   a.pole(0,0,-.032,1.458,.049,0x433f37,6)
   a.pole(0,0,1.433,1.647,.076,0xd2c394,8,7,.226)
   a.pole(0,0,1.647,1.764,.274,0x49443e,8,1,.066)
  }
 }
}
