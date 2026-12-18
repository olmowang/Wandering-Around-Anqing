// Site 011: an exterior open landscape ring, never a recovered fifth tank.
// The local terrain stays untouched. Visible steps rise from the extant hill grid.
import {TAU,PI,H,sin,cos,tint} from './architecture.mjs'
const rim=22.05, wall=0xc7c6b6, paving=0xd4cdb4
const grass=[0x758048,0x758049,0x747f47,0x748048]
function loop(m,Q,a,b,r0,r1,dy,c,n=48){
 for(let j=0;j<n;j++){
   const l=a+(b-a)*j/n,u=a+(b-a)*(j+1)/n
   m.quad(Q(r0,l,dy),Q(r1,l,dy),Q(r1,u,dy),Q(r0,u,dy),c)
 }
}
function edge(m,Q,a,b,r,y0,y1,c,n=48){
 for(let j=0;j<n;j++){
  const l=a+(b-a)*j/n,u=a+(b-a)*(j+1)/n
  m.quad(Q(r,l,y0),Q(r,u,y0),Q(r,u,y1),Q(r,l,y1),c)
 }
}
export function ecdTank011({f,opts}){
 const m=f.m,[x,z]=opts.center
 const Q=(r,a,dy)=>{
   const u=x+r*sin(a),v=z+r*cos(a)
   return [u,H(u,v)+dy,v]
 }
 // Grass is an extremely shallow conformal finish, tessellated to follow grade.
 for(let row=0;row<8;row++){
   const a=row*2.68,b=(row+1)*2.68
   if(row===0){
     for(let j=0;j<48;j++)m.tri(Q(0,0,.088),Q(b,TAU*j/48,.088),Q(b,TAU*(j+1)/48,.088),grass[j%4])
   }else loop(m,Q,0,TAU,a,b,.088,grass[row%4])
 }
 // Western bank: radial pale stone treads and inner risers, based on the as-built arc.
 const lo=-3.08,hi=-.40,r0=12.16,step=1.052
 for(let k=0;k<8;k++){
   const a=r0+step*k,b=a+step-.02,up=.145+.222*k
   const col=tint(0xbcc1be,.965+.018*(k%3))
   loop(m,Q,lo,hi,a,b,up,col,53)
   edge(m,Q,lo,hi,a,up-.222,up,tint(col,.83),53)
   for(const t of [lo,hi])m.quad(Q(a,t,.09),Q(b,t,.09),Q(b,t,up),Q(a,t,up),0xa7a89c)
   // Surface breaks at photographed corridor margins; not a new traversable route.
 }
 loop(m,Q,lo,hi,20.50,rim,1.82,0xc0bfac,55)
 edge(m,Q,lo,hi,rim,-.035,1.82,0xaaab98,55)
 // Low west-bank retaining profile and the shallower open east curve.
 for(const [a,b,h] of [[-.40,-.25,.82],[-.16,2.99,.86],[3.10,3.203,.73]]){
   loop(m,Q,a,b,21.12,rim,h,wall,38)
   edge(m,Q,a,b,rim,-.032,h,0xadb0a0,38)
   edge(m,Q,b,a,21.12,.088,h,0xbebfae,38)
 }
 // The light bent strip inside the ring, as seen overhead. No scene routing or cut terrain.
 const A=[[-.36,-21.20],[2.04,-7.85],[4.38,6.7],[-3.14,21.04]]
 const hv=([u,v])=>[x+u,H(x+u,z+v)+.112,z+v]
 const width=1.27
 const unit=(x,z)=>{const l=Math.hypot(x,z);return [x/l,z/l]}
 const pathEdges=A.slice(0,-1).map(([x,z],j)=>unit(A[j+1][1]-z,x-A[j+1][0]))
 const normal=A.map((_,j)=>{
   if(j===0)return pathEdges[0].map(v=>v*width)
   if(j===A.length-1)return pathEdges[j-1].map(v=>v*width)
   const [x,z]=unit(pathEdges[j-1][0]+pathEdges[j][0],pathEdges[j-1][1]+pathEdges[j][1])
   const k=width/(x*pathEdges[j][0]+z*pathEdges[j][1])
   return [x*k,z*k]
 })
 for(let j=0;j+1<A.length;j++){
   const a=A[j],b=A[j+1],n=normal[j],m0=normal[j+1],d=[b[0]-a[0],b[1]-a[1]]
   const N=Math.ceil(Math.hypot(...d)/2)
   for(let k=0;k<N;k++){
    const q=(t,s)=>hv([a[0]+d[0]*t+s*(n[0]+(m0[0]-n[0])*t),a[1]+d[1]*t+s*(n[1]+(m0[1]-n[1])*t)])
    m.quad(q(k/N,-1),q((k+1)/N,-1),q((k+1)/N,1),q(k/N,1),paving)
   }
 }
}
