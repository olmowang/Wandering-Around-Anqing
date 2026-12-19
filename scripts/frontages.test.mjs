import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {fitFrontage} from './frontages.mjs'
import {segmentDist} from '../src/app/geo.js'

const read=file=>readFileSync(new URL('../data/'+file,import.meta.url),'utf8').trim().split('\n').map(JSON.parse)
const streets='landscape/odbl/streets/'
const records=readdirSync(new URL('../data/'+streets,import.meta.url)).filter(f=>f.endsWith('.jsonl')).flatMap(f=>read(streets+f))
const length=points=>points.slice(1).reduce((s,[x,z],i)=>s+Math.hypot(x-points[i][0],z-points[i][1]),0)
test('frontage sections cover their streets in order and leave source data intact',()=>{
 const affected=records.filter(row=>fitFrontage(row)!==row)
 assert.deepEqual(affected.map(row=>row.osm).sort(),[
  'w458969026','w458969018','w1011269737','w1011269740',
  'w1011269738','w1011269739','w547968830'
 ].sort())
 for(const original of affected){
  const source=structuredClone(original),row=fitFrontage(source)
  assert.deepEqual(source,original)
  const samples=row.section[1]
  assert.equal(samples[0][0],0)
  assert.equal(samples.at(-1)[0],Math.round(length(row.path)*10))
  assert.ok(samples.every(([s,l,r,flags],i)=>(!i||s>samples[i-1][0])&&l>=0&&r>=0&&flags<=1330))
  assert.deepEqual(row.path[0],original.path[0])
  if(original.order!==606)assert.deepEqual(row.path.at(-1),original.path.at(-1))
 }
})
test('bank and theatre street axes stay clear of the two new footprints',()=>{
 for(const [order,block,id] of [[606,'old-24','oc-renmin-bank528'],[598,'old-15','oc-renmin-theatre559']]){
  const original=records.find(r=>r.order===order),row=fitFrontage(original)
  if(order===598)assert.deepEqual(row.path.slice(0,3),original.path.slice(0,3))
  const ring=read('blocks/'+block+'/hand.jsonl').find(r=>r.id===id).rings[0]
  for(let i=1;i<row.path.length;i++){
   const [x,z]=row.path[i-1],[u,v]=row.path[i]
   const steps=Math.ceil(Math.hypot(u-x,v-z)*4)
   for(let n=0;n<=steps;n++){
    const X=x+(u-x)*n/steps,Z=z+(v-z)*n/steps
    assert.ok(ring.every((a,j)=>segmentDist(X,Z,...a,...ring[(j+1)%ring.length])>2.85),id)
   }
  }
 }
})
