import {buildSync,transformSync} from 'esbuild'
const opts={minify:true,charset:'utf8',legalComments:'inline',target:'es2022',logLevel:'error'}
function minify(input,extra={}){
 return Buffer.from(transformSync(input,{...opts,...extra}).code)
}
function runtime(source){
 const r=buildSync({...opts,stdin:{contents:source,resolveDir:process.cwd()},write:false,bundle:true,treeShaking:true,format:'esm'})
 return Buffer.from(r.outputFiles[0].contents)
}
export function client(s){
 if(/\bT\s*\[/.test(s))throw Error('Unexpected dynamic access to Three.js')
 const used=[...new Set([...s.matchAll(/\bT\.([a-zA-Z]\w*)/g)].map(m=>m[1]))].sort()
 if(used.length<45)throw Error('Check Three.js imports')
 const lib=runtime('export {'+used.join(',')+'} from "three"')
 const meshopt=runtime('export {MeshoptDecoder} from "meshoptimizer/decoder"')
 const code=minify(s,{format:'esm'})
 console.log('Client JS',code.length,'bytes · Three',used.length,'exports · Meshopt',meshopt.length,'bytes')
 return {code,lib,meshopt}
}
export function style(p,b){
 if(p.endsWith('.css'))return minify(b,{loader:'css'})
 if(p==='app/inflate.js')return minify(b,{format:'esm'})
 if(p==='app/prime.js')return minify(b)
 return b
}
