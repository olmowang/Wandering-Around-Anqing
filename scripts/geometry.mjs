import {spawnSync} from 'node:child_process'
import {copyFileSync,cpSync,mkdirSync,readFileSync,statSync,writeFileSync} from 'node:fs'
import {isAbsolute,join} from 'node:path'

// Return the squared Euclidean distance from the tile centre to the old town
// polygon, including its interior. Coordinates and all thresholds are metres.
function squaredDistance(x,z,ring){
 let inside=false,best=Infinity
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[j],[bx,bz]=ring[i]
  const dx=bx-ax,dz=bz-az
  if((az>z)!==(bz>z) && x<ax+dx*(z-az)/dz)inside=!inside
  const t=Math.min(1,Math.max(0,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)))
  best=Math.min(best,(x-ax-t*dx)**2+(z-az-t*dz)**2)
 }
 return inside?0:best
}

function streetIndex(dir){
 const read=name=>JSON.parse(readFileSync(join(dir,name+'.json'),'utf8'))
 const {ring}=read('oldtown')
 const byDistance=(row,metres)=>squaredDistance(row[0],row[1],ring)<metres**2
 const index={
  quays:[...read('quays-outer'),...read('bank-index')].filter(row=>byDistance(row,row[4]<860?810:1390)),
  elevated:read('elevated').filter(row=>row[4]>600&&byDistance(row,4960)),
  surfaces:read('surfaces').filter(row=>byDistance(row,2190)),
  yards:read('yards').filter(row=>byDistance(row,455))
 }
 const used=new Set()
 for(const rows of Object.values(index))for(const [,,filename,size] of rows){
  if(!/^[fbrpy]\d+\.glb$/.test(filename)||used.has(filename))throw Error('无效或重复的街道模型 '+filename)
  if(!size||statSync(join(dir,'map',filename)).size!==size)throw Error('街道模型长度不符 '+filename)
  used.add(filename)
 }
 writeFileSync(join(dir,'street-index.json'),JSON.stringify(index))
}

// The caller stages the browser modules and hydrates the editable block and
// landscape data first. Run each generator from the staging directory only.
export async function buildGeometry(root,stage){
 if(!isAbsolute(root)||!isAbsolute(stage)||stage===root)throw Error('请传入独立的绝对路径')
 const dir=join(stage,'anqing-river/dist/data')
 for(const p of [join(dir,'map'),join(stage,'checks'),join(stage,'work')])mkdirSync(p,{recursive:true})
 cpSync(join(root,'tools'),join(stage,'tools'),{recursive:true})
 for(const name of ['models.json','yingjiang-osm.json','athletics.json','school-plans.json']){
  copyFileSync(join(root,'data/geometry',name),join(stage,'work',name))
 }
 const run=(name,...args)=>{
  const {status,error,signal}=spawnSync(process.execPath,['tools/'+name+'.mjs',...args],{cwd:stage,stdio:'inherit'})
  if(error)throw error
  if(status!==0)throw Error(name+' 构建失败 '+(signal||status))
 }
 run('city')
 run('verify-glb')
 run('yards')
 run('surfaces')
 run('elevated')
 run('vehicles')
 run('freight')
 run('embankment','--fringe')
 run('old-bank')
 run('build-marks')
 run('trails')
 streetIndex(dir)
 run('clearance')
}
