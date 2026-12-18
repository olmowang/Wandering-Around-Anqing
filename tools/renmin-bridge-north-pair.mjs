// Pair of remaining low street buildings between the canal and Yintai.
// Remove neither the original heights nor adjacent courtyard structures.
import {min,max,round,polyArea,tint} from './architecture.mjs'
export function bridgeNorthPair({f,h,lv,base,rings,opts}){
 let p=rings[0].map(v=>f.inv(...v));if(polyArea(p)>0)p=p.reverse()
 const east=opts.east,wall=east?0xbcc2bc:0xb4a793,roof=east?0x78746b:0x696259
 const trim=east?0xc2c7c0:0xbfb39c,stone=tint(wall,.79),glass=east?0x667880:0x616c6d
 const lo=max(0,base),y0=lo+min(3.2,h*.34),top=h-.22,rows=max(1,lv-1),rise=(top-y0)/rows
 f.prism(p,base,y0,stone,roof)
 f.prism(p,y0,top,wall,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),front=e.c>.62&&e.z>2555
  const g=max(1,round(e.width/(east?3.85:5.05))),pitch=e.width/g
  e.box(0,top-.05,.013,e.width+.027,.18,.19,trim,0,1,true,roof)
  if(front)e.box(0,y0-.115,.14,e.width,.24,.38,trim)
  for(let j=0;j<g;j++){
   const x=(j+.5-g/2)*pitch,w=min(2.73,pitch*.72)
   e.panel(x,(lo+y0)/2,.073,w,(y0-lo)*.62,0x5b574d)
   if(east&&front)e.box(x-pitch*.428,(top+y0)/2,.075,.20,top-y0,.22,trim)
   for(let l=0;l<rows;l++){
    const y=y0+(l+.57)*rise
    e.panel(x,y,.073,w,rise*.49,glass)
    e.panel(x,y,.117,.078,rise*.49,trim)
    if(front)e.box(x,y-rise*.31,.10,w+.22,.134,east?.23:.30,trim)
   }
  }
 }
 if(!east){
  const [x,z]=f.inv(492.7,2552.6)
  f.block(x,z,11.8,7.8,top+.025,top+.34,0x80796e,0x8c8275)
 }
}
