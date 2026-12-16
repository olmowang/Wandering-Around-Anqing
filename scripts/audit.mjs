// Public-content review. Never echo matched secrets, addresses, or identities.
import {spawnSync} from 'node:child_process'
import {readdirSync,readFileSync,existsSync,lstatSync} from 'node:fs'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {join,resolve} from 'node:path'
import {gunzipSync} from 'node:zlib'
import {TextDecoder} from 'node:util'
const root=fileURLToPath(new URL('..',import.meta.url))
const decode=new TextDecoder('utf-8',{fatal:true})
const inactive=new Set(['.git','node_modules','.build','dist','.pnpm-store','.cache'])
const detectors=[
 ['absolute home or temp path',/(?:^|[\s"'=:(])(?:file:\/{2}|\/(?:Users|home|root|Volumes|tmp|private\/(?:tmp|var)|var\/(?:folders|tmp))\/|[a-z]:[\\/]Users[\\/])/im],
 ['private reference',/\b(?:IMG|DSC)_?\d{3,7}\.(?:heic|jpg|png|jpeg)|\bcodex-clipboard-[a-f\d-]{10,}|\bappgprj_[a-f\d]{12,}/i],
 ['key block',/-----BEGIN [A-Z ]{0,30}PRIVATE KEY-----|openssh-key-v1\x00/i],
 ['access credential',/\b(?:gh[pousr]_[a-z\d]{24,}|github_pat_[a-z0-9_]{30,}|(?:sk|rk)-(?:proj-)?[a-z0-9_-]{20,}|(?:AKIA|ASIA)[A-Z0-9]{16}|xox[baprs]-[\w-]{12,}|AIza[\w-]{32,}|CFAT_[a-z0-9_-]{20,}|eyJ[\w-]{12,}\.[\w-]{16,}\.[\w-]{10,})/i],
 ['authorization',/\b(?:Bearer|Basic)\s+[a-z0-9+_.=-]{12,}|https?:\/\/[^\s/:?#<>]+:[^\s/@<>]{1,100}@/i],
 ['credential literal',/(?:api[_-]?key|client[_-]?secret|authorization|(?:api|access|refresh|auth|cloudflare|github)[_-]?token|password|passwd|secret|private[_-]?key)["']?\s*[:=]\s*["'][^\s"']{8,}["']|[?&](?:auth|token|access_token|key|password|x-amz-signature|sig)=(?!=)[^&\s"'<>]{6,}/i],
 ['email',/\b[a-z0-9._%+-]+@[a-z\d.-]+\.[a-z]{2,}\b/i],
 ['mobile or ID number',/(?<![a-z0-9_.])(?:\+?86[- ]?)?1[3-9]\d[- ]?\d{4}[- ]?\d{4}(?![a-z\d.])|(?<![\d.])[1-9]\d{5}(?:19|20)\d\d(?:0\d|1[012])(?:[012]\d|3[01])\d{3}[0-9Xx](?![\d.])/i],
 ['personal tag',/["'](?:phone|contact:phone|mobile|email|contact:email|gpslatitude|gpslongitude|user_email|addr:unit|credit_card|camera_serial_number)["']\s*:/i],
 ['embedded metadata',/Exif\x00\x00|\x3cx:xmpmeta\b|\bGPS(?:Latitude|Longitude)\b/]
]
const media=/\.(?:webp|png|jpe?g)$/i
// Link previews need one JPEG. Every other bitmap outside photos/ stays WebP.
const cover=/^(?:src\/)?assets\/cover\.jpg$/
const unsafeName=/(^|\/)(?:\.env(?:\.|$)|\.npmrc$|\.netrc$|id_(?:rsa|ed25519)|credentials|secrets?|private|raw|\.openai)(?:\/|\.|$)|\.(?:p12|pfx|pem|key|sqlite|heic|heif|mov|zip|rar|7z|gz|glb|bin|gltf|m4a|mp3|mp4|ogg|wav)$/i
export function concerns(name,data,output=false){
 const found=new Set()
 if(!output&&unsafeName.test(name))found.add('sensitive or generated file name')
 let bytes=data
 if(output&&data[0]===31&&data[1]===139)bytes=gunzipSync(data,{maxOutputLength:64*1024*1024})
 const isImage=media.test(name),binary=isImage||output&&name.endsWith('.bin')&&!name.endsWith('.json.bin')
 if(isImage){
  const webp=/\.webp$/i.test(name)
  const image=bytes.toString('latin1')
  if(webp&&(image.slice(0,4)!=='RIFF'||image.slice(8,12)!=='WEBP'||bytes.readUInt32LE(4)+8!==bytes.length))found.add('invalid WebP')
  if(/\b(?:EXIF|XMP |iTXt|tEXt|zTXt|eXIf|IPTC)|Photoshop 3\.0|http:\/\/ns\.adobe\.com\/xap|(?:EXIF|XMP )/.test(image))found.add('image metadata')
  if(!webp&&!cover.test(name)&&!/^photos\/[a-z0-9-]+\/[a-z0-9-]+\.(?:png|jpe?g)$/.test(name))found.add('photo outside photo directory')
 }
 if(name.startsWith('photos/')&&isImage&&bytes.length>300000)found.add('photo exceeds 300 KB')
 let text=''
 try{text=binary?bytes.toString('latin1'):decode.decode(bytes)}
 catch{found.add('not a text source')}
 if(!binary&&text.includes('\x00'))found.add('unexpected binary source')
 // In binary streams, inspect textual fields and embedded metadata.
 // Do not interpret short coincidental pixel/index bytes as email addresses.
 let strings=binary?(text.match(/[\x20-\x7e]{10,}/g)||[]).join('\n'):text
 if(binary&&bytes.toString('latin1',0,4)==='glTF'){
  const header=bytes.readUInt32LE(12),end=20+header
  if(bytes.readUInt32LE(8)!==bytes.length||bytes.readUInt32LE(end)+end+8!==bytes.length)found.add('invalid GLB')
  strings=bytes.toString('utf8',20,end)
  const doc=JSON.parse(strings)
  let cursor=0
  for(const view of doc.bufferViews){
   // Separate UV, normal and color attributes may be raw. They must still
   // refer to the correct contiguous, aligned part of the declared BIN chunk.
   const v=view.extensions?.EXT_meshopt_compression||view
   if(v.buffer!==0||(v.byteOffset||0)!==cursor||!Number.isSafeInteger(v.byteLength)||v.byteLength<=0)found.add('invalid GLB range')
   cursor+=Math.ceil(v.byteLength/4)*4
  }
  if(cursor!==bytes.length-end-8)found.add('unaccounted GLB bytes')
 }
 for(const [label,re] of detectors){
  const value=binary&&label==='email'?strings:text
  if(re.test(value)||re.test(name))found.add(label)
 }
 return [...found]
}
function git(...args){
 const r=spawnSync('git',args,{cwd:root,maxBuffer:128*1024*1024,env:{...process.env,GIT_NO_REPLACE_OBJECTS:'1'}})
 if(r.status!==0)throw Error('Cannot read Git '+args[0])
 return r.stdout
}
function history(scan){
 if(git('rev-parse','--is-shallow-repository').toString().trim()!=='false')throw Error('History is shallow')
 const records=git('cat-file','--batch-all-objects','--batch')
 // Use declared object lengths. Newlines, deletion and renames cannot hide a blob.
 let count=0,commits=0,tags=0,at=0
 while(at<records.length){
  const end=records.indexOf(10,at)
  if(end<0)throw Error('Invalid object header')
  const [oid,kind,n]=records.toString('ascii',at,end).split(' ')
  if(!/^[a-f0-9]{40,64}$/.test(oid)||!/^\d+$/.test(n))throw Error('Invalid Git header')
  const bytes=records.subarray(end+1,end+1+Number(n))
  at=end+1+Number(n)
  if(records[at++]!==10)throw Error('Truncated object')
  if(kind==='commit'||kind==='tag'){
   if(kind==='tag')tags++;else commits++
   const s=bytes.toString().replace(/^(author|committer|tagger) Anqing Project Contributors <contributors@anqing\.invalid> /gm,'$1 project ')
    // Public no-reply address in the trailer that Claude Code adds to a commit.
    .replace(/^(Co-Authored-By: Claude[\w .]*) <noreply@anthropic\.com>$/gm,'$1')
   scan(kind+' '+oid.slice(0,10),Buffer.from(s))
  }else if(kind==='blob'){
   count++
   const type=bytes.toString('ascii',0,4)==='RIFF'?'.webp':bytes[0]===255&&bytes[1]===216?'.jpg':bytes[0]===137&&bytes[1]===80?'.png':''
   scan('photos/git/'+oid.slice(0,12)+type,bytes,false,true)
  }else if(kind==='tree'){
   for(let i=0;i<bytes.length;){
    const zero=bytes.indexOf(0,i)
    if(zero<0)throw Error('Invalid tree')
    const item=bytes.toString('utf8',i,zero)
    if(!/^(?:100644|100755|40000) /.test(item))throw Error('Symlink or submodule in Git')
    scan('git-tree',Buffer.from(item))
    i=zero+1+oid.length/2
   }
  }else throw Error('Unrecognized Git object')
 }
 console.log('Git history', {commits,tags,blobs:count})
}
export function audit({full=false}={}){
 const errors=[]
 let files=0,images=0,size=0,built=0
 const scan=(f,b,output=false,fromGit=false)=>{
  const issues=concerns(f,b,output).filter(v=>!fromGit||v!=='photo exceeds 300 KB')
  if(issues.length)errors.push([f,issues])
 }
 function walk(base,prefix,output){
  for(const name of readdirSync(join(base,prefix)).sort()){
   if(!output&&!prefix&&inactive.has(name))continue
   const f=prefix+name,p=join(base,f),s=lstatSync(p)
   if(s.isDirectory()){walk(base,f+'/',output);continue}
   if(!s.isFile())throw Error('Unsupported link or special file')
   if(output)built++
   else{files++;size+=s.size;if(media.test(f))images++}
   scan(f,readFileSync(p),output)
  }
 }
 walk(root,'',false)
 if(existsSync(join(root,'dist')))walk(join(root,'dist'),'',true)
 if(full)history(scan)
 console.log('Public review', {files,images,sourceBytes:size,renderFiles:built,flags:errors.length})
 if(errors.length){
  for(const [file,kinds] of errors.slice(0,20))console.error(file,kinds.join(', '))
  throw Error('Review required before publishing')
 }
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)audit({full:process.argv.includes('--history')})
