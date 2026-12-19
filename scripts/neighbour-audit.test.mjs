import test from 'node:test'
import assert from 'node:assert/strict'
import {inset,neighbourAudit} from '../tools/neighbour-audit.mjs'
const rect=(a,b,c=0,d=8)=>[[a,c],[a,d],[b,d],[b,c]]
test('共墙、庭院和凹角保持开放，只计进入实体轮廓的距离',()=>{
 const rings=[rect(0,10),rect(5,9,3,6).reverse()]
 assert.equal(inset(rings,0,5),0)
 assert.equal(inset(rings,8,4),0)
 assert.equal(inset(rings,4.875,4),.125)
 assert.equal(inset([[[0,0],[0,8],[8,8],[8,4],[3,4],[3,0]]],6,2),0)
})
test('相邻格的阳台穿墙会报出稳定 ID，屋顶以上与共墙取整误差不误报',()=>{
 const row=(id,x)=>[id,[rect(x,x+5)],[],12,4,'block',77,1,[x+2,4]]
 function inspect(d){
  const a=neighbourAudit([[0,0,[row(1,26)]],[1,0,[row(2,32)]]],[['home'],['shop']],{home:{group:'jinsheng'}},()=>17)
  a.inspect({attributes:{position:{count:3,getX:i=>i===0?32+d:33,getY:i=>i===0?22:i===1?35:12,getZ:()=>4},styleId:{getX:()=>1}}})
  return a.report()
 }
 assert.deepEqual(inspect(.008).conflicts,[])
 const r=inspect(.412)
 assert.equal(r.pairs,1)
 assert.equal(r.conflicts[0].pair,'home / shop')
 assert.equal(r.conflicts[0].depth,.412)
})
test('树干和斜停车辆使用交付坐标，院内空地可以种树',()=>{
 const row=[1,[rect(0,10),rect(3,7,2,6).reverse()],[],10,3,'lane',51,1,[1,4]]
 const a=neighbourAudit([[0,0,[row]]],[['shop']],{shop:{group:'qingjie'}},()=>19)
 const forest=Buffer.alloc(16),park=Buffer.alloc(12)
 forest.writeInt16LE(15,0);forest.writeInt16LE(12,2)
 forest.writeInt16LE(1,8);forest.writeInt16LE(11,10)
 park.writeInt16LE(15,0);park.writeInt16LE(-2,2);park[10]=7
 assert.deepEqual(a.streetObjects(forest,park).conflicts.map(d=>d.kind),['tree'])
 park.writeInt16LE(15708,4)
 assert.deepEqual(a.streetObjects(forest,park).conflicts.map(d=>d.kind),['tree','vehicle'])
})
