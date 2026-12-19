import {facesInClear} from './frontage-space.mjs'
import {laneFront} from './market-fronts.mjs'
// Existing reviewed frontage zones, not assumed to be independent properties.
// The repo's outline and heights are authoritative for this conservative visual pass.
import {max,min,polyArea,tint} from './architecture.mjs'
import {split} from './geometry.mjs'
const profiles=[
 {wall:0xa59888,roof:0x5a5552,lip:0xbaae9d,gl:0x4e5559,rhythm:[1,1.16,1.16,.93],deck:[[-.54,.54,0x5c5654]],detail:[-.24,-.19,.29,.22,.24]},
 {wall:0xb2a799,roof:0x716d66,lip:0xc3b8a8,gl:0x535858,rhythm:[1,1.10,.78,1.05],deck:[[-.54,.54,0x756e66]],detail:[.12,-.27,.55,.27,.15]},
 {wall:0xa99c8f,roof:0x74716a,lip:0xc0b5a7,gl:0x4a5459,rhythm:[.98,1.02,1.20,.95,1.09,1],deck:[[-.54,-.23,0x627386],[-.23,.54,0x79716a]]},
 {wall:0x968e84,roof:0x5d6875,lip:0xb3a9a3,gl:0x4b5561,rhythm:[.93,1.21,.87],deck:[[-.54,-.05,0x526a89],[-.05,.54,0x737471]],detail:[.05,-.15,.24,.26,.23]},
 {wall:0xb0a197,roof:0x506d95,lip:0xc2b6a9,gl:0x4a5760,rhythm:[1,1.02,.84,1.22,.97],deck:[[-.54,.54,0x53739e]]},
 {wall:0xaea79b,roof:0x58544f,lip:0xc1b6a8,gl:0x4f5557,rhythm:[1,.97,1.10,.96],deck:[[-.54,-.02,0x5d5752],[-.02,.54,0x817b6b]],detail:[.19,-.08,.34,.36,.20]},
 {wall:0xaea79b,roof:0x66615a,lip:0xc1b6a8,gl:0x4f5557,rhythm:[.96,1.12,.99,1],deck:[[-.54,.14,0x766f64],[.14,.54,0x66635f]],detail:[-.15,-.10,.46,.27,.17]},
 {wall:0xb4ab9b,roof:0x969081,lip:0xc8beac,gl:0x565c5d,rhythm:[.94,1.15,.94,1.08],deck:[[-.54,.17,0x918778],[.17,.54,0x60656a]],detail:[.28,.09,.22,.40,.24]},
 {wall:0x92918b,roof:0x535557,lip:0xb5b2a6,gl:0x4d555b,rhythm:[1.18,.94,1.04],deck:[[-.54,.54,0x545558]]}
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
export function renminWestAfterOpera({f,rings,base,h,lv,opts,seed}){
 const p=profiles[opts.profile],ring=rings[0].map(q=>f.inv(...q)),eave=h-.42
 f.m.prism(rings,f.y+base,f.y+eave,p.wall,p.roof)
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length],q=f.edge(a,b)
  if(q.width<.36)continue
  // The facade frame is fitted with +Z toward the existing pedestrian centerline.
  const street=i===opts.streetEdge
  if(opts.qingReturn===i){
   for(const front of facesInClear(q,1.84))laneFront(front,h,seed,'entry')
  }
  else if(q.width>3)face(q,base,eave,lv,p,street)
  q.block(0,-.055,q.width,.214,eave-.091,eave+.204,tint(p.wall,.91))
  q.block(0,-.022,q.width,.26,eave+.185,eave+.285,p.lip)
 }
 deck(f,ring,eave,p)
}
