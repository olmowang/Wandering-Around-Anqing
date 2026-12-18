// Longshan Road opposite the 68 block. Plan and storey count are retained.
// Aerial evidence supports a muted blue roofing zone against the corner's
// weathered top and a blue cap on the narrow strip. Façade rhythm is inferred.
import {max,round,ordinary,tint,windows} from './street-walls.mjs'
import {triangles,polyArea} from './architecture.mjs'

function clipped(poly,axis,threshold,sign){
 const result=[]
 for(let i=0;i<poly.length;i++){
  const a=poly[i], b=poly[(i+1)%poly.length]
  const u=(a[axis]-threshold)*sign, v=(b[axis]-threshold)*sign
  if(u>=0)result.push(a)
  if((u<0&&v>0)||(u>0&&v<0)){
   const t=u/(u-v)
   result.push(a.map((x,j)=>x+(b[j]-x)*t))
  }
 }
 return result
}
export function longshanNorth({f,h,base,lv,wall,rings,opts}){
 const band=0xb1ab9c, joint=0x878477, blue=0x4c679b
 const corner=opts.section==='corner'
 const roofY=h-(corner?.19:.32)
 f.m.prism(rings,base+f.y,roofY+f.y,wall,corner?0x81786c:blue)
 const outer=rings[0].map(p=>f.inv(...p))
 if(polyArea(outer)>0)outer.reverse()
 if(corner){
  // Triangulate with the original hole before clipping roof panels.
  // This leaves the existing light well open at all LODs.
  for(const tri of triangles(rings)){
   const panel=clipped(clipped(tri,0,-2572.5,1),1,2411,-1)
   if(panel.length>=3&&Math.abs(polyArea(panel))>.001)f.m.prism([panel],roofY+f.y-.012,h+f.y,0x5b6471,blue)
  }
 }else{
  f.m.prism(rings,roofY+f.y,h+f.y,0x53617b,blue)
 }
 for(let k=0;k<outer.length;k++){
  const q=f.edge(outer[k],outer[(k+1)%outer.length])
  if(q.width<1.3)continue
  const east=-Math.sin(q.a)
  const street=east>.52
  const n=max(1,round(q.width/(street?2.72:3.35))), span=q.width/n
  ordinary(q,0,.23,roofY-.27,.018,q.width-.21,n,lv,wall)
  q.box(0,roofY-.063,.026,q.width,.17,.102,band)
  if(!street)continue
  const plinth=Math.min(2.68,roofY*.3)
  q.box(0,plinth,.038,q.width-.15,.115,.174,joint)
  const story=(roofY-plinth)/max(1,lv-1)
  for(let i=0;i<n;i++){
   const u=(i-(n-1)/2)*span
   for(let j=0;j<lv-1;j++){
    const y=plinth+story*(j+.47), opening=Math.min(1.31,story*.47)
    windows(q,u,y-opening/2,y+opening/2,.043,span*.63,2,1,0x6f7778)
    q.box(u,y-opening/2-.035,.058,span*.70,.072,.13,tint(band,.94))
   }
  }
 }
}
