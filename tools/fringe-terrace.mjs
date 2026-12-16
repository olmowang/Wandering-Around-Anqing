// A short return at the two ends of the old-city embankment joins the coarser terrain.
// The white pierced parapet is confined to the pavilion platform outside the west limit.

import {profile} from './bank-shape.mjs'
import {bench} from './garden-grade.mjs'
import {T} from './tower-shore.mjs'
import {mix,blend,tint,H} from './geometry.mjs'
import {Frame,PI,circle,rect} from './architecture.mjs'
const {sin,cos,hypot,ceil,abs,max,min}=Math
const cap=0xd4cabb,base=0x988776,wall=0xb8ac99,iron=0x524740
export function transition(batch,get){
 for(let [x,s] of [[-2940,-1],[124,1]]){
  const q=profile(x),X=x+s*52
  const m=batch(x,q.road)
  const along=(i,w,y=0)=>{
   let t=i/13,u=x+s*i*4
   let g=profile(u),z=mix(q.inner-.105+(q.w+.245)*w,5.47+4.94*w,t)
   return [u,mix(q.crest,g.y+.195,t)+y,g.road+z]
  }
  for(let i=1;i<=13;i++){
   const j=i-1,middle=along(i,1)
   const h=(k,b)=>6.049-along(k,b)[1]
   const p=(a,b,Y)=>along(i,a,Y)
   m.face([along(i,1),along(j,1),along(j,0),along(i,0)],cap,9)
   for(let side of [0,1]){
    m.face([along(i,side),along(j,side),along(j,side,h(j,side)),along(i,side,h(i,side))],wall,10)
    m.bar(along(j,side,.132),along(i,side,.132),.274,.277,cap)
    m.bar(along(j,side,1.032),along(i,side,1.032),.103,.087,iron)
    m.bar(along(j,side,.543),along(i,side,.543),.063,.064,iron)
    m.box(...along(i,side,.551),.234,1.111,.253,cap)
   }
   const lower=(i,w)=>[along(i,w)[0],profile(x+s*i*4).path,along(i,w)[2]]
   const toe=i=>{const g=profile(x+s*i*4);return g.P(4.04,g.path+.006)}
   m.face([toe(j),toe(i),lower(i,0),lower(j,0)],0xb6af9f,9)
  }
  // The old DSM was recessed below the masonry. Reach the first unrecessed
  // cross-section before blending into it. Follow every crease of the edge
  // rather than bridging the full grass, paving and steps with one diagonal.
  const east=s>0,n=east?24:15,finish=get(x+s*n*4)
  const h0=(q.head-q.patio),b=east?bench(q):[[q.lip+.711,q.foot+.046],[q.patio,q.entry],[q.head-5.96,q.benchLevel+.196*5.96/h0],[q.head-1.61,q.benchLevel+.196*1.61/h0],[q.head,q.benchLevel]]
  const lower=b[0][0],edge=b[4][0]
  const cross=(g,i)=>{
   const u=i/n,blend=u*u*(3-2*u),a=min(i/13,1)
   const start=mix(q.lip+.14,10.39,a)-.061
   const patio=finish.apron-finish.road
   const trail=g.reach-36
   const contour=(d,h,r,w)=>[mix(d,r,blend),mix(h,w,blend)]
   // The heights at x=124 join the four terrain ribbons from bench().
   // East and west remain above normal high water inland of the wall.
   const f0=mix(q.foot+.046,finish.y-.03,blend)
   const f1=finish.lowerY-.158
   const high=[ [start,f0],[mix(lower,11.05,a),f0],
    contour(...b[1],trail-7.07,f1+.012),
    contour(...b[2],trail-2.18,f1+.01),
    contour(...b[3],trail+2.23,f1),
    contour(edge,q.benchLevel,trail+2.96,f1-.043),
    contour(edge+.18,q.revet,trail+3.1,f1-.15)]
   for(let v of [1,2,5,7,11]){
    const t=T[v],Y=mix(q.revet,6.129,t)+sin(Math.PI*t)*.138
    const dd=mix(edge+.178,g.reach+.43,t)
    const d=mix(trail+3.1,g.reach+.43,t)
    const h=H(finish.x,finish.bank-32.9*(1-t))+.077
    const row=contour(dd,Y,d,h)
    // The western DEM slopes diagonally across the local transects. Clamp the
    // seam only, so the natural surface cannot reappear as a green wedge.
    if(!east&&i>0)row[1]=max(row[1],min(f1+.016,H(g.x,g.road+row[0])+.157))
    high.push(row)
   }
   const r=high.map(([d,y])=>g.P(d,y))
   const slot=(frac,h)=>g.P(mix(high[1][0],high[2][0],frac),mix(high[1][1],high[2][1],frac)+h)
   const center=mix(50.94,10.4+(patio-10.4)*.52+2.8*sin(finish.x*.021),u)
   const walk=idx=>g.P(high[idx][0],mix(high[idx][1]+.134,finish.lowerY,blend))
   r.walk=[walk(3),walk(4)]
   r.side=[-1,1].map(l=>slot((center+l*1.18-high[1][0])/(high[2][0]-high[1][0]),.148))
   if(!r.every(p=>p.every(Number.isFinite)))throw Error('Invalid apron')
   return r
  }
  let A=cross(q,0)
  for(let i=1;i<=n;i++){
   const B=cross(profile(x+s*i*4),i)
   for(let k=1;k<B.length;k++){
    const lawn=k<6&&(east||k>2)
    const color=k===1?0xb4a999:k===2&&!east?0xb2a58f:lawn?0x7a854e:k===6?0xaa9a82:0x90856e
    m.set(0,lawn&&k>1?4:k>6?1:0)
    const face=[A[k-1],A[k],B[k],B[k-1]]
    m.face(east?face:face.reverse(),color,lawn&&k>1||k>6?15:9)
   }
   m.set(0,0)
   const strip=(a,b,c)=>m.set(0,2).face([a[0],a[1],b[1],b[0]],c,15)
   strip(A.walk,B.walk,0xc5b59b)
   if(east)strip(A.side,B.side,0xb6aea1)
   m.set(0,0)
   for(const j of [0,1]){
    m.face([A.walk[j],B.walk[j],B[3+j],A[3+j]],0x928978,10)
    if(east){
     const down=p=>[p[0],p[1]-.27,p[2]]
     m.face([A.side[j],B.side[j],down(B.side[j]),down(A.side[j])],0xa99980)
    }
   }
   A=B
  }
 }
 // The old platform reads mainly as a white horizontal run on the western skyline.
 const X=-3050.9,Z=2783.3,m=batch(X,Z)
 const stage=new Frame({mesh:m,lod:0,trees:[],inscriptions:[]},X,17.821,Z,.116)
 stage.box(0,-2.901,0,27.77,5.832,19.233,0xac9d8a,0,10,false,0xb3a995)
 const chalk=0xe4dfcf
 function screen(f,w){
  const n=ceil(w/2.55),d=w/n
  for(let i=0;i<=n;i++){
   let x=i*d-w/2
   f.box(x,.518,0,.207,1.031,.201,chalk)
   f.pole(x,0,1.027,1.147,.163,0xdad3bf,6,1,.072)
   if(i<n){
    const k=x+d/2
    f.box(k,.191,0,d,.212,.153,0xd8d0bd)
    f.box(k,.704,0,d,.159,.142,chalk)
    for(let s of [-1,1])f.bar([k,.295,0],[k+s*.49,.63,0],.11,.122,chalk)
    f.box(k,.834,0,d,.084,.159,0xf3ebda)
   }
  }
 }
 for(let s of [-1,1]){
  screen(stage.at(13.61*s,0,0,PI/2),18.78)
  screen(stage.at(s*8.44,0,9.344),10.42)
  screen(stage.at(s*9.27,0,-9.353),8.673)
 }
 stage.box(0,.212,0,7.476,.46,7.476,0xb0a899)
 // 1987 account: four corners and a white screen. Only the silhouette is visible
 // beyond the west edge. Compare 2018-5, 2024 photo and the three port aerials.
 for(let i of [-1,1])for(let j of [-1,1]){
  stage.pole(i*3.05,j*3.05,.41,4.335,.193,0x943524,7)
  stage.pole(i*1.962,j*1.962,.41,6.82,.181,0x8e3421,7)
 }
 const tile=0xbc5327,verm=0x69261e
 for(let [base,w,to,h,hook] of [[4.132,4.51,1.786,1.57,.683],[6.408,3.093,.142,2.134,.853]]){
  for(let j=0;j<4;j++){
   const g=stage.at(0,base,0,j*1.57079633)
   g.box(0,-.131,w*.709,1.61*w,.393,.327,verm)
   const P=(t,u,z=0)=>{
    const q=mix(w,to,u)
    return [q*t,h*u*(.526+.474*u)+hook*t**4*(1-u)**2+z,q]
   }
   for(let k=0;k<8;k++){
    const t=k*.25-1,r=t+.25
    g.bar(P(t,0),P(r,0),.154,.151,0xe8a356)
    g.bar(P(t,0,-.155),P(r,0,-.155),.185,.213,verm)
    for(let l=0;l<4;l++)g.face([P(t,l/4),P(r,l/4),P(r,(l+1)/4),P(t,(l+1)/4)],tile)
   }
   for(let k=0;k<4;k++)g.beam(P(1,k/4),P(1,(k+1)/4),.089,0xe59c46,5)
  }
 }
 stage.box(0,5.916,0,3.661,1.423,3.661,0x752a20)
 stage.lathe(0,0,[[8.43,.317],[8.869,.315],[9.012,.189],[9.207,.262],[9.479,.12],[9.655,.213],[9.928,.081]],0xd39434,7)
}
