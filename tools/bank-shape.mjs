// Measured plan in metres relative to the southern carriageway. S increases to the south.
// Vertical sections are visual estimates. No as-built sections were available.
import {read,mix,clamp,H} from './geometry.mjs'
export const B=read('work/bund.json')
const {abs,hypot,min,max,sin,floor,atan2}=Math
export const walkAxis=[[-781,32.3],[-767,34.5],[-727,32.36],[-696,34.06],[-673,34.58],[-656,33.82],[-645,32.03],[-635,29.36],[-622,25.07],[-608,24.62],[-590,23.35],[-576,23.37],[-548,24.78],[-520,26.05],[-486,29],[-447,32],[-410,34.8],[-377,35.15],[-360,36.34],[-346,37.57],[-332,39.93],[-318,42.83],[-300,46.03],[-275,49.53],[-246,52.22],[-226,54.51],[-211,55.55],[-191,57.56],[-166,60.67],[-142,63.41],[-109,67.4],[-85,70],[-49,73.53],[-16,76.97],[2,77.77],[14,80.68],[31,81.56],[38,78.64],[66,80.54],[91,82.49],[124,85.16]]
export const west=-2940,east=124
// outer extent of the elevated gallery, width of deck, end of low terrace, head of revetment
// The changes of section at the ferry quay, the old pumping tower and the wider garden are intentional.
const spans=[
 [-2960,18.55,7.65,29,47],[-2932,17.3,7.69,28,43],[-2871,14.3,7.55,24,39],[-2848,13.9,7.54,22,37.5],[-2815,12.94,7.11,20.2,32],[-2740,12.74,7.12,19.3,28.45],
 [-2722,12.97,5.16,19.8,27.8],[-2708,12.63,3.65,20.71,27.31],[-2665,12.13,3.3,20.52,26.6],[-2600,12.26,3.44,20.7,26.94],[-2567,12.41,3.55,20.45,26.5],[-2530,10.55,3.61,18.04,25.05],[-2490,10.62,3.63,18.63,25.83],[-2474,10.71,3.63,18.1,24.4],[-2456,10.78,3.63,16.03,21.2],[-2449,10.79,3.62,16.74,20.28],[-2443,10.82,3.62,16.78,19.81],[-2438,10.86,3.61,16.61,19.97],[-2433,10.94,3.64,17.1,20.15],[-2431,10.96,3.64,17.19,20.41],[-2428,11.01,3.65,17.21,20.51],[-2424.2,11.07,3.69,17.09,20.6],[-2423.32,11.1,3.7,15.25,16.09],[-2419,11.21,3.73,15.24,16.04],[-2417,11.25,3.73,15.15,15.98],[-2414,11.32,3.76,15.12,16.06],[-2410,11.4,3.78,15.16,16.31],[-2407.6,11.42,3.78,15.17,16.71],[-2406.1,11.47,3.78,17.12,22.07],[-2402.1,11.59,3.78,20.73,27.14],[-2375,12.32,3.82,21,27.86],
 [-2321,12.1,3.8,20.77,27.36],[-2260,11.62,3.72,18.58,26.76],[-2200,11.24,3.7,17.71,25.29],[-2140,11.78,3.72,17.62,25.57],[-2090,12.74,3.78,22.56,27.25],[-2074,13.16,3.86,24.3,28.13],[-2000,12.43,3.8,20.78,28.85],[-1940,13.25,3.8,21.97,31.09],
 [-1910,13.12,3.82,22.72,31.11],[-1855,15.17,3.97,25.92,33.33],[-1808,17.92,4.17,28.82,37.16],[-1778,18.82,4.18,29.91,38.62],[-1730,18.97,4.19,30.62,41.06],[-1690,18.62,4.17,30.6,42.27],[-1647,18.47,4.25,29.71,42.53],[-1612,19.64,7.56,27.78,43.3],[-1554,19.71,7.32,25.51,44.41],[-1512,19.47,7.3,24.31,43.12],[-1462,19.98,7.29,26.61,44.12],[-1405,19.86,7.27,27.84,40.08],
 [-1389,19.53,7.18,29.9,38],[-1369,15.4,5.12,26.21,34.4],[-1337,12.72,3.59,21.96,29.88],[-1290,12.44,3.53,19.65,28.38],[-1230,12.07,3.55,18.6,26.36],[-1170,11.98,3.59,18.08,25.67],[-1129,11.88,3.59,18.32,25.53],[-1093,12.18,3.54,17.62,25.41],[-1044,12.11,3.52,17.92,25.54],[-1023,11.97,3.58,18.35,25.85],[-981,13.67,3.59,20.01,26.13],[-951,11.82,3.6,18.06,25.28],
 [-937,10.94,3.7,15.76,23.69],[-902,12.31,3.69,16.79,26.96],[-864,11.72,3.55,15.31,32.96],[-848,11.62,3.55,13.49,20.35],[-835,11.72,3.61,13.24,14.2],[-820,11.77,3.58,13.37,14.35],[-806,11.55,3.55,14.77,18.25],[-790,11.57,3.63,16.67,24.22],
 [-764,11.77,3.63,24.73,31.69],[-722,11.92,3.63,30.55,36.67],[-693,11.87,3.68,29.55,37.59],[-658,11.67,3.73,29.33,39.22],[-626,11.57,3.79,19.93,42.04],[-601,11.96,3.92,21.81,45.3],[-593,12.01,4.71,24.17,46.21],[-581,14.11,7.18,26.19,48.35],[-546,14.98,7.1,27,48.55],[-507,15.85,7.15,28.12,50.43],
 [-460,15.55,7.08,28.73,54.14],[-430,15.92,7.04,31.22,55.11],[-397,16.13,7.12,34.13,55.31],[-356,16.58,7.15,36.78,56.56],[-318,16.97,7.11,40.9,59.86],[-250,17.27,7.17,46.18,65.22],[-210,17.27,7.04,51.24,67.36],[-167,17.6,7.11,55.25,71.87],[-122,17.55,7.09,60.08,72.91],[-88,17.65,7.13,66.67,75.56],[-48,17.24,7.12,70.71,77.37],[0,16.83,7.12,74.25,80.84],[31,16.41,7.15,77.71,85.02],[79,15.47,7.09,81.24,86.45],[133,14.8,7.13,83.43,88.02]
]
// Centre, gap under deck, roof form, apron feature. Auxiliary passage positions are approximate.
export const gates=[
 [-2932,3.6,'red','court'],[-2897,4.6,'blue','court'],[-2850,4.4,'red','court'],[-2731.55,4.55,'red','stairs'],[-2653.1,3.6,'red','stairs'],[-2408,4.54,'red','pier'],[-2256,4.55,'red','stairs'],[-2090,4.2,'red','court'],[-1981.4,4.52,'red','stairs'],[-1910.35,4.86,'red','pier'],[-1777.75,6.1,'eight','pier'],[-1647.5,6.42,'nine','pier'],[-1546.5,4.55,'red','steps'],[-1462.2,4.8,'black','court'],[-1336,4.33,'black','stairs'],[-1043.4,4.5,'black','stairs'],[-723.8,4.5,'black','court'],[-582.3,5.4,'slot','park'],[-545,4.58,'slot','park'],[-458,4.2,'slot','park'],[-391,4.25,'slot','park'],[-347,4.5,'slot','park'],[-222,4.06,'slot','park'],[-94,4.38,'slot','park'],[32,4.61,'slot','park'],[78,4.2,'slot','park']]
export function curve(t,x){
 let lo=0,hi=t.length-1
 while(hi-lo>1){let j=(hi+lo)>>1;if(t[j][0]<x)lo=j;else hi=j}
 const a=t[lo],b=t[hi],k=clamp((x-a[0])/(b[0]-a[0]),0,1)
 return a.map((v,j)=>v+(b[j]-v)*k)
}
export function axis(x){
 const u=clamp((x-B[0][0])/5,0,B.length-1.00001),k=floor(u)
 return B[k].map((v,j)=>mix(v,B[k+1][j],u-k))
}
function section(x){
 const [,road,bank,y]=axis(x)
 let [,lip,w,terr,st]=curve(spans,x)
 // Local cross sections in the four-photo survey frame. The waterward strip west of
 // the intake falls well before the OSM polygon. A wide flat hardstand hides the foot.
 const sx=.244503,cz=.969615
 const u=(x+2439.18-10.55*sx)/cz
 // The westward oblique confirms continuous pale concrete from the intake
 // to the first bend beyond 大南门. Keep the terrace narrow to that bend.
 const bankFit=clamp(Math.min((u+215)/34,(56-u)/17),0,1)
 const valve=clamp(Math.min((u+21)/12,(51-u)/12),0,1)
 const turn=clamp(Math.min((u+15)/8,(18.24-u)/5.61),0,1)
 const inset=v=>2982.77-road+(v+(x+2439.18)*sx)/cz
 if(bankFit>0){
  const bend=Math.max(0,-u-116)*.047
  const vlip=-14.36-.16*clamp((u-4)/21,0,1)-bend
  // West of the cylinder the long lens skims a continuous slope, with
  // no retaining wall or rail cutting across the lower left of the frame.
  const westSlope=clamp((-u-34)/21,0,1)
  const hv=mix(-10.58-1.325*westSlope-bend,-6.581,turn)
  const flat=v=>inset(v+.147*sin((u+2)*.054))
  lip=mix(lip,inset(vlip),bankFit)
  w=mix(w,3.58+.281*clamp((u-6)/22,0,1),bankFit)
  st=mix(st,inset(hv),bankFit)
  terr=mix(terr,flat(mix(-11.359-bend,-8.041,turn)),bankFit)
 }
 // The shadow next to the pale strip on b05 belongs to the grass slope.
 // Register the narrow walk with two eastward photographs. The landing
 // alone flares inland under each pavilion.
 const grass=clamp(min((x+1624)/26,(-x-1346)/29),0,1)
 const flare=clamp((9.66-abs(x+1462.2))/5.76,0,1)
 const flare2=clamp((6.48-abs(x+1546.5))/3.98,0,1)
 const flare3=clamp((6.81-abs(x+1336))/3.41,0,1)
 w=mix(w,3.114+.161*clamp((x+1541)/26,0,1)-.143*clamp((x+1483)/25,0,1),grass)
 w=mix(w,6.314,flare);w=mix(w,5.701,flare2);w=mix(w,5.09,flare3)
 const reach=bank-road,crest=max(y+3.815,20.04)
 const path=y+.217,foot=y+.037,inner=lip-w
 // On the slipway photo the chained walls stop above the moving bridge,
 // then the two shoulders turn down to the water. Taper into the lawn.
 st=mix(st,36.4,clamp((12.84-abs(x+1647.5))/9.315,0,1))
 const head=clamp(st,lip+2.1,reach-10.1)
 const patio=clamp(terr,lip+1,head-.64)
 const gallery=lip-2.19
 const base=foot-.025
 const garden=x>=-632
 const roll=clamp((x+662)/60,0,1)
 const entry=foot-mix(.136,.27,roll)
 let benchLevel=entry-mix(.196,clamp(.103*(head-26),.3,3.7),roll)-.56*clamp(1-abs(x+782)/51,0,1)
 benchLevel=mix(benchLevel,foot-.048,bankFit)
 if(x>=-454){
  // The towpath stays above the stone pitching. At a narrow grass lip its
  // change in elevation is taken up by the pitching, not a vertical lawn.
  const pathEnd=curve(walkAxis,x)[1]+2.31
  const edge=entry-.29-min(12,max(.48,head-pathEnd))*.264
  benchLevel=mix(benchLevel,max(benchLevel,edge),clamp((x+454)/96,0,1))
 }
 const revet=benchLevel-mix(mix(.44,.64,roll),1.294+.807*valve,bankFit)
 const gate=gates.find(([c,width])=>abs(c-x)<width*.5-.00001)
 const P=(u,h)=>[x,h,road+u]
 return {x,road,bank,y,w,u,grass,bankFit,valve,turn,reach,crest,path,foot,inner,lip,head,patio,gallery,base,garden,entry,benchLevel,revet,gate,P}
}
// "w" in the survey is an east-west gap through the river face. A perpendicular
// passage is longer across and shorter in depth. Project both back corners on
// the local normal. The motion fades out along the land-side curb and in the
// neighbouring bays so that the contour is continuous at a rotated portal.
export const portals=new Map()
for(const [x,w,kind] of gates){
 if(x===-2408||kind==='eight'||kind==='nine')continue
 const l=section(x-w/2),r=section(x+w/2)
 const f=l.road+l.lip,b=r.road+r.lip,angle=atan2(b-f,w)
 const S=sin(angle),C=Math.cos(angle),depth=C*(l.w+r.w)/2
 const dx=S*depth/2,dz=-C*depth/2
 portals.set(x,{x:x+dx,z:(f+b)/2+dz,angle,width:w/C,depth,S,C,margin:w/2+.57})
}
export function profile(x){
 const q=section(x)
 const g=between(x,8.57)
 if(!g)return q
 const p=portals.get(g[0])
 if(!p)return q
 const {S,C,margin}=p
 const t=clamp(1-(abs(x-g[0])-margin)/8,0,1)
 // Keep the land-side threshold level across the opening through a sharp
 // width transition. Use the surveyed mean and taper back out to the joins.
 q.w=mix(q.w,p.depth/C,t);q.inner=q.lip-q.w
 q.P=(u,h)=>{
  const mixCorner=t*clamp((u-4.57)/max(1.05,q.inner-4.81),0,1)
  const delta=max(0,q.lip-u)*S*mixCorner
  return [x+delta*C,h,q.road+u+delta*S]
 }
 return q
}
export function between(x,near,w=0){return gates.find(([c,d])=>abs(x-c)<d*.5+near+w)}
export function bearing(x,fn=q=>q.road+q.lip){
 const a=profile(x-1),b=profile(x+1)
 return atan2(fn(b)-fn(a),2)
}
export function cuts(){
 const keys=new Set([west,east,-1624,-1598,-1552.98,-1549,-1544,-1540.02,-1471.86,-1466.1,-1458.3,-1452.54,-1375,-1346,-1342.81,-1339.4,-1332.6,-1329.19,-2720,-1600,-617,-634,-632,-630,-580,-894,-124,-90,-63,-1788.75,-1766.75,-1658.35,-1636.65,-1652,-1643,-2453.5,-2448.25,-2444.65,-2443.111,-2438.126,-2433.94,-2431,-2429,-2427,-2422.16,-2420.68,-2418.33,-2416.51,-2411.21,-2404.1,-2400.721,-2394.4,-2389.24,-2387.82])
 for(let [u] of walkAxis)if(u>-632&&u<east)keys.add(u)
 for(let i of spans)if(i[0]>west&&i[0]<east)keys.add(i[0])
 for(let [x,w] of gates)for(let d of [-w/2,w/2])keys.add(x+d)
 for(let [x,{margin}] of portals)for(let k of [margin,margin+4,margin+8])for(let s of [-1,1])keys.add(clamp(x+s*k,west,east))
 for(let x=west;x<east;x+=5)keys.add(x)
 const v=[...keys].filter(x=>x>=west&&x<=east).sort((a,b)=>a-b)
 return v.filter((x,i)=>i===0||x-v[i-1]>.0001)
}
