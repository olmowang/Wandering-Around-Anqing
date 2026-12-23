// Keep decorative screens, air conditioners and shop awnings off party
// walls. An index of adjacent plans is built once, independently of tile
// boundaries. The original polygon, height and pick ID remain untouched.
const {min,max,floor}=Math
function cells(ring,pad,visit){
 let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
 for(const [x,z] of ring){
  x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z)
 }
 for(let x=floor((x0-pad)/32);x<=floor((x1+pad)/32);x++)
  for(let z=floor((z0-pad)/32);z<=floor((z1+pad)/32);z++)visit(x+','+z)
}
export function neighbourIndex(tiles){
 const index=new Map()
 for(const [,,rows] of tiles)for(const [,rings] of rows)cells(rings[0],0,key=>{
  if(!index.has(key))index.set(key,[])
  index.get(key).push(rings[0])
 })
 return ring=>{
  const result=new Set()
  cells(ring,3,key=>{
   for(const other of index.get(key)||[])if(other!==ring)result.add(other)
  })
  return [...result]
 }
}
// Clip a neighbouring footprint to the strip in front of this wall.
// Only its lateral projection is needed. Crossings of both borders count
// even when the neighbouring corners all lie outside the strip.
export function openSpans(width,neighbours,depth,margin=.266){
 const left=-width*.5,right=-left,covered=[]
 for(const ring of neighbours){
  let low=Infinity,high=-Infinity
  let [x0,z0]=ring.at(-1)
  for(const [x,z] of ring){
   if(z>.011&&z<depth){low=min(low,x);high=max(high,x)}
   for(const level of [.011,depth]){
    if((z<level)===(z0<level))continue
    const v=x0+(x-x0)*(level-z0)/(z-z0)
    low=min(low,v);high=max(high,v)
   }
   x0=x;z0=z
  }
  if(high+margin>left&&low-margin<right)covered.push([low-margin,high+margin])
 }
 covered.sort((a,b)=>a[0]-b[0])
 const gaps=[]
 let start=left
 for(const [a,b] of covered){
  if(a>start)gaps.push([start,a])
  start=max(start,b)
 }
 if(start<right)gaps.push([start,right])
 return gaps
}
// Fit each connected street-facing run. Where the wall continues behind
// a neighbour, leave the existing masonry and turn the trim at the corner.
export function facesInClear(q,depth=2.24,minWidth=1.35){
 const plans=q.job.neighbours
 if(!plans?.length)return [q]
 const spans=openSpans(q.width,plans.map(r=>r.map(([x,z])=>q.inv(x,z))),depth)
 if(spans.length===1&&spans[0][1]-spans[0][0]===q.width)return [q]
 return spans.filter(([a,b])=>b-a>=minWidth).map(([a,b])=>{
  const t=q.at((a+b)*.5,0,0)
  t.width=b-a
  return t
 })
}

export function insidePlan(ring,x,z){
 let inside=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[u,v]=ring[j]
  if((b>z)!==(v>z)&&x<a+(z-b)*(u-a)/(v-b))inside=!inside
 }
 return inside
}
