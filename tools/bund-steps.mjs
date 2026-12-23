// The built steps and the walk share the same landings and grade.
import {gates,profile,between} from './bank-shape.mjs'
const pairedSteps=new Set([-1043.4,-458,-347,32])
const {min}=Math
// Separate openings for the city-side stair landings and the tower service bridge.
export const flights=[]
for(let [i,[x,w,type]] of gates.entries()){
 if(type==='nine'||type==='eight'||x===-2408)continue
 for(const sign of pairedSteps.has(x)?[-1,1]:[i%2?-1:1]){
  const p=x+sign*(w*.5+.68),k=p+sign*1.83,l=k+sign*7.57,r=l+sign*1.13
  const setback=x===-582.3?5.016:4.76
  const depth=min(1.82,...[p,k,(k+l)/2,l,r].map(u=>profile(u).inner-setback))
  if(depth<1.32||between(r,.83))continue
  flights.push({x,sign,p,k,l,r,depth})
 }
}

export function stairLevel({k,l}){
 const lo=profile(l).path+.075,hi=profile(k).crest+.005
 const n=Math.ceil((hi-lo)/.163)
 return {lo,hi,n}
}
