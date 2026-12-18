// Four unlabelled direct frontages along north Longshan Road. Roof tones and
// red zones are aerial evidence: nothing implies exact window counts or uses.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const palette={
 eastSlate:[0x645d56,0x67768d,0xa9a39a],
 westPale:[0x62605d,0xb6b1a0,0xb4afa3],
 westBrown:[0x725955,0xb9b5a7,0xb2aa9e],
 eastRed:[0x5b5253,0xa16150,0xaea397],
}
export function longshanTowardsLinghu({f,w,d,h,base,lv,wall,rings,opts}){
 const s=opts.section,east=s.startsWith('east'), red=s==='eastRed'
 const [cap,patch,trim]=palette[s], roof=h-(red?.24:.18)
 f.m.prism(rings,base+f.y,roof+f.y,wall,cap)
 const patches=red?[[-.48,-.29,-.42,.34],[.03,.23,-.34,.46]]:
  east?[[-.48,-.23,-.30,.40]]:
  s==='westBrown' ? [[.27,.48,-.47,.45]]:[[.22,.46,-.40,.43]]
 for(const t of triangles(rings)){
  const path=t.map(p=>f.inv(...p))
  for(const [x0,x1,z0,z1] of patches){
   let poly=path
   for(const fn of [p=>p[0]-x0*w,p=>x1*w-p[0],p=>p[1]-z0*d,p=>z1*d-p[1]]){
    if(poly.length<3)break
    poly=split(poly,fn)
   }
   if(poly.length>=3&&Math.abs(polyArea(poly))>.002)f.prism(poly,roof-.011,h,patch,patch)
  }
 }
 const outline=rings[0].map(p=>f.inv(...p))
 if(polyArea(outline)>0)outline.reverse()
 for(let k=0;k<outline.length;k++){
  const q=f.edge(outline[k],outline[(k+1)%outline.length])
  if(q.width<1.4)continue
  const e=-Math.sin(q.a),front=east?e<-.53:e>.53
  const n=max(1,round(q.width/(front?2.92:3.38))), span=q.width/n
  ordinary(q,0,.14,roof-.22,.017,q.width-.14,n,lv,wall)
  q.box(0,roof-.061,.023,q.width-.047,.138,.097,trim)
  if(!front)continue
  const story=(roof-.35)/lv
  q.box(0,story,.031,q.width-.11,.12,.138,tint(trim,.94))
  for(let i=0;i<n;i++)for(let j=1;j<lv;j++){
   const x=(i-(n-1)/2)*span,y=story*(j+.46),opening=Math.min(1.36,story*.48)
   windows(q,x,y-opening/2,y+opening/2,.039,span*(east?.57:.65),2,1,0x6b7274)
  }
 }
}
