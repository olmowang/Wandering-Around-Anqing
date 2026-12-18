// Cloudflare Access rotates the RS256 keys. Only trust the configured team,
// never a URL supplied by the token or by the request.
const encoder=new TextEncoder()
let cached
async function publicKey(issuer,kid){
 if(!cached||cached.issuer!==issuer||cached.expires<=Date.now()){
  const response=await fetch(issuer+'/cdn-cgi/access/certs',{redirect:'error',signal:AbortSignal.timeout(5000)})
  if(!response.ok)throw Error('Access keys unavailable')
  const {keys}=await response.json()
  const verified=new Map()
  for(const jwk of keys){
   if(jwk.kty!=='RSA'||!jwk.kid||jwk.alg&&jwk.alg!=='RS256'||jwk.use&&jwk.use!=='sig')continue
   const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify'])
   verified.set(jwk.kid,key)
  }
  if(!verified.size)throw Error('Missing Access keys')
  cached={issuer,keys:verified,expires:Date.now()+300000}
 }
 return cached.keys.get(kid)
}
function bytes(value){
 return Uint8Array.from(atob(value.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
}
const parse=value=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes(value)))
export async function isOwner(request,env){
 const {REVIEW_ISSUER:issuer,REVIEW_AUD:aud,REVIEW_OWNER_SHA256:owner,REVIEW_HOST:host}=env
 if(!host||new URL(request.url).origin!=='https://'+host||!aud||!owner||
    !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer))return false
 const token=request.headers.get('Cf-Access-Jwt-Assertion')
 if(!token||token.length>16384||!/^[-\w]+\.[-\w]+\.[-\w]+$/.test(token))return false
 try{
  const [header,payload,signature]=token.split('.')
  const {alg,kid,crit}=parse(header)
  if(alg!=='RS256'||typeof kid!=='string'||!kid||crit)return false
  const key=await publicKey(issuer,kid)
  if(!key||!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,bytes(signature),encoder.encode(header+'.'+payload)))return false
  const claims=parse(payload),now=Date.now()/1000
  if(claims.iss!==issuer||!Array.isArray(claims.aud)||!claims.aud.includes(aud)||
     claims.type!=='app'||!claims.sub||typeof claims.email!=='string'||
     !Number.isFinite(claims.exp)||claims.exp<=now||!Number.isFinite(claims.iat)||claims.iat>now+30||
     claims.nbf!==undefined&&(!Number.isFinite(claims.nbf)||claims.nbf>now+30))return false
  const digest=await crypto.subtle.digest('SHA-256',encoder.encode(claims.email.trim().toLowerCase()))
  return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')===owner
 }catch{return false}
}
