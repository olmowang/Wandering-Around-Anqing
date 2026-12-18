import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {corridors,laneSections,trafficPlan,advanceCar} from '../src/app/traffic-lanes.js'

test('moving lanes join the matching one-way carriageways at shared nodes',()=>{
 const root=new URL('../data/landscape/odbl/streets/',import.meta.url)
 const roads=new Map()
 for(const f of readdirSync(root).filter(f=>f.endsWith('.jsonl'))){
  for(const text of readFileSync(new URL(f,root),'utf8').trim().split('\n')){
   const row=JSON.parse(text)
   if(row.section)roads.set(row.osm,row)
  }
 }
 for(const route of corridors){
  let prior
  for(const id of route){
   const row=roads.get(id)
   assert.equal(row.oneWay,1)
   assert.ok([11,12].includes(row.section[0]))
   if(prior){
    assert.deepEqual(row.path[0],prior.path.at(-1))
    assert.equal(row.lanes,prior.lanes)
   }
   prior=row
  }
 }
})
test('car motion follows the road crown, keeps direction at the wrap and excludes parked bikes',()=>{
 const map=new Map(),record=laneSections(map,'w303897682',3)
 for(let x=0;x<=300;x+=5)record([x,x*.01,-4.5,-4.5],[x,x*.01+.02,0,0],[x,x*.01,4.5,4.5])
 const source=new DataView(new ArrayBuffer(12*5))
 for(let i=0;i<5;i++){
  source.setInt16(i*12,3*(30+i*45),true)
  source.setUint8(i*12+10,i===3?6:1)
  if(i===4)source.setInt16(i*12+4,31416,true)
 }
 const {moving,lanes}=trafficPlan(map,source)
 assert.deepEqual([...moving],[0,1,2])
 const lane=lanes[1],car=lane.cars[0]
 assert.equal(lane.cars.length,3)
 assert.equal(lane.samples[0],20)
 assert.ok(!corridors.flat().includes('w303897681'))
 advanceCar(lane,car,0)
 const from=car.x
 assert.ok(Math.abs(car.y-from*.01-.02)<.001)
 assert.equal(car.z,0)
 assert.ok(Math.abs(car.pitch-Math.atan(.01))<.001)
 advanceCar(lane,car,lane.n+10*lane.n/lane.length)
 assert.ok(Math.abs(car.x-from-10)<.001)
 assert.ok(Math.abs(car.yaw)<.001)
})

test('westbound steering stays west as the heading crosses the angle boundary',()=>{
 const samples=new Float32Array([12,20,0,3.13,.02,9,20.06,0,-3.13,.02])
 const pose={station:.5}
 advanceCar({samples,n:1},pose,0)
 assert.ok(Math.cos(pose.yaw)<-.9999)
 assert.ok(Math.abs(pose.y-20.03)<.0001)
})
