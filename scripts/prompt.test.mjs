import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {readPrompt,fillPage,fillReadme} from './prompt.mjs'
const file=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8')
test('README and the website use the single contribution prompt',()=>{
 const readme=file('README.md')
 assert.equal(fillReadme(readme),readme,'README 中的模板已过期，请运行 pnpm run sync:prompt')
 const page=fillPage(file('src/index.html'))
 const shown=page.match(/<pre id="joinPrompt"[^>]*>([^]*?)<\/pre>/)[1]
 assert.equal(shown.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'),readPrompt())
 assert.throws(()=>fillPage('<pre></pre>'))
 assert.ok(fillPage('<!--contribute-prompt-->','a<b>&$&').includes('a&lt;b&gt;&amp;$&amp;'))
})
