import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createHash,generateKeyPairSync,sign} from 'node:crypto'
import {onRequest} from '../functions/admin/index.js'
import {onRequest as action} from '../functions/admin/[action].js'
import {localCommunity} from './community-local.mjs'

test('online review requires a signed Access identity for this app, host and account',async t=>{
 const db=localCommunity()
 t.after(db.close)
 const issuer='https://review-test.cloudflareaccess.com',host='town.invalid',origin='https://'+host
 const email=['owner','example.invalid'].join('@')
 const env={...db,REVIEW_ISSUER:issuer,REVIEW_HOST:host,REVIEW_AUD:'review-app',
  REVIEW_OWNER_SHA256:createHash('sha256').update(email).digest('hex')}
 const {publicKey,privateKey}=generateKeyPairSync('rsa',{modulusLength:2048})
 const jwk={...publicKey.export({format:'jwk'}),kid:'test-key',alg:'RS256',use:'sig'}
 const now=Math.floor(Date.now()/1000)
 const encode=v=>Buffer.from(JSON.stringify(v)).toString('base64url')
 function identity(props={},header={}){
  const h=encode({kid:jwk.kid,alg:'RS256',...header})
  const p=encode({type:'app',iss:issuer,aud:[env.REVIEW_AUD],email,sub:'owner',exp:now+600,iat:now-60,nbf:now-60,...props})
  const input=h+'.'+p
  return input+'.'+sign('RSA-SHA256',Buffer.from(input),privateKey).toString('base64url')
 }
 const keys=t.mock.method(globalThis,'fetch',async url=>{
  assert.equal(url,issuer+'/cdn-cgi/access/certs')
  return Response.json({keys:[jwk]})
 })
 const get=(token,path='',base=origin,bindings=env)=>onRequest({env:bindings,request:new Request(base+'/admin'+path,{
  headers:{'X-Review':'1','Cf-Access-Authenticated-User-Email':email,'Cf-Access-Jwt-Assertion':token}
 })})
 const valid=identity(),list='/list?status=pending'
 assert.equal((await get('',list)).status,403)
 assert.equal((await get(valid,list,'https://demo.pages.dev')).status,403)
 assert.equal((await get(valid,list,origin,{...env,REVIEW_AUD:undefined})).status,403)
 assert.equal(keys.mock.callCount(),0)
 const parts=valid.split('.')
 parts[2]=(parts[2][0]==='A'?'B':'A')+parts[2].slice(1)
 for(const token of [parts.join('.'),identity({email:'other'}),identity({aud:['different']}),identity({iss:'other'}),
   identity({type:'org'}),identity({sub:''}),identity({exp:now-10}),identity({nbf:now+300}),
   identity({},{alg:'none'}),identity({},{kid:'unknown'})]){
  assert.equal((await get(token,list)).status,403)
 }
 const page=await get(valid)
 assert.equal(page.status,200)
 assert.match(page.headers.get('Cache-Control'),/no-store/)
 const html=await page.text()
 assert.ok(html.includes('/admin')&&html.includes('线上审核')&&!html.includes('{{')&&!html.includes(email))
 assert.equal((await get(valid,'/')).status,200)
 db.query("INSERT INTO comments(target,title,author,body,created) VALUES('place:zhenfeng','振风塔','','文本',unixepoch())")
 const {items}=await (await get(valid,list)).json()
 assert.equal(items.length,1)
 const decide=(token,from)=>action({env,request:new Request(origin+'/admin/decision',{method:'POST',headers:{
  'X-Review':'1','Content-Type':'application/json',Origin:from,'Cf-Access-Jwt-Assertion':token
 },body:JSON.stringify({id:items[0].id,from:'pending',to:'approved'})})})
 assert.equal((await decide(valid,'https://other.invalid')).status,403)
 assert.equal((await decide(identity({email:'other'}),origin)).status,403)
 assert.equal((await decide(valid,origin)).status,200)
 assert.equal((await decide(valid,origin)).status,409)
 assert.equal(keys.mock.callCount(),1)
})
