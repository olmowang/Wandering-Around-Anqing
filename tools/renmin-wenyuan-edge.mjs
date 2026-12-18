// People's Road East Extension: a single surviving whole OSM street building.
// Do not rebuild former garden/shed polygons or imply a joint rear wing.
import {max,min,round,polyArea,tint} from './architecture.mjs'
const wall=0xc8c3b6,roof=0x5f5c59,baseStone=0x908779
const frame=0xe3dace,glass=0x586163
export function renminWenyuanEdge({f,h,lv,base,rings}){
 const q=rings[0].map(v=>f.inv(...v)),p=polyArea(q)<0?q:[...q].reverse()
 const grade=max(base,0),bY=grade+2.95,cap=h-.30
 const rows=max(1,lv-1),rise=(cap-bY)/rows
 f.prism(p,base,bY,baseStone,roof)
 f.prism(p,bY,cap,wall,roof)
 f.prism(p,cap-.012,h,frame,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length]),long=e.width>22
  const bays=long?10:max(2,round(e.width/3.75)), dx=e.width/bays
  e.panel(0,bY-.11,.08,e.width-.12,.23,frame)
  for(let j=0;j<bays;j++){
   const x=(j+.5-bays*.5)*dx,w=min(dx*.68,2.37)
   e.panel(x,grade+1.66,.078,w,1.45,tint(glass,.84))
   if(long&&j%2===0)e.box(x-dx*.45,(bY+cap)*.5,.11,.29,cap-bY,.25,frame)
   for(let l=0;l<rows;l++){
    const y=bY+(l+.53)*rise
    e.panel(x,y,.084,w,rise*.58,tint(glass,.92+(j%3)*.044))
    e.panel(x-w*.17,y,.131,.085,rise*.60,frame)
    if(long){
     e.box(x,y-rise*.33,.15,w+.16,.12,.32,tint(frame,.93))
     if(e.c>.72&&j%3!==1)e.panel(x,y-rise*.25,.302,w+.12,.18,0x817d71)
    }
   }
  }
 }
}
