// The survey was measured before rounding plan vertices to centimetres. Retain
// its reference axes until the footprint changes, then derive all three values
// from the new plan. This also works for new buildings without a survey.
import {createHash} from 'node:crypto'

const round = n => Math.round(n*100)/100
const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
const next = (ring, i) => ring[(i+1)%ring.length]
const onEdge = (p,a,b) => Math.abs(cross(a,b,p))<1e-8 &&
  p.every((v,i) => v>=Math.min(a[i],b[i]) && v<=Math.max(a[i],b[i]))
const crosses = (a,b,c,d) =>
  onEdge(a,c,d) || onEdge(b,c,d) || onEdge(c,a,b) || onEdge(d,a,b) ||
  (cross(a,b,c)*cross(a,b,d)<0 && cross(c,d,a)*cross(c,d,b)<0)
export const signature = rings =>
  createHash('sha256').update(JSON.stringify(rings)).digest('hex').slice(0,16)

function contains(ring, [x,z]){
  let inside = false
  for (let i=0; i<ring.length; i++){
    const [u,v]=ring[i], [s,t]=next(ring,i)
    if ((v>z)!==(t>z) && x<u+(s-u)*(z-v)/(t-v)) inside=!inside
  }
  return inside
}

function checkRings(rings, id){
  const fail = why => { throw Error(id+' · '+why) }
  if (!Array.isArray(rings) || !rings.length) fail('缺少 rings')
  const edges=[]
  for (const [r,ring] of rings.entries()){
    if (!Array.isArray(ring) || ring.length<3) fail('每个环至少需要三个顶点')
    if (!ring.every(p=>Array.isArray(p) && p.length===2 &&
      p.every(v=>Number.isFinite(v) && Math.abs(v)<16384))) fail('顶点必须是场景内的 [x,z] 米坐标')
    if (new Set(ring.map(p=>p.join(','))).size!==ring.length) fail('环里有重复点，首点不用重复')
    const area=ring.reduce((sum,p,i)=>sum+cross(ring[0],p,next(ring,i)),0)/2
    if (r ? area<=0 : area>=0) fail('x,z 坐标下外环有向面积应为负，内环为正')
    if (r && !contains(rings[0],ring[0])) fail('内院越出外环')
    for (let j=1;j<r;j++){
      if (contains(rings[j],ring[0]) || contains(ring,rings[j][0])) fail('内院不能嵌套')
    }
    for (const [i,p] of ring.entries()){
      const q=next(ring,i)
      for (const [a,b] of edges) {
        if (p!==b && q!==a && crosses(p,q,a,b)) fail('轮廓相交')
      }
      edges.push([p,q])
    }
  }
}

function convexHull(points){
  const sorted=points.slice().sort((a,b)=>a[0]-b[0] || a[1]-b[1])
  function chain(list){
    const result=[]
    for (const p of list){
      while(result.length>1 && cross(result.at(-2),result.at(-1),p)<=0) result.pop()
      result.push(p)
    }
    return result.slice(0,-1)
  }
  return [...chain(sorted), ...chain(sorted.reverse())]
}

// A minimum-area enclosing rectangle always has one side on a hull edge.
function rectangle(ring){
  const hull=convexHull(ring)
  let best=Infinity, result
  for(const [i,[x,z]] of hull.entries()){
    const [nx,nz]=next(hull,i)
    let angle=Math.atan2(nz-z,nx-x)
    const c=Math.cos(angle), s=Math.sin(angle)
    const u=hull.map(([a,b])=>a*c+b*s), v=hull.map(([a,b])=>b*c-a*s)
    const u0=Math.min(...u),u1=Math.max(...u),v0=Math.min(...v),v1=Math.max(...v)
    let w=u1-u0,d=v1-v0
    if (w*d>=best-1e-8) continue
    best=w*d
    if (w<d){ [w,d]=[d,w];angle+=Math.PI/2 }
    while (angle> Math.PI/2) angle-=Math.PI
    while (angle<=-Math.PI/2) angle+=Math.PI
    result=[round(((u0+u1)*c-(v0+v1)*s)/2),round(((u0+u1)*s+(v0+v1)*c)/2),
      round(w),round(d),Math.round(angle*1e5)/1e5]
  }
  return result
}

function centroid(rings){
  let a=0, x=0, z=0
  for (const ring of rings) for(const [i,p] of ring.entries()){
    const q=next(ring,i), d=p[0]*q[1]-p[1]*q[0]
    a+=d;x+=(p[0]+q[0])*d;z+=(p[1]+q[1])*d
  }
  return [x/(3*a),z/(3*a)]
}

function roofAnchor(rings, [x,z,w,d,angle]){
  const interior=p=>contains(rings[0],p) && !rings.slice(1).some(r=>contains(r,p))
  function radius([u,v]){
    let best=Infinity
    for(const ring of rings) for (const [i,[a,b]] of ring.entries()){
      const [c,t]=next(ring,i), dx=c-a, dz=t-b
      const k=Math.max(0,Math.min(1,((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz)))
      best=Math.min(best,Math.hypot(u-a-k*dx,v-b-k*dz))
    }
    return best
  }
  const center=centroid(rings).map(round)
  if (interior(center)) return [...center,round(radius(center))]
  // An L-shaped house or courtyard can place its centroid in open air.
  // Refine an interior sample on the roof, taking holes into account.
  const c=Math.cos(angle),s=Math.sin(angle)
  let best, distance=0
  for(let level=0;level<4;level++){
    const n=16
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const u=w*((i+.5)/n-.5), v=d*((j+.5)/n-.5)
      const p=[round(x+c*u-s*v),round(z+c*v+s*u)]
      if(!interior(p))continue
      const r=radius(p)
      if (r>distance){best=p;distance=r}
    }
    if (!best) break
    ;[x,z]=best
    w/=4;d/=4
  }
  if (!best) throw Error('无法定位楼顶，请检查狭长轮廓或内院')
  return [...best,round(distance)]
}

export function footprint({id,rings,survey}){
  checkRings(rings,id)
  const center=centroid(rings)
  if (survey && signature(rings)===survey.hash){
    const {box,roof}=survey
    if (box?.length!==5 || roof?.length!==3 || ![...box,...roof].every(Number.isFinite) ||
        box[2]<=0 || box[3]<=0 || roof[2]<0) throw Error(id+' · 无效的基准数据')
    return {box,roof,center,changed:false}
  }
  const box=rectangle(rings[0])
  if(!box || box[3]<.1 || box[2]>3000) throw Error(id+' · 楼体尺寸异常')
  return {box,roof:roofAnchor(rings,box),center,changed:true}
}
