import {extent,include,summary} from './block-envelope.mjs'
import {geometry} from '../anqing-river/dist/app/model.js'
import fs from 'node:fs'
const dir='anqing-river/dist/data/',arr=JSON.parse(fs.readFileSync(dir+'blocks.json'))
const lookup=new Map(),units=JSON.parse(fs.readFileSync(dir+'units.json'))
for(const [x,z,rows]of JSON.parse(fs.readFileSync('work/oldrows.json')))for(let r of rows)if(r[7])lookup.set(r[0],extent(r,units[r[0]-1][0]))
let count=0,zero=0,reversed=0,bad=0,cut=0,seen=new Set(),maxv=0
for(let i=0;i<arr.length;i++){
 const [x,z,s,n,len]=arr[i];if(!len)continue
 const b=fs.readFileSync(dir+'block/'+i+'.glb'),g=await geometry(new Uint8Array(b).buffer),ix=g.index.array,{styleId,position,normal}=g.attributes,N=position.count
 if(len!==b.length)throw Error('length'+i)
 maxv=Math.max(maxv,N)
 for(let j=0;j<N;j++){
  const id=styleId.getX(j);if(id<=s||id>s+n)bad++;seen.add(id)
  include(lookup.get(id),position.getX(j),position.getY(j),position.getZ(j))
  const mode=(styleId.getY(j)>>4)&15
  if(mode>=2&&mode<=4&&normal.getY(j)<.01)reversed++
 }
 for(let j=0;j<ix.length;j+=3){
  const a=ix[j],h=ix[j+1],c=ix[j+2]
  if(a>=N||h>=N||c>=N||styleId.getX(a)!==styleId.getX(h)||styleId.getX(h)!==styleId.getX(c))bad++
  if(position.getX(a)===position.getX(h)&&position.getY(a)===position.getY(h)&&position.getZ(a)===position.getZ(h))zero++
 }
 count+=ix.length/3
}
let report={tiles:arr.filter(a=>a[4]).length,features:seen.size,triangles:count,maxTileVertices:maxv,reversedRoofVertices:reversed,collapsedAfterQuantization:zero,invalid:bad}
{

 const list=Array.from(lookup.values(),p=>summary(p,units[p.id-1][0])).sort((a,b)=>b.excess-a.excess)
 const missing=list.filter(q=>q.vertices===0)
 const outside=list.filter(q=>q.excess>3.)
 report.extent={measured:list.length,outside3m:outside.length,high:list[0],missing:missing.length}
 fs.writeFileSync('checks/old-glb-extents.json',JSON.stringify({missing,outside,aprons:list.filter(q=>q.mintApron),largest:list.slice(0,42)},null,2))
 if(missing.length||list[0].excess>3)process.exitCode=1
}
console.log(report);fs.writeFileSync('checks/old-glb-audit.json',JSON.stringify(report,null,2))
if(bad||reversed||zero)process.exitCode=1
