// Offline stone carving. Strokes are blended into a local distance grid, then a
// surface net places one vertex in each cut cell. Only the finished mesh ships.
import {Frame,clamp,min,max,abs,sin,cos,sqrt,ceil,floor} from './architecture.mjs'

import {MeshoptSimplifier as simplifier} from 'meshoptimizer/simplifier'
await simplifier.ready
class Sculpture{
 constructor(step,origin,size){
  this.step=step
  this.base=origin
  let [w,h,d]=size.map(n=>ceil(n/step)+1)
  this.strides=[1,w,w*h]
  this.dim=[w,h,d]
  this.D=new Float32Array(w*h*d).fill(100)
  this.union=true
 }
 bend(g,pivot,angle,build){
  const c=cos(angle),s=sin(angle),[x,y,z]=g.P(...pivot),a=g.c,b=g.s
  const tx=(S,U,V,W)=>{
   const u=(U-x)*a+(W-z)*b,h=V-y,v=(W-z)*a-(U-x)*b
   return [x+a*u-b*(v*c+h*S),y+h*c-v*S,z+b*u+a*(v*c+h*S)]
  }
  this.transform=(u,v,w)=>tx(s,u,v,w)
  this.inverse=(u,v,w)=>tx(-s,u,v,w)
  build()
  this.transform=this.inverse=null
 }
 apply([x,y,z],[X,Y,Z],dist,k=.026,sub=false){
  if(this.transform){
   const P=[]
   for(let i of [x,X])for(let j of [y,Y])for(let l of [z,Z])P.push(this.transform(i,j,l))
   const bounds=fn=>[0,1,2].map(i=>fn(...P.map(p=>p[i])))
   ;[x,y,z]=bounds(min);[X,Y,Z]=bounds(max)
   const original=dist
   dist=(i,j,l)=>original(...this.inverse(i,j,l))
  }
  const v=this.step,A=this.base,T=this.dim,D=this.D
  let pad=k+2.96*v
  let u=max(0,floor((x-pad-A[0])/v)),t=max(0,floor((y-pad-A[1])/v)),w=max(0,floor((z-pad-A[2])/v))
  let U=min(T[0]-1,ceil((X+pad-A[0])/v)),L=min(T[1]-1,ceil((Y+pad-A[1])/v)),W=min(T[2]-1,ceil((Z+pad-A[2])/v))
  let [a,b,c]=this.strides
  for(let l=w;l<=W;l++)for(let j=t;j<=L;j++)for(let i=u;i<=U;i++){
   let p=i+j*b+l*c
   let sd=dist(i*v+A[0],j*v+A[1],l*v+A[2])
   if(!Number.isFinite(sd))throw Error('bad carving sample')
   let s=sub?-D[p]:D[p]
   let diff=max(k-abs(s-sd),0)
   let d=min(s,sd)-diff*diff*.25/k
   D[p]=sub?-d:d
  }
 }
 ellipsoid(f,x,y,z,rx,ry,rz,fall=0,k=0.026,sub=false){
  const [u,h,v]=f.P(x,y,z),m=max(rx,rz)+abs(fall),c=f.c,t=f.s,r=min(rx,ry,rz)
  this.apply([u-m,h-ry,v-m],[u+m,h+ry,v+m],(X,Y,Z)=>{
    let a=X-u,b=Z-v,g=(Y-h)/ry,i=(a*c+b*t)/rx,j=(b*c-a*t-fall*g)/rz
    let k=i*i+g*g+j*j
    let norm=sqrt(k)
    return (norm-1)*norm/(sqrt((i/rx)**2+(g/ry)**2+(j/rz)**2)+.000001)
  },min(k,r*.612),sub)
 }
 beam([x,y,z],[X,Y,Z],r,c,n,flag,R=r){
  this.segment([x,y,z],[X,Y,Z],r,R)
 }
 segment([x,y,z],[X,Y,Z],r,R=r,sub=false){
  const m=max(r,R),a=X-x,b=Y-y,c=Z-z,L=1/(a*a+b*b+c*c+1e-9)
  this.apply([min(x,X)-m,min(y,Y)-m,min(z,Z)-m],[max(x,X)+m,max(y,Y)+m,max(z,Z)+m],(u,v,w)=>{
   let dx=u-x,dy=v-y,dz=w-z
   let t=clamp(L*(a*dx+b*dy+c*dz),0,1)
   dx-=t*a;dy-=t*b;dz-=t*c
   return sqrt(dx*dx+dy*dy+dz*dz)-r-(R-r)*t
  },sub?.009:min(.56*m,.027),sub)
 }
 profile(f,pts){
  const n=pts.length
  let bounds=pts.map(([y,x,z,r,R])=>[...f.xz(x,z),max(r,R)])
  const c=f.c,t=f.s,uy=f.y,ux=f.x,uz=f.z
  this.apply([min(...bounds.map(([x,z,r])=>x-r)),uy+pts[0][0],min(...bounds.map(([x,z,r])=>z-r))],[max(...bounds.map(([x,z,r])=>x+r)),uy+pts[n-1][0],max(...bounds.map(([x,z,r])=>z+r))],(x,y,z)=>{
   let h=y-uy
   let i=1
   for(;i<n-1&&pts[i][0]<h;i++);
   let a=pts[i-1],b=pts[i],l=clamp((h-a[0])/(b[0]-a[0]),0,1),L=1-l
   let u=c*(x-ux)+t*(z-uz)-L*a[1]-l*b[1],v=c*(z-uz)-t*(x-ux)-L*a[2]-l*b[2]
   let rx=L*a[3]+l*b[3],rz=L*a[4]+l*b[4]
   return max((sqrt((u/rx)**2+(v/rz)**2)-1)*min(rx,rz),pts[0][0]-h,h-pts[n-1][0])
  },.062)
 }
 sample([x,y,z]){
  if(this.transform)[x,y,z]=this.transform(x,y,z)
  const [a,b,c]=this.base,h=this.step,[W,H,D]=this.dim
  const u=(x-a)/h,v=(y-b)/h,w=(z-c)/h
  let i=floor(u),j=floor(v),k=floor(w)
  if(i<0||i>=W-1||j<0||j>=H-1||k<0||k>=D-1)return h*.99
  const f=(this.surface??=this.D.slice()),m=i+j*W+k*W*H,d=W*H
  let l=u-i,e=v-j,t=w-k
  let c00=(1-l)*f[m]+l*f[m+1],c10=(1-l)*f[m+W]+l*f[m+W+1]
  let c01=(1-l)*f[m+d]+l*f[m+d+1],c11=(1-l)*f[m+d+W]+l*f[m+d+W+1]
  return (1-t)*((1-e)*c00+e*c10)+t*((1-e)*c01+e*c11)
 }
 trace(g,pts,r=.015,carve=true,limit=1.31,threshold=-.12,bias=0){
  let last,old
  const q=g.s,v=g.c
  for(let p of pts){
   const m=old?ceil(Math.hypot(p[0]-old[0],p[1]-old[1])/.013):1
   for(let i=1;i<=m;i++){
    const a=i/m,x=old?p[0]*a+old[0]*(1-a):p[0],y=old?p[1]*a+old[1]*(1-a):p[1]
    const [u,h,w]=g.P(x,y,0)
    let b=limit,d=0
    while(b>=threshold){
      d=this.sample([u-b*q,h,w+b*v])
      if(d<.0016)break
      b-=min(.028,d)
    }
    if(b<threshold){last=null;continue}
    b=b-d+bias
    let cur=[u-b*q,h,w+b*v]
    if(last&&Math.hypot(last[0]-cur[0],last[1]-cur[1],last[2]-cur[2])<.067)this.segment(last,cur,r,r,carve)
    last=cur
   }
   old=p
  }
 }
 mesh(f,colour,goal){
  const A=this.base,h=this.step,[X,Y,Z]=this.dim,D=this.D,U=this.strides
  const [x,y,z]=U,B=[0,x,y,x+y,z,x+z,y+z,x+y+z]
  const ids=new Int32Array(D.length).fill(-1),target=f.m
  let points=[],normals=[],indices=[]
  const m={vert(p,n){let id=points.length/3;points.push(...p);normals.push(...n);return id},idx:indices}
  // q is the cell at the positive corner of the three edges being checked.
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){
   let q=i+y*j+k*z
   let mask=0
   for(let l=0;l<8;l++)if(D[q+B[l]]<0)mask|=1<<l
   if(mask===0||mask===255)continue
   if(i<1||j<1||k<1||i>=X-2||j>=Y-2||k>=Z-2)throw Error('sculpture outside carving volume '+[i,j,k])
   let R=[0,0,0],N=[0,0,0],number=0
   for(let a=0;a<3;a++){
    let b=1<<a
    for(let l=0;l<8;l++){
     if(l&b)continue
     let p=q+B[l],s=D[p],e=D[p+U[a]]
     if((s<0)===(e<0))continue
     let t=s/(s-e)
     if(s===0&&e===0)continue
     for(let g=0;g<3;g++){
      R[g]+=g===a?t:((l>>g)&1)
      let d=U[g]
      N[g]+=(D[p+d]-D[p-d])*(1-t)+(D[p+d+U[a]]-D[p-d+U[a]])*t
     }
     number++
    }
   }
   const u=A[0]+h*(i+R[0]/number),v=A[1]+h*(j+R[1]/number),w=A[2]+h*(k+R[2]/number)
   const L=1/(Math.hypot(...N)||1),nx=N[0]*L,nz=N[2]*L
   let id=ids[q]=m.vert(f.P(u,v,w),[nx*f.c-nz*f.s,N[1]*L,nx*f.s+nz*f.c],colour,1,[0,0])
   for(let a=0;a<3;a++){
    if((D[q]<0)===(D[q+U[a]]<0))continue
    const d=U[(a+1)%3],e=U[(a+2)%3]
    let i1=ids[q-d],i2=ids[q-d-e],i3=ids[q-e]
    if(i1<0||i2<0||i3<0)throw Error('non-manifold net')
    if(D[q]<0)m.idx.push(id,i1,i2,i2,i3,id)
    else m.idx.push(id,i3,i2,i2,i1,id)
   }
  }
  const count=points.length/3
  const [reduced,error]=simplifier.simplifyWithAttributes(new Uint32Array(indices),new Float32Array(points),3,new Float32Array(normals),3,[.013,.013,.013],null,3*goal,.012,['Prune','RegularizeLight'])
  if(!(error<.013))throw Error('sculpt simplification '+error)
  const map=new Int32Array(count).fill(-1)
  for(let v of reduced){
   if(map[v]===-1)map[v]=target.vert(points.slice(v*3,v*3+3),normals.slice(v*3,v*3+3),colour,1,[0,0])
   target.idx.push(map[v])
  }
 }
}
export function sculpt(f,step,origin,size,draw,colour){
 const grid=new Sculpture(step,origin,size)
 const g=new Frame({mesh:grid,lod:2})
 draw(g,grid)
 grid.mesh(f,colour,13250)
}
