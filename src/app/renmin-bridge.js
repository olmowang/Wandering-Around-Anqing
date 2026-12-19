// The two one-way lines in the road data describe a single bridge over
// Xinhe. Keep them both for lane markings, but use one crown and two kerbs.
export const renminSpan=['w1011269737','w1011269740']
export const leftAbutment=429.89,rightAbutment=469.41
export const bridgeCentre=x=>2580.86-.01185*(x-430.85)
const clamp=t=>Math.max(0,Math.min(1,t))
export function bridgeHeight(x){
 const t=clamp((x-leftAbutment)/(rightAbutment-leftAbutment))
 return 14.474+.104*t+1.625*t*(1-t)
}
export const eastLanding=id=>id==='w1011269738'||id==='w1011269739'
export function joinXinhe(id,x,y){
 const west=id==='w303897682'||id==='w547968829'
 if(!west&&!eastLanding(id))return y
 const t=clamp(west?(x-393.49)/36.4:(506.41-x)/37)
 return y+(bridgeHeight(x)-y)*t*t*(3-2*t)
}
