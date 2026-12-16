// Offline metric geometry writer. Renderable glTF 2.0 + KHR_mesh_quantization + EXT_meshopt_compression.
import fs from 'node:fs'
import {MeshoptEncoder as Encoder} from 'meshoptimizer/encoder'
import {MeshoptDecoder as Decoder} from '../anqing-river/dist/lib/meshopt.js'
import {terrainGrid,clamp,rand,mix} from '../anqing-river/dist/app/geo.js'
import {ShapeUtils,Vector2} from '../anqing-river/dist/lib/three.js'
export {rand,clamp,mix,Encoder,Decoder}
export const out='anqing-river/dist/data/',read=f=>JSON.parse(fs.readFileSync(f,'utf8')),save=(f,v)=>fs.writeFileSync(f,JSON.stringify(v))
export const grid=terrainGrid(read(out+'terrain.json'),new Uint8Array(fs.readFileSync(out+'terrain.bin')).buffer),H=grid.height
await Promise.all([Encoder.ready,Decoder.ready])
const tau=Math.PI*2, {sin,cos,sqrt,abs,min,max,round}=Math
const linear=Array.from({length:256},(_,i)=>{let c=i/255;return Math.round(255*(c<.04045?c/12.92:((c+.055)/1.055)**2.4))})
export const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],scale=(p,k)=>[p[0]*k,p[1]*k,p[2]*k]
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
export const unit=p=>scale(p,1/(Math.hypot(...p)||1))
export const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]
export const tint=(c,f)=>clamp(round((c>>16)*f),0,255)<<16|clamp(round(((c>>8)&255)*f),0,255)<<8|clamp(round((c&255)*f),0,255)
export const rotate=(x,z,a)=>[x*cos(a)-z*sin(a),x*sin(a)+z*cos(a)]
export const ring2=(x,z,w,d,a=0)=>{let u=cos(a)*w/2,v=sin(a)*w/2,s=cos(a)*d/2,t=sin(a)*d/2;return [[x-u-t,z-v+s],[x+u-t,z+v+s],[x+u+t,z+v-s],[x-u+t,z-v-s]]}
export function triangles(rings){
 const points=rings.map(r=>r.map(p=>new Vector2(p[0],-p[1])))
 const faces=ShapeUtils.triangulateShape(points[0],points.slice(1))
 const verts=points.flat().map(p=>[p.x,-p.y])
 return faces.map(f=>f.map(i=>verts[i]))
}
export const horizontal=(p,y)=>[p[0],y,p[1]]
export const polyArea=r=>r.reduce((s,p,i)=>s+p[0]*r[(i+1)%r.length][1]-p[1]*r[(i+1)%r.length][0],0)/2
export function split(poly,f,more=true){
 let a=poly.at(-1),v=f(a),out=[]
 for(const b of poly){
  const w=f(b)
  if((w>1e-6&&v< -1e-6)||(v>1e-6&&w< -1e-6)){
   let t=v/(v-w);out.push([mix(a[0],b[0],t),mix(a[1],b[1],t)])
  }
  if(more?w>=-1e-6:w<=1e-6)out.push(b)
  a=b;v=w
 }
 return out
}
const empty=[0,0],up=[0,1,0]
const align=n=>(n+3)&~3
const materials=[{name:'建筑实体',pbrMetallicRoughness:{metallicFactor:.04,roughnessFactor:.81}}]
export class Mesh {
 constructor(){this.data=[];this.idx=[];this.id=0;this.s=0;this.name='安庆';this.total=0}
 set(id,style=0,seed=0){this.id=id;this.s=(style&15)|((seed&255)<<8);return this}
 vert(p,n,c,flag,uv){
  let k=this.total++
  this.data.push(p[0],p[1],p[2],n[0],n[1],n[2],c,this.id,this.s|((flag&15)<<4),uv[0],uv[1])
  return k
 }
 face(ps,c,flag=1,uv=null,norm=null){
  if(ps.length<3)return
  let n=norm||unit(cross(sub(ps[1],ps[0]),sub(ps[2],ps[0])))
  if(!(n[0]||n[1]||n[2]))return
  const k=this.total
  for(let i=0;i<ps.length;i++)this.vert(ps[i],n,c,flag,uv?.[i]||empty)
  for(let i=2;i<ps.length;i++)this.idx.push(k,k+i-1,k+i)
 }
 tri(a,b,c,col,flag=1,uv,norm){this.face([a,b,c],col,flag,uv,norm)}
 quad(a,b,c,d,col,flag=1,uv,norm){this.face([a,b,c,d],col,flag,uv,norm)}
 panel(a,b,l0,l1,r0,r1,c,flag=1,uv=null){
  this.quad([a[0],l0,a[1]],[b[0],r0,b[1]],[b[0],r1,b[1]],[a[0],l1,a[1]],c,flag,uv)
 }
 wall(a,b,lo,hi,c,flag=1,uv){this.panel(a,b,lo,hi,lo,hi,c,flag,uv)}
 flat(rings,y,c,flag=1){
  for(let f of triangles(rings))this.face(f.map(p=>horizontal(p,y)),c,flag,null,up)
 }
 prism(rings,lo,hi,c,roof=c,flag=1,bottom=false){
  for(const p of rings){
   for(let j=0;j<p.length;j++)this.wall(p[j],p[(j+1)%p.length],lo,hi,c,flag)
  }
  if(roof!==null)this.flat(rings,hi,roof,flag)
  if(bottom)for(const f of triangles(rings))this.face(f.map(p=>horizontal(p,lo)).reverse(),c,flag)
 }
 box(x,y,z,w,h,d,c,a=0,flag=1,bottom=false,roof=c){
  const p=ring2(x,z,w,d,a),lo=y-h/2,hi=y+h/2
  for(let i=0;i<4;i++)this.wall(p[i],p[(i+1)%4],lo,hi,c,flag)
  if(roof!==null)this.face(p.map(q=>horizontal(q,hi)),roof,flag,null,up)
  if(bottom)this.face(p.map(q=>horizontal(q,lo)).reverse(),c,flag)
 }
 beam(a,b,r,col,n=6,flag=1,endR=r,caps=true){
  const t=unit(sub(b,a)),u=unit(cross(t,abs(t[1])>.92?[1,0,0]:up)),v=cross(t,u)
  const A=[],B=[]
  for(let j=0;j<n;j++){
   const d=add(scale(u,cos(tau*j/n)),scale(v,sin(tau*j/n)))
   A.push(add(a,scale(d,r)));B.push(add(b,scale(d,endR)))
  }
  for(let j=0;j<n;j++){const k=(j+1)%n
   if(r>0&&endR>0)this.quad(A[j],A[k],B[k],B[j],col,flag)
   else if(r>0)this.tri(A[j],A[k],b,col,flag)
   else this.tri(a,B[k],B[j],col,flag)
  }
  if(caps){if(r>0)this.face(A.reverse(),col,flag);if(endR>0)this.face(B,col,flag)}
 }
 pole(x,z,y0,y1,r,col,n=8,flag=1,r1=r,caps=true){this.beam([x,y0,z],[x,y1,z],r,col,n,flag,r1,caps)}
 bar(a,b,width,height,col,flag=1,bottom=false){
  const dx=b[0]-a[0],dz=b[2]-a[2],length=Math.hypot(dx,dz)
  if(length<.001)return
  const tx=dz/length*width/2,tz=-dx/length*width/2
  const p=[add(a,[-tx,0,-tz]),add(b,[-tx,0,-tz]),add(b,[tx,0,tz]),add(a,[tx,0,tz])]
  const lo=p.map(q=>add(q,[0,-height/2,0])),hi=p.map(q=>add(q,[0,height/2,0]))
  for(let i=0;i<4;i++)this.quad(lo[i],lo[(i+1)%4],hi[(i+1)%4],hi[i],col,flag)
  this.face(hi,col,flag)
  if(bottom)this.face(lo.reverse(),col,flag)
 }
 write(file,x=0,z=0,S=.02,extras={}){
  const ids=this.idx,count=this.total,a=this.data
  if(count===0||ids.length===0)return 0
  let mx=0
  for(let j=0;j<a.length;j+=11)mx=max(mx,abs(a[j]-x),abs(a[j+1]),abs(a[j+2]-z))
  if(mx/S>32765)S=Math.ceil(mx/32760*1e4)/1e4
  const attr=Buffer.alloc(count*24),lo=[32767,32767,32767],hi=[-32768,-32768,-32768]
  for(let j=0,i=0;j<count;j++,i+=11){
   let at=j*24
   for(let k=0;k<3;k++){
    const q=round((a[i+k]-(k===0?x:k===2?z:0))/S)
    if(!Number.isFinite(q))throw new Error('non-finite '+file+' vertex '+j)
    lo[k]=min(lo[k],q);hi[k]=max(hi[k],q)
    attr.writeInt16LE(q,at+2*k)
    attr.writeInt8(clamp(round(a[i+3+k]*127),-127,127),at+8+k)
    attr[at+12+k]=linear[(a[i+6]>>(16-8*k))&255]
   }
   attr.writeUInt16LE(clamp(round(a[i+9]*128),0,65535),at+16)
   attr.writeUInt16LE(clamp(round(a[i+10]*128),0,65535),at+18)
   attr.writeUInt16LE(a[i+7],at+20);attr.writeUInt16LE(a[i+8],at+22)
  }
  // Snap first, then exclude degenerate triangles introduced by quantization.
  const shorts=new Int16Array(attr.buffer,attr.byteOffset,attr.byteLength/2)
  let write=0
  for(let f=0;f<ids.length;f+=3){
   let u=ids[f]*12,v=ids[f+1]*12,w=ids[f+2]*12
   const dx=shorts[v]-shorts[u],dy=shorts[v+1]-shorts[u+1],dz=shorts[v+2]-shorts[u+2],ex=shorts[w]-shorts[u],ey=shorts[w+1]-shorts[u+1],ez=shorts[w+2]-shorts[u+2]
   if(dx*ey===dy*ex&&dy*ez===dz*ey&&dz*ex===dx*ez)continue
   ids[write++]=ids[f];ids[write++]=ids[f+1];ids[write++]=ids[f+2]
  }
  ids.length=write
  const typ=count<65535?2:4,ib=typ===2?new Uint16Array(ids):new Uint32Array(ids)
  const v=Encoder.encodeGltfBuffer(attr,count,24,'ATTRIBUTES',0)
  const t=Encoder.encodeGltfBuffer(new Uint8Array(ib.buffer),ib.length,typ,'TRIANGLES',0)
  const cp=align(v.length),len=cp+align(t.length)
  const ext=(mode,offset,byteLength,count,byteStride)=>({EXT_meshopt_compression:{buffer:0,byteOffset:offset,byteLength,byteStride,count,mode,filter:'NONE'}})
  const acc=(componentType,byteOffset,type,other={})=>({bufferView:0,componentType,byteOffset,type,count,...other})
  const doc={asset:{version:'2.0',generator:'Anqing local survey'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,translation:[x,0,z],scale:[S,S,S],name:this.name}],
   extensionsUsed:['EXT_meshopt_compression','KHR_mesh_quantization'],extensionsRequired:['EXT_meshopt_compression','KHR_mesh_quantization'],
   buffers:[{byteLength:len},{byteLength:attr.length+ib.byteLength,extensions:{EXT_meshopt_compression:{fallback:true}}}],
   bufferViews:[{buffer:1,byteOffset:0,byteLength:attr.length,byteStride:24,target:34962,extensions:ext('ATTRIBUTES',0,v.length,count,24)},
   {buffer:1,byteOffset:attr.length,byteLength:ib.byteLength,target:34963,extensions:ext('TRIANGLES',cp,t.length,ids.length,typ)}],
   accessors:[acc(5122,0,'VEC3',{min:lo,max:hi}),acc(5120,8,'VEC3',{normalized:true}),acc(5121,12,'VEC3',{normalized:true}),acc(5123,16,'VEC2'),acc(5123,20,'VEC2'),{bufferView:1,byteOffset:0,componentType:typ===2?5123:5125,count:ids.length,type:'SCALAR'}],
   materials,meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1,COLOR_0:2,_BAY:3,_STYLE:4},indices:5,mode:4,material:0}]}],extras}
  if(this.glazing?.length)doc.extras.glazing=this.glazing
  const j=Buffer.from(JSON.stringify(doc)),h=align(j.length),B=Buffer.alloc(28+h+len)
  B.write('glTF');B.writeUInt32LE(2,4);B.writeUInt32LE(B.length,8)
  B.writeUInt32LE(h,12);B.write('JSON',16);B.fill(32,20,20+h);j.copy(B,20)
  B.writeUInt32LE(len,20+h);B.writeUInt32LE(0x004e4942,24+h)
  B.set(v,28+h);B.set(t,28+h+cp)
  fs.writeFileSync(file,B)
  return B.length
 }
}
