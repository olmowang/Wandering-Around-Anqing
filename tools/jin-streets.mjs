// The main street uses the existing map polyline. The small branches are
// estimated ground surfaces within the block, separate from the road database.
export const schoolApproach=[[-2464.76,1975.07],[-2486.74,1996.73],[-2490.1,1997.41],[-2494.43,1997.38],[-2518.75,1988.87],[-2537.62,1984.48],[-2551.62,1984.74],[-2577.75,1984.61]]
export const westLane=[[-2570.5,1878.8],[-2576.82,1882.53],[-2594,1887.8],[-2618,1890.6],[-2653,1892.64]]
export const courtLane=[[-2436.86,2004.2],[-2446.87,2014.31],[-2450.7,2020.06],
 [-2452.685,2025.138],[-2455.235,2029.039],[-2456.447,2030.344],[-2457.584,2031.286],
 [-2460.355,2033.442],[-2462.954,2035.275],[-2465.459,2036.713]]
export const primaryStreet='w435734098'
export const street=roads=>roads.find(r=>r[0]===primaryStreet)[7].map(([x,z])=>[x,-z]).reverse().slice(0,4)
export function chain(line){
 const stops=[0]
 for(let j=1;j<line.length;j++){
  const [x,z]=line[j-1],[u,v]=line[j]
  stops.push(stops[j-1]+Math.hypot(u-x,v-z))
 }
 const length=stops.at(-1)
 const at=(s,u=0)=>{
  let i=1
  while(i<stops.length-1&&s>stops[i])i++
  const [x,z]=line[i-1],[X,Z]=line[i]
  const d=stops[i]-stops[i-1],t=(s-stops[i-1])/d
  return [x+(X-x)*t-(Z-z)*u/d,z+(Z-z)*t+(X-x)*u/d]
 }
 return {length,at,stops}
}

// Local station along the last straight approach. The ramp supports the
// paving and is shared with the walk so the camera never sinks into a step.
export const courtFrame=[-2462,2034.29,-2.156]
export const rampHeight=z=>.397-.046*z
export function landingFloor(x,z,ground){
 const [X,Z,a]=courtFrame,v=(X-x)*Math.sin(a)+(z-Z)*Math.cos(a)
 const base=ground(x,z)+.149,high=ground(X,Z)+.216+rampHeight(v)
 const k=Math.min(1,Math.max(0,(6.9-v)/4.19))
 return base+k*(high-base)
}
