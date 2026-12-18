import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {readFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {once} from 'node:events'
import {DatabaseSync} from 'node:sqlite'
import {review} from './review.mjs'

test('local review protects unpublished text and only allows explicit transitions',async t=>{
 const db=new DatabaseSync(':memory:')
 db.exec(readFileSync(new URL('community.sql',import.meta.url),'utf8'))
 const insert=db.prepare("INSERT INTO comments(target,title,author,body,created) VALUES('place:zhenfeng','振风塔','',?,unixepoch())")
 for(let i=0;i<13;i++)insert.run('<b>测试</b>')
 const query=(sql,params)=>db.prepare(sql).all(...params)
 const server=createServer((req,res)=>review(req,res,query))
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 t.after(()=>{server.close();db.close()})
 const origin='http://127.0.0.1:'+server.address().port,base=origin+'/review'
 const headers={'X-Review':'1','Content-Type':'application/json',origin}
 const list=(status='pending',suffix='')=>fetch(base+'/list?status='+status+suffix,{headers}).then(r=>r.json())
 const decide=(id,from,to,override={})=>fetch(base+'/decision',{
  method:'POST',headers:{...headers,...override},body:JSON.stringify({id,from,to})
 }).then(r=>r.status)

 const page=await fetch(base)
 assert.match(page.headers.get('content-security-policy'),/frame-ancestors 'none'/)
 assert.match(await page.text(),/本地测试/)
 assert.equal((await fetch(base+'/list?status=pending')).status,403)
 assert.equal(await decide(13,'pending','approved',{origin:'https://example.invalid'}),403)
 assert.equal(await decide(13,'pending','approved',{'Content-Type':'text/plain'}),415)
 assert.equal(await decide(13,'pending','x'.repeat(600)),413)
 assert.equal(await decide(13,'approved','rejected'),409)
 assert.equal(await decide(13,'pending','pending'),400)
 const {items,more}=await list()
 assert.equal(items.length,12)
 assert.equal(more,true)
 assert.equal(items[0].body,'<b>测试</b>')
 const next=await list('pending','&before='+items.at(-1).id)
 assert.equal(next.items.length,1)
 assert.equal(next.more,false)
 assert.equal(await decide(13,'pending','approved'),200)
 assert.equal(await decide(13,'pending','approved'),409)
 assert.equal((await list('approved')).items[0].id,13)
 assert.equal(await decide(13,'approved','rejected'),200)
 assert.equal(await decide(13,'rejected','approved'),400)
 assert.equal(await decide(12,'pending','rejected'),200)
 assert.equal((await list('approved')).items.length,0)
 assert.equal((await list()).items.length,11)
})
