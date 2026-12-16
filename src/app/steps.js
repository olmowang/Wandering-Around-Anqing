// The west portal's two side climbs meet a raised stone causeway.
// Geometry stations are tied to the first OSM segment. Vertical values are estimates
// from photographs of the landing and the smoothed local terrain.
export const entryX=-2533.2,entryZ=2376.7,entryAngle=Math.atan2(25.9,37.5)
const C=Math.cos(entryAngle),S=Math.sin(entryAngle),limit=x=>Math.max(0,Math.min(1,x))
export const marketAt=(s,u)=>[entryX+C*s-S*u,entryZ+S*s+C*u]
export const marketUV=(x,z)=>[(x-entryX)*C+(z-entryZ)*S,(z-entryZ)*C-(x-entryX)*S]
export const stair={foot:9.08,end:12.36,side:21.28,join:24.81,rise:1.298,steps:8,low:30.716,top:32.014,band:3.84}
// Fit the longitudinal profile to the stair landing and the filtered
// Copernicus surface. The DSM is too coarse to support a surveyed grade.
// Sample the actual four OSM segments, not one projected line through the
// bend. Use monotone tangents at the grade breaks, leaving the terminal
// junction exactly on the adjoining lanes. Heights include the paving.
const heights=[[35.88,32.014,0],[52,31.663,-.033],[75,30.812,-.04],
 [95,30.054,-.032],[121,29.373,-.0183],[144,28.986,-.0141],
 [162,28.783,-.0087],[190,28.586,-.0068],[221,28.353,-.0075],[235,28.233,-.008]]
const road=[[-2533.2,2376.7],[-2495.7,2402.6],[-2463.7,2425.9],[-2414.9,2459.3],[-2355.3,2526.6]]
let total=0
const links=road.slice(1).map(([x,z],i)=>{
 const [a,b]=road[i],L=Math.hypot(x-a,z-b),s=total
 total+=L
 return [a,b,(x-a)/L,(z-b)/L,L,s]
})
function grade(s){
 if(s<=heights[0][0])return stair.top
 let i=1
 while(i<heights.length-1&&s>heights[i][0])i++
 const [a,A,u]=heights[i-1],[b,B,v]=heights[i],t=limit((s-a)/(b-a)),k=1-t
 return A+(B-A)*t*t*(1+2*k)+(b-a)*(u*k-v*t)*k*t
}
export function marketFloor(x,z,h){
 if(x< -2536||x> -2338||z<2361||z>2544)return h
 let s=0,sq=1e9
 for(const [a,b,c,k,L,from] of links){
  const u=x-a,v=z-b,l=Math.max(0,Math.min(L,u*c+v*k)),q=(u-c*l)**2+(v-k*l)**2
  if(q<sq){sq=q;s=from+l}
 }
 if(s<=stair.side||s>=231||sq>=625)return h
 const breadth=limit((s-45)/51)
 const f=limit((25-11*breadth-Math.sqrt(sq))/(11-4*breadth))
 const fall=limit((231-s)/15)
 const fit=limit((s-stair.side)/(stair.join-stair.side))*fall*f*f*(3-2*f)
 return h+(Math.max(h-.019,grade(s)-.127)-h)*fit
}
export function portalFloor(x,z,h){
 if(x< -2536||x> -2490||z<2366||z>2409)return h
 const [s,u]=marketUV(x,z),d=Math.abs(u)
 if(s<stair.foot||s>stair.join+1||d>8.55)return h
 const run=d<stair.band?(s-stair.foot)/(stair.end-stair.foot):(s-stair.side)/(stair.join-stair.side)
 return stair.low+stair.rise*limit(run)
}
