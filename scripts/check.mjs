import {spawnSync} from 'node:child_process'
import {readFileSync,readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {audit} from './audit.mjs'
import {verifyOutput} from './budget.mjs'
const root=fileURLToPath(new URL('..',import.meta.url))
process.chdir(root)
const run=(...args)=>{
 const r=spawnSync(process.execPath,args,{stdio:'inherit'})
 if(r.error||r.status!==0)throw r.error||Error(args[0]+' 检查失败')
}
if(!process.argv.includes('--dist')){
 const cases=readdirSync('scripts').filter(k=>k.endsWith('.test.mjs')).sort().map(k=>'scripts/'+k)
 if(cases.length<2)throw Error('未找到测试文件')
 run('--test',...cases)
 run('scripts/build.mjs')
}
verifyOutput('dist',JSON.parse(readFileSync('.build/manifest.json')))
audit()
