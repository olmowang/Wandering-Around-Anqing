import test from 'node:test'
import assert from 'node:assert/strict'
import {checkBudget,limits} from './budget.mjs'
import {concerns} from './audit.mjs'
test('reject oversized sites, asset regressions and excess files independently',()=>{
 const good={files:217,largest:458000,bytes:13000000}
 checkBudget(good)
 for(const [key,cap] of Object.entries(limits)){
  assert.throws(()=>checkBudget({...good,[key]:cap+1}),new RegExp(key))
  assert.throws(()=>checkBudget({...good,[key]:0}))
 }
})
test('privacy scan catches sensitive literals and private metadata without leaking a match',()=>{
 const rejected=s=>assert.ok(concerns('scene.js',Buffer.from(s)).length)
 rejected('https:'+'//'+['user','pass'].join(':')+'@example.invalid/')
 rejected(['mail','example.invalid'].join('@'))
 rejected('gh'+'p_'+'x'.repeat(32))
 rejected('api'+'_key='+'"'+('x'.repeat(22))+'"')
 rejected('/'+'Us'+'ers/'+'example/file')
 rejected('1'+'38'+'0'.repeat(8))
 rejected('GP'+'SLatitude')
 assert.deepEqual(concerns('app.js',Buffer.from('if(key===cached) return')),[])
 assert.ok(concerns('photos/old-27/entry.jpg',Buffer.alloc(300001)).length)
 const jpeg=Buffer.from([255,216,255,217])
 assert.deepEqual(concerns('src/assets/cover.jpg',jpeg),[])
 assert.ok(concerns('src/assets/other.jpg',jpeg).length)
 assert.ok(concerns('src/assets/cover.jpg',Buffer.from('Exif\0\0')).length)
})
