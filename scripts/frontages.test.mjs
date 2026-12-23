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
  'w1011269738','w1011269739','w547968830',
  'w330310437','w336607449','w392598908','w392598912','w458969008'
 ].sort())
 for(const original of affected){
  const source=structuredClone(original),row=fitFrontage(source)
  assert.deepEqual(source,original)
  const samples=row.section[1]
  assert.equal(samples[0][0],0)
  assert.equal(samples.at(-1)[0],Math.round(length(row.path)*10))
  assert.ok(samples.every(([s,l,r,flags],i)=>(!i||s>samples[i-1][0])&&l>=0&&r>=0&&flags<=1330))
  assert.deepEqual(row.path[0],original.path[0])
  if(original.order===588)assert.deepEqual(row.path.at(-1),[-2899.3,2409])
  else if(original.order!==606)assert.deepEqual(row.path.at(-1),original.path.at(-1))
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

test('玉虹街停车带保留西侧路缘和各条路的既有交叉口',()=>{
 const order=idx=>records.find(r=>r.order===idx)
 for(const idx of [211,340,389,390]){
  const original=order(idx),row=fitFrontage(original)
  assert.deepEqual(row.path,original.path)
  const before=original.section[1],after=row.section[1]
  assert.equal(after.length,before.length)
  for(let i=0;i<after.length;i++){
   const [s,l,r,f]=after[i],[S,L,R,F]=before[i]
   assert.deepEqual([s,r],[S,R])
   assert.equal(f%11,F%11)
   if(idx===211&&s>=4200&&s<=6767)assert.deepEqual([l,f],[82,F%11])
   else assert.deepEqual([l,f%121],[L,F%121])
  }
 }
})
test('玉虹街拱门后侧车道在墙身外收口并保留院内折点',()=>{
 const row=records.find(r=>r.order===588),street=fitFrontage(row)
 assert.deepEqual(street.path.slice(0,-1),row.path.slice(0,-1))
 const gate=read('blocks/old-36/hand.jsonl').find(r=>r.id==='yuhong-wall-gate').rings[0]
 const end=street.path.at(-1)
 const gap=Math.min(...gate.map((p,i)=>segmentDist(...end,...p,...gate[(i+1)%gate.length])))
 assert.ok(gap>street.width/2, '拱门后侧净距 '+gap)
})

test('四方城路口的四组过街线不重叠，路缘对应下沉',()=>{
 const near=read('landscape/odbl/fixtures/old-34.jsonl').filter(q=>q.type==='cross'&&q.n>=455&&q.n<=458)
 assert.equal(near.length,4)
 const corners=[]
 for(const c of near){
  const {path,section}=fitFrontage(records.find(r=>r.order===c.road))
  const d=Math.hypot(c.x+2945.7,c.z-2187.5)
  const s=c.road===340?d:c.road===210?length(path)-d:length(path.slice(0,4))+(c.n===456?-d:d)
  assert.ok(section[1].some(([t,,,w])=>Math.abs(t/10-s)<.13&&w%121===0))
  const co=Math.cos(c.angle),si=Math.sin(c.angle)
  const at=(u,v)=>[c.x+u*co-v*si,c.z+u*si+v*co]
  const half=1.49+c.width*.025
  const points=[at(-half,-c.width/2),at(-half,c.width/2),at(2.9,c.width/2),at(2.9,-c.width/2)]
  // A separating axis for each pair also keeps their stop bars apart.
  const axes=[[co,si],[-si,co]]
  for(const other of corners){
   assert.ok([...axes,...other.axes].some(([x,z])=>{
    const project=([u,v])=>x*u+z*v
    const a=points.map(project),b=other.points.map(project)
    return Math.min(...a)>Math.max(...b)||Math.max(...a)<Math.min(...b)
   }))
  }
  corners.push({points,axes})
 }
})
