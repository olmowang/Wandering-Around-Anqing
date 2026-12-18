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
 if(['w1011269738','w1011269739','w547968830'].includes(osm)){
  // Continue the detailed sidewalks beyond the bridge. Leave the bridge
  // itself and all elevated decks to the deck generator.
  const dual=!!row.oneWay
  const nodes=dual?[0,166]:[0,189,537,749,791]
  const records=samples(path,d=>{
   const edge=Math.min(...nodes.map(s=>Math.abs(s-d)))
   const curb=Math.round(10*ramp(edge,6,13)),paint=Math.round(10*ramp(edge,9,19))
   return [Math.round(d*10),dual?0:146,dual?182:146,paint*121+curb*(dual?1:12)]
  })
  return {...row,section:[12,records]}
 }
 return row
}
