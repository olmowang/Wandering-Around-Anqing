import {renminSpan} from '../src/app/renmin-bridge.js'
// Local display adjustments only. Keep source ways, order and the downloadable
// geographic layer intact. Distances along a section are in decimetres.
const metres=([x,z],[u,v])=>Math.hypot(u-x,v-z)
function samples(path,make){
 const rows=[make(0)]
 let length=0
 for(let i=1;i<path.length;i++){
  const step=metres(path[i-1],path[i]),n=Math.ceil(step/4)
  for(let j=1;j<=n;j++)rows.push(make(length+j*step/n))
  length+=step
 }
 return rows
}
const ramp=(s,from,to)=>Math.max(0,Math.min(1,(s-from)/(to-from)))
export function fitFrontage(row){
 const {osm,path,section}=row
 const localPaint={
  w336607449:[130,5260],w392598908:[10370,13500],w392598912:[6650,8410]
 }[osm]
 if(localPaint&&section){
  const [from,to]=localPaint
  return {...row,section:[section[0],section[1].map(r=>
   r[0]>=from&&r[0]<=to?[r[0],r[1],r[2],r[3]%121]:r)]}
 }
 if(osm==='w330310437'){
  // The south stretch has a dashed centre and a separate parking edge.
  // Preserve the western sidewalk and its existing crosswalk ramps.
  return {...row,section:[section[0],section[1].map(r=>{
   const [s,,right,weight]=r
   if(s<4200||s>6767)return r
   return [s,82,right,weight%11]
  })]}
 }
 if(osm==='w458969008'){
  // The stair portal is at a different grade. Stop this courtyard lane
  // on the inner side of the wall instead of drawing asphalt through it.
  const trimmed=[...path.slice(0,-1),[-2899.3,2409.0]]
  return {...row,path:trimmed,section:[14,samples(trimmed,d=>[Math.round(d*10),66,66,120])]}
 }
 if(osm==='w458969026'){
  // The old anonymous spur went through the bank for 46 m. Leave the
  // northern approach clear of its rear wall and the south forecourt open.
  const end=[-2376,2275.3]
  const stations=section[1].filter(([s])=>s<300)
  stations.push([Math.round(10*metres(path[0],end)),66,66,1210])
  return {...row,path:[path[0],end],section:[14,stations]}
 }
 if(osm==='w458969018'){
  // Ease past the two corners of the theatre and the neighbouring courtyard.
  // Keep both junctions, including the shared Renmin crossing, in place.
  const line=[...path.slice(0,3),[-2037.2,2468.1],[-2042.5,2476.7],[-2047.6,2486.4],
   [-2052.8,2498.3],[-2057.9,2508.1],[-2065,2517.9],[-2068.6,2522.8],
   [-2074.5,2534.4],[-2078.2,2546],[-2082.5,2557.3],path.at(-1)]
  const start=metres(path[0],path[1])+metres(path[1],path[2])
  const records=section[1].filter(([s])=>s<Math.round(start*10))
  const tail=samples(line.slice(2),d=>{
   const rampUp=Math.min(ramp(d,8,16),ramp(d,126,118))
   return [Math.round((start+d)*10),66,66,1210+12*Math.round(6*rampUp)]
  })
  return {...row,path:line,section:[14,records.concat(tail)]}
 }
 if(renminSpan.includes(osm)){
  // Use the same coloured lane surface across the expansion joints. The
  // independent bridge generator supplies both pavements and the railings.
  return {...row,section:[12,samples(path,s=>[Math.round(s*10),0,0,1210])]}
 }
 if(['w1011269738','w1011269739','w547968830'].includes(osm)){
  // The bridge ends are uninterrupted carriageway. Fade crosswalks and
  // kerbs only at the road junctions, not at the expansion joints.
  const dual=!!row.oneWay
  const nodes=dual?[osm==='w1011269738'?0:166]:[0,189,537,749,791]
  const records=samples(path,d=>{
   const edge=Math.min(...nodes.map(s=>Math.abs(s-d)))
   const curb=Math.round(10*ramp(edge,6,13)),paint=Math.round(10*ramp(edge,9,19))
   return [Math.round(d*10),dual?0:146,dual?182:146,paint*121+curb*(dual?1:12)]
  })
  return {...row,section:[12,records]}
 }
 return row
}
