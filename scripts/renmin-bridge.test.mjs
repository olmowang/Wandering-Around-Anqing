import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fitFrontage} from './frontages.mjs'
import {bridgeHeight,joinXinhe,eastLanding,renminSpan} from '../src/app/renmin-bridge.js'

test('新河人民路桥的四段引道与各自车行道端点齐平',()=>{
 for(const [id,x,edge] of [
  ['w303897682',430.1,393.49],['w547968829',431.6,393.49],
  ['w1011269738',469.1,506.41],['w1011269739',467.9,506.41]
 ]){
  assert.equal(eastLanding(id),edge>x)
  for(const off of [-.32,0,.32]){
   const y=13.85+off*.07
   assert.ok(Math.abs(joinXinhe(id,x+off,y)-bridgeHeight(x+off))<.001)
   assert.equal(joinXinhe(id,edge,y),y)
   for(let i=1;i<100;i++){
    const at=t=>joinXinhe(id,x+off+(edge-x-off)*t/100,y)
    assert.ok(Math.abs(at(i)-at(i-1))<.022)
   }
  }
 }
 assert.equal(joinXinhe('other',462,16.8),16.8)
})

test('新河桥使用同一套车道材质，桥头不断线，路口仍留停线',()=>{
 const path=new URL('../data/landscape/odbl/streets/far-044.jsonl',import.meta.url)
 const ways=readFileSync(path,'utf8').trim().split('\n').map(s=>JSON.parse(s))
 const byId=id=>fitFrontage(ways.find(w=>w.osm===id))
 for(const id of renminSpan){
  const section=byId(id).section
  assert.equal(section[0],12)
  assert.ok(section[1].length>8&&section[1].every(r=>r[3]===1210))
 }
 for(const [id,flip] of [['w1011269738',true],['w1011269739',false]]){
  const lines=byId(id).section[1]
  if(flip)lines.reverse()
  assert.equal(Math.floor(lines[0][3]/121),10)
  assert.equal(Math.floor(lines.at(-1)[3]/121),0)
 }
})
