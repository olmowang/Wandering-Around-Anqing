// A wide level path has two independently sloping verges. Keep the lower
// path and the circular apron in one local datum. Relative grades only.
import {curve,walkAxis} from './bank-shape.mjs'
import {mix,clamp} from './geometry.mjs'
export {walkAxis}
const {min,max}=Math
export function bench(q){
 const centre=curve(walkAxis,q.x)[1],hw=2.31
 const start=min(q.patio,centre-hw-3.59-2.09*clamp((q.x+478)/155,0,1))
 const last=min(centre+hw,q.head-.52)
 const y=q.entry-mix(.106,.299,clamp((q.x+610)/211,0,1))
 const end=max(q.lip+1.8,start)
 const old=d=>mix(q.entry,q.benchLevel,clamp((d-q.patio)/(q.head-q.patio),0,1))
 const join=clamp((q.x+632)/18,0,1)
 return [[q.lip+.711,q.foot+.046],[end,q.entry],[centre-hw,mix(old(centre-hw),y+.058,join)],[last,mix(old(last),y,join)],[q.head,q.benchLevel]]
}
export function parkY(q,d){
 const series=bench(q)
 for(let j=1;j<series.length;j++){
  const [x,y]=series[j-1],[X,Y]=series[j]
  if(d<=X)return mix(y,Y,clamp((d-x)/(X-x),0,1))
 }
 return mix(q.revet,6.13,clamp((d-q.head)/(q.reach-q.head),0,1))
}
