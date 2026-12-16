import {createHash} from 'node:crypto'
import {readFileSync,readdirSync,lstatSync} from 'node:fs'
import {join} from 'node:path'
import {strict as assert} from 'node:assert'

export const MiB=1024*1024
// Deliberately below the platform limits. The total is a project target.
export const limits={bytes:28*MiB,largest:2.5*MiB,files:512}
export const pages={largest:25*MiB,files:20000}
export function checkBudget(stats){
 for(const [key,cap] of Object.entries(limits)){
  assert(Number.isSafeInteger(stats[key])&&stats[key]>0,'无效的 '+key)
  assert(stats[key]<=cap,key+' 超出项目预算 '+stats[key]+' / '+cap)
  if(stats[key]>cap*.7)console.warn(key+' 已使用预算的 '+(stats[key]*100/cap).toFixed(1)+'%')
 }
 for(const [key,cap] of Object.entries(pages))assert(stats[key]<=cap,key+' 超出 Pages Free 上限')
}
export function verifyOutput(base,manifest){
 const wanted=new Map(manifest.files.map(f=>[f.p,f]))
 assert.equal(wanted.size,manifest.files.length,'发布清单含重复路径')
 for(const p of ['index.html','app/start.js','app/music.css','app/prime.js','assets/cover.jpg','credits/index.html','lib/three.js','lib/meshopt.js','data/names.pack.bin','data/structures-osm.geojson.gz']){
  assert(wanted.has(p),'缺少 '+p)
 }
 const seen=new Set()
 let bytes=0,largest=0,maxName=''
 function collect(dir=''){
  for(const item of readdirSync(join(base,dir))){
   const p=dir+item,f=join(base,p),s=lstatSync(f)
   if(s.isDirectory()){collect(p+'/');continue}
   assert(s.isFile()&&wanted.has(p),'未登记文件或符号链接 '+p)
   const spec=wanted.get(p)
   assert.equal(spec.size,s.size,'长度变化 '+p)
   const data=readFileSync(f)
   assert.equal(spec.sha256,createHash('sha256').update(data).digest('hex'),'校验值变化 '+p)
   if(p.endsWith('.bin')||p.endsWith('.gz'))assert.equal(data[9],255,'压缩文件带有平台标记 '+p)
   if(s.size>largest){largest=s.size;maxName=p}
   bytes+=s.size;seen.add(p)
  }
 }
 collect()
 assert.equal(seen.size,wanted.size,'文件清单不完整')
 const stats={files:seen.size,bytes,largest}
 for(const key of Object.keys(stats))assert.equal(stats[key],manifest.stats[key],'清单汇总不一致')
 checkBudget(stats)
 for(const f of ['index.html','credits/index.html']){
  const text=readFileSync(join(base,f),'utf8')
  assert(!/\$(?:core|total|height|size|ratio|links|outline|estimated)\b/.test(text),'统计未填充')
  for(const [,href] of text.matchAll(/\b(?:href|src)="([^"]+)"/g)){
   const u=new URL(href,'https://scene.invalid/'+f)
   if(u.hostname!=='scene.invalid'){assert.equal(u.protocol,'https:');continue}
   const p=u.pathname.slice(1)
   assert(seen.has(p.endsWith('/')||!p?p+'index.html':p),'本地链接缺失 '+href)
  }
 }
 console.log('发布检查',stats,'最大文件',maxName)
 return stats
}
