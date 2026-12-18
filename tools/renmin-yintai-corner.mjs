// Dual-aerial bow and No.16 ground-view cladding. Use ordinary street detail;
// no surveyed heights, branded tenants, unit names, or invented rear volume.
import {min,max,round,polyArea} from './architecture.mjs'

const upperPlan=[
 [558.4,2544.6],[578.0,2543.0],[589.8,2540.9],[594.9,2535.1],[597.0,2526.2],[598.5,2519.3],
 [608.0,2517.8],[610.6,2520.6],[611.1,2526.6],[609.4,2533.2],
 [605.8,2539.1],[600.4,2545.0],[593.7,2550.2],[586.2,2553.0],[574.5,2554.3],[558.4,2554.5]
]
const topRimPlan=[
 [559.6,2545.3],[579.0,2544.1],[590.1,2542.4],[596.5,2535.4],[598.8,2526.4],[599.5,2520.2],
 [606.7,2519.0],[609.3,2521.3],[609.7,2526.0],[608.1,2532.3],
 [604.6,2538.2],[599.5,2544.0],[592.9,2548.9],[585.9,2551.5],[574.5,2552.9],[559.6,2553.1]
]
const directed=p=>polyArea(p)<0?p:[...p].reverse()
export function yinTaiCorner({f,h,base,wall,roof,rings}){
 const p=directed(rings[0].map(p=>f.inv(...p)))
 const q=directed(upperPlan.map(p=>f.inv(...p)))
 const top=topRimPlan.map(p=>f.inv(...p))
 const bay0=3.17,cap=h-.34,plaster=0xc5bdae,stone=0xaaa396,shop=0x554f45,trim=0xbeb9ab,glass=0x51666b
 const rim=0x8f8c81, facade=(e)=>e.z>2548 || (e.x>597&&e.z>2521)
 f.prism(q,base,bay0-.28,wall,roof)
 f.prism(p,bay0-.32,bay0+.19,stone,trim)
 f.prism(q,bay0+.18,cap,plaster,0xafa595)
 f.prism(top,cap+.004,cap+.14,0x918677,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  if(!facade(e))continue
  const count=max(1,round(e.width/4.9)),bx=e.width/count
  for(let j=0;j<count;j++){
   const x=(j-(count-1)/2)*bx
   e.box(x-bx*.43,1.57,.20,.22,3.03,.43,stone)
  }
 }
 for(let i=0;i<q.length;i++){
  const e=f.edge(q[i],q[(i+1)%q.length])
  const front=facade(e)
  const n=max(1,round(e.width/(front?3.9:5))),pitch=e.width/n
  if(front)for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*pitch
   e.panel(x,1.52,.02,min(3.1,pitch*.76),2.37,shop)
   e.panel(x,1.58,.048,.079,2.38,trim)
  }
  if(front)for(const y of [6.52,cap-.09])
   e.box(0,y,.075,e.width+.04,.15,.29,rim)
  for(const y of [4.78,8.1])for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*pitch,w=min(pitch*.70,2.15)
   e.panel(x,y,.012,w,1.66,glass)
   if(front){
    e.panel(x,y,.033,.09,1.68,trim)
    e.box(x,y-.91,.09,w+.16,.13,.28,rim)
   }
  }
 }
}
