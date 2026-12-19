import test from 'node:test'
import assert from 'node:assert/strict'
import {bookFrame,bookSpacing} from '../tools/book-spacing.mjs'
const [x,z,a]=bookFrame
const mesh=points=>({attributes:{
 position:{count:points.length,getX:i=>x+points[i][0]*Math.cos(a),getZ:i=>z+points[i][0]*Math.sin(a)},
 styleId:{getX:i=>points[i][1],getY:i=>(points[i][2]||1)<<4}
}})
test('按稳定 ID 检验劝业场右巷，地面铺装允许通过，悬挑也要留净宽',()=>{
 for(const depth of [25.32,20.31]){
  const b=bookSpacing([['m085'],['m084']])
  b.inspect('marks/quanye-2.glb',mesh([[19.4,0],[25.64,0,9]]))
  b.inspect('block/11.glb',mesh([[15,1],[26.34,2],[depth,2]]))
  if(depth>24)assert.ok(b.verify().clearStrip>=5.9)
  else assert.throws(()=>b.verify(),/净宽/)
 }
})
test('地标或相邻住宅缺失时不产生虚假的空巷',()=>{
 assert.throws(()=>bookSpacing([]),/住宅/)
 const b=bookSpacing([['m084']])
 assert.throws(()=>b.verify(),/缺失/)
})
