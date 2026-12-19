import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {approach,bridgeOrigin,bridgePoint,bridgeUV,bridgeWalk,deckHalf,deckRise,deckSkew,
 inLongshanRoad,longshanOffset,longshanSection,wallEdge} from '../src/app/longshan.js'
import {terrainGrid} from '../src/app/geo.js'
import {Footway} from '../src/app/paths.js'
import {streetViews} from '../src/app/street-views.js'
import {describeRoad} from '../src/app/info.js'

const root=new URL('../data/landscape/',import.meta.url)
const rows=file=>readFileSync(new URL(file,root),'utf8').trim().split('\n').map(JSON.parse)
const roads=new Map(['old-27','old-36','old-24','old-18'].flatMap(k=>rows('odbl/streets/'+k+'.jsonl')).map(r=>[r.osm,r]))
const small=(a,b,tol=.0001)=>assert.ok(Math.abs(a-b)<tol,a+' != '+b)

test('滨江桥两端衔接原街巷，桥下车道和两侧步行层留有净空',()=>{
 const axes=JSON.parse(readFileSync(new URL('terrain/axes.json',root)))
 const heights=readdirSync(new URL('terrain/heights/',root)).sort().flatMap(f=>rows('terrain/heights/'+f))
 const values=Uint16Array.from(heights.flatMap(r=>r[1]),v=>Math.round(v*10))
 assert.equal(values.length,axes.x.length*axes.z.length)
 const H=terrainGrid(axes,values.buffer).height
 const road=roads.get('w458969001'),deck=H(...bridgeOrigin)+deckRise
 assert.equal(describeRoad([road.osm,road.name,road.kind,road.width]).title,'滨江桥')
 for(const [i,id]of ['w458969000','w458969002'].entries()){
  const p=roads.get(id).path.at(i?0:-1)
  assert.deepEqual(p,road.path[i])
  const [u,s]=bridgeUV(...p)
  small(s,deckSkew*u,.02)
  small(approach(id,...p,H,H(...p)+.119),deck,.01)
 }
 for(let s=-4.4;s<=4.4;s+=.4){
  for(let u=-wallEdge;u<=wallEdge;u+=.25){
   const p=bridgePoint(u,s)
   assert.ok(deck-.68-H(...p)-.19>4.7)
   const uv=bridgeUV(...p)
   small(uv[0],u);small(uv[1],s)
  }
  for(const u of [10.55,-9.62])assert.ok(deck-.68-bridgeWalk(H,u,s)>1.99)
 }
})

test('龙山路由两条有向线合成连续路面，车道中间不种树',()=>{
 for(let s=-80;s<=80;s+=5)for(const sign of [-1,1]){
  const p=bridgePoint(sign*5.38,s),d=Math.abs(longshanOffset(...p))
  const [inner,outer]=longshanSection(...p,4.1,4.1)
  small(outer+d,wallEdge)
  assert.ok(inner>d&&inner-d<.1)
  assert.ok(inLongshanRoad(...p))
 }
 assert.ok(!inLongshanRoad(-2456,1825))
 assert.ok(!inLongshanRoad(...bridgePoint(24,0)))
 assert.equal(approach('w313048439',...bridgeOrigin,()=>0,15),15)
})

test('桥上望江、街景搜索和步行分享保持同一朝向',()=>{
 const line=[20,0,-10].map(u=>{
  const [x,z]=bridgePoint(u,deckHalf-.65+deckSkew*u)
  return [x,35,z]
 })
 const p=new Footway({line,id:'binjiang',heading:0,tilt:0,delta:.28,at:20})
 const [x,y,z,X,Y,Z]=p.pose()
 assert.ok(Z-z>27&&X<x&&Y<y)
 assert.deepEqual(streetViews([p]),[])
 const paths=['longshan','renmin'].map(id=>new Footway({id,line,delta:.3}))
 const views=streetViews(paths)
 assert.equal(views.filter(v=>v.title.includes('徽商银行')).length,2)
 assert.ok(views.every(v=>Number.isFinite(v.step.turn)&&v.s>=0&&v.s<=p.length))
})
