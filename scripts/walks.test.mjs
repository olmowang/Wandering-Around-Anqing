import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {walkIndex,verifyWalks} from './walks.mjs'
import {streetViews} from '../src/app/street-views.js'

const lane={id:'minglun',line:[[-2620,31.14,2407.69],[-2662,31.03,2403.53]],at:2.2,delta:.52,heading:52.35,tilt:6.5}
const files=[{p:'assets/path-minglun.webp'}]

test('步行封面、平面折点和搜索入口在发布前一起核对',()=>{
 assert.throws(()=>walkIndex([lane],[]),/封面缺失/)
 assert.throws(()=>walkIndex([lane,lane],files),/重复路线/)
 assert.throws(()=>walkIndex([{...lane,line:[[0,0,0],[0,1,0]]}],files),/平面折点重叠/)
 assert.throws(()=>walkIndex([{...lane,at:52}],files),/入口超出路线/)
 assert.throws(()=>verifyWalks([lane],files),/缺少步行路线/)
})

test('四中操场的两处搜索视线都穿过明伦堂前檐，后廊与背景楼各有独立轮廓',()=>{
 const block=new URL('../data/blocks/old-27/',import.meta.url)
 const rows=name=>readFileSync(new URL(name+'.jsonl',block),'utf8').trim().split('\n').map(JSON.parse)
 const hall=rows('osm').find(v=>v.id==='a1081228507').rings[0]
 const gallery=rows('hand').find(v=>v.id==='four-rear-gallery').rings[0]
 const rear=rows('hand').find(v=>v.id==='oc-c1-0405').rings[0]
 const mean=(p,i)=>p.reduce((s,v)=>s+v[i],0)/p.length
 assert(mean(rear,1)<mean(gallery,1)&&mean(gallery,1)<mean(hall,1))
 const path=walkIndex([lane],files).get('minglun')
 const views=streetViews([path]).filter(v=>v.title.includes('明伦堂'))
 assert(views.length>=2)
 for(const {s,step} of views){
  const [x,,z,X,,Z]=path.pose(s,0,step.turn,step.lift)
  const front=Math.max(...hall.map(p=>p[1]))
  assert(z>front&&Z<front)
  const at=x+(X-x)*(front-z)/(Z-z)
  assert(at>Math.min(...hall.map(p=>p[0]))&&at<Math.max(...hall.map(p=>p[0])))
 }
})
