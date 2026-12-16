// Exercise the live wall recognizer against every exported block.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {geometry} from '../anqing-river/dist/app/model.js'
import {wallQuad} from '../anqing-river/dist/app/detail.js'
import {envelope} from '../anqing-river/dist/app/city.js'
const dir='anqing-river/dist/data/',read=name=>JSON.parse(fs.readFileSync(dir+name+'.json'))
const units=read('units'),blocks=read('blocks')
const B=new DataView(Uint8Array.from(fs.readFileSync(dir+'skyline.bin')).buffer)
const verified=new Set(),seen=new Map(),bad=[]
let got=0,marks=0
for(let [i,[x,z,id,n,size]] of blocks.entries()){
 if(!size)continue
 const g=await geometry(Uint8Array.from(fs.readFileSync(dir+'block/'+i+'.glb')).buffer)
 const {position,styleId:sty,bay}=g.attributes,p=position.array,uv=bay.array,s=sty.array
 const tris=new Set()
 const ix=g.index.array,key=(x,y,z)=>[x,y,z].sort((a,b)=>a-b).join(':')
 for(let t=0;t<ix.length;t+=3)tris.add(key(...ix.subarray(t,t+3)))
 for(let j=0;j<position.count-3;j++){
  const q=j*2,u=j*3,id=s[q],b=envelope(B,id),code=s[q+1],mode=(code>>4)&15
  if((b.street&64)||mode>1||uv[q]!==0||uv[q+1]!==0||uv[q+2]===0||uv[q+5]===0)continue
  const l=Math.hypot(p[u]-p[u+3],p[u+2]-p[u+5])
  if(l<.45)continue
  const ok=wallQuad(p,s,uv,j)
  const drawn=tris.has(key(j,j+1,j+2))&&tris.has(key(j,j+2,j+3))
  if(!ok){bad.push([i,id,units[id-1][0],j,+l.toFixed(3),drawn]);seen.set(id,(seen.get(id)||0)+1);continue}
  if(!drawn)throw Error('Accepted non-quad '+JSON.stringify([i,id,j]))
  verified.add(id);got++
  if((b.street&1)&&units[id-1][0].startsWith('fr'))marks++
  j+=3
 }
}
console.log('有效立面',got,'栋数',verified.size,'街巷',marks,'拦截',bad.length,'涉及',seen.size,'栋，首例',bad.slice(0,6))
assert.ok(bad.some(b=>b[2]==='fr024'))
assert.ok(bad.some(b=>b[2]==='fr025'))
assert.ok(!bad.some(b=>b[5]))
fs.writeFileSync('checks/08-wall-quad.json',JSON.stringify({walls:got,units:verified.size,rejected:bad},null,2))
