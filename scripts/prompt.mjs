// docs/contribute-prompt.md is the only editable copy. The site reads it while
// building. The README block is generated, and a test rejects a stale copy.
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {join,resolve} from 'node:path'
const root=fileURLToPath(new URL('..',import.meta.url))
const slot='<!--contribute-prompt-->'
const open='<!-- contribute-prompt:start 由 docs/contribute-prompt.md 生成，请勿直接修改 -->',close='<!-- contribute-prompt:end -->'
export function readPrompt(){
 const text=readFileSync(join(root,'docs/contribute-prompt.md'),'utf8').trim()
 if(!text||text.includes('```'))throw Error('共建模板为空或含有代码围栏')
 return text
}
export function fillPage(html,text=readPrompt()){
 if(html.split(slot).length!==2)throw Error('首页应有且只有一处共建模板占位')
 const safe=text.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c])
 return html.replace(slot,()=>safe)
}
export function fillReadme(md,text=readPrompt()){
 const a=md.indexOf(open),b=md.indexOf(close)
 if(a<0||b<a||md.indexOf(open,a+1)>=0)throw Error('README 缺少共建模板标记')
 return md.slice(0,a+open.length)+'\n```text\n'+text+'\n```\n'+md.slice(b)
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const file=join(root,'README.md'),old=readFileSync(file,'utf8'),next=fillReadme(old)
 if(next!==old)writeFileSync(file,next)
 console.log(next===old?'README 已是最新':'README 已同步')
}
