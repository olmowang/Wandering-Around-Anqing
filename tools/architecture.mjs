// Measured dimensions are metres. X east, Y up, Z south. Local façades face +Z.
// Separate local frames avoid conflating site bearing with individual wings.
import {read,H,rotate,ring2,Mesh,tint,rand,mix,clamp,polyArea,blend,triangles} from './geometry.mjs'
export {read,H,rotate,ring2,Mesh,tint,rand,mix,clamp,polyArea,blend,triangles}
export const {sin,cos,tan,PI,atan2,abs,round,hypot,sqrt,max,min,floor,ceil}=Math
export const D=PI/180,TAU=PI*2,TAU8=PI/4
export const sites={yingjiang:read('work/yingjiang-osm.json')}
export const color={brick:0x99624f,slate:0x444b50,tile:0x585954,slateLight:0x696a66,porcelain:0xefe9dc,smoke:0xbcb8a9,stone:0xb3aea2,wood:0x643328,claret:0x7d3325,cream:0xe9d9b7,shadow:0x302b2b,glass:0x628095,bronze:0x574333,gold:0xe5b555,ox:0x923925}
export const circle=(x,z,r,n=8,a=0,r2=r)=>Array.from({length:n},(_,i)=>[x+sin(TAU*i/n+a)*r,z+cos(TAU*i/n+a)*r2])
export const wrap=(v,n)=>(v%n+n)%n
export const fix=(n,k=3)=>+n.toFixed(k)
export const rect=(x,z,w,d)=>ring2(x,z,w,d)
export const quadUV=(w,h,u=0,v=0)=>[[u,v],[u+w,v],[u+w,v+h],[u,v+h]]
export const avg=(...numbers)=>numbers.reduce((s,v)=>s+v,0)/numbers.length
export const highPoint=(key,offset=0)=>max(...sites[key].plan[0].map(([x,z])=>H(x,z)))+offset
export const local=(site,x,z,a=0)=>site.plan.map(r=>r.map(([X,Z])=>rotate(X-x,Z-z,-a)))
export const step=(n,fn)=>Array.from({length:n},(_,i)=>fn(i,n))
export const faceWidth=p=>hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])
export function bay(a,b,facade=true){
 const dx=b[0]-a[0],dz=b[1]-a[1],d=hypot(dx,dz)
 return [(a[0]+b[0])/2,(a[1]+b[1])/2,d,atan2(dz,dx)]
}
export class Frame{
 constructor(job,x=0,y=0,z=0,a=0){
  this.job=job;this.m=job.mesh;this.l=job.lod;this.hi=this.l===2;this.med=this.l>=1;this.x=x;this.y=y;this.z=z;this.a=a;this.c=cos(a);this.s=sin(a)
 }
 set(style=0,seed=0,id=0){this.m.set(id,style,seed);return this}
 xz(x,z){return [this.x+x*this.c-z*this.s,this.z+x*this.s+z*this.c]}
 P(x,y,z){return [this.x+x*this.c-z*this.s,this.y+y,this.z+x*this.s+z*this.c]}
 inv(x,z){return rotate(x-this.x,z-this.z,-this.a)}
 hill(x=0,z=0){return H(...this.xz(x,z))-this.y}
 at(x,y,z,a=0){return new Frame(this.job,...this.P(x,y,z),this.a+a)}
 edge(p,q,out=0,y=0){let [x,z,w,a]=bay(p,q);let b=this.at(x-out*sin(a),y,z+out*cos(a),a);b.width=w;return b}
 radial(a,d,y=0){return this.at(-d*sin(a),y,d*cos(a),a)}
 ring(a){return a.map(p=>this.xz(...p))}
 box(x,y,z,w,h,d,c,a=0,flag=1,bt=true,roof=c){this.m.box(...this.P(x,y,z),w,h,d,c,this.a+a,flag,bt,roof)}
 block(x,z,w,d,lo,hi,c,roof=c,a=0,flag=1,bt=false){this.box(x,(lo+hi)/2,z,w,hi-lo,d,c,a,flag,bt,roof)}
 pole(x,z,y0,y1,r,c,n=8,flag=1,r1=r,caps=true){this.m.pole(...this.xz(x,z),this.y+y0,this.y+y1,r,c,n,flag,r1,caps)}
 beam(a,b,r,c,n=6,flag=1,r1=r,caps=false){this.m.beam(this.P(...a),this.P(...b),r,c,n,flag,r1,caps)}
 bar(a,b,w,h,c,flag=1,bt=true){this.m.bar(this.P(...a),this.P(...b),w,h,c,flag,bt)}
 face(points,c,flag=1,uv=null){this.m.face(points.map(p=>this.P(...p)),c,flag,uv)}
 wall(a,b,lo,hi,c,flag=1,uv=null){this.m.wall(this.xz(...a),this.xz(...b),lo+this.y,hi+this.y,c,flag,uv)}
 pane(x,y,z,w,h){
  const p=[...this.P(x,y,z).map(v=>fix(v)),fix(this.a,5),fix(w),fix(h)]
  const list=this.m.glazing??=[]
  if(w<=.014||h<=.014||p.some(v=>!Number.isFinite(v)))throw Error('invalid balustrade')
  list.push(p)
 }
 panel(x,y,z,w,h,c,flag=1,uv=null){this.wall([x-w/2,z],[x+w/2,z],y-h/2,y+h/2,c,flag,uv)}
 flat(p,y,c,flag=1){this.m.flat([this.ring(p)],y+this.y,c,flag)}
 prism(p,lo,hi,c,roof=c,flag=1,bt=false){this.m.prism([this.ring(polyArea(p)>0?[...p].reverse():p)],lo+this.y,hi+this.y,c,roof,flag,bt)}
 loft(p,q,y0,y1,c,flag=1,cap=false){
  if(p.length!==q.length)throw Error('rings')
  for(let i=0;i<p.length;i++){let j=(i+1)%p.length
   this.face([[p[i][0],y0,p[i][1]],[p[j][0],y0,p[j][1]],[q[j][0],y1,q[j][1]],[q[i][0],y1,q[i][1]]],c,flag)
  }
  if(cap)this.flat(q,y1,c,flag)
 }
 lathe(x,z,profile,c,n=12,flag=1,caps=false){
  for(let i=1;i<profile.length;i++){
   let [y,r,co,fl]=profile[i-1],[Y,R]=profile[i]
   this.pole(x,z,y,Y,r,co??c,n,fl??flag,R,false)
  }
  if(caps){let [y,r]=profile.at(-1);if(r>0)this.flat(circle(x,z,r,n),y,c,flag)}
 }
 profile(p,x0,x1,c,flag=1,cover=true){
  // Extrude a closed y,z profile in x, e.g. gable or arch segment.
  for(let i=0;i<p.length;i++){
   const [y,z]=p[i],[Y,Z]=p[(i+1)%p.length]
   this.face([[x0,y,z],[x1,y,z],[x1,Y,Z],[x0,Y,Z]],c,flag)
  }
  if(cover)for(let tri of triangles([p])){
   this.face(tri.map(t=>[x0,...t]),c,flag)
   this.face(tri.map(t=>[x1,...t]).reverse(),c,flag)
  }
 }
 text(words,x,y,z,w,h,ink=0xf7daa1,bg=0,options={}){
  if(!this.hi)return
  const xyz=this.P(x,y,z).map(n=>fix(n))
  this.job.inscriptions.push([words,...xyz,fix(this.a,5),w,h,ink,bg,options])
 }
 tree(x,z,y,h,k=2,w=.93,shade=1){
  if(this.hi)this.job.trees.push([...this.P(x,y,z).map(n=>fix(n,2)),h,k,fix(rand(29+this.job.trees.length*891+round(this.z*9))),w,shade])
 }
}
export function railing(f,width,y=0,opt={}){
 const {h=.94,span=1.85,pillar=.145,c=0xd3cbbc,dense=false,solid=false,cap=c}=opt
 const n=ceil(width/span),v=width/n
 if(f.med||h>1.15)f.box(0,y+h*.86,0,width,.117,.125,cap)
 if(solid||dense||f.hi)f.box(0,y+.17,0,width,.117,.12,c)
 if(solid)f.box(0,y+.49*h,0,width,h*.68,.086,tint(c,.91))
 if(!f.med)return
 for(let i=0;i<=n;i++){
  let X=v*i-width/2
  f.box(X,y+h*.5,0,pillar,h,pillar,c)
  if(f.hi){
   f.box(X,y+h,0,pillar*1.16,.085,pillar*1.16,cap)
   f.pole(X,0,y+h+.04,y+h+.149,pillar*.55,c,5,1,pillar*.28)
   if(i<n&&dense)for(let j=1;j<6;j++)f.box(X+v*j/6,y+h*.49,0,.044,h*.66,.05,c)
  }
 }
}
export function stairs(f,w,h,depth,opt={}){
 let {n=max(2,round(h/.16)),c=0xbcb4a5,side=.23,wall=0,flag=1,rails=false}=opt
 // At the bottom landing, climbing toward negative Z.
 if(!f.hi&&n>12)n=Math.ceil(n*.6)
 if(!f.med)n=max(1,ceil(n/5))
 const run=depth/n,rise=h/n
 for(let j=0;j<n;j++)f.block(0,-(j+.5)*run,w,run+.001,-.27,(j+1)*rise,tint(c,.855),c,0,flag)
 if(side)for(let k of [-1,1]){
  const x=(w+side)*k*.5
  f.bar([x,rise,-.01],[x,h+rise,-depth],side,max(.3,rise*2),c)
  f.at(x,0,0).profile([[-.18,0],[0,0],[h,-depth],[-.18,-depth]],-side/2,side/2,tint(c,.83))
  if(wall)f.bar([x,wall*.5,0],[x,h+wall*.5,-depth],side*.82,wall,tint(c,.94))
  if(rails&&f.med){
   f.bar([x,.94,0],[x,h+.94,-depth],.128,.115,c)
   let posts=ceil(depth/1.7)
   for(let j=0;j<=posts;j++)f.box(x,h*j/posts+.5,-depth*j/posts,.15,1.08,.15,c)
  }
 }
}
export function archShape(w,h,base=0,n=14,rise=w/2){
 return [[-w/2,base],[w/2,base],...step(n+1,i=>[cos(i*PI/n)*w*.5,h+base-rise+sin(i*PI/n)*rise])]
}
export function arch(f,x,y,z,w,h,c=0x392d28,trim=0,band=.12,flag=1,rise=w/2,recess=.005,n=f.hi?14:7){
 const a=archShape(w,h,y,n,rise),b=archShape(w+band*2,h+band,y,n,rise+band)
 const arr=a.map(([u,v])=>[x+u,v,z]),outer=b.map(([u,v])=>[x+u,v,z])
 f.face(arr,c,flag)
 for(let j=1;j<arr.length;j++){
  const i=(j+1)%arr.length,Q=arr[j],P=arr[i],L=outer[j],R=outer[i],u=p=>[p[0],p[1],z+recess]
  if(recess>.012)f.face([P,Q,u(Q),u(P)],trim?tint(trim,.56):tint(c,1.6),1)
  if(trim){
   f.face([u(Q),u(L),u(R),u(P)],trim,1)
   if(recess>.012)f.face([R,L,u(L),u(R)],tint(trim,.79))
  }
 }
}
export function lantern(f,x,y,z,r=.35){
 const top=y+r,red=0xb73c1f,gold=0xd5a045
 f.pole(x,z,top,top+r*.64,r*.04,0x493c34,4)
 const layers=[[-1,.35],[-.89,.666],[-.594,1.093],[-.245,1.265],[.091,1.283],[.471,1.163],[.824,.807],[.95,.421]]
 f.lathe(x,z,layers.map(([a,b])=>[y+a*r,b*r]),red,16,6,true)
 for(let side of [-1,1])f.pole(x,z,y+side*r-r*.121,y+side*r+r*.11,.441*r,gold,12,6)
 f.pole(x,z,y-r*1.624,y-r,r*.091,0xae7637,6,6,r*.174)
 if(f.hi)for(let j=0;j<10;j++){
  const b=f.at(x,y,z,j*PI*.2)
  let A=[0,-r,.35*r]
  for(let i of [2,4,5,7]){
   const [a,d]=layers[i]
   const B=[0,a*r,d*r+.012];b.beam(A,B,r*.017,0xde8447,4,6);A=B
  }
 }
}
export function lattice(f,x,y,z,w,h,wood=0x67362d,panel=0x382826,div=4,window=true){
 f.panel(x,y,z,w,h,wood)
 if(!f.med)return
 const d=w/div
 for(let i=0;i<div;i++){
  const X=x-w/2+(i+.5)*d
  f.panel(X,y+h*.116,z+.01,d*.895,h*.63,panel,window?5:1)
  f.panel(X,y-h*.33,z+.013,d*.81,h*.203,tint(wood,.81))
  if(!f.hi)continue
  f.box(X-d*.45,y,z+.033,.069,h,.068,tint(wood,1.07))
  for(let l of [.42,.3,-.075,-.205,-.256])f.box(X,y+h*l,z+.036,d*.91,.057,.055,wood)
  f.box(X,y+.1*h,z+.021,.027,h*.568,.035,tint(wood,1.29))
  if(h>2.5)for(let k of [-1,1])f.panel(X+k*d*.213,y+h*.113,z+.031,.028,h*.584,tint(wood,1.21))
  if(w/div>.6)for(let k of [-1,1]){
   let p=f.at(X,y+h*.107,z+.048),r=d*.292
   p.bar([-r,0,0],[0,k*r,0],.028,.048,tint(wood,1.27));p.bar([0,k*r,0],[r,0,0],.028,.048,tint(wood,1.27))
  }
 }
}
