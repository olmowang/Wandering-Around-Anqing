import {test} from 'node:test'
import assert from 'node:assert/strict'
import {neighbourIndex,openSpans} from '../tools/frontage-space.mjs'
const plan=(a,b,left=-.27,right=3.4)=>[[a,left],[a,right],[b,right],[b,left]]
test('跨街坊找邻楼，跳过自身，距离远的屋檐不影响门面',()=>{
 const first=plan(15,31),next=plan(32,35),far=plan(70,79)
 const near=neighbourIndex([[0,0,[[1,[first]]]],[32,0,[[2,[next]],[3,[far]]]]])
 assert.deepEqual(near(first),[next])
})
test('邻楼端部挡住一部分立面，只在露出的墙边布置窗和雨棚',()=>{
 assert.deepEqual(openSpans(14,[plan(-17,-4),plan(1,4)],1.8,0),[[-4,1],[4,7]])
 assert.deepEqual(openSpans(14,[plan(-8,2),plan(1,11)],1.8),[])
 assert.deepEqual(openSpans(14,[plan(-8,8,-4,0),plan(-8,8,2.3,4)],2.2),[[-7,7]])
})
test('斜墙与伸出的挑檐相交时也留出余量',()=>{
 const angled=[[-8,-1],[-4,3],[8,3],[8,-1]]
 const span=openSpans(16,[angled],1,.125)
 // On x = z - 7 the closest extremity occurs just in front of the wall.
 assert.deepEqual(span,[[-8,-7.114]])
 const reversed=[[-4,-1],[-8,3],[8,3],[8,-1]]
 assert.deepEqual(openSpans(16,[reversed],1,.125),[[-8,-6.125]])
})
