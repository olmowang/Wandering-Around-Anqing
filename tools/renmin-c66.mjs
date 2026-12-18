// 人民东路99号 C66: one existing podium, never a new entrance or ground route.
// Roof geometry registered to two aerials; crest height/material are estimates.
import {min,max,polyArea,tint} from './architecture.mjs'

const stone=0xa39b8e, roof=0x777571, band=0xb9ad97
const glazing=0x82999b, seam=0x647f84
const rounded=(x,z,w,d,r)=>
 [[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([sx,sz],j)=>
  Array.from({length:7},(_,i)=>{
   const a=(j*90+i*15)*Math.PI/180
   return [x+sx*(w/2-r)+r*Math.cos(a),z+sz*(d/2-r)+r*Math.sin(a)]
  })).reverse()

export function renminC66({f,h,base,rings}){
 const q=rings[0].map(v=>f.inv(...v)),p=polyArea(q)<0?q:[...q].reverse()
 // Keep the same shared lower shell, height and uninterrupted perimeter. The
 // court's A/B filings do not locate a public passage; no circulation implied.
 f.prism(p,base,h,stone,roof)
 for(let i=0;i<p.length;i++){
  const e=f.edge(p[i],p[(i+1)%p.length])
  const w=e.width-.20
  if(w<1.8)continue
  // Thin stone belt rather than projecting shop-front or entrance assumptions.
  e.panel(0,h-.31,.065,w,.20,band)
 }
 const [x,z]=f.inv(974.45,2507.6)
 const hull=[rounded(x,z,54.3,27.9,7.6),rounded(x,z,53.3,26.9,8.0),
             rounded(x,z,50.2,23.9,8.4),rounded(x,z,45.4,18.7,7.7),
             rounded(x,z,38.1,10.1,4.55)]
 f.prism(hull[0],h-.025,h+.42,seam,seam)
 const heights=[h+.42,h+.96,h+1.87,h+2.86,h+3.27]
 for(let j=1;j<hull.length;j++){
  const rim=hull[j-1],next=hull[j]
  for(let i=0;i<rim.length;i++){
   const k=(i+1)%rim.length
   f.face([[rim[i][0],heights[j-1],rim[i][1]],[rim[k][0],heights[j-1],rim[k][1]],
     [next[k][0],heights[j],next[k][1]],[next[i][0],heights[j],next[i][1]]],
     tint(glazing,(j%2?.985:1.005)+(i%5)*.008))
  }
 }
 f.flat(hull.at(-1),heights.at(-1),glazing)
 // Transverse roof ribs from the visible long skylight, not an occupiable deck.
 // Interpolate against the actual rim segments so they don't float at the ends.
 const sectionAt=(r,u)=>{
  const crossings=[]
  for(let i=0;i<r.length;i++){
   const [a,b]=r[i],[c,d]=r[(i+1)%r.length]
   if((a>u)!==(c>u))crossings.push(b+(d-b)*(u-a)/(c-a))
  }
  return [min(...crossings),max(...crossings)]
 }
 for(let i=-3;i<=3;i++){
  const u=x+i*4.65, line=hull.map(r=>sectionAt(r,u))
  for(let side of [0,1])for(let j=1;j<hull.length;j++){
   f.beam([u,heights[j-1]+.075,line[j-1][side]],[u,heights[j]+.075,line[j][side]],.085,seam,5)
  }
  f.beam([u,heights.at(-1)+.075,line.at(-1)[0]],[u,heights.at(-1)+.075,line.at(-1)[1]],.085,seam,5)
 }
}
