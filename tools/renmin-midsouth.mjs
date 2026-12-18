// Ordinary south-side streetscape: four observed roof patterns and unchanged
// recorded footprints. Northerly street elevations use understated relief.
import {min,max,round,tint,polyArea} from './architecture.mjs'
const palette=[
 [0xb9ac96,0x6d665d,0xcbbea7,0x666d70],
 [0xbdb8ad,0x5d5752,0xc1b9a8,0x58656b],
 [0xb2a38f,0x696158,0xc6b8a1,0x657477],
 [0xb6aa99,0x736b61,0xc5b69f,0x566269]
]
const roofs=[
 [[.17,-.04,.115,.54,0x8798a2],[.36,.02,.095,.54,0x597e9c]],
 [[0,.18,.87,.32,0xa8b7bd]],
 [[-.21,.05,.13,.60,0x537595],[.27,.03,.12,.61,0x567a9a]],
 [[-.16,-.03,.16,.42,0x969488],[.16,.01,.19,.38,0x8d8375]]
]

export function midSouthRow({f,w,d,h,lv,base,rings,opts}){
 const k=opts.variant,[wall,roof,trim,glass]=palette[k]
 let p=rings[0].map(v=>f.inv(...v));if(polyArea(p)>0)p=p.reverse()
 const band=max(0,base)+(k===1?3.35:3.48),top=h-.20
 const rows=max(1,lv-1),rise=(top-band)/rows
 const stone=tint(wall,.78),shadow=0x5c554b
 f.prism(p,base,band,stone,roof)
 f.prism(p,band,top,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c<-.68
  const count=max(1,round(e.width/(k===3?4.1:k===1?4.8:5.5))),span=e.width/count
  e.box(0,top-.065,.015,e.width+.025,.17,.23,trim,0,1,true,roof)
  if(front)e.box(0,band-.14,.09,e.width,.25,.41,trim)
  for(let j=0;j<count;j++){
   const x=(j-(count-1)/2)*span,ww=min(span*.69,2.77),wh=rise*(k===3?.55:.49)
   e.panel(x,(max(0,base)+band)/2,.07,ww,(band-max(0,base))*.61,shadow)
   for(let s=0;s<rows;s++){
    const y=band+(s+.56)*rise
    e.panel(x,y,.068,ww,wh,glass)
    e.panel(x,y,.106,.081,wh,trim)
    if(front&&(j+k)%3!==0&&k!==3){
     const z=y-wh*.57
     e.box(x,z,.26,ww+.22,.135,.58,trim)
     e.panel(x,z+.26,.55,ww+.19,.35,stone)
     e.panel(x,z+.46,.57,ww+.24,.071,trim)
    }else if(front)e.box(x,y-wh*.53,.10,ww+.18,.13,.28,trim)
   }
   if(front&&((k===3&&j%2===0)||(k===1&&j%4===0)))e.box(x-span*.41,(top+band)/2,.095,.19,top-band,.28,stone)
  }
 }
 for(const [x,z,a,b,c] of roofs[k])f.block(x*w,z*d,a*w,b*d,top+.013,top+.25,tint(c,.87),c)
}
