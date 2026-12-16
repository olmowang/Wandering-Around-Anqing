import {clamp,mix} from './geo.js'
import {deg,turn,readPose} from './scope.js'
// Continuous camera track. Time (s), eye (m), focal point (m), vertical field of view.
// The angular path is independent of the eye to avoid whip pans on the two bends.
const frames=[
 [0,-2770,83,2950,-2676,31,2857,50],
 [5,-2720,54,2880,-2679,28,2855,55],
 [8,-2711,51,2858,-2682,27,2852,58],
 [15.5,-2662,81,2725,-2647,32,2630,54],
 [19,-2614,103,2654,-2599,34,2524,54],
 [24,-2565,117,2552,-2637,36,2446,54],
 [28,-2550,113,2487,-2619,35,2398,57],
 [34,-2515,118,2394,-2524,57,2297,61],
 [39,-2489,123,2301,-2519,41,2174,55],
 [46,-2503,132,2156,-2611,35,1990,52],
 [52,-2549,128,2054,-2646,37,1979,54],
 [58,-2586,134,1933,-2645,38,1788,52],
 [64,-2561,149,1835,-2647,43,1714,55],
 [71,-2519,138,1720,-2656,39,1697,54],
 [79,-2484,115,1567,-2596,35,1708,56],
 [85,-2489,96,1466,-2524,34,1596,56],
 [90,-2504,76,1451,-2521,35,1550,56],
 [98,-2526,58,1564,-2545,35,1662,60],
 [105,-2544,61,1679,-2562,36,1781,57],
 [113,-2543,116,1850,-2540,35,2066,51],
 [122,-2474,143,2064,-2508,48,2292,47],
 [129,-2427,127,2231,-2523,59,2304,55],
 [135,-2434,108,2344,-2522,63,2291,61],
 [142,-2430,90,2425,-2476,35,2371,59],
 [149,-2368,89,2452,-2352,43,2340,58],
 [155,-2292,97,2454,-2196,36,2407,55],
 [162,-2179,82,2492,-2128,35,2414,56],
 [169,-2064,116,2587,-1960,58,2508,59],
 [176,-1957,126,2636,-1953,56,2505,57],
 [182,-1875,111,2604,-1938,49,2492,57],
 [187,-1816,116,2553,-1855,37,2430,54],
 [196,-1664,141,2563,-1555,38,2525,55],
 [204,-1509,125,2672,-1293,26,2820,48],
 [213,-1339,115,2849,-1026,46,2921,43],
 [222,-1196,83,3003,-1023,47,2925,48],
 [231,-1080,76,3066,-1024,48,2927,46],
 [240,-1014,76,3066,-1024,47,2922,44]
]
export const airDuration=frames.at(-1)[0]
const sections=[[0,'沿江路'],[13,'龙山路'],[30,'老城街口'],[43,'校园上空'],[75,'北正街'],[115,'龙山路'],[140,'人民路'],[192,'宜城路'],[210,'迎江寺']]
export const airTitle=t=>sections.findLast(v=>v[0]<=t)?.[1]||sections[0][1]
const key=[]
for(const [t,...p] of frames){
 const {yaw,pitch,r,fov}=readPose(p)
 const prev=key.at(-1)?.[4]??yaw
 key.push([t,...p.slice(0,3),prev+turn(prev,yaw),pitch,r,fov])
}
// C1, time-weighted Hermite interpolation with a shape-preserving slope limiter.
// It keeps the camera inside the authored roof margins even at the tight turn.
const slopes=key.map((q,i)=>q.map((v,j)=>{
 const a=key[i-1],b=key[i+1]
 if(!a||!b)return 0
 const l=q[0]-a[0],r=b[0]-q[0],u=(v-a[j])/l,w=(b[j]-v)/r
 return u*w>0?3*(l+r)/((l+2*r)/u+(r+2*l)/w):0
}))
export function airPose(t,aspect){
 t=clamp(t,0,airDuration)
 let i=0
 while(i<key.length-2&&key[i+1][0]<t)i++
 const a=key[i],b=key[i+1],d=b[0]-a[0],v=(t-a[0])/d,k=v*v*(3-2*v)
 const [,x,y,z,yaw,pitch,r,fov]=a.map((n,j)=>mix(n,b[j],k)+d*v*(1-v)*((1-v)*slopes[i][j]-v*slopes[i+1][j]))
 const tall=clamp((1.28-aspect)/.83,0,1),wide=clamp((aspect-1.85)/.65,0,1)
 const horiz=r*Math.cos(pitch),dx=horiz*Math.sin(yaw),dz=-horiz*Math.cos(yaw)
 return {x:x+dx,y:y-r*Math.sin(pitch),z:z+dz,r:r*(1+.21*tall),pitch,yaw,
  fov:fov+16*tall+5*wide,offset:-.033-.024*tall,shift:0}
}
