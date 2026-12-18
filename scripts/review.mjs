// Local operator UI. Never bundled into the static site or the Pages Function.
import {readFileSync} from 'node:fs'
import {randomBytes} from 'node:crypto'

const template=readFileSync(new URL('review.html',import.meta.url),'utf8')
const pageSize=12

export async function review(req,res,query,remote=false){
 const {host,origin}=req.headers
 const base='http://'+host
 const send=(status,data)=>{
  res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'})
  res.end(JSON.stringify(data))
 }
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Cross-Origin-Resource-Policy','same-origin')
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','DENY')
 res.setHeader('Referrer-Policy','no-referrer')
 if(!/^(?:127\.0\.0\.1|localhost)(:\d+)?$/.test(host)||origin!==undefined&&origin!==base)return send(403,{})
 const {pathname,searchParams}=new URL(req.url,base)
 if(req.method==='GET'&&(pathname==='/review'||pathname==='/review/')){
  const nonce=randomBytes(18).toString('base64')
  res.writeHead(200,{
   'Content-Type':'text/html; charset=utf-8',
   'Content-Security-Policy':"default-src 'none'; script-src 'nonce-"+nonce+"'; style-src 'nonce-"+nonce+"'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
  })
  return res.end(template.replaceAll('{{nonce}}',nonce).replace('{{mode}}',remote?'线上审核':'本地测试'))
 }
 // Reject navigations, simple cross-origin requests and CORS preflights.
 if(req.headers['x-review']!=='1')return send(403,{})
 try{
  if(req.method==='GET'&&pathname==='/review/list'){
   const status=searchParams.get('status'),before=Number(searchParams.get('before')??Number.MAX_SAFE_INTEGER)
   if(!['pending','approved'].includes(status)||!Number.isSafeInteger(before)||before<1)return send(400,{})
   const rows=await query('SELECT id,target,title,author,body,created FROM comments WHERE status=? AND id<? ORDER BY id DESC LIMIT ?',[status,before,pageSize+1])
   return send(200,{items:rows.slice(0,pageSize),more:rows.length>pageSize})
  }
  if(req.method!=='POST'||pathname!=='/review/decision')return send(404,{})
  if(origin!==base)return send(403,{})
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415,{})
  const chunks=[]
  let size=0
  for await(const chunk of req){
   size+=chunk.length
   if(size>512)return send(413,{})
   chunks.push(chunk)
  }
  let data
  try{data=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{return send(400,{})}
  const {id,from,to}=data??{}
  const allowed=from==='pending'&&['approved','rejected'].includes(to)||from==='approved'&&to==='rejected'
  if(!Number.isSafeInteger(id)||id<1||!allowed)return send(400,{})
  const rows=await query('UPDATE comments SET status=? WHERE id=? AND status=? RETURNING id',[to,id,from])
  return send(rows.length?200:409,{})
 }catch{return send(503,{})}
}
