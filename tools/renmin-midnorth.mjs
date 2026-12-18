// Four existing, independently resolved footprints. Treat facade bays as
// contextual; the footprint shapes, street setbacks and matching roof strips
// are the grounded distinctions. Angles and heights come from prior data.
import {min,max,round,tint,polyArea} from './architecture.mjs'
const materials=[
 [0xb5ab98,0x706a62,0xc4b9a4,0x62767a],
 [0xc1b4a0,0x76716b,0xb6a996,0x64737b],
 [0xb4a58f,0x76675b,0xcabda7,0x607079],
 [0xbeb3a1,0x6c675f,0xc6bba9,0x657178]
]
// [x portion, z portion, span fraction, depth fraction, roof tone]
const patches=[
 [[.22,-.08,.20,.70,0x527392],[.34,.06,.10,.57,0x9ba4a7]],
 [[-.21,-.03,.17,.60,0x58748c],[-.04,-.06,.13,.50,0x979c9c]],
 [[.34,.03,.19,.60,0x4c708d],[.15,-.18,.12,.32,0x9c978a]],
 [[.22,-.03,.14,.56,0x999b93],[.00,.11,.19,.39,0x807466]]
]
export function midNorthRow({f,w,d,h,lv,base,rings,opts}){
 const k=opts.variant,[wall,roof,trim,glass]=materials[k]
 let p=rings[0].map(p=>f.inv(...p));if(polyArea(p)>0)p=p.reverse()
 const top=h-.25, y0=max(0,base), street=y0+(k===0?3.48:3.17)
 const rows=max(1,lv-1),rise=(top-street)/rows
 const shadow=0x6c6459,piers=tint(wall,k===0?.84:.92)
 f.prism(p,base,street,piers,roof)
 f.prism(p,street,top,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c>.67
  const n=max(1,round(e.width/(front?(k===0?4.3:5.4):6))),pitch=e.width/n
  e.box(0,top-0.04,0,e.width+.03,.18,.21,trim,0,1,true,roof)
  if(front)e.box(0,street-.12,.11,e.width,.27,.52,trim)
  for(let j=0;j<n;j++){
   const x=(j+.50-n/2)*pitch,L=min(pitch*.70,2.78),rh=rise*.51
   e.panel(x,y0+(street-y0)*.49,.066,L,(street-y0)*.64,shadow)
   for(let row=0;row<rows;row++){
    const y=street+(row+.56)*rise
    e.panel(x,y,.066,L,rh,glass)
    e.panel(x,y,.108,.082,rh,trim)
    const small=front&&(k===0?j%3!==0:(j+k)%3!==2)
    if(small){
     const by=y-rh*.53-.105
     e.box(x,by,.26,L+.25,.15,.59,trim)
     e.panel(x,by+.32,.54,L+.18,.38,shadow)
     e.panel(x,by+.52,.56,L+.22,.074,trim)
    }else if(front)e.box(x,y-rh*.53,.10,L+.15,.10,.22,trim)
   }
   if(front&&j%3===0)e.box(x-pitch*.39,(street+top)/2,.09,.24,top-street,.31,piers)
  }
 }
 for(const [x,z,a,b,co] of patches[k]){
  f.block(x*w,z*d,a*w,b*d,top+.008,top+(k===0?.33:.25),tint(co,.87),co)
 }
 // Small generic service volumes on adjoining dark roof areas, not extra storeys.
 if(k===2||k===3)f.block(-w*.30,0,w*.11,d*.20,top+.014,top+.42,0x847a6b,roof)
}
