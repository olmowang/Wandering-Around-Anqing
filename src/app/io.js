import {lineTable,towers} from './wire.js'
import {heightsFromBytes} from './raster.js'
// The static release always has one archive per requested chunk.
const packed=false
const schedule={}
const responses=new Map(),shared=new Map()
// Retain compressed model tiles only. A second visit can recreate a disposed
// street or landmark without a network round trip; no persistent browser storage.
const recent=new Map(),budget=11534336
let cost=0
function remember(source,buf){
 if(recent.has(source))return
 recent.set(source,buf);cost+=buf.byteLength
 while(cost>budget){
  const key=recent.keys().next().value
  cost-=recent.get(key).byteLength;recent.delete(key)
 }
}
async function fetchPacket(source){
 const prior=recent.get(source)
 let r
 if(prior){
  recent.delete(source);recent.set(source,prior)
  r=new Response(prior)
 }else{
  // A Response is a one-shot stream. Take ownership before awaiting it.
  const queue=packed&&globalThis[Symbol.for('anqing.packets')]
  if(queue&&queue.has(source)){
   const warm=queue.get(source)
   queue.delete(source)
   r=await warm
  }
  if(!r)r=await fetch(source)
  if(r.ok&&packed&&source.endsWith('.glb.bin')){
   // Small transferred tiles stay compressed. There is no duplicate of
   // the large decoded attribute arrays in this cache.
   const data=await r.arrayBuffer()
   remember(source,data);r=new Response(data)
  }
 }
 if(!r.ok)throw Error(source+' '+r.status)
 if(!packed)return r
 if(typeof DecompressionStream==='function'&&r.body?.pipeThrough){
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip')))
 }
 const {inflateLocal}=await import('./inflate.js')
 return new Response(inflateLocal(await r.arrayBuffer()))
}
async function request(url){
 if(!packed)return fetchPacket(url)
 const sub=schedule[url]
 if(!sub)return fetchPacket(url+'.bin')
 const [name,offset,len]=sub
 if(!shared.has(name)){
  const data=fetchPacket('data/'+name+'.pack.bin').then(r=>r.arrayBuffer())
  data.catch(()=>shared.delete(name));shared.set(name,data)
 }
 const t=await shared.get(name)
 if(t.byteLength<offset+len)throw Error('无法读取地图分块')
 return new Response(new Uint8Array(t,offset,len))
}
export const binary=async url=>{
 const b=await (await request(url)).arrayBuffer()
 if(packed&&url==='data/skyline.bin')return towers(b)
 return packed&&url==='data/terrain.bin'?heightsFromBytes(b):b
}
export const json=url=>{
 if(responses.has(url))return responses.get(url)
 const points=packed&&(url==='data/roads.json'||url==='data/water.json')
 const response=request(url).then(r=>points?r.arrayBuffer().then(lineTable):r.json())
 if(url==='data/channel.json'||url==='data/units.json'||url==='data/landmarks.json'){
  responses.set(url,response)
  response.catch(()=>responses.delete(url))
 }
 return response
}
