// Rendered only by the authenticated handler or the local test server.
export const reviewPage=String.raw`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#e7ede9">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>留言审核 · 安庆江城漫游</title>
<style nonce="{{nonce}}">
*{box-sizing:border-box}
[hidden]{display:none!important}
:root{--tint:#1f5a50;--paper:#fffef9;--muted:#516b65;--rule:#203f381c;--serif:"Songti SC",STSong,"Noto Serif CJK SC",serif}
body{background:#e7ede9;color:#1b3936;font:16px/1.6 "PingFang SC","Microsoft YaHei",sans-serif;margin:0;-webkit-text-size-adjust:100%}
main{max-width:712px;margin:auto;padding:max(22px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(32px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))}
header,nav,footer,article div{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
footer{justify-content:space-between}
header{margin:0 3px 12px;gap:12px}
header b{background:#a7442b;color:var(--paper);font:600 16px/1.04 var(--serif);padding:5px 6px;border-radius:7px;text-align:center}
header small{font-size:12px;letter-spacing:.08em}
h1,h2,p{margin:0}
h1,h2{font-family:var(--serif);letter-spacing:.04em}
h1{font-size:25px;line-height:1.25}
h2{font-size:19px}
nav{position:sticky;top:0;z-index:1;padding:9px 0;background:#e7ede9f5}
button,a{display:inline-flex;align-items:center;justify-content:center;font:inherit;font-size:14px;line-height:1.4;color:var(--tint);border:0;border-radius:11px;min-height:44px;min-width:44px;padding:8px 16px;background:var(--paper);cursor:pointer;text-decoration:none;touch-action:manipulation}
a:focus-visible,button:focus-visible{outline:3px solid #317868;outline-offset:2px}
button:disabled{opacity:.5;cursor:default}
button[aria-pressed=true],.approve{color:#fffdf6;background:var(--tint)}
#refresh,#logout,article div{margin-left:auto}
#logout{background:transparent;padding:8px}
.reject{color:#983d28;background:#f7ebe3}
article{background:var(--paper);border-radius:17px;box-shadow:0 3px 15px #172e3b0d;padding:17px 20px;margin-bottom:14px;overflow-wrap:anywhere}
article p{white-space:pre-wrap;line-height:1.75;margin:12px 0 16px;unicode-bidi:plaintext}
article footer{padding-top:13px;border-top:1px solid var(--rule)}
article small{unicode-bidi:plaintext}
small,#status,footer{font-size:13px;color:var(--muted)}
#status{margin:3px 3px 15px}
#pages{margin-top:20px}
@media(max-width:510px){
 article{padding:14px 16px}
 article div{width:100%;gap:12px}
 article button{flex:1;font-size:15px}
 button{padding:8px 12px}
}
@media(max-width:340px){header{gap:7px}h1{font-size:22px}nav{gap:5px}button{padding:8px 10px}}
</style>
</head>
<body>
<main>
 <header><b aria-hidden="true">安<br>庆</b><div><h1>江城留言审核</h1><small>安庆江城漫游 · {{mode}}</small></div><a id="logout" href="/cdn-cgi/access/logout" hidden>退出登录</a></header>
 <nav aria-label="留言状态">
  <button id="pending" aria-pressed="true">待审核</button>
  <button id="approved" aria-pressed="false">已通过</button>
  <button id="refresh">刷新</button>
 </nav>
 <p id="status" role="status">正在读取留言…</p>
 <a id="login" hidden>重新登录</a>
 <section id="list" aria-label="留言"></section>
 <footer id="pages" hidden><button id="prev">上一页</button><span id="page"></span><button id="next">下一页</button></footer>
</main>
<script nonce="{{nonce}}">
const base='{{base}}',online=base==='/admin'
const $=id=>document.getElementById(id)
$('logout').hidden=!online
$('login').href=base
const cursors=[null]
let state='pending',busy=false
const date=new Intl.DateTimeFormat('zh-CN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Shanghai'})
function add(parent,tag,text){
 const el=document.createElement(tag)
 el.textContent=text
 parent.append(el)
 return el
}
function item(row){
 const card=add($('list'),'article','')
 add(card,'h2',row.title)
 add(card,'small',row.target+' · #'+row.id)
 add(card,'p',row.body)
 const foot=add(card,'footer','')
 add(foot,'small',(row.author||'匿名')+' · '+date.format(row.created*1000))
 const actions=add(foot,'div','')
 function action(label,to){
  const b=add(actions,'button',label)
  b.className=to==='approved'?'approve':'reject'
  b.onclick=()=>{
   if(to==='rejected'&&!confirm('确定'+label+'这条留言吗？'))return
   load({id:row.id,from:state,to})
  }
 }
 if(state==='pending')action('通过','approved')
 action(state==='pending'?'驳回':'撤下','rejected')
}
async function request(path,data){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000)
 try{
  const r=await fetch(base+'/'+path,{
   headers:{'X-Review':'1','Content-Type':'application/json'},
   method:data?'POST':'GET',body:JSON.stringify(data),redirect:'manual',
   credentials:'same-origin',cache:'no-store',signal:controller.signal
  })
  if(online&&(r.type==='opaqueredirect'||[401,403].includes(r.status)||r.headers.get('content-type')?.includes('text/html')))throw Error('login')
  if(!r.ok)throw Error(r.status===409?'conflict':'unavailable')
  return await r.json()
 }finally{clearTimeout(timer)}
}
async function load(decision){
 if(busy)return
 busy=true
 $('login').hidden=true
 $('status').textContent=decision?'正在处理…':'正在读取留言…'
 for(const el of document.querySelectorAll('nav,#list,#pages'))el.inert=true
 if(!decision){
  $('list').replaceChildren()
  window.scrollTo(0,0)
 }
 try{
  if(decision)await request('decision',decision)
  while(true){
   const before=cursors.at(-1)
   const {items,more}=await request('list?status='+state+(before?'&before='+before:''))
   if(!items.length&&before){cursors.pop();continue}
   $('status').textContent=state==='approved'?'撤下后，访客将无法再看到这条留言。':'通过后，留言会在对应地点公开显示。'
   if(!items.length)$('status').textContent=state==='approved'?'还没有公开留言。':'没有待审核的留言。'
   $('list').replaceChildren()
   items.forEach(item)
   $('pages').hidden=!items.length
   $('prev').disabled=!before
   $('next').disabled=!more
   $('next').onclick=()=>{cursors.push(items.at(-1).id);load()}
   $('page').textContent='第 '+cursors.length+' 页'
   break
  }
 }catch(err){
  $('list').replaceChildren()
  $('pages').hidden=true
  $('login').hidden=!online||err.message==='conflict'
  $('status').textContent=err.message==='login'?'登录已过期或无权访问，请重新登录后核对。':err.message==='conflict'?'这条留言已经处理过，请刷新。':decision?'操作未能确认，请刷新后核对。':'暂时无法读取留言，请刷新重试。'
 }finally{
  for(const el of document.querySelectorAll('nav,#list,#pages'))el.inert=false
  busy=false
 }
}
for(const key of ['pending','approved'])$(key).onclick=()=>{
 $(state).setAttribute('aria-pressed','false')
 state=key
 $(state).setAttribute('aria-pressed','true')
 cursors.length=1
 load()
}
$('prev').onclick=()=>{cursors.pop();load()}
$('refresh').onclick=()=>{cursors.length=1;load()}
window.addEventListener('pagehide',()=>{$('list').replaceChildren()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
load()
</script>
</body>
</html>`
