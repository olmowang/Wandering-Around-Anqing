// Build from a strict byte allowlist. No reference photography, scratch
// sources, EXIF, author environment, machine-specific paths or QA logs.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import zlib from 'node:zlib'
import {spawnSync} from 'node:child_process'
import {verifyLayers} from './verify-layers.mjs'
import {checkedShore} from './coast-index.mjs'
import {packets} from './packet.mjs'
import {bundle} from './scene-bundle.mjs'
import {heightBytes,shoreBytes} from './raster-filter.mjs'
import {inflateLocal} from '../anqing-river/dist/app/inflate.js'
import probe from './probe-weight.cjs'
import {cityColumns} from './roadpack.mjs'
import {client,style} from './trim-js.mjs'
import {splitChannels} from './glb-split.mjs'
import {compact} from './remap.mjs'
const {list,root}=probe,site='packed',out=site+'/dist/'
const json=f=>JSON.parse(fs.readFileSync(f,'utf8'))
const prev=fs.existsSync('checks/release-assets.json')?json('checks/release-assets.json').files:[]
const digest=b=>crypto.createHash('sha256').update(b).digest('hex')
const files=[],have=new Set(),meshAudit=[],streamCheck=[]
const write=(p,b)=>{
 const f=out+p
 if(have.has(p)||p.includes('..')||!/^([\w-]+\/)*[\w.-]+$/.test(p))throw Error(p)
 if(!Buffer.isBuffer(b))b=Buffer.from(b)
 // All compressed assets are generated here or by the geographic layer build.
 // RFC 1952 OS=255 keeps the host out of the digest without changing deflate data.
 if(p.endsWith('.bin')||p.endsWith('.gz')){
  if(b.readUInt32LE(0)!==0x00088b1f || b.readUInt32LE(4)!==0)throw Error('Unexpected gzip header '+p)
  b[9]=255
 }
 if(/\.(html|css|js|svg|txt|json)$/.test(p))scan(p,b)
 if(b.length>25*1024*1024)throw Error('oversize '+p)
 have.add(p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b)
 files.push({p,size:b.length,sha256:digest(b)})
}
function scan(p,buffer){
 const content=buffer.toString('utf8')
 if(/\b(Bearer\s+[\w-]{7,}|gh[pousr]_\w{16}|sk-[a-zA-Z\d_-]{20}|IMG_\d{3,6}\.(heic|jpg))|\/(Users\/|var\/folders\/)|private\/|checks\/|\.heic\b|BEGIN (?:RSA |OPENSSH )?PRIVATE KEY/i.test(content))throw Error('sensitive '+p)
}
const field=shoreBytes()
let archives=0,raw=0,max=0
const plan=list()
verifyLayers(root,plan)
const {links,packed}=packets(root,plan)
const runtime=client(bundle(links))
function encode(p,b){
 // Short deflate blocks often fit the varying density of city meshes
 // better. Keep the smaller lossless representation and check both
 // decoders below, including the fallback on older phones.
 let a=zlib.gzipSync(b,{level:9})
 if(a.length>=4096){
  const smaller=zlib.gzipSync(b,{level:9,memLevel:6})
  if(smaller.length<a.length)a=smaller
 }
 if(!b.equals(new Uint8Array(inflateLocal(Uint8Array.from(a).buffer)))||!b.equals(zlib.gunzipSync(a)))throw Error('corrupt '+p)
 max=Math.max(max,b.length)
 write(p,a);archives++
}
for(let p of plan){
 if(p.startsWith('app/')&&!['app/inflate.js','app/skin.css','app/music.css'].includes(p))continue
 let b=fs.readFileSync(root+p);raw+=b.length
 if(p.endsWith('.json'))scan(p,b)
 if(p.endsWith('.glb')&&b.readUInt32LE(0)===0x46546c67)scan(p,b.subarray(20,20+b.readUInt32LE(12)))
 if(p.endsWith('.gz'))scan(p,zlib.gunzipSync(b))
 if(p.endsWith('.webp')&&(b.includes('EXIF')||b.includes('XMP ')))throw Error('metadata '+p)
 if(p.endsWith('.jpg')&&/Exif\0|http:\/\/ns\.adobe|Photoshop 3\.0|ICC_PROFILE/.test(b.toString('latin1')))throw Error('metadata '+p)
 if(p==='index.html')b=Buffer.from(b.toString().replace('<link rel="modulepreload" href="app/start.js">',[
  '<link rel="modulepreload" href="app/start.js">',
  '<script defer src="app/prime.js"></script>'
 ].join('\n')))
 if(/^data\/.*\.(json|bin|glb)$/.test(p)){
  if(p in links)continue
  if(p.endsWith('.glb'))b=await splitChannels(p,compact(p,b,meshAudit),streamCheck)
  if(p==='data/skyline.bin')b=cityColumns(b)
  if(p==='data/terrain.bin')b=heightBytes(b)
  if(p==='data/shore.bin')b=await checkedShore(b)
  if(p==='data/distance.bin')b=field
  encode(p+'.bin',b)
 }else write(p,p==='lib/three.js'?runtime.lib:p==='lib/meshopt.js'?runtime.meshopt:style(p,b))
}
for(let [key,b] of packed)encode(key,b)
write('app/start.js',runtime.code)
write('app/prime.js',style('app/prime.js',fs.readFileSync('tools/prime.js')))
const verify=spawnSync(process.execPath,['--check',out+'app/start.js'],{encoding:'utf8'})
if(verify.status!==0)throw Error(verify.stderr.slice(0,350))
const actual=fs.readdirSync(out,{recursive:true}).filter(p=>!fs.statSync(out+p).isDirectory())
const extra=actual.filter(p=>!have.has(p))
for(const p of extra){
 const previous=prev.find(f=>f.p===p)
 if(!previous||fs.lstatSync(out+p).isSymbolicLink()||previous.sha256!==digest(fs.readFileSync(out+p)))throw Error('changed outside packager: '+p)
 // Only retire generated copies from a preceding local test release.
 fs.unlinkSync(out+p)
}
const repacked=meshAudit.filter(v=>v.keep)
const changes={files:repacked.length,transfer:repacked.reduce((s,v)=>s+v.delta,0),decoded:repacked.reduce((s,v)=>s+v.diff,0),triangles:repacked.reduce((s,v)=>s+v.tris,0)}
console.log('Repacked static meshes',changes)
fs.writeFileSync('checks/release-remap.json',JSON.stringify({changes,meshAudit}))
const stats={files:files.length,bytes:files.reduce((s,v)=>s+v.size,0),archives,max,largest:Math.max(...files.map(v=>v.size))}
const channels={tested:streamCheck.length,accepted:streamCheck.filter(x=>x.take).length,saved:streamCheck.reduce((s,q)=>s+q.delta,0)}
fs.writeFileSync('checks/release-streams.json',JSON.stringify({channels,rows:streamCheck}))
console.log('Deinterleaved GLB',channels)
console.log('Checked public release',stats)
fs.writeFileSync('checks/release-assets.json',JSON.stringify({stats,files},null,1))
