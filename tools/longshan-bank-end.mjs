import {roundRiverEnd,riverCorner,cornerTop} from './river-corner.mjs'
import {ordinary,windows,max,round} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const roofs={
 smallNorth:[0x565156,0x6b6262,0xada699],
 smallSouth:[0x665755,0x83736c,0xb0a498],
 corner:[0x655852,0x53678d,0xc1b6a3],
}
function zone(f,tris,low,high,c,...planes){
 for(const tri of tris){
  let p=tri
  for(const plane of planes){
   if(p.length<3)break
   p=split(p,plane)
  }
  if(p.length>=3&&Math.abs(polyArea(p))>.002)f.m.prism([polyArea(p)>0?[...p].reverse():p],f.y+low,f.y+high,c,c)
 }
}
export function longshanBankEnd({f,h,base,lv,wall,rings,opts}){
 const [cap,patch,trim]=roofs[opts.section],corner=opts.section==='corner'
 if(corner)rings=roundRiverEnd(rings)
 const upper=h-(corner?.34:.22)
 f.m.prism(rings,base+f.y,upper+f.y,wall,cap)
 const tris=triangles(rings)
 if(corner){
  // Keep the two roof colours inside the clipped envelope.
  zone(f,tris,upper-.012,h,patch,p=>p[0]+2722.8,p=>p[1]-2810,p=>2825-p[1])
  zone(f,tris,upper-.011,h-.04,0xc2b9a9,p=>p[1]-2837.7,p=>p[0]+2738.2)
  riverCorner({f,rings,h:upper,lv,wall})
  cornerTop(f,rings,h,wall)
  return
 }else{
  zone(f,tris,upper-.01,h,patch,p=>f.inv(...p)[0]+.60,p=>f.inv(...p)[1]+.12)
 }
 const edge=rings[0].map(p=>f.inv(...p))
 if(polyArea(edge)>0)edge.reverse()
 for(let k=0;k<edge.length;k++){
  const q=f.edge(edge[k],edge[(k+1)%edge.length])
  if(q.width<1.35)continue
  const front=-Math.sin(q.a)<-.52
  const n=max(1,round(q.width/(front?2.76:3.37))), span=q.width/n
  ordinary(q,0,.16,upper-.25,.017,q.width-.14,n,lv,wall)
  q.box(0,upper-.057,.027,q.width-.04,.147,.102,trim)
  if(!front)continue
  const step=(upper-.43)/lv
  for(let j=1;j<lv;j++){
   const floor=step*j
   for(let i=0;i<n;i++){
    const y=floor+step*.46,x=(i-(n-1)/2)*span,H=Math.min(1.42,step*.46)
    windows(q,x,y-H*.5,y+H*.5,.039,span*.54,2,1,0x727779)
   }
  }
 }
}
