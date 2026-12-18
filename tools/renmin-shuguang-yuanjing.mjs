// Existing street-edge block at the west end of Shuguang Yuanjing.
// Registered aerial fixes the footprint; the site's photographs guide a
// schematic facade only, not floor counts, individual doors or tenancy.
import {max,min,round,polyArea,tint} from './architecture.mjs'

const plaster=0xbca99a, beige=0xac9789, stone=0x96897e, rose=0x9d7965
const pale=0xcfc0ae, slab=0xb8ab9b, glass=0x535d62, rail=0x7c8987
const roof=0xbeb9ab, westernRoof=0xb4b0a1

export function renminShuguangYuanjing({f,h,lv,base,rings,w}){
 const q=rings[0].map(v=>f.inv(...v)),p=polyArea(q)<0?q:[...q].reverse()
 const grade=max(0,base), footing=grade+1.02, belt=grade+3.65, cap=h-.30
 f.prism(p,base,footing,stone,westernRoof)
 f.prism(p,footing,belt,beige,roof)
 f.prism(p,belt,cap,plaster,roof)
 f.prism(p,cap,h,pale,roof)

 const rows=max(1,lv-1), rise=(cap-belt)/rows
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  if(e.width<3)continue
  const south=e.c>.60, front=Math.abs(e.c)>.60
  // West becomes a more solid volume; the stepped rhythm at the eastern
  // end is expressed in shallow vertical bands without new structures.
  const n=max(1,round(e.width/(front?3.64:3.30))),dx=e.width/n
  const east=x=>f.inv(e.x,e.z)[0]+x*Math.cos(e.a-f.a)>-.19*w
  e.panel(0,belt-.135,.070,e.width-.17,.26,slab)
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*dx, group=j%4, balcony=south&&east(x)&&(group===0||group===2)
   const W=min(dx*(balcony?.72:.59),2.62)
   const shade=tint(glass,.96+.035*(j%4))
   e.panel(x,footing+.46*(belt-footing),.084,min(dx*.56,2.12),(belt-footing)*.56,tint(glass,.90))
   if(front&&group===1){
    e.box(x-dx*.40,(belt+cap)*.5,.135,.44,cap-belt,.26,east(x)?rose:beige)
   }
   if(front&&group===3){
    e.box(x+dx*.34,(belt+cap)*.5,.108,.24,cap-belt,.21,tint(slab,1.04))
   }
   for(let k=0;k<rows;k++){
    const y=belt+(k+.55)*rise
    e.panel(x,y,.082,W+.17,rise*.644,pale)
    e.panel(x,y,.111,W,rise*.560,shade)
    e.panel(x-W*.09,y,.147,.061,rise*.56,pale)
    e.box(x,y-rise*.294,.127,W+.20,.115,balcony?.55:.25,slab)
    if(balcony){
     e.box(x,y-rise*.315,.565,W+.19,.155,.20,slab)
     e.panel(x,y-rise*.245,.667,W+.14,.31,rail)
     e.box(x,y-rise*.177,.67,W+.14,.056,.06,pale)
    }
   }
  }
 }
}
