// 龙山路下穿滨江桥。u 向任家坡，s 沿主路向江。原路网的两条有向线
// 用于拾取和车流。以下断面是 2020、2022 年街景的估算，不改地形栅格。
export const binjiang='w458969001'
export const bridgeOrigin=[-2644.008,2640.61]
const angle=Math.atan2(51,167.6),c=Math.cos(angle),t=Math.sin(angle)
export const bridgeAngle=angle
export function bridgePoint(u,s){
 return [bridgeOrigin[0]+c*u-t*s,bridgeOrigin[1]+t*u+c*s]
}
export function bridgeUV(x,z){
 const a=x-bridgeOrigin[0],b=z-bridgeOrigin[1]
 return [c*a+t*b,c*b-t*a]
}
const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}
export const deckRise=6.16,deckHalf=4.1,wallEdge=7.32,deckSkew=-.03424
export const walkRise=s=>.22+3.04*ease(1-(Math.abs(s)-8)/(s<0?94:115))
export function bridgeWalk(ground,u,s){
 return ground(...bridgePoint(u,s))+walkRise(s)
}
// Height at the two ends is independent of crossfall, so that the shared edge
// meets the level deck. The east end is already well inside Renjiapo.
export function approach(id,x,z,ground,y){
 if(id!=='w458969000'&&id!=='w458969002')return y
 const [u]=bridgeUV(x,z),west=id==='w458969000'
 const k=ease(west?(u+65)/55.7:(70-u)/47.3)
 return y+(ground(...bridgeOrigin)+deckRise-y)*k
}
export const isLongshan=id=>id==='w313048439'||id==='w424802620'
// Equal-distance centre between the stored directions. The north intersection
// and the two bends have unequal sampling intervals on opposite sides.
export const longshanAxis=[[-2326,1966.95],[-2382.7,2057.85],[-2477.85,2250.55],[-2557.55,2414.6],
 [-2610.65,2531],bridgeOrigin,[-2661.25,2697.5],[-2717.65,2878.8]]
export function longshanOffset(x,z){
 let i=1
 while(i<longshanAxis.length-1&&z>longshanAxis[i][1])i++
 const [a,b]=longshanAxis[i-1],[X,Z]=longshanAxis[i]
 return ((x-a)*(Z-b)-(z-b)*(X-a))/Math.hypot(Z-b,X-a)
}
export function longshanSection(x,z,inner,outer){
 const d=Math.abs(longshanOffset(x,z)),s=bridgeUV(x,z)[1]
 const weight=ease((z-1956)/20)
 const cut=ease((s+112)/30)*ease((152-s)/43)
 // One shared double yellow line. At the underpass the outer strip changes
 // into parallel parking, with the wall immediately behind it.
 const limit=8.66+(wallEdge-8.66)*cut
 return [inner+weight*(d+.055-inner),outer+weight*(limit-d-outer),weight,cut]
}

// Remove only inferred median furniture on the photographed stretch. Preserve
// the stable source tables, including the original seeds and the northern road.
export function inLongshanRoad(x,z){
 if(z<1956||z>2879||x< -2740||x> -2290)return false
 const [u,s]=bridgeUV(x,z)
 if(s>-100&&s<119&&Math.abs(u)<14.25)return true
 return Math.abs(longshanOffset(x,z))<8.6
}
