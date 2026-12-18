import {max,min,polyArea,tint} from './architecture.mjs'
import {split} from './geometry.mjs'
// Three existing west alley frontages. Keep surveyed outline/heights, not independent property claims.
const profiles=[
 {wall:0xaf9f91,roof:0x5a5958,lip:0xbeb3a3,gl:0x454e55,rhythm:[.91,1.24,.86],deck:[[-.54,-.21,0x726b60],[-.21,.54,0x5a575a]],detail:[.16,-.08,.34,.35,.40]},
 {wall:0xa79a8e,roof:0x756761,lip:0xc1b2a1,gl:0x4d5256,rhythm:[1.26,.85,1.02],deck:[[-.54,.09,0x6f6059],[.09,.54,0x817267]],detail:[-.13,-.18,.26,.35,.35]},
 {wall:0xafaaa1,roof:0x79736c,lip:0xcaad91,gl:0x434e57,rhythm:[.92,1.03,.97,1.04],deck:[[-.54,.54,0x78736c]]}
]
function face(q,bottom,eave,lv,p,street){
 const w=q.width,ground=min(3.63,eave*.385),step=(eave-ground-.13)/max(1,lv-1)
 const weights=street?p.rhythm:Array(Math.max(1,Math.round(w/4.8))).fill(1)
 const total=weights.reduce((a,v)=>a+v,0)
 let left=-w/2
 for(let i=0;i<weights.length;i++){
  const bw=w*weights[i]/total,x=left+bw*.5;left+=bw
  if(street){
   const vw=bw*(i%3===1?.72:.83),top=ground-.17
   q.panel(x,top*.48,.028,vw,top*.90,tint(p.gl,.73+.044*(i%4)))
   q.block(x,.041,vw+.11,.19,top-.018,top+.133,tint(p.lip,.88))
   q.panel(x,top*.52,.054,.067,top*.82,tint(p.wall,.74))
   q.box(x,top-.57,.066,vw,.070,.065,tint(p.lip,.86))
   q.box(x,top*.12,.067,vw+.08,.085,.15,tint(p.lip,.92))
   const base=bottom-.01
   if(base<.13)q.block(x,.011,bw,.113,base,.13,tint(p.wall,.85))
  }
  for(let j=0;j<lv-1;j++){
   const main=ground+j*step
   const span=bw*(street?(i%4===1?.70:.54):.45),height=step*.51,y=main+step*.57
   q.panel(x,y,.027,span+.12,height+.10,tint(p.lip,.90))
   q.panel(x,y,.044,span,height,tint(p.gl,.90+.032*((i+j)%5)))
   if(street){
    q.box(x,y-height*.51,.071,span+.27,.094,.159,p.lip)
    if(i%3!==0)q.panel(x,y,.069,.052,height,tint(p.lip,.80))
   }
  }
 }
 if(street){
  q.block(0,.092,w,.224,ground-.17,ground+.082,tint(p.wall,.75))
  if (p === profiles[2]) q.block(0,.15,w,.33,ground-.54,ground-.39,tint(p.lip,.87))
  q.block(0,.112,w,.254,ground+.142,ground+.222,tint(p.lip,.95))
  for(let j=1;j<lv-1;j++){
   const y=ground+j*step
   q.block(0,.057,w,.149,y-.093,y+.038,p.lip)
  }
 }
}
function deck(f,ring,y,p){
 const xs=ring.map(a=>a[0]),zs=ring.map(a=>a[1]),w=max(...xs)-min(...xs),d=max(...zs)-min(...zs),c=(max(...xs)+min(...xs))/2
 for(const [a,b,co] of p.deck){
  const seg=split(ring,q=>q[0]-c-a*w,true);if(seg.length<3)continue
  const side=split(seg,q=>q[0]-c-b*w,false)
  if(side.length>=3&&Math.abs(polyArea(side))>.001)f.prism(side,y-.01,y+.075,co,co)
 }
 if(p.detail){
  const [x,z,bw,bd,e]=p.detail
  f.block(w*x,d*z,w*bw,d*bd,y+.08,y+.08+e,tint(p.lip,.88),tint(p.lip,.99))
 }
}
export function renminOlderWest({f,rings,base,h,lv,opts}){
 const p=profiles[opts.profile],ring=rings[0].map(q=>f.inv(...q)),eave=h-.61
 f.m.prism(rings,f.y+base,f.y+eave,p.wall,p.roof)
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],q=f.edge(a,b)
  if(q.width<.36)continue
  // The facade frame is fitted with +Z toward the existing pedestrian centerline.
  const street=i===opts.streetEdge || (opts.profile===2&&i===7)
  if(q.width>3)face(q,base,eave,lv,p,street)
  q.block(0,-.055,q.width,.214,eave-.091,eave+.204,tint(p.wall,.91))
  q.block(0,-.022,q.width,.26,eave+.185,eave+.285,p.lip)
 }
 deck(f,ring,eave,p)
}
