import fs from 'node:fs'
import {out,read,save,Mesh} from './geometry.mjs'
import {Frame,fix} from './architecture.mjs'
import {geometry} from '../anqing-river/dist/app/model.js'
const path='tools/landmarks/',dataPath=out+'marks/'
fs.mkdirSync(dataPath,{recursive:true})
const registry=read('work/models.json')
const report=[],all=[],trees=[]
for(let name of fs.readdirSync(path).filter(s=>s.endsWith('.mjs')).sort()){
 const id=name.slice(0,-4)
 const expected=registry[id]
 if(!expected?.length)throw Error('未登记的地标模块 '+id)
 const {default:marks}=await import('./landmarks/'+name)
 const entries=[],validation=[],plant=[]
 for(let mark of marks){
  const {build,origin=[0,0,0],a=0,control,...info}=mark
  const {id:slug,title}=info
  if(!expected.includes(slug))throw Error('登记地标 '+slug)
  const entry={...info,xyz:origin,models:[]}
  for(let lod=0;lod<3;lod++){
   const job={mesh:new Mesh(),lod,trees:[],inscriptions:[]}
   job.mesh.name=title
   build(new Frame(job,...origin,a),lod)
   const filename=slug+'-'+lod+'.glb',m=job.mesh
   if(!m.total)throw Error('空模型 '+slug)
   const len=m.write(dataPath+filename,origin[0],origin[2],lod===2?.001:.005,{site:slug,detail:lod,signs:job.inscriptions,lamps:job.lamps,stays:job.stays,motion:m.motion})
   const buffer=fs.readFileSync(dataPath+filename),geo=await geometry(new Uint8Array(buffer).buffer)
   const bb=geo.boundingBox
   const bounds=[...bb.min.toArray(),...bb.max.toArray()].map(n=>fix(n,2))
   const ix=geo.index.array
   let invalid=0,n=geo.attributes.position.count,bad=0
   for(let k=0;k<ix.length;k++)if(ix[k]>=n)invalid++
   for(let j=0;j<m.data.length;j+=11)if(!Number.isFinite(m.data[j+6]))bad++
   if(invalid||bad||!len||!Number.isFinite(bounds[4])||bb.max.y>600||bb.min.y< -150)throw Error('几何失败 '+slug+' '+invalid+' '+bad)
   let tris=ix.length/3;entry.models.push([len,tris])
   if(lod===2){
    entry.bounds=bounds
    if(!entry.focus)entry.focus=[(bounds[0]+bounds[3])*.5,(bounds[1]+bounds[4])*.5,(bounds[2]+bounds[5])*.5].map(n=>fix(n,2))
    plant.push(...job.trees)
    if(control)control({bounds,entry})
   }
   validation.push({slug,lod,bounds,len,vertices:n,tris,invalid,signs:job.inscriptions.length,trees:job.trees.length})
  }
  if(!entry.pose?.length||!entry.story)throw Error('缺视角和说明 '+slug)
  entries.push(entry);console.log(slug,entry.models.map(q=>q[1]).join('/'),'tris',entry.models.map(q=>Math.round(q[0]/1024)).join('/'),'KiB',entry.bounds.join(','))
 }
 if(entries.length!==expected.length)throw Error('地标数量不符 '+id)
 all.push(...entries);report.push(...validation);trees.push(...plant)
}
if(new Set(all.map(r=>r.id)).size!==all.length)throw Error('重复地标')
for(const [module,slugs] of Object.entries(registry)){
 if(module!=='freight'&&slugs.some(id=>!all.some(model=>model.id===id)))throw Error('缺少地标 '+module)
}
save(out+'landmarks.json',all)
if(fs.existsSync('work/bank-plants.json'))trees.push(...read('work/bank-plants.json'))
save(out+'garden.json',trees)
save('checks/04-mesh-audit.json',report)
console.log('合计',all.length,'处',trees.length,'株。')
