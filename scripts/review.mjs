import {reviewResponse} from '../server/review.js'

// Test-only adapter. Its caller supplies the local SQLite database.
export async function review(req,res,query){
 const {host}=req.headers
 if(!/^(?:127\.0\.0\.1|localhost)(:\d+)?$/.test(host)){res.writeHead(403);res.end();return}
 const body=['GET','HEAD'].includes(req.method)?undefined:req
 const request=new Request('http://'+host+req.url,{method:req.method,headers:req.headers,body,duplex:'half'})
 const result=await reviewResponse(request,query,'/review')
 res.writeHead(result.status,Object.fromEntries(result.headers))
 res.end(Buffer.from(await result.arrayBuffer()))
}
