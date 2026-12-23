// A shrine-like black tiled shelter seen from the narrow upper walk.
// Reference dimensions are from fit-gallery.py. Two smaller related roofs are
// approximations derived from the shape of the adjacent roof outlines.
import {PI,abs} from './architecture.mjs'
export function galleryRoof(f,x,w,d){
 const large=x===-1462.2,k=large?1:x===-1336?.814:.748
 const a=large?2.79:w/2-.16,b=large?2.79:d/2-.291
 const height=large?3.574:3.125
 const red=0x953d32,trim=0x6b3029,slate=0x43494b
 f=f.at(0,0,large?.226:0)
 for(let i of [-1,1])for(let j of [-1,1]){
  const g=f.at(i*a,0,j*b)
  g.pole(0,0,-.017,height,.137*k+.037,red,12)
  g.lathe(0,0,[[-.014,.269],[.141,.267],[.179,.243],[.293,.208],[.324,.216],[.4,.187]],0xb7ae99,8)
  g.box(0,height-.295,0,.411,.131,.417,trim)
  g.box(0,height-.184,0,.612,.147,.61,red)
  g.box(0,height-.083,0,.789,.101,.791,trim)
 }
 const W=2*(a+.864),D=2*(b+.864),h=large?2.363:1.87*k
 const Y=height+.239
 f.box(0,Y-.215,0,W-.089,.303,D-.089,0x553326)
 f.box(0,Y-.055,0,W+.033,.098,D+.033,slate)
 for(let j=0;j<4;j++){
  const g=f.at(0,0,0,PI*j/2)
  const u=(j%2?D:W)/2,v=(j%2?W:D)/2
  g.box(0,height-.132,v-.864,2*u-1.2,.245,.337,trim)
  g.box(0,height-.274,v-.864,2*u-1.34,.092,.179,0x88392a)
  const node=(t,r)=>[(2*t-1)*u*(1-r),Y+h*r*(.886+.114*r)+(x===-1043.4?.493:.085)*Math.pow(abs(2*t-1),6)*(1-r),(1-r)*v]
  const N=6
  for(let i=0;i<N;i++){
   const q=i/N,s=(i+1)/N
   g.bar(node(q,0),node(s,0),.116,.11,0x3e4446)
   for(let l=0;l<4;l++){
    const L=l*.25,H=(l+1)*.25,P=(t,r)=>[u+(2*t-1)*u*(1-r),r*Math.hypot(v,h)]
    g.face([node(q,L),node(s,L),node(s,H),node(q,H)],slate,3,[P(q,L),P(s,L),P(s,H),P(q,H)])
   }
  }
  if(x===-1043.4){
   const end=node(1,0)
   g.beam(end,[end[0]+.103,end[1]+.391,end[2]+.087],.091,slate,7,1,.043,true)
  }
  for(let l=0;l<6;l++)g.beam(node(0,l/6),node(0,(l+1)/6),.104,0x454f54,7)
  for(let i=1;i<32;i++){
   let L=node((i-.22)/32,0),R=node((i+.22)/32,0)
   g.beam(L,R,.045,i%2?0x495157:0x393d41,5,1)
  }
 }
 f.lathe(0,0,[[Y+h-.221,.286],[Y+h+.016,.213],[Y+h+.103,.096],[Y+h+.208,.155],[Y+h+.325,.064],[Y+h+.495,.016]],slate,10)
}
