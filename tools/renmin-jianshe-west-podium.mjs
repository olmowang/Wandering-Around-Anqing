import {retailBay} from './renmin-shops.mjs'
import {tint} from './architecture.mjs'

// One subsection of a continuous podium, with no invented party wall.
export function renminJiansheWestPodium({f,rings,base,h,lv}){
 const ring=rings[0].map(q=>f.inv(...q))
 const wall=0xb8aa95, trim=0xcabbab, glass=0x536067, roof=0xc49a70, rear=0x797275
 const eave=h-.06
 f.m.prism(rings,f.y+base,f.y+eave,wall,roof)
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 // Same inherited roof height for both materials. The color change is not a step.
 const west=mix(ring[0],ring[1],.77), east=mix(ring[3],ring[2],.77)
 f.prism([ring[0],west,east,ring[3]],eave,h,wall,roof)
 f.prism([west,ring[1],ring[2],east],eave,h,wall,rear)
 const edge=f.edge(ring[3],ring[0]), w=edge.width
 const floor1=3.78, bay=w/5
 for(let k=0;k<5;k++){
   const x=(k-2)*bay, span=bay*(k===2?.72:.78)
   retailBay(edge.at(x,0,0),bay,edge.hill(x,.52)+.204,floor1-.114,32+13*k,{tone:1,blade:k===4})
   edge.panel(x,1.74,.026,span,2.88,tint(glass,.79+k*.032))
   edge.panel(x,1.74,.042,.05,2.88,tint(trim,.75))
   edge.box(x,3.31,.034,span+.13,.15,.12,trim)
   edge.box(x,.35,.04,span+.10,.23,.15,tint(wall,.83))
   for(let j=0;j<lv-1;j++){
      const y=floor1+(j+.48)*(eave-floor1)/(lv-1)
      const opening=span*(k%2===0?.91:.84)
      edge.panel(x,y,.024,opening+.15,1.76,trim)
      edge.panel(x,y,.039,opening,1.62,tint(glass,.88+(j+k)%3*.055))
      edge.panel(x,y,.051,.06,1.62,tint(trim,.76))
      edge.box(x,y-.89,.049,opening+.21,.11,.15,trim)
   }
 }
 // Only shallow street facing bands, no pavement cover.
 edge.box(0,floor1,.044,w,.13,.153,trim)
 edge.box(0,(floor1+eave)/2,.039,w,.085,.12,tint(trim,.92))
}
