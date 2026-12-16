// Optional final pass for static meshes. Vertex identity includes position,
// all normals, face colour and both material attributes. Never reorder triangles,
// merge seams or remap ranges animated at runtime.
import fs from 'node:fs'
import zlib from 'node:zlib'
import {MeshoptEncoder as enc} from 'meshoptimizer/encoder'
import {MeshoptDecoder as dec} from '../anqing-river/dist/lib/meshopt.js'
import probe from './probe-weight.cjs'
import {pathToFileURL} from 'node:url'
await Promise.all([enc.ready,dec.ready])
const align=x=>(x+3)&~3
export function unpack(b){
 const j=b.readUInt32LE(12),doc=JSON.parse(b.toString('utf8',20,20+j)),bin=28+j
 const [attr,ids]=doc.bufferViews.map(v=>{
  const c=v.extensions.EXT_meshopt_compression
  const data=new Uint8Array(c.count*c.byteStride)
  dec.decodeGltfBuffer(data,c.count,c.byteStride,b.subarray(bin+c.byteOffset,bin+c.byteOffset+c.byteLength),c.mode,c.filter||'NONE')
  return data.buffer
 })
 return {doc,attr:new Uint8Array(attr),idx:doc.accessors[5].componentType===5123?new Uint16Array(ids):new Uint32Array(ids)}
}
function weld(attr,idx,stable=false){
 const data=new Uint32Array(attr.buffer),n=attr.length/24
 const history=new Int32Array(1<<Math.ceil(Math.log2(n*1.52))),mask=history.length-1
 history.fill(-1)
 const mapping=new Int32Array(n).fill(-1),next=new Uint32Array(data.length)
 const out=new Uint32Array(idx.length)
 let count=0
 for(let j=0;j<(stable?n:idx.length);j++){
  let i=stable?j:idx[j],q=mapping[i]
  if(q===-1){
   let a=i*6,r=Math.imul(data[a],24163991)^Math.imul(data[a+1],42522417)
   for(let t=2;t<6;t++)r=Math.imul(r^data[a+t],1656679)
   let k=(r^(r>>>14))&mask,h
   for(;;k=(k+1)&mask){
    h=history[k]
    if(h===-1){
     h=history[k]=count++
     for(let t=0;t<6;t++)next[h*6+t]=data[a+t]
     break
    }
    let l=0
    while(l<6&&data[a+l]===next[h*6+l])l++
    if(l===6)break
   }
   q=mapping[i]=h
  }
  if(!stable)out[j]=q
 }
 if(stable)for(let j=0;j<idx.length;j++)out[j]=mapping[idx[j]]
 return {attr:new Uint8Array(next.buffer,0,count*24),idx:count<65535?new Uint16Array(out):out}
}
function assemble(doc,{attr,idx}){
 const count=attr.length/24,width=idx.BYTES_PER_ELEMENT
 const a=enc.encodeGltfBuffer(attr,count,24,'ATTRIBUTES',0)
 const b=enc.encodeGltfBuffer(new Uint8Array(idx.buffer),idx.length,width,'TRIANGLES',0)
 const pos=align(a.length),len=pos+align(b.length)
 doc.buffers[0].byteLength=len;doc.buffers[1].byteLength=attr.length+idx.byteLength
 const [v,u]=doc.bufferViews
 v.byteLength=attr.length;u.byteOffset=attr.length;u.byteLength=idx.byteLength
 Object.assign(v.extensions.EXT_meshopt_compression,{byteLength:a.length,count})
 Object.assign(u.extensions.EXT_meshopt_compression,{byteOffset:pos,byteLength:b.length,byteStride:width})
 for(let i=0;i<5;i++)doc.accessors[i].count=count
 doc.accessors[5].componentType=width===2?5123:5125
 const d=new Int16Array(attr.buffer),min=[32767,32767,32767],max=[-32768,-32768,-32768]
 for(let i=0;i<attr.length/2;i+=12)for(let j=0;j<3;j++){
  min[j]=Math.min(min[j],d[i+j]);max[j]=Math.max(max[j],d[i+j])
 }
 Object.assign(doc.accessors[0],{min,max})
 const text=Buffer.from(JSON.stringify(doc)),size=align(text.length),B=Buffer.alloc(28+size+len)
 B.write('glTF');B.writeUInt32LE(2,4);B.writeUInt32LE(B.length,8);B.writeUInt32LE(size,12)
 B.write('JSON',16);B.fill(32,20,20+size);text.copy(B,20)
 B.writeUInt32LE(len,20+size);B.writeUInt32LE(0x004e4942,24+size)
 B.set(a,28+size);B.set(b,28+size+pos)
 return B
}
// meshoptimizer may cyclically rotate each triangle. The order, winding,
// adjacency by face, and all vertex records must otherwise be identical.
function equal(p,q){
 if(p.idx.length!==q.idx.length)return false
 const a=new Uint32Array(p.attr.buffer),b=new Uint32Array(q.attr.buffer)
 function eq(i,j){
  let u=p.idx[i]*6,v=q.idx[j]*6
  for(let k=0;k<6;k++)if(a[u+k]!==b[v+k])return false
  return true
 }
 for(let i=0;i<p.idx.length;i+=3){
  let k=0
  while(k<3&&(!eq(i,i+k)||!eq(i+1,i+(k+1)%3)||!eq(i+2,i+(k+2)%3)))k++
  if(k===3)return false
 }
 return true
}
const size=m=>m.attr.length*26/24+m.idx.byteLength
const gz=b=>zlib.gzipSync(b,{level:9}).length
export function compact(p,b,rows){
 if(!/^data\/(marks|map)\/.+\.glb$/.test(p))return b
 const src=unpack(b)
 if(src.doc.extras?.motion?.length)return b
 const orig=gz(b)
 let altered=Infinity,out,diff,ordered
 for(let stable of [true,false]){
  const copy=weld(src.attr,src.idx,stable),variant=assemble(src.doc,copy),bytes=gz(variant)
  if(bytes<altered){out=variant;diff=size(src)-size(copy);altered=bytes;ordered=stable}
 }
 const keep=altered<orig
 if(keep&&!equal(src,unpack(out)))throw Error('mesh mismatch '+p)
 rows.push({p,ordered,diff,before:size(src),gz:orig,delta:orig-altered,keep,tris:src.idx.length/3})
 return keep?out:b
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const rows=[]
 for(let p of probe.list())if(p.endsWith('.glb'))compact(p,fs.readFileSync(probe.root+p),rows)
 for(let prefix of ['marks','map']){
  const group=rows.filter(({p})=>p.startsWith('data/'+prefix+'/'))
  const kept=group.filter(p=>p.keep)
  const sum=k=>kept.reduce((a,x)=>a+x[k],0)
  console.log(prefix,kept.length,group.length,sum('diff'),'of',sum('before'),'bytes',sum('delta'),'packed')
  console.table(group.sort((a,b)=>b.diff-a.diff).slice(0,5))
 }
 fs.writeFileSync('checks/07-remap.json',JSON.stringify(rows))
}
