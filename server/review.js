import {reviewPage} from './review-page.js'

const headers={
 'Cache-Control':'private, no-store',
 'Cross-Origin-Resource-Policy':'same-origin',
 'X-Content-Type-Options':'nosniff',
 'X-Frame-Options':'DENY',
 'Referrer-Policy':'no-referrer',
 'X-Robots-Tag':'noindex, nofollow, noarchive'
}
export const reply=(status,data={})=>Response.json(data,{status,headers})
const pageSize=12

// Called after identity verification online, or with the local test DB only.
export async function reviewResponse(request,query,base){
 const url=new URL(request.url),origin=request.headers.get('origin')
 if(origin!==null&&origin!==url.origin)return reply(403)
 if(request.method==='GET'&&(url.pathname===base||url.pathname===base+'/')){
  const nonce=crypto.randomUUID().replaceAll('-','')
  const page=reviewPage.replaceAll('{{nonce}}',nonce).replace('{{base}}',base)
   .replace('{{mode}}',base==='/admin'?'线上审核':'本地测试')
  return new Response(page,{headers:{
   ...headers,'Content-Type':'text/html; charset=utf-8',
   'Content-Security-Policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
  }})
 }
 if(request.headers.get('x-review')!=='1')return reply(403)
 try{
  if(request.method==='GET'&&url.pathname===base+'/list'){
   const status=url.searchParams.get('status'),before=Number(url.searchParams.get('before')??Number.MAX_SAFE_INTEGER)
   if(!['pending','approved'].includes(status)||!Number.isSafeInteger(before)||before<1)return reply(400)
   const rows=await query('SELECT id,target,title,author,body,created FROM comments WHERE status=? AND id<? ORDER BY id DESC LIMIT ?',[status,before,pageSize+1])
   return reply(200,{items:rows.slice(0,pageSize),more:rows.length>pageSize})
  }
  if(request.method!=='POST'||url.pathname!==base+'/decision')return reply(404)
  if(origin!==url.origin)return reply(403)
  if(!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||''))return reply(415)
  if(!request.body)return reply(400)
  const reader=request.body.getReader(),bytes=new Uint8Array(512)
  let size=0
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   if(size+value.length>bytes.length){await reader.cancel();return reply(413)}
   bytes.set(value,size);size+=value.length
  }
  let data
  try{data=JSON.parse(new TextDecoder().decode(bytes.subarray(0,size)))}catch{return reply(400)}
  const {id,from,to}=data??{}
  const allowed=from==='pending'&&['approved','rejected'].includes(to)||from==='approved'&&to==='rejected'
  if(!Number.isSafeInteger(id)||id<1||!allowed)return reply(400)
  const rows=await query('UPDATE comments SET status=? WHERE id=? AND status=? RETURNING id',[to,id,from])
  return reply(rows.length?200:409)
 }catch{return reply(503)}
}
