import {H,mix,tint} from './geometry.mjs'

// Visual finish on existing walls. Grades come from the scene, not a survey.
const targets={
 'cm4601':[[-2723.97,2851.74],[-2709.17,2807.02],1.1],
 'oc-d1-0779':[[-2697.63,2772.18],[-2690.85,2751.6],-.045]
}
export function longshanPlinth(m,id,ring,g,colour,trimmedStart){
 const [original,b,cap]=targets[id],a=trimmedStart??original
 const same=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])<.035
 const i=ring.findIndex((p,k)=>same(p,a)&&same(ring[(k+1)%ring.length],b))
 if(i<0)throw Error('longshan plinth frontage moved: '+id)
 const p=ring[i],q=ring[(i+1)%ring.length],dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz)
 const N=Math.ceil(L/3.1),out=.06
 const point=(t,d=0)=>[mix(p[0],q[0],t)-d*dz/L,mix(p[1],q[1],t)+d*dx/L]
 for(let j=0;j<N;j++){
  const l=j/N,r=(j+1)/N,u=point(l,out),v=point(r,out),mid=point((l+r)/2,out)
  const aY=H(...u),bY=H(...v),midY=H(...mid)
  const lo=Math.min(aY,bY,midY)-.18,soil=Math.max(aY,bY,midY)
  const hi=Math.min(g+cap,g+.22*Math.ceil((soil+.69-g)/.22))
  if(hi<soil+.08)continue
  const c=tint(colour,.77+.009*((j+1)%3)),p0=point(l,-.028),p1=point(r,-.028)
  m.wall(u,v,lo,hi,c)
  m.wall(p0,u,lo,hi,c)
  m.wall(v,p1,lo,hi,c)
  m.quad([u[0],hi,u[1]],[v[0],hi,v[1]],[p1[0],hi,p1[1]],[p0[0],hi,p0[1]],tint(c,1.08),1,null,[0,1,0])
 }
}
