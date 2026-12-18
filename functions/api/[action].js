const reply=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
const targetOK=value=>typeof value==='string'&&/^(?:(?:place|building|road):[a-zA-Z0-9_.:-]{1,96}|spot:-?\d{1,4},-?\d{1,4})$/.test(value)
const clean=(s,max)=>typeof s==='string'&&s.length<=max&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(s)?s.trim():null
async function hash(value){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
async function read(request){
 if(!request.body||Number(request.headers.get('content-length'))>4096)return null
 const reader=request.body.getReader(),bytes=new Uint8Array(4096)
 let offset=0
 try{
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   if(offset+value.length>bytes.length){await reader.cancel();return null}
   bytes.set(value,offset);offset+=value.length
  }
  return JSON.parse(new TextDecoder().decode(bytes.subarray(0,offset)))
 }catch{return null}
}
async function list(db,url){
 const target=url.searchParams.get('target'),before=Number(url.searchParams.get('before')??Number.MAX_SAFE_INTEGER)
 if(!targetOK(target)||!Number.isSafeInteger(before)||before<1)return reply({},400)
 const {results}=await db.prepare(
  "SELECT id,author,body,created FROM comments WHERE target=? AND status='approved' AND id<? ORDER BY id DESC LIMIT 11"
 ).bind(target,before).all()
 return reply({items:results.slice(0,10),next:results.length>10?results[9].id:null})
}
async function visit(db,visitor){
 if(visitor!==null){
  if(typeof visitor!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(visitor))return reply({},400)
  await db.prepare('INSERT OR IGNORE INTO visitors(digest) VALUES(?)').bind(await hash(visitor)).run()
 }
 return reply(await db.prepare('SELECT visitors FROM totals WHERE id=1').first())
}
async function submit(db,request,data){
 const title=clean(data.title,100),author=clean(data.author,16),body=clean(data.body,280)
 if(!targetOK(data.target)||!title||author===null||!body||/[\r\n\t]/.test(title+author))return reply({},400)
 const now=Math.floor(Date.now()/1000),receipt=crypto.randomUUID()
 const bucket=await hash(Math.floor(now/3600)+'/'+(request.headers.get('CF-Connecting-IP')||'local'))
 // batch runs in one transaction. The throttle trigger ignores excess inserts,
 // so only a matching receipt permits the comment without a race between concurrent requests.
 const results=await db.batch([
  db.prepare('DELETE FROM submissions WHERE created<=?').bind(now-3600),
  db.prepare('INSERT INTO submissions(receipt,bucket,created) VALUES(?,?,?)').bind(receipt,bucket,now),
  db.prepare('INSERT INTO comments(target,title,author,body,created) SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM submissions WHERE receipt=?)')
   .bind(data.target,title,author,body,now,receipt)
 ])
 return results[2].meta.changes===1?reply({status:'pending'},201):reply({},429)
}
export async function onRequest({env,request,params}){
 const db=env.COMMUNITY,action=params.action,url=new URL(request.url)
 if(!db)return reply({},503)
 try{
  if(action==='comments'&&request.method==='GET')return await list(db,url)
  if(!['visits','comments'].includes(action))return reply({},404)
  if(request.method!=='POST')return reply({},405)
  if(request.headers.get('origin')!==url.origin)return reply({},403)
  if(request.headers.get('content-type')?.split(';')[0].trim()!=='application/json')return reply({},415)
  const data=await read(request)
  if(!data||typeof data!=='object'||Array.isArray(data))return reply({},400)
  return action==='visits'?await visit(db,data.visitor):await submit(db,request,data)
 }catch{return reply({},503)}
}
