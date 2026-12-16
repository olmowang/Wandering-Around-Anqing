// Rebuild the sky-occlusion samples in a spare byte of our vertex stride.
// Preserve glTF accessors, all original materials, point order, triangle order,
// ray-picking IDs, existing UVs and every moving-part index.
import fs from 'node:fs'
import crypto from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {MeshoptEncoder as enc} from 'meshoptimizer/encoder'
import {unpack} from './remap.mjs'
import {gzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const steps=+process.env.RAYS||64,base='anqing-river/dist/data/',plain=process.argv.includes('--undo')
if(steps%2||steps<8||steps>512)throw Error('use 8–512 even')
const align=x=>(x+3)&~3
const gz=b=>gzipSync(b,{level:7}).length
await enc.ready
function repack(original,d,bytes){
 const c=enc.encodeGltfBuffer(bytes,bytes.length/24,24,'ATTRIBUTES',0),at=align(c.length)
 const [v,i]=d.bufferViews.map(q=>q.extensions.EXT_meshopt_compression)
 const offset=28+original.readUInt32LE(12)+i.byteOffset,index=original.subarray(offset,offset+i.byteLength)
 const len=at+align(index.length)
 v.byteLength=c.length;i.byteOffset=at;d.buffers[0].byteLength=len
 const j=Buffer.from(JSON.stringify(d)),size=align(j.length)
 const out=Buffer.alloc(28+size+len)
 original.copy(out,0,0,20);out.writeUInt32LE(out.length,8);out.writeUInt32LE(size,12)
 out.fill(32,20,size+20);j.copy(out,20)
 out.writeUInt32LE(len,20+size);out.writeUInt32LE(0x004e4942,24+size)
 out.set(c,28+size);out.set(index,28+size+at)
 return out
}
function shade(p){
 const start=Date.now()
 if(!/^(marks|map|block)\/[a-z0-9-]+\.glb$/.test(p))throw Error(p)
 const name=base+p,file=fs.readFileSync(name),{doc,attr,idx}=unpack(file),count=attr.length/24
 const input=Buffer.alloc(16)
 const ids=Uint32Array.from(idx),scale=doc.nodes[0].scale[0]
 input.writeUInt32LE(count);input.writeUInt32LE(ids.length,4);input.writeUInt32LE(steps,8);input.writeFloatLE(scale,12)
 const original=Buffer.from(attr)
 for(let i=15;i<attr.length;i+=24){
  if(attr[i]!==0&&!doc.extras?.skyByte)throw Error('occupied byte')
  attr[i]=0
 }
 const pack=Buffer.concat([input,attr,Buffer.from(ids.buffer)])
 const hash=crypto.createHash('sha256').update(pack).update(fs.readFileSync('work/sky-visibility')).digest('hex').slice(0,18)
 const storage='work/shelter-'+p.slice(0,-4).replace('/','-')+'.bin'
 let raw=new Uint8Array(count)
 if(!plain){
  const old=fs.existsSync(storage)?fs.readFileSync(storage):null
  if(old?.length===count+hash.length&&old.toString('ascii',0,hash.length)===hash)raw=old.subarray(hash.length)
  else{
   const r=spawnSync('work/sky-visibility',[],{input:pack,maxBuffer:count+8192})
   if(r.status!==0||r.stdout.length!==count)throw Error((r.error||r.status)+' '+String(r.stderr).slice(0,450))
   raw=r.stdout
   fs.writeFileSync(storage,Buffer.concat([Buffer.from(hash),raw]))
  }
 }
 // Simulation translates float sections by up to a storey, so their shadowing
 // must be recalculated at runtime and is excluded from the offline light.
 if(doc.extras?.motion)for(const [i,n] of doc.extras.motion)raw.fill(0,i,i+n)
 const levels=(+process.env.LEVELS||7),hist=new Array(levels+1).fill(0)
 for(let i=0;i<count;i++){
  let value=Math.round(raw[i]*levels/255)
  hist[value]++
  attr[24*i+15]=value
 }
 doc.extras??={}
 if(plain)delete doc.extras.skyByte
 else doc.extras.skyByte=[15,levels]
 const out=repack(file,doc,attr),check=unpack(out)
 assert.deepEqual(idx,check.idx)
 assert.deepEqual(attr,check.attr)
 for(let i=0;i<attr.length;i++)if(i%24!==15&&attr[i]!==original[i])throw Error('modified record')
 if(!process.argv.includes('--dry')){
  fs.writeFileSync(name,out)
  if(p.startsWith('block/')){
   const file=base+'blocks.json',index=JSON.parse(fs.readFileSync(file))
   index[Number(p.slice(6,-4))][4]=out.length
   fs.writeFileSync(file,JSON.stringify(index))
  }
 }
 let d={p,steps,levels,count,before:gz(file),after:gz(out),elapsed:Date.now()-start,stats:hist}
 console.log(p,Math.round(d.elapsed/10)*.01+'s',count,'new bytes',d.after-d.before,'samples:'+hist.map(n=>Math.round(100*n/count)).join('/'))
 return d
}
const ids=process.argv.slice(2).filter(v=>!v.startsWith('--'))
const results=ids.map(k=>shade((k.includes('/')?k:'marks/'+k)+'.glb'))
const tag=process.argv.find(v=>/^--report=[\w-]+$/.test(v))?.slice(9)
if(tag)fs.writeFileSync('checks/'+tag+'.json',JSON.stringify(results,null,1))
