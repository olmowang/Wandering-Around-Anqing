// Dual-aerial bow and No.16 ground-view cladding. Use ordinary street detail;
// no surveyed heights, branded tenants, unit names, or invented rear volume.
import {ac,rails,sash,shops} from './street-walls.mjs'
import {min,max,round,polyArea,tint,rand} from './architecture.mjs'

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
export function yinTaiCorner({f,h,lv,base,wall,roof,rings}){
 const p=directed(rings[0].map(p=>f.inv(...p)))
 const q=directed(upperPlan.map(p=>f.inv(...p)))
 const top=topRimPlan.map(p=>f.inv(...p))
 const bay0=3.894,cap=h-.34,plaster=0xc6c2b4,stone=0xaaa396,trim=0xbeb9ab,glass=0x51666b
 const rim=0x8f8c81, facade=(e)=>e.z>2548 || (e.x>597&&e.z>2521)
 f.prism(q,base,bay0-.28,wall,roof)
 f.prism(p,bay0-.32,bay0+.19,stone,trim)
 f.prism(q,bay0+.18,cap,plaster,0xafa595)
 f.prism(top,cap+.004,cap+.14,0x918677,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  if(!facade(e))continue
  const count=max(1,round(e.width/4.9)),bx=e.width/count
  // Independent shop colonnade. The setback remains open below the fascia.
  e.box(0,bay0-.462,.032,e.width+.012,1.106,.291,0xb7b3a8)
  e.box(0,bay0+.154,.085,e.width+.127,.117,.394,0xa39b8e)
  if(e.z>2555||e.x>602){
   const sign=e.x>602?0x507739:i===0?0x843b34:0xa89377
   e.box(0,bay0-.445,.227,e.width-.018,.874,.192,sign)
   if((i===6||i===0)&&e.width>6.8)e.text(e.x>602?'便 利 店':'生 活 用 品',0,bay0-.45,.356,min(3.452,e.width*.578),.548,0xf5e6ca,0,{bold:true})
  }
  for(let j=0;j<count;j++){
   const x=(j-(count-1)/2)*bx
   e.box(x-bx*.454,1.454,-.034,.368,3.026,.515,stone)
   e.box(x-bx*.454,.231,-.032,.432,.615,.586,rim)
   e.box(x-bx*.454,2.741,-.012,.513,.22,.599,trim)
  }
 }
 for(let i=0;i<q.length;i++){
  const e=f.edge(q[i],q[(i+1)%q.length])
  const front=facade(e)
  const n=max(1,round(e.width/(front?3.9:5))),pitch=e.width/n
  if(front)shops(e,-e.width/2+.051,e.width/2-.051,n,bay0-.396,[0x493f38,0x625d51],1,plaster)
  const count=lv-1,rise=(cap-bay0)/count
  const balcony=front&&e.x<595.4
  if(front){
   for(let k=0;k<=count;k++){
    const rib=k===0||k===count
    if(!rib&&!balcony)continue
    e.box(0,bay0+rise*k-.048,.083,e.width+.023,rib?.227:.142,rib?.412:.254,rim)
   }
  }
  for(let l=0;l<count;l++)for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*pitch,y=bay0+(l+.563)*rise
   if(!front){
    e.panel(x,y,.034,min(pitch*.52,1.85),1.52,glass)
    continue
   }
   const W=pitch*(balcony?.878:.886),seed=i*751+l*83+j
   if(balcony&&l>0&&(j!==n-1||l>=3||n<3)){
    const bay=e.at(x,y,0),facing=tint(plaster,.814+.266*rand(seed+76))
    bay.box(0,-.365,.443,W+.173,1.99,.879,0x918f89)
    bay.box(0,-1.21,.526,W+.354,.198,1.152,facing)
    bay.box(0,-.842,.498,W+.194,.612,1.077,facing)
    sash(bay,0,.17,.873,W-.158,1.485,4,0x948e84,tint(glass,.584+.264*rand(seed)),{sill:.192,flat:true})
    if((l+j+i)%3!==0)rails(bay,0,1.181,-.635,W-.069,1.286,.238,0x585954)
    if(rand(seed+284)>.648)ac(bay,-W*.282,-.879,1.049)
   }else{
    sash(e,x,y,.021,W,1.374,4,trim,tint(glass,.798+rand(seed)*.284),{sill:.143,flat:true})
    if((l+2*j+i)%5===0)ac(e,x+W*.212,y-.832,.037)
   }
  }
 }
 // Tall narrow service bay marks the change from stacked balconies to
 // the continuous pale ribbon on the tighter eastern turn.
 const [x,z]=f.inv(595.129,2548.473)
 const bay=f.at(x,0,z,-.696)
 bay.block(0,0,3.842,2.238,bay0+.16,cap+2.216,0xd0c6a8,roof)
 bay.box(0,cap+2.259,0,4.087,.175,2.412,rim)
 for(let l=1;l<lv;l++){
  const y=bay0+(l-.489)*(cap-bay0)/(lv-1)
  sash(bay,0,y,1.109,1.636,1.204,2,trim,glass)
 }
}
