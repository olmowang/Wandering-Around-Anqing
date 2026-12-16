import * as T from '../lib/three.js'
// A section contains both verges. Cumulated distance is also the paint
// coordinate, so retain it across tile boundaries and simplification.
const stride=10
export function roadStrips(){
 const tiles=new Map(),xyz=[],col=[],uv=[],labels=[]
 let samples=new Float64Array(2048*stride),budget={source:0,triangles:0,groups:0}
 function space(n){
  if(samples.length<n*stride)samples=new Float64Array(n*stride)
  return samples
 }
 // Bound the interpolation error of both edges, their height and lane width.
 // No decimation at sharp junctions or over distinct grade breaks.
 function within(a,b,eps){
  if(b===a+stride)return true
  const step=samples[b+9]-samples[a+9]
  if(step<.001)return false
  for(let k=a+stride;k<b;k+=stride){
   const t=(samples[k+9]-samples[a+9])/step
   for(let i=0;i<9;i++){
    const e=samples[a+i]+(samples[b+i]-samples[a+i])*t-samples[k+i]
    if(Math.abs(e)>((i===1||i===4)?Math.min(.048,eps):eps))return false
   }
  }
  return true
 }
 function add(n,road,color,code){
  let a=0
  const last=(n-1)*stride
  budget.source+=2*(n-1)
  function pair(k){
   xyz.push(samples[k],samples[k+1],samples[k+2],samples[k+3],samples[k+4],samples[k+5])
   uv.push(samples[k+6],samples[k+9],samples[k+8],code,samples[k+7],samples[k+9],samples[k+8],code)
   labels.push(road,road)
   col.push(color.r,color.g,color.b,color.r,color.g,color.b)
  }
  pair(a)
  while(a<last){
   let x=samples[a],z=samples[a+2]
   const d=Math.max(0,Math.abs(x+1600)-1875,Math.abs(z-2120)-1080)
   const tol=d<350?.012:d<1900?.034:d<5300?.079:.16
   let b=a+stride
   while(b<last&&b-a<stride*10&&within(a,b+stride,tol))b+=stride
   const u=d<2100?1152:d<6500?2304:4608
   const key=u+'/'+Math.round(x/u)+'/'+Math.round(z/u)
   let tile=tiles.get(key)
   if(!tile)tiles.set(key,tile={indices:[],box:new T.Box3()})
   let v=labels.length
   pair(b)
   for(const step of [a,b])for(let t=step;t<=step+3;t+=3){
    const low=tile.box.min,high=tile.box.max,X=samples[t],Y=samples[t+1],Z=samples[t+2]
    if(X<low.x)low.x=X;if(Y<low.y)low.y=Y;if(Z<low.z)low.z=Z
    if(X>high.x)high.x=X;if(Y>high.y)high.y=Y;if(Z>high.z)high.z=Z
   }
   tile.indices.push(v-2,v-1,v,v,v-1,v+1)
   budget.triangles+=2
   a=b
  }
 }
 function finish(parent,mat){
  const attributes={
   position:new T.Float32BufferAttribute(xyz,3),
   color:new T.Uint8BufferAttribute(Uint8Array.from(col,x=>Math.round(x*255)),3,true),
   road:new T.Float32BufferAttribute(uv,4),
   _rid:new T.Uint16BufferAttribute(labels,1)}
  const normal=new Int8Array(xyz.length)
  for(let i=1;i<normal.length;i+=3)normal[i]=127
  attributes.normal=new T.BufferAttribute(normal,3,true)
  for(const {indices,box} of tiles.values()){
   const g=new T.BufferGeometry()
   for(const [name,buffer] of Object.entries(attributes))g.setAttribute(name,buffer)
   g.setIndex(indices)
   g.boundingBox=box.expandByScalar(.03)
   g.boundingSphere=box.getBoundingSphere(new T.Sphere())
   const o=new T.Mesh(g,mat)
   o.name='外围路网';o.receiveShadow=true;parent.add(o)
  }
  budget.groups=tiles.size;parent.userData.budget=budget
 }
 return {space,add,finish}
}
