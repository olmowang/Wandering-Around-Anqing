import {marketPortal} from './east23-market.mjs'
import {lakeFront} from './east23-lake.mjs'
// Huazhong West and its side streets. A street front names an edge of the
// original ring, so the cut corners and the lanes between slabs stay open.
import {ordinary,rand,tint} from './street-walls.mjs'
import {facesInClear} from './frontage-space.mjs'
import {shops,glazing} from './east23-fronts.mjs'
import {specialFront,schoolBase} from './east23-corners.mjs'
const {min,max,round}=Math
const metal=0xa5a49c,shadow=0x484848
function compressor(q,x,y,z){
 q.box(x,y,z+.2,.916,.602,.41,0xc7c5b7)
 q.panel(x-.12,y,z+.421,.456,.441,0x636563)
 q.panel(x+.291,y,z+.427,.091,.403,0x8e9494)
 q.panel(x,y-.302,z+.425,.947,.052,shadow)
}
// One indented stairwell separates every few balcony stacks. Solid
// upstands and glazed runs use distinct wall returns on the exposed ends.
function domestic(q,low,cap,levels,wall,kind,seed){
 if(levels<1||cap-low<1.23)return
 const w=q.width,n=max(1,round(w/(kind==='hotel'?4.25:3.96))),p=w/n,dh=(cap-low)/levels
 if(kind==='cream'){
  const span=w/n
  for(let j=0;j<levels;j++)for(let i=0;i<n;i++){
   const u=(i+.5-n*.5)*span
   glazing(q,u,low+dh*(j+.52),.084,span*.58,dh*.486,2,0x6c7675)
  }
  return
 }
 if(kind==='hotel'){
  ordinary(q,0,low,cap,.035,w-.07,n,levels,wall)
  for(let j=0;j<levels;j++)q.box(0,low+dh*(j+.105),.081,w-.022,.123,.202,tint(wall,.65))
  return
 }
 const pale=kind==='plain'||kind==='brick'||kind==='rose'||kind==='low',cages=kind==='screen'||kind==='terrace'
 const long=kind==='terrace'?5:4
 const feature=kind==='brick'?0xb78268:kind==='rose'?0xbc8777:wall
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*p,s=seed+i*59,part=(i+seed)%long
  const side=(kind==='terrace'?Math.floor(i/9)%3:0)
  const finish=side===2?0xb07c64:side===1?0x8d776a:feature
  const edge=kind==='brick'&&part===1
  const balcony=!pale&&(kind==='rails'||part<2||cages&&part===2)
  const depth=balcony?(part===1?.676:.508):edge?.227:.059
  const tone=tint(finish,part===long-1?.9:1.02)
  if(depth>.09){
   q.wall([x-p/2,.001],[x-p/2,depth],low,cap,tone)
   q.wall([x+p/2,depth],[x+p/2,.001],low,cap,tint(tone,.873))
   q.box(x,cap-.013,depth*.494,p,.114,depth+.113,tint(finish,.79))
  }
  if(!balcony){
   ordinary(q,x,low,cap,depth,p,1,levels,tone)
   if(kind==='brick'&&edge||kind==='rose'&&i%2===0)
    q.box(x-p*.45,(low+cap)*.5,depth+.068,.183,cap-low,.186,tint(wall,1.075))
   if(p>2.7&&i%3===1){
    const step=kind==='rose'?2:3
    for(let j=(i+1)%step;j<levels;j+=step)compressor(q,x+.16,low+dh*(j+.149),depth)
   }
   continue
  }
  // Return walls conceal the flat backing even when viewed from the curb.
  q.panel(x,(low+cap)*.5,depth,p,cap-low,tone)
  for(let j=0;j<levels;j++){
   const t=s+j*733,y=low+j*dh,muted=tint(finish,.726+.181*rand(t))
   const band=kind==='orange'?0xb3603a:kind==='rails'?0x9b7349:muted
   const z=depth+.035,height=dh*.621
   q.panel(x,y+.167*dh,z,p-.035,.318*dh,band)
   glazing(q,x,y+.605*dh,z,p-.162,height,3+(i%2),tint(0x566064,.81+.274*rand(t+33)),0x969895)
   q.box(x,y+.075,z-.054,p-.025,.133,.332,tint(band,1.107))
   if(cages&&rand(t+79)<.718||kind==='rails'){
    const zs=z+.149
    q.panel(x,y+dh*.267,zs,p-.085,.065,metal)
    q.panel(x,y+dh*.802,zs,p-.081,.048,metal)
    for(let k=-5;k<=5;k++)q.panel(x+p*k*.087,y+dh*.537,zs,.039,dh*.566,0x9c9c97)
    for(let k=0;k<2;k++)q.panel(x,y+dh*(.433+k*.181),zs+.01,p-.106,.036,0x8a8a84)
    if(rand(t+29)<.193)q.panel(x+p*.127,y+dh*.531,zs+.043,p*.242,dh*.385,[0xba846f,0x85928d,0x846460,0x647a8a][t%4])
   }
   if(rand(t+213)<.235)compressor(q,x-p*.209,y+.147*dh,z)
   if(j===levels-1||rand(t+5)<.115)
    q.box(x,y+dh*.979,z+.047,p-.038,.103,.656,rand(t+3)<.273?0x4a6878:0x635851)
  }
  if(part===1){
   q.box(x+p*.492,(low+cap)*.5,depth+.064,.099,cap-low,.12,0x8b8880)
  }
 }
}
function front(q,kind,cap,lv,opts,seed){
 if(kind==='cream'){
  domestic(q,q.hill()+.173,cap,lv,opts.wall,kind,seed)
  return
 }
 const top=min(cap-.163,max(3.82,opts.shopHeight??4.12))
 if(specialFront(q,kind,top,cap,lv,opts,seed)||lakeFront(q,kind,top,cap,lv,opts,seed))return
 const tall=kind==='skirt'||kind==='brown'
 shops(q,q.width>4&&!opts.tight,top,opts,seed)
 if(lv<2)return
 if(tall){
  const y=top+(cap-top)/(lv-1)
  q.box(0,(y+top)*.5,.188,q.width-.01,y-top,.425,kind==='brown'?0x865d46:0x716454)
  if(kind!=='brown')glazing(q,0,top+(y-top)*.55,.429,q.width-.142,(y-top)*.756,max(2,round(q.width/1.43)),0x596162)
  q.box(0,y+.083,.28,q.width,.177,.67,0x827565)
  domestic(q,y+.161,cap,lv-2,opts.wall,'fold',seed)
 }else domestic(q,top+.133,cap,lv-1,opts.wall,kind,seed)
}
export function east23Facade({f,h,base,rings,opts,lv,seed}){
 const {wall,roof}=opts,cap=h-.308,r=rings[0].map(p=>f.inv(...p))
 if(opts.front[2]==='marketPortal')return marketPortal(f.edge(r[2],r[3]),base,h)
 if(opts.front[2]==='school')schoolBase(f,r,base,cap,wall,roof)
 else f.m.prism(rings,f.y+base,f.y+cap,wall,roof)
 for(let i=0;i<r.length;i++){
  const face=f.edge(r[i],r[(i+1)%r.length]),kind=opts.front[i]
  if(face.width<.53)continue
  face.block(0,-.095,face.width,.19,cap-.085,h-.02,tint(wall,.861),tint(wall,1.079))
  for(const q of facesInClear(face,kind?1.56:.215,1.27)){
   if(kind)front(q,kind,cap-.103,lv,opts,seed+23*i)
   if(i===opts.awningEdge&&q.width>9){
    // A blue awning and short drying frame on the north of Yiguang West.
    const w=q.width*.314,x=-w*.691,b=q.at(x,0,0)
    b.face([[-w*.5,3.337,.181],[-w*.5,3.032,1.21],[w*.5,3.032,1.21],[w*.5,3.337,.181]],0x3e607d)
    b.panel(0,2.924,1.217,w,.214,0x365a78)
    for(let k of [-1,1])b.bar([w*.426*k,2.462,.19],[w*.426*k,3.017,1.157],.041,.053,metal)
    const a=q.at(w*.608,0,0)
    for(let k of [-1,1])a.box(k*1.122,6.346,.935,.052,.048,1.094,metal)
    a.box(0,6.345,1.446,2.303,.047,.039,metal)
    for(let k=-1;k<=1;k++)a.panel(.659*k,5.713,1.441,.537,1.183,[0x764747,0xb3aa94,0x50698a][k+1])
   }
   if(!kind&&q.width>2.1){
    const low=opts.front[2]==='school'&&i===0?4.48:q.hill(0,.1)+.202
    ordinary(q,0,low,cap-.134,.043,q.width-.112,max(1,round(q.width/3.719)),lv,tint(wall,.962),0)
   }
  }
 }
 if(opts.core){
  const [X,Z,w,d]=opts.core,[u,v]=f.inv(X,Z),height=lv>3?1.64:.57
  f.block(u,v,w,d,cap,cap+height,tint(wall,.946),tint(roof,1.11))
  f.box(u,cap+height+.039,v,w+.213,.088,d+.184,tint(roof,1.245))
 }
 // Low sheet-metal enclosures on some long roofs. Their positions
 // are kept inside the roof edge and away from the stair bulkhead.
 for(const [i,p,depth] of opts.sheds||[]){
  const a=f.edge(r[i],r[(i+1)%r.length]).at(p,cap,-depth)
  const c=(i+seed)%3===0?0x617b8c:0x746662
  a.block(0,0,3.353,1.847,0,.836,tint(wall,.838),c)
  a.box(0,.871,0,3.587,.093,2.052,c)
  for(let j=-1;j<=1;j++)a.panel(j*.917,.474,.942,.764,.412,0x525959,5)
 }
 if(opts.mast){
  const [u,v]=f.inv(...opts.mast)
  f.pole(u,v,cap,h+4.6,.067,metal,6)
  for(const k of [-1,1]){
   f.box(u+k*.32,h+3.03,v,.194,1.421,.133,metal)
   f.box(u+k*.205,h+2.671,v,.401,.09,.081,shadow)
  }
 }
}
