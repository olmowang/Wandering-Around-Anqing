import assert from 'node:assert/strict'
import {Footway} from '../src/app/paths.js'
import {streetViews} from '../src/app/street-views.js'

// Use the packaged asset list so a thumbnail omitted by the allowlist is
// caught even if it is still present in the source tree.
export function walkIndex(records,files){
 const paths=new Map(),assets=new Set(files.map(f=>f.p))
 for(const data of records){
  const {id,line,at,delta}=data
  assert(!paths.has(id),'重复路线 '+id)
  assert(assets.has('assets/path-'+(data.cover||id)+'.webp'),'步行封面缺失 '+id)
  assert(line.length>1&&line.every(p=>p.length===3&&p.every(Number.isFinite)),'步行线坐标无效 '+id)
  const path=new Footway(data)
  assert(path.distance.every((d,i)=>i===0||d>path.distance[i-1]),'步行线平面折点重叠 '+id)
  assert(at>=0&&at<=path.length&&delta>=0,'步行入口超出路线 '+id)
  assert(path.pose().every(Number.isFinite),'步行入口朝向无效 '+id)
  paths.set(id,path)
 }
 return paths
}
export function verifyWalks(records,files){
 const paths=walkIndex(records,files),views=streetViews([...paths.values()],true)
 for(const {title,id,s,step} of views){
  const path=paths.get(id)
  assert(s>=0&&s<=path.length,'街景里程无效 '+title)
  for(const ratio of [390/844,1.6]){
   const camera=path.pose(s,step.side,step.turn,step.lift,ratio)
   assert(camera.every(Number.isFinite)&&camera[6]>0&&camera[6]<180,'街景镜头无效 '+title)
  }
 }
 console.log('步行路线与封面',paths.size,'街景视角',views.length)
}
