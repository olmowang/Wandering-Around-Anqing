// Street-facing north row, not the interior or southern Jiang frontage.
// Dimensions are a simplified reconstruction; see docs/renmin-east-review.md.
import {max,min,round,PI,tint} from './architecture.mjs'

export function changjiangyue({f,w,d,h,lv,base,wall,roof,opts}){
 const tall=lv>=20
 const plinth=tall?4.15:3.85
 const top=h-.65
 const step=(top-plinth)/(lv-1)
 const dark=0x526168,metal=0x6f797c,glass=0x668d9d,back=0x9da2a0
 const retail=0x455d61
 f.block(0,0,w,d,base,plinth,back)
 f.block(0,0,w-.36,d-.38,plinth,top,wall,roof)
 // Pale slab bands and full-width blue-green glazing on both broad faces.
 // The river-facing elevation is richer; the north side has larger spandrels.
 for(const dir of [-1,1]){
  const front=f.at(0,0,0,dir===1?0:PI)
  const z=d/2-.12,n=opts.bays,bay=(w-1.42)/n
  const group=tall?3:4
  const plate=dir===1?roof:tint(roof,.93)
  const deep=dir===1?.47:.27
  if(opts.commercial && dir===-1){
   for(let j=0;j<n;j++){
    const x=-w/2+.71+(j+.5)*bay
    front.panel(x,1.65,d/2+.050,bay-.30,2.78,retail,1)
    front.box(x,3.27,d/2+.26,bay-.10,.19,.68,plate)
   }
  }else{
   for(const sign of [-1,1]){
    front.panel(sign*w*.19,1.65,d/2+.050,min(w*.23,8),2.77,retail,1)
   }
  }
  for(let i=0;i<lv-1;i++){
   const y=plinth+i*step
   front.box(0,y+.23,z+.13,w-.20,.35,deep,plate)
   for(let j=0;j<n;j++){
    const x=-w/2+.71+(j+.5)*bay
    const lite=tint(glass,1+([0,-.045,.035,-.075][j%4])+(dir===-1?-.04:.04))
    const spandrel=dir===-1?.82:.58
    front.panel(x,y+(step+spandrel)/2,z+.05,bay-.12,step-spandrel,lite,1)
    front.panel(x+(j%2?-.19:.19)*bay,y+(step+spandrel)/2,z+.095,.055,step-spandrel,metal,1)
    if(dir===1)front.panel(x,y+.59,z+.08,bay-.13,.34,tint(glass,.88),1)
   }
  }
  // Long pale uprights and dark ventilation/service fins emphasize the grouped bays.
  for(let j=0;j<=n;j+=group){
   const x=-w/2+.71+j*bay
   front.box(x,(top+plinth)/2,z+.12,.30,top-plinth,.31,wall)
   if(j>0&&j<n)for(const s of [.29,.46,.63]){
    front.box(x+s,(top+plinth)/2,z+.13,.077,top-plinth,.19,dark)
   }
  }
  front.box(w/2-.55,(top+plinth)/2,z+.13,.32,top-plinth,.31,wall)
 }
 // Narrower ends use vertical punched window strips, not a blank extruded wall.
 for(const a of [-PI/2,PI/2]){
  const side=f.at(0,0,0,a)
  for(let i=0;i<lv-1;i++){
   const y=plinth+(i+.54)*step
   for(const x of [-d*.27,0,d*.27]){
    side.panel(x,y,w/2-.105,min(d*.17,2.68),step*.61,glass,1)
   }
  }
  for(const x of [-d*.42,d*.42])side.box(x,(top+plinth)/2,w/2-.095,.28,top-plinth,.28,wall)
 }
 // A recessed shadow and two stepped projecting canopy levels create the roof silhouette.
 f.block(0,0,w-.5,d-.25,top-.18,top+.08,dark)
 f.block(0,0,w+.55,d+.65,top+.08,top+.34,roof)
 f.block(0,-d*.04,w*(tall?.84:.86),d*.82,top+.34,h+.09,wall,roof)
 const n=tall?2:3
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*w/n
  f.block(x,-d*.08,max(5,w/n*.56),d*.49,h+.09,h+(tall?2.08:1.58),back,roof)
  f.block(x,-d*.08,max(5.25,w/n*.56+.25),d*.50,h+(tall?2.08:1.58),h+(tall?2.25:1.72),roof)
 }
}
