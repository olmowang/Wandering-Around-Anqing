import fs from 'node:fs'
import {Scope,eye} from '../anqing-river/dist/app/scope.js'
import {makeRig} from '../anqing-river/dist/app/camera.js'
import {catalogue} from '../anqing-river/dist/app/guide.js'
import {Footway} from '../anqing-river/dist/app/paths.js'
import {terrainGrid} from '../anqing-river/dist/app/geo.js'
import * as T from '../anqing-river/dist/lib/three.js'
const read=f=>fs.readFileSync('anqing-river/dist/data/'+f)
const json=k=>JSON.parse(read(k+'.json'))
const scope=new Scope(json('oldtown'),read('clearance.bin'))
const grid=terrainGrid(json('terrain'),new Uint8Array(read('terrain.bin')).buffer)
const df=Math.PI/180,places=catalogue(json('landmarks')),trails=json('paths').map(p=>new Footway(p))
globalThis.matchMedia=()=>({matches:false})
let time=0
Object.defineProperty(globalThis,'performance',{value:{now:()=>time}})
function run(w,h){
 const env={camera:new T.PerspectiveCamera(43,w/h,.1,14640),at:new T.Vector3(),screen:{w,h},streetHeight:grid.height,river:{level:{value:15.205}}}
 const rig=makeRig(env,scope)
 const faults={},samples=[],controls={}
 const all=[{id:'home'},...places,...trails.filter(p=>!p.id.includes('NO'))]
 const go=(m,duration)=>m.id==='home'?rig.home(duration):m.line?rig.walk(m,m.at,duration):rig.go(m,duration)
 let n=0,cc=0,worst=0,high=0
 for(const a of all)for(const b of all){
  if(a===b)continue
  go(a,0);go(b,1000)
  let previous=0,jump=0
  for(let j=1;j<=100;j++){
   time+=10;rig.tick(time)
   const x=env.camera.position.x,y=env.camera.position.y,z=env.camera.position.z
   const top=scope.roof(x,z)
   const d=top-y
   const expected=Math.min(Math.abs(j),Math.abs(100-j))
   if(d>0&&expected>3){
    const key=a.id+'>'+b.id
    const hit=faults[key]??={count:0,worst:-1}
    hit.count++;if(d>hit.worst){Object.assign(hit,{x,y,z,t:j,top,worst:d})}
    worst=Math.max(worst,d);cc++
   }
   const q=rig.state.pitch
   if(!Number.isFinite(x+y+z+q))throw Error('non-finite camera')
   if(j>1)jump=Math.max(jump,Math.abs(previous-y))
   previous=y;high=Math.max(high,y);n++
  }
  if(jump>26&&samples.length<8)samples.push([a.id,b.id,Math.round(jump)])
 }
 let seed=2229
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 let maxPan=0,minPitch=91,penetration=0,outside=0
 for(let j=0;j<1600;j++){
  go(places[j%places.length],0)
  rig.orbit((rand()-.5)*1300,(rand()-.5)*655)
  rig.zoom(.02+rand()*3)
  rig.pan((rand()-.5)*6200,(rand()-.5)*4200,true)
  const q=rig.goal
  maxPan=Math.max(maxPan,scope.test(q.x,q.z).distance)
  minPitch=Math.min(minPitch,q.pitch/df)
  const [x,y,z]=eye(q)
  if(y<scope.roof(x,z)||y<env.streetHeight(x,z))penetration++
  if(scope.test(x,z).distance>86+Math.max(0,y-33)*.393)outside++
 }
 const stats={w,h,flights:all.length*(all.length-1),samples:n,intersects:cc,paths:Object.keys(faults).length,worst,high,maxPan,minPitch,penetration,outside,maxUp:samples}
 console.log(stats)
 for(let pair of Object.entries(faults).sort((a,b)=>b[1].worst-a[1].worst).slice(0,5))console.log(pair[0],pair[1].t,pair[1].worst.toFixed(1))
 return {stats,faults}
}
fs.writeFileSync('checks/06-flight.json',JSON.stringify([run(1440,900),run(390,844)],null,2))
