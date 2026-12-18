import {isOwner} from '../../server/access.js'
import {reply,reviewResponse} from '../../server/review.js'

export async function onRequest({request,env}){
 if(!await isOwner(request,env))return reply(403)
 if(!env.COMMUNITY)return reply(503)
 const query=async(sql,params)=>{
  const result=await env.COMMUNITY.prepare(sql).bind(...params).all()
  return result.results
 }
 return reviewResponse(request,query,'/admin')
}
