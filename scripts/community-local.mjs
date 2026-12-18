import {DatabaseSync} from 'node:sqlite'
import {readFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {onRequest} from '../functions/api/[action].js'

// The preview runs the Pages handler against SQLite, with no cloud connection.
export function localCommunity(file=':memory:'){
 const db=new DatabaseSync(file)
 db.exec(readFileSync(new URL('./community.sql',import.meta.url),'utf8'))
 const query=(sql,params=[])=>db.prepare(sql).all(...params)
 const COMMUNITY={
  prepare(sql){
   const statement=db.prepare(sql)
   let args=[]
   return {
    bind(...values){args=values;return this},
    first:()=>statement.get(...args),
    all:()=>({results:statement.all(...args)}),
    run:()=>({meta:statement.run(...args)})
   }
  },
  batch(statements){
   db.exec('BEGIN IMMEDIATE')
   try{
    const results=statements.map(statement=>statement.run())
    db.exec('COMMIT')
    return results
   }catch(err){db.exec('ROLLBACK');throw err}
  }
 }
 return {query,COMMUNITY,close:()=>db.close()}
}

export function previewCommunity(){
 const cache=new URL('../.cache/',import.meta.url)
 mkdirSync(cache,{recursive:true})
 const local=localCommunity(fileURLToPath(new URL('community.sqlite',cache)))
 async function api(req,res){
  const url=new URL(req.url,'http://'+req.headers.host)
  const body=['GET','HEAD'].includes(req.method)?undefined:req
  const request=new Request(url,{method:req.method,headers:req.headers,body,duplex:'half'})
  const response=await onRequest({request,env:local,params:{action:url.pathname.slice(5)}})
  res.writeHead(response.status,Object.fromEntries(response.headers))
  res.end(Buffer.from(await response.arrayBuffer()))
 }
 return {api,query:local.query}
}
