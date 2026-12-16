// Bundle only the project's static, acyclic module graph. Keep three and the
// meshopt WASM wrapper untouched. Fail on syntax outside our narrow import form.
import fs from 'node:fs'
const base='anqing-river/dist/app/'
export function bundle(schedule={}){
 const imports=/^import (.+) from '([^']+)'\s*$/gm
 const need=new Map(),parts=new Map(),stack=new Set()
 const source=k=>fs.readFileSync(base+k,'utf8')
 function variable(k){return '_aq_'+k.replace(/\.js$/,'').replaceAll('-','_')}
 function add(k,names=[]){
  if(k.startsWith('../lib/'))return k.endsWith('three.js')?'THREE':'MESHOPT'
  if(!/^\.\/[a-z-]+\.js$/.test(k))throw Error('unsupported module '+k)
  const path=k.slice(2)
  if(stack.has(path))throw Error('cyclic dependency '+path)
  if(!need.has(path))need.set(path,new Set())
  for(let n of names)need.get(path).add(n.split(/\s+as\s+/)[0].trim())
  if(parts.has(path))return variable(path)
  stack.add(path)
  let code=source(path)
  if(path==='io.js'){
   if(!code.includes('const packed=false'))throw Error('missing packaging flag')
   code=code.replace('const packed=false','const packed=true').replace('const schedule={}','const schedule='+JSON.stringify(schedule))
  }
  code=code.replace(imports,(all,i,target)=>{
   if(i==='* as T'&&target==='../lib/three.js')return 'const T=THREE'
   if(!/^\{[\w, ]+\}$/.test(i))throw Error('import '+i)
   const obj=add(target,i.slice(1,-1).split(','))
   return 'const '+i.replaceAll(/\s+as\s+/g,':')+'='+obj
  })
  code=code.replace(/^export \{[\w, ]+\}\s*$/gm,'').replace(/^export (?=(async |function |const |class ))/gm,'')
  code=code.replace(/^\s*\/\/.*$/gm,'').replace(/\n\n+/g,'\n').trim()
  if(/^(export|import) /m.test(code)||code.includes('private/'))throw Error('module '+k)
  stack.delete(path)
  parts.set(path,code)
  return variable(path)
 }
 add('./ui.js',['setup'])
 const shell=new Set(parts.keys())
 add('./main.js',['createScene'])
 add('./hit.js',['selection'])
 add('./music.js',['setupMusic'])
 const boot=source('start.js')
 const pack=x=>x.replace(/import\('\.\/(main|hit|ui|music)\.js'\)/g,(_,m)=>m==='ui'?'Promise.resolve('+variable(m)+')':'openEngine()')
 const files=[],engine=[]
 for(const [path,code]of parts){
  const dst=shell.has(path)?files:engine
  if(shell.has(path)&&/\bTHREE\b|\bMESHOPT\b/.test(code))throw Error('3D dependency in map '+path)
  dst.push('// '+path+'\nconst '+variable(path)+'=(()=>{\n'+pack(code)+'\nreturn {'+[...need.get(path)].join(',')+'}\n})()')
 }
 files.push('let readyEngine\nfunction openEngine(){return readyEngine??=loadEngine()}')
 files.push("async function loadEngine(){\nconst [THREE,MESHOPT]=await Promise.all([import('../lib/three.js'),import('../lib/meshopt.js')])")
 files.push(...engine,'return {createScene:_aq_main.createScene,selection:_aq_hit.selection,setupMusic:_aq_music.setupMusic}\n}')
 return files.join('\n')+'\n;{\n'+pack(boot)+'\n}\n'
}
