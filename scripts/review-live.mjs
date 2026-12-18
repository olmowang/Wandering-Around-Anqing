import {createServer} from 'node:http'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {review} from './review.mjs'

const run=promisify(execFile),database=process.env.COMMUNITY_D1_ID
if(!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(database||''))throw Error('请先设置线上库的 COMMUNITY_D1_ID')
const port=Number(process.env.PORT||4174),host='127.0.0.1:'+port
async function query(sql,params=[]){
 const args=['d1','query',database,'--sql',sql]
 if(params.length)args.push('--params',...params.map(String))
 const {stdout}=await run('cf',args,{timeout:20000})
 const [result]=JSON.parse(stdout)
 if(!result?.success||!Array.isArray(result.results))throw Error('D1 查询失败')
 return result.results
}
createServer(async(req,res)=>{
 if(req.headers.host!==host||!/^\/review(?:[/?]|$)/.test(req.url)){res.writeHead(404);res.end();return}
 try{await review(req,res,query,true)}
 catch{res.writeHead(502);res.end()}
}).listen(port,'127.0.0.1',()=>console.log('线上留言审核 http://'+host+'/review'))
