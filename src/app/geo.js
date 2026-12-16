import {marketFloor} from './steps.js'
// Horizontal coordinates use local UTM 50N in metres. Scene X = east, Z = south.
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export const mix=(a,b,t)=>a+(b-a)*t
export const fract=x=>x-Math.floor(x)
export function rand(i){let x=i|0;x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);return ((x^(x>>>16))>>>0)/4294967296}
export function axis(a,t){
 let l=0,h=a.length-1
 while(h-l>1){const j=(l+h)>>1;if(a[j]>t)h=j;else l=j}
 return l
}
export function terrainGrid({x,z,box},raw){
 const d=new Uint16Array(raw),w=x.length,h=z.length
 function height(X,Z){
  const i=axis(x,X),j=axis(z,Z),kx=clamp((X-x[i])/(x[i+1]-x[i]),0,1),kz=clamp((Z-z[j])/(z[j+1]-z[j]),0,1),k=j*w+i
  const ground=(kx+kz<1 ? d[k]*(1-kx-kz)+d[k+1]*kx+d[k+w]*kz : d[k+w+1]*(kx+kz-1)+d[k+1]*(1-kz)+d[k+w]*(1-kx))*.1
  return marketFloor(X,Z,ground)
 }
 return {x,z,w,h,d,box,height}
}
export function segmentDist(x,z,ax,az,bx,bz){
 const dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1),0,1)
 return Math.hypot(x-ax-t*dx,z-az-t*dz)
}
export function roadDistance(x,z,pts){
 let best=Infinity
 for(let j=1;j<pts.length;j++){
  const a=pts[j-1],b=pts[j]
  best=Math.min(best,segmentDist(x,z,a[0],-a[1],b[0],-b[1]))
 }
 return best
}
export function roadGrade(id,h,x,z,raised){
 if(!raised)return h
 if(id==='w70528958'||id==='w138551490'){
  const mile=Math.abs(z-3464)
  if(mile<520)return 52.8-Math.pow(mile/520,2)*3
  return Math.max(h+4.5,49.8-(mile-520)*.034)
 }
 if(id==='w384923022'||id==='w1328545259'){
  return Math.max(h+6,48.5-Math.max(0,Math.abs(x-18147)-682)*.017)
 }
 return h+(raised?3.2:0)
}
export function roadAxis(row){
 const [id,name,type,width,lanes,one,raised,p]=row
 const pts=[],s=type==='motorway'||raised?24:type==='rail'?22:15
 for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],[X,Z]=p[i],dist=Math.hypot(X-x,Z-z)
  if(dist<.01)continue
  const steps=Math.ceil(dist/((Math.abs(x)>10000||Math.abs(z)>8500)?65:(Math.abs(x)<6500&&Math.abs(z)<4200)?7:s))
  for(let j=0;j<steps;j++)pts.push([x+(X-x)*j/steps,-z+(z-Z)*j/steps])
 }
 pts.push([p.at(-1)[0],-p.at(-1)[1]])
 return pts
}
