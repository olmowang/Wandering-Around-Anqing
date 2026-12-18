import {test} from 'node:test'
import {strict as assert} from 'node:assert'
import {onRequest} from '../functions/api/[action].js'
import {localCommunity} from './community-local.mjs'

const origin='https://town.invalid'
const comment={target:'place:zhenfeng',title:'振风塔',author:'过客',body:'塔影映在江上。'}
function setup(t){
 const env=localCommunity()
 t.after(env.close)
 const request=(route,data,headers={},method=data?'POST':'GET')=>onRequest({
  env,params:{action:route.split('?')[0]},
  request:new Request(origin+'/api/'+route,{method,headers:{origin,'content-type':'application/json',...headers},body:JSON.stringify(data)})
 })
 const list=(target=comment.target,extra='')=>request('comments?target='+target+extra).then(r=>r.json())
 return {request,list,query:env.query}
}
test('count each browser once without storing raw IDs, allow a read-only visit',async t=>{
 const {request,query}=setup(t)
 const id=crypto.randomUUID(),visit=visitor=>request('visits',{visitor}).then(r=>r.json())
 assert.deepEqual(await visit(null),{visitors:0})
 await Promise.all([visit(id),visit(id)])
 assert.deepEqual(await visit(id),{visitors:1})
 assert.notEqual(query('SELECT digest FROM visitors')[0].digest,id)
 assert.deepEqual(await visit(crypto.randomUUID()),{visitors:2})
 assert.equal((await request('visits',{visitor:'fake'})).status,400)
})
test('a submission cannot self-approve, leak across locations, or bypass throttling',async t=>{
 const {request,list,query}=setup(t)
 const result=await request('comments',{...comment,status:'approved'})
 assert.equal(result.status,201)
 assert.deepEqual(await result.json(),{status:'pending'})
 assert.equal((await request('comments',comment)).status,429)
 assert.equal(query('SELECT * FROM comments').length,1)
 assert.deepEqual(await list(undefined,'&status=pending'),{items:[],next:null})
 query("UPDATE comments SET status='approved'")
 assert.equal((await list()).items[0].body,comment.body)
 assert.deepEqual((await list('place:yingjiang')).items,[])
 query("UPDATE comments SET status='rejected'")
 assert.deepEqual((await list()).items,[])
 assert.equal((await request('review',comment)).status,404)
 assert.equal((await request('comments',comment,{},'PUT')).status,405)
})
test('input, request size and cross-origin checks',async t=>{
 const {request}=setup(t)
 for(const data of [{body:'   '},{author:'长'.repeat(17)},{body:'a'.repeat(281)},{body:'a'.repeat(4096)},{target:"place:' OR 1"},{target:'spot:0'}, {title:null}]){
  assert.equal((await request('comments',{...comment,...data})).status,400)
 }
 assert.equal((await request('comments',comment,{origin:'https://other.invalid'})).status,403)
 assert.equal((await request('comments',comment,{'content-type':'text/plain'})).status,415)
 assert.equal((await request('comments',{...comment,target:'spot:-35,99',author:''})).status,201)
})
test('public pagination has no overlap and only returns display fields',async t=>{
 const {list,query}=setup(t)
 for(let n=0;n<12;n++)query("INSERT INTO comments(target,title,author,body,created,status) VALUES(?,'地标','','文字',unixepoch(),'approved')",[comment.target])
 const first=await list(),second=await list(undefined,'&before='+first.next)
 assert.equal(first.items.length,10)
 assert.equal(second.items.length,2)
 assert.equal(second.next,null)
 assert.equal(new Set([...first.items,...second.items].map(row=>row.id)).size,12)
 assert.deepEqual(Object.keys(first.items[0]).sort(),['author','body','created','id'])
})
