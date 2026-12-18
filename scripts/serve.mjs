import {previewCommunity} from './community-local.mjs'
import {review} from './review.mjs'
import {createServer} from 'node:http'
import {createReadStream,existsSync,statSync,realpathSync} from 'node:fs'
import {join,resolve,sep,extname} from 'node:path'
import {fileURLToPath} from 'node:url'

const root=realpathSync(fileURLToPath(new URL('../dist/',import.meta.url)))
const port=Number(process.env.PORT||4173)
const types={'.html':'text/html; charset=utf-8','.txt':'text/plain; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.gz':'application/gzip','.bin':'application/octet-stream'}
const local=previewCommunity()
const server=createServer(async(req,res)=>{
 const end=(status)=>{res.writeHead(status);res.end()}
 if(!['127.0.0.1:'+port,'localhost:'+port].includes(req.headers.host))return end(403)
 try{
  if(req.url.startsWith('/api/'))return await local.api(req,res)
  if(/^\/review(?:[/?]|$)/.test(req.url))return await review(req,res,local.query)
 }catch{return end(500)}
 if(!['HEAD','GET'].includes(req.method))return end(405)
 try{
  const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  let file=resolve(root,'.'+path)
  if(!file.startsWith(root+sep)&&file!==root)return end(403)
  if(!existsSync(file))return end(404)
  if(statSync(file).isDirectory()){
   if(!path.endsWith('/')){res.writeHead(308,{Location:encodeURI(path+'/')});res.end();return}
   file=join(file,'index.html')
  }
  if(!existsSync(file)||!realpathSync(file).startsWith(root+sep)||!statSync(file).isFile())return end(404)
  res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Length':statSync(file).size,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'})
  if(req.method==='HEAD')return res.end()
  createReadStream(file).on('error',()=>res.destroy()).pipe(res)
 }catch{end(400)}
})
server.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'/'))
