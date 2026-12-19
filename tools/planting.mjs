// Uneven, overlapping sprays break up the silhouette of a clipped hedge.
// Use one long core for the shade and faceted leaves for the sunlit edges.
import {rand,tint} from './geometry.mjs'
export function shrubbery(f,width,depth,base,height,seed=1,color=0x4d6936){
 const n=Math.ceil(width/.43),m=Math.max(2,Math.ceil(depth/.51))
 f.box(0,base+height*.416,0,width-.082,height*.852,depth-.131,tint(color,.78))
 for(let j=0;j<n;j++)for(let k=0;k<m;k++){
  const t=j*53+k*843+seed,s=rand(t+149),c=tint(color,.829+.347*rand(t+2))
  const x=(width-.24)*((j+.512+.21*rand(t))/n-.5),z=(depth-.221)*((k+.479)/m-.5)
  const r=.256+rand(t+909)*.105,y=base+height*(.941+.157*s)
  f.pole(x,z,base+height*.674,y-.083,r*.846,c,6,1,r)
  f.pole(x,z,y-.084,y+.046,r,tint(c,1.087),6,1,r*.536)
  if(k&&k<m-1||height<.52)continue
  const sign=k===0?-1:1
  for(let u=0;u<3;u++){
   const v=base+height*(.167+u*.261+rand(t+9+u)*.149)
   const X=x+.24*(rand(t+27*u)-.5),z=sign*(depth*.5-.123+.109*rand(t+782+u))
   f.pole(X,z,v-height*.187,v+.151,.17,tint(c,.771+.278*rand(t+89+u)),6,1,.258)
  }
 }
}
