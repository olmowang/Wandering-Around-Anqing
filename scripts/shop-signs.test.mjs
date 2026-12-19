import {test} from 'node:test'
import assert from 'node:assert/strict'
import {streetSigns,showSigns} from '../src/app/shop-signs.js'
test('远景不分配商铺画布，转身复用，走远释放，再靠近可恢复',()=>{
 const a=['茶 庄',10,3,20,0,2.16,.62,0xffffff,0,{}]
 const b=['高琦小学',10,4,20,Math.PI/2,.41,1.943,0,0,{vertical:true}]
 const items=streetSigns([a,b])
 let created=0,freed=0
 const dispose=()=>{freed++}
 const create=()=>({material:{map:{dispose},dispose},geometry:{dispose},removeFromParent:dispose})
 const group={add:()=>{created++}}
 const update=(x,z,visible=true)=>showSigns(items,group,{x,y:4,z},visible,create)
 update(90,400)
 assert.equal(created,0)
 update(25,52)
 assert.equal(created,1)
 assert.equal(items[0].mesh.material.opacity,1)
 update(25,52,false)
 assert.equal(items[0].mesh.visible,false)
 update(25,52)
 assert.equal(created,1)
 update(2,52)
 assert.equal(created,2)
 update(25,20+.92*items[0].range)
 assert.ok(items[0].mesh.material.opacity>0&&items[0].mesh.material.opacity<1)
 update(25,20+items[0].range*1.1)
 assert.equal(items[0].mesh.visible,false)
 update(25,63)
 assert.equal(created,2)
 update(0,730,false)
 assert.equal(freed,8)
 assert.ok(items.every(t=>!t.mesh))
 update(2,52)
 assert.equal(created,4)
})
