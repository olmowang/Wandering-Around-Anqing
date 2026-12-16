// The originals are interleaved EXT_meshopt_compression GLBs. For public transfer,
// keep indices exactly as authored, separate the long runs of matching normals
// and colours from position deltas. Each accessor remains a glTF accessor.
// Use an ordinary bufferView where entropy coding the raw bytes is better.
import {MeshoptEncoder as enc} from 'meshoptimizer/encoder'
import {unpack} from './remap.mjs'
import {geometry} from '../anqing-river/dist/app/model.js'
import {gzipSync} from 'node:zlib'
import {strict as assert} from 'node:assert'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import probe from './probe-weight.cjs'
await enc.ready
const size=a=>gzipSync(a,{level:9}).length
const align=i=>(i+3)&~3
const array=b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.length)
async function sameGeometry(a,b){
 const g=await geometry(array(a)),f=await geometry(array(b))
 const exact=(a,b)=>a.constructor===b.constructor&&Buffer.from(a.buffer,a.byteOffset,a.byteLength).equals(Buffer.from(b.buffer,b.byteOffset,b.byteLength))
 assert(exact(g.index.array,f.index.array))
 assert.deepEqual(g.userData,f.userData)
 assert.deepEqual(Object.keys(g.attributes),Object.keys(f.attributes))
 for(let key in g.attributes){
  let x=g.attributes[key],y=f.attributes[key]
  assert(x.itemSize===y.itemSize&&x.normalized===y.normalized&&exact(x.array,y.array),key)
 }
 g.dispose();f.dispose()
}
export async function splitChannels(key,b,audit){
 if(b.length<16384)return b
 const {doc,attr}=unpack(b),n=doc.accessors[0].count
 const index=doc.bufferViews[1],c=index.extensions.EXT_meshopt_compression
 const bin0=b.readUInt32LE(12)+28
 const old=b.subarray(bin0+c.byteOffset,bin0+c.byteOffset+c.byteLength)
 let cursor=0,virtual=0,blocks=[],views=[]
 let sizes=[]
 for(let j=0;j<5;j++){
  const offset=doc.accessors[j].byteOffset,w=j===0?8:4
  const data=new Uint8Array(n*w)
  for(let i=0;i<n;i++){
   const t=i*24+offset
   for(let k=0;k<w;k++)data[i*w+k]=attr[t+k]
  }
  const coded=enc.encodeVertexBufferLevel(data,n,w,2,0)
  const sum=x=>size(x)+Math.round(x.length/345)
  const keep=j===0||sum(coded)<sum(data)+104
  const part=keep?coded:data
  const view={buffer:+keep,byteOffset:keep?virtual:cursor,byteLength:data.length,byteStride:w,target:34962}
  if(keep){
   view.extensions={EXT_meshopt_compression:{buffer:0,byteOffset:cursor,byteLength:part.length,byteStride:w,count:n,mode:'ATTRIBUTES',filter:'NONE'}}
   virtual+=data.length
  }
  sizes.push(keep?1:0)
  views.push(view)
  blocks.push([cursor,part])
  cursor+=align(part.length)
  doc.accessors[j].bufferView=j
  doc.accessors[j].byteOffset=0
 }
 index.byteOffset=virtual;c.byteOffset=cursor;blocks.push([cursor,old]);cursor+=align(old.length)
 doc.accessors[5].bufferView=5;views.push(index)
 doc.bufferViews=views
 doc.buffers[0].byteLength=cursor
 doc.buffers[1].byteLength=virtual+index.byteLength
 const text=Buffer.from(JSON.stringify(doc)),h=align(text.length)
 const out=Buffer.alloc(h+28+cursor)
 b.copy(out,0,0,20)
 out.writeUInt32LE(out.length,8);out.writeUInt32LE(h,12)
 out.fill(32,20,20+h);text.copy(out,20)
 out.writeUInt32LE(cursor,h+20);out.writeUInt32LE(0x004e4942,h+24)
 for(const [offset,data]of blocks)out.set(data,h+28+offset)
 const base=size(b),candidate=size(out)
 // Avoid an increase in transfer and excessive expansion on low-end devices.
 const take=candidate+Math.max(250,(out.length-b.length)/450)<base&&out.length<12582912
 const row={key,base,candidate,take,delta:take?base-candidate:0,modes:sizes.join(''),old:b.length,size:take?out.length:b.length}
 if(take)await sameGeometry(b,out)
 audit.push(row)
 return take?out:b
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const rows=[]
 for(let file of probe.list())if(file.endsWith('.glb')&&(!process.argv[2]||new RegExp(process.argv[2]).test(file))){
  await splitChannels(file,fs.readFileSync(probe.root+file),rows)
 }
 console.table(rows.sort((a,b)=>b.delta-a.delta).slice(0,7))
 console.log('Total',rows.length,rows.reduce((s,r)=>s+r.delta,0),'of',rows.reduce((s,r)=>s+r.base,0))
}
