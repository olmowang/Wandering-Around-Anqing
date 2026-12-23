import {cpSync,existsSync,lstatSync,mkdirSync,mkdtempSync,readFileSync,writeFileSync,renameSync,rmSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {hydrateLandscape} from './landscape.mjs'
import {hydrateBlocks} from './blocks.mjs'
import {buildGeometry} from './geometry.mjs'
import {verifyOutput} from './budget.mjs'
import {verifyWalks} from './walks.mjs'
import {credits} from './credits.mjs'
import {fillPage} from './prompt.mjs'

const root=fileURLToPath(new URL('..',import.meta.url))
const cache=join(root,'.build'),out=join(root,'dist'),manifest=join(cache,'manifest.json')
const read=file=>JSON.parse(readFileSync(file,'utf8'))
if(existsSync(cache)&&lstatSync(cache).isSymbolicLink())throw Error('构建缓存不可使用符号链接')
mkdirSync(cache,{recursive:true})
const stage=mkdtempSync(join(cache,'run-')),source=join(stage,'anqing-river/dist')
const now=Date.now()
function execute(bin,args,options={}){
 const r=spawnSync(bin,args,{cwd:stage,stdio:'inherit',...options})
 if(r.error||r.status!==0)throw r.error||Error(args[0]+' 构建失败 '+(r.signal||r.status))
}
function generate(tool,...args){execute(process.execPath,['tools/'+tool+'.mjs',...args])}
function bake(){
 // A fresh native executable is built from source. It never enters dist.
 execute(process.env.CXX||'c++',['-std=c++17','-O3','-ffp-contract=off','-pthread','tools/sky-visibility.cpp','-o','work/sky-visibility'])
 const architecture=['church','dananmen','greywater','intake','pier9','qianpailou','qiaolou','quanye','yingjiang','yingwang','zhao','zhenfeng','daopashi']
 const ids=[...architecture.flatMap(id=>[id+'-1',id+'-2']),'lanterns-2',...[5,15,22,24,27,29,31,32,38].map(i=>'block/'+i)]
 execute(process.execPath,['tools/indirect.mjs',...ids],{env:{...process.env,RAYS:'96',LEVELS:'4'}})
}
function publishLocal(){
 const generated=join(stage,'packed/dist')
 const output=read(join(stage,'checks/release-assets.json'))
 verifyWalks(read(join(source,'data/paths.json')),output.files)
 verifyOutput(generated,output)
 const prev=join(stage,'previous')
 if(existsSync(out)){
  if(lstatSync(out).isSymbolicLink()||!existsSync(manifest))throw Error('dist 中有未知文件，请检查并移出后重试')
  const files=new Map(read(manifest).files.map(f=>[f.p,f.sha256]))
  for(const f of readdirSync(out,{recursive:true})){
   const p=join(out,f),s=lstatSync(p)
   if(s.isDirectory())continue
   if(!s.isFile()||!files.has(f)||createHash('sha256').update(readFileSync(p)).digest('hex')!==files.get(f))
    throw Error('dist 中有非构建文件或手工修改，请先保存 '+f)
  }
  renameSync(out,prev)
 }
 try{renameSync(generated,out)}catch(err){if(existsSync(prev))renameSync(prev,out);throw err}
 writeFileSync(manifest,JSON.stringify(output,null,1)+'\n')
}
try{
 for(const name of ['checks','tools','work'])mkdirSync(join(stage,name),{recursive:true})
 cpSync(join(root,'src'),source,{recursive:true})
 const page=join(source,'index.html')
 writeFileSync(page,fillPage(readFileSync(page,'utf8')))
 cpSync(join(root,'LICENSE'),join(source,'credits/code.txt'))
 mkdirSync(join(source,'lib'),{recursive:true})
 writeFileSync(join(source,'lib/three.js'),"export * from 'three'\n")
 writeFileSync(join(source,'lib/meshopt.js'),"export {MeshoptDecoder} from 'meshoptimizer/decoder'\n")
 await hydrateLandscape(root,stage)
 const blocks=await hydrateBlocks(root,stage)
 console.log('街区',blocks)
 await buildGeometry(root,stage)
 credits(stage)
 generate('air-audit')
 generate('fly-audit')
 generate('trail-audit')
 const flights=read(join(stage,'checks/06-flight.json'))
 const walks=Object.values(read(join(stage,'checks/06-paths-clear.json')))
 if(flights.some(({stats:s})=>s.penetration||s.outside||s.intersects)||walks.some(p=>p.hits.length))throw Error('步行或飞行被遮挡')
 bake()
 generate('verify-glb')
 generate('prepare-site')
 publishLocal()
 console.log('构建耗时 '+((Date.now()-now)/1000).toFixed(1)+' 秒')
}finally{
 // stage is an exclusive directory allocated by mkdtempSync above.
 if(process.env.KEEP_STAGE!=='1'&&(!existsSync(join(stage,'previous'))||existsSync(out)))rmSync(stage,{recursive:true,force:true})
}
