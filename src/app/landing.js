// Longitudinal distances along the concrete slipways. Interpolating the exact
// deck breaks keeps the steel bridge and removable centre fence on the slope.
// River states are visual reconstructions. These are not operating instructions.
export const channels={
 8:{x:-1777.75,z:3022.2875,y:17.38395,length:34,low:10.11,exponent:1,breaks:[0,.211,15.83270833333333,17,34]},
 9:{x:-1647.5,z:3022.497,y:16.6635,length:33.58,low:10.222,exponent:1.17,breaks:[0,.211,.51,16.79,22.91697674418605,33.58]}
}
const {max,min,pow}=Math
for(const c of Object.values(channels)){
 c.height=c.breaks.map(u=>c.y+(c.low-c.y)*pow(u/c.length,c.exponent))
}
export function shoreY(c,u){
 if(u<=0)return c.y
 if(u>=c.length)return c.low
 let k=1
 while(c.breaks[k]<u)k++
 const t=(u-c.breaks[k-1])/(c.breaks[k]-c.breaks[k-1])
 return c.height[k-1]+(c.height[k]-c.height[k-1])*t
}
export function sideways(i,u){return i===9?.124*max(0,min(u,33.58)-.51):0}
export function hinge(i,t){
 const c=channels[i],u=c.length*pow(max(.095,1-t*.89),1/c.exponent)
 return [sideways(i,u)-sideways(i,c.length),shoreY(c,u)-c.low,u-c.length]
}
export function guideScale(back){
 const c=channels[9],begin=.36,end=c.length-.892
 return max(.018,(end+back-begin)/(end-begin))
}
