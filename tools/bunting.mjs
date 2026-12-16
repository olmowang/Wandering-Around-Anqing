// Occasional holiday display with five-star red flags,
// without text or advertising.
import {PI,sin,cos,atan2,rand,Frame} from './architecture.mjs'
export function bunting(f,along){
 if(!f.hi)return
 for(const [i,[s,side,start,h,arm,tilt]] of [
  [39.314,1,3.594,4.113,1.94,.097],
  [43.139,1,3.589,2.996,1.568,.104],
  [49.845,-1,3.227,2.782,1.396,.158],
  [54.225,1,3.223,2.735,1.357,.154],
  [63.329,-1,3.145,2.771,1.312,.073],
  [70.023,1,3.209,2.856,1.363,.122],
  [82.708,-1,3.181,2.868,1.329,.145]
 ].entries()){
  const stage=new Frame(f.job,...along(s))
  const [x,y,z]=stage.P((start-arm+.352)*side,h,0)
  const g=new Frame(f.job,x,y,z,stage.a+.074*sin(51*i))
  const drift=.017+.032*rand(i*128+331)
  // Vertical display. Rotate the flag's 30 by 20 hoist grid on the
  // sleeve. Use cosine phase so opposite sides occupy the same cloth.
  const pose=(u,v,d=0)=>{
   const U=(v-10)*.032,V=u*.032
   const bulge=V*V*drift*(1+.53*cos(v*.537+i)+.381*sin(.53*u-.618*v))
   return [U+.046*V*side,-V-side*tilt*U-.023,bulge+d]
  }
  const mount=arm-.352
  const a=[side*mount,-mount*tilt,0],b=[-.354*side,.354*tilt,0]
  g.beam(a,b,.014,0x5b5956,7)
  g.box(a[0],a[1],a[2],.139,.186,.119,0x514946)
  g.beam([-.327*side,.327*tilt,0],[.327*side,-.327*tilt,0],.023,0xf8f3e8,7)
  const n=8,m=6
  for(let u=0;u<n;u++)for(let v=0;v<m;v++){
   let p=30*u/n,q=20*v/m,l=30/n,k=20/m
   const c=0xe71c24
   g.face([pose(p,q),pose(p+l,q),pose(p+l,q+k),pose(p,q+k)],c,1)
  }
  for(let [u,v,r] of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
   const a=r>1?-PI*.5:atan2(5-v,5-u)
   for(let d of [-.0036,.0036]){
    const at=k=>{
     const len=k%2?r*.381966:r,t=a+k*PI/5
     return pose(u+len*cos(t),v+len*sin(t),d)
    }
    for(let j=0;j<10;j++)g.face([pose(u,v,d),at(j),at(j+1)],0xffdc26,1)
   }
  }
 }
}
