// Reuse the two model axes rather than centring the walk on the mean
// carriageway. The west slip is a separate road. z increases southwards.
import {H,read,out} from './geometry.mjs'
import {chain} from './jin-streets.mjs'
const roads=read(out+'roads.json')
export function axis(key,vertical=true){
 const pts=roads.find(a=>a[0]===key)[7].map(([x,y])=>vertical?[-y,x]:[x,-y])
 return s=>{
  for(let i=1;i<pts.length;i++){
   const [a,b]=pts[i-1],[u,v]=pts[i]
   if((s-a)*(s-u)<=0&&a!==u)return b+(v-b)*(s-a)/(u-a)
  }
  throw Error('北口路段采样越界 '+key+' '+s)
 }
}
export const ycEast=axis('w357529230'),ycWest=axis('w424803756')
export const eastWalk=z=>[ycEast(z)+9.65,z]
function ground(z){
 const gap=Math.min(Math.abs(z-1810.05),Math.abs(z-1949.48))
 return .177+.129*Math.min(1,Math.max(0,(gap-2.93)/1.92))
}
export function walkYicheng(sample){
 const approach=[[-1225.38,1592.74],[-1234.66,1592.51],[-1238.51,1593.23],[-1241.74,1595.48]]
 const {length,stops,at}=chain([...approach,...[1599.8,1603,1702.8,1805.22,1810.05,1814.91,1944.58,1949.48,1954.38,1987.74].map(eastWalk)])
 const walk=s=>{
  const [x,z]=at(s)
  return [x,H(x,z)+ground(z),z]
 }
 return {...sample('yichengbei','宜城路 · 菱湖南路至百花亭街','沿御景国际的弧形玻璃街角向南，过吉祥街，到百花亭街口看弧窗楼。',walk,0,length,2.45,-9,4,.385,1.31,stops),aliases:'七仙女 皖源国际大酒店 御景国际 吉祥街 百花亭街 老卫校巷 宜城路北段'}
}
