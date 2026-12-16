// Small files used together amortise connection latency. Large site tiles
// still load independently according to the current camera.
import {lines} from './roadpack.mjs'
import fs from 'node:fs'
export function packets(source,paths){
 const sheets={
  terrain:'clearance.bin terrain.json dividers.json river-grade.json grades.json paving.json blocks.json water.json',
  names:'landmarks.json roads.json oldtown.json paths.json',
  gardens:'street-index.json garden.json fixture.json bank-kit.json canopy-line.bin woods.bin',
  traffic:'channel.json vehicles.json vehicles.bin map/freight.glb map/lighter.glb map/bulk.glb'
 }
 const links={},packed=new Map()
 for(let [kind,lst]of Object.entries(sheets)){
  const keys=lst.split(' ').map(k=>'data/'+k)
  if(kind==='traffic')keys.push(...paths.filter(p=>/^data\/map\/v\d+\.glb$/.test(p)))
  let cursor=0,raw=[]
  for(let key of keys){
   if(!paths.includes(key)||key in links)throw Error('missing or duplicated '+key)
   let b=fs.readFileSync(source+key)
   if(key==='data/water.json'||key==='data/roads.json')b=lines(b,key==='data/water.json')
   links[key]=[kind,cursor,b.length]
   raw.push(b);cursor+=b.length
  }
  packed.set('data/'+kind+'.pack.bin',Buffer.concat(raw))
 }
 return {links,packed}
}
