import test from 'node:test'
import assert from 'node:assert/strict'
import {shareQuery,readView,readStep,readFocus,readTime,writeView} from '../src/app/share.js'
import {deg} from '../src/app/scope.js'
const env=(extra={})=>({light:{mode:'dusk'},river:{high:true},rig:{target:'home',walker:null,goal:null},...extra})
const query=(ui,w=1440,h=900)=>new URLSearchParams(shareQuery({mode:'scene',tour:null,selected:null,...ui},w,h))
const view={x:-2101.24,y:21.5,z:2802.75,r:148.3,yaw:-1.2,pitch:.62,fov:46.7,offset:0,shift:0}
test('a free view survives the round trip with season and time',()=>{
 const q=query({env:env({light:{mode:'night'},river:{high:false},rig:{target:null,walker:null,goal:view}})})
 assert.equal(q.get('time'),'night');assert.equal(q.get('water'),'low')
 const back=readView(q.get('view'),1.6)
 for(const k of ['x','y','z','r'])assert.ok(Math.abs(back[k]-view[k])<.051,k)
 assert.ok(Math.abs(Math.sin(back.yaw-view.yaw))<.0002)
 assert.ok(Math.abs(back.pitch-view.pitch)<.0002&&Math.abs(back.fov-view.fov)<.02)
 const phone=readView(q.get('view'),.46)
 assert.ok(phone.fov>back.fov&&phone.fov<65)
 assert.ok(readView(writeView(view,.46),1.6).fov<view.fov)
})
test('each mode is restored in its own terms',()=>{
 assert.deepEqual([...query({env:env()}).keys()],['time','water'])
 const place={id:'zhao'}
 assert.equal(query({env:env({rig:{target:place,goal:view}}),selected:place}).get('place'),'zhao')
 assert.ok(query({env:env({rig:{target:place,goal:view}})}).has('view'))
 const walker={path:{id:'dao'},s:82.34,side:.4,turn:30*deg,lift:-4*deg}
 const walk=query({env:env({rig:{walker}}),mode:'walk'}),step=readStep(walk.get('step'))
 assert.equal(walk.get('walk'),'dao')
 assert.ok(Math.abs(step.s-82.3)<.01&&Math.abs(step.turn-walker.turn)<.002)
 assert.equal(readTime(query({env:env(),tour:{air:true,time:123.44}}).get('t')),123.4)
 const map=query({env:env(),mode:'map',chart:{focus:[-2100,2700],scale:1.2}},390,844)
 assert.ok(Math.abs(readFocus(map.get('focus'),390,844)[2]-1.2)<.01)
})
test('damaged links fall back instead of moving the camera somewhere invalid',()=>{
 for(const v of [null,'','1,2,3','a,b,c,d,e,f,g,h','0,20,2800,NaN,0,30,45,1.6','0,20,2800,Infinity,0,30,45,1.6','0,-900,2800,100,0,30,45,1.6','0,20,2800,100,0,30,0,1.6',',,,,,,,'])assert.equal(readView(v,1.6),null,v)
 assert.equal(readStep('x,0,0,0'),null);assert.equal(readFocus('1,2,0',9,9),null);assert.equal(readTime('soon'),null);assert.equal(readTime(null),null)
})
