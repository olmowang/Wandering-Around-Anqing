const el=id=>document.getElementById(id)
const hint='审核通过后公开，请勿留下联系方式。'
const date=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'short',day:'numeric',timeZone:'Asia/Shanghai'})
async function api(path,data){
 const settings=data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{}
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000)
 try{
  const res=await fetch('api/'+path,{...settings,cache:'no-store',signal:controller.signal})
  if(!res.ok)throw Error(String(res.status))
  return await res.json()
 }finally{clearTimeout(timeout)}
}
export async function countVisitors(refresh){
 let visitor=null
 try{
  const key='anqing.visitor'
  let id=localStorage.getItem(key)
  if(!id){id=crypto.randomUUID();localStorage.setItem(key,id)}
  visitor=id
 }catch{/* Storage blocked: read the total without counting a new visit. */}
 try{
  const {visitors}=await api('visits',{visitor})
  if(!Number.isSafeInteger(visitors))return
  const badge=el('visitors')
  badge.querySelector('b').textContent=visitors.toLocaleString('zh-CN')
  badge.hidden=false
  refresh()
 }catch{/* A static mirror can run without the optional API. */}
}

export function guestbook(){
 const panel=el('guestbook'),form=el('guestForm'),body=el('guestBody'),author=el('guestName')
 const send=form.querySelector('button'),status=el('guestStatus'),list=el('guestList'),more=el('guestMore')
 const drafts=new Map()
 let current=null
 function sync(){
  el('guestLength').textContent=body.value.length+' / 280'
  send.disabled=!body.value.trim()||!!current?.sending
  body.readOnly=author.readOnly=!!current?.sending
  status.textContent=current?.message||hint
  status.classList.toggle('issue',!!current?.error)
 }
 body.oninput=()=>{
  current.text=body.value
  current.message='';current.error=false;sync()
 }
 function showRow(row){
  const entry=document.createElement('article'),name=document.createElement('strong')
  const when=document.createElement('time'),text=document.createElement('p')
  name.textContent=row.author||'过路人'
  when.textContent=date.format(row.created*1000)
  text.textContent=row.body
  entry.append(name,when,text);list.append(entry)
 }
 async function load(thread,before){
  more.hidden=true
  if(!before)list.textContent='正在读留言…'
  try{
   const params=new URLSearchParams({target:thread.target})
   if(before)params.set('before',before)
   const {items,next}=await api('comments?'+params)
   if(thread!==current)return
   if(!before)list.textContent=items.length?'':'还没有公开留言。'
   items.forEach(showRow)
   if(next){more.textContent='更早的留言';more.hidden=false;more.onclick=()=>load(thread,next)}
  }catch{
   if(thread!==current)return
   if(!before)list.textContent='暂时无法读取留言。'
   more.textContent='重新读取';more.hidden=false;more.onclick=()=>load(thread,before)
  }
 }
 form.onsubmit=async event=>{
  event.preventDefault()
  if(send.disabled)return
  const thread=current
  thread.sending=true;thread.error=false;thread.message='正在提交…';sync()
  try{
   const result=await api('comments',{target:thread.target,title:thread.title,author:author.value.trim(),body:body.value.trim()})
   if(result.status!=='pending')throw Error()
   thread.text='';thread.message='留言已送达，审核通过后会在这里显示。'
   if(thread===current)body.value=''
  }catch(err){
   thread.error=true
   thread.message=err.message==='429'?'提交太频繁，请稍后再试。':'暂时无法确认提交，请稍后再试。'
  }finally{
   thread.sending=false
   if(thread===current)sync()
  }
 }
 return item=>{
  const target=item.kind+':'+(item.code??item.id)
  if(current&&(current.text||current.sending))drafts.set(current.target,current)
  const draft=drafts.get(target)
  drafts.delete(target)
  current=draft?.sending?draft:{target,title:item.title,text:draft?.text||''}
  el('guestTitle').textContent=item.title
  body.value=current.text
  sync();load(current)
  panel.querySelector('.scroll').scrollTop=0
  if(matchMedia('(pointer:fine)').matches)body.focus({preventScroll:true})
 }
}
