import {createScore} from './score.js'

// Coarse interpolation of data/river-grade.json, in scene metres. Follow
// the point of interest, so the overview camera itself doesn't create gusts.
function waterfront({x,z}){
 const bank=[2677,2759,2929,3002,2998,2996,2935,2867,2827,2811,2719,2629,2567,2510,2498]
 const u=Math.min(bank.length-1.001,Math.max(0,(x+3550)/500)),i=Math.floor(u)
 return Math.max(0,Math.min(1,1+(z-bank[i]-(u-i)*(bank[i+1]-bank[i]))/440))
}

export function setupMusic(env){
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio||!env||env.music)return env?.music
 const root=document.createElement('div')
 root.id='music'
 root.innerHTML=`<button class="glass" id="musicToggle" aria-label="背景音乐" aria-pressed="false" aria-controls="musicLevel" aria-expanded="false">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
 <path d="M9 17.5V5.8L20 3v12M9 9l11-2.8"/><g fill="currentColor" stroke="none"><ellipse cx="6.3" cy="17.8" rx="3.6" ry="2.8"/><ellipse cx="17.3" cy="15.3" rx="3.6" ry="2.8"/></g>
 <g class="muteStroke"><path stroke="var(--cream)" stroke-width="4.5" d="M3 3l18 18"/><path d="M3 3l18 18"/></g></svg></button>
 <label class="glass" id="musicLevel" data-avoid hidden>音量<input id="musicVolume" aria-label="背景音乐音量" type="range" min="0" max="100"><output for="musicVolume"></output></label>`
 document.getElementById('north').after(root)
 const button=root.querySelector('button'),level=root.querySelector('label'),slider=root.querySelector('input'),value=root.querySelector('output')
 const key='anqing.music.v1'
 let saved,ctx,score,interval,fade,enabled=true,away=false,request=0
 try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 // On by default. A visitor who switched it off stays in silence.
 if(saved?.on===false)enabled=false
 slider.value=Number.isFinite(saved?.volume)?saved.volume:48
 value.value=slider.value+'%'
 function remember(){
  try{localStorage.setItem(key,JSON.stringify({volume:+slider.value,on:enabled}))}catch{}
 }
 function paint(){
  button.title=(enabled?'关闭':'开启')+'背景音乐'
  button.setAttribute('aria-pressed',String(enabled))
 }
 paint()
 function show(open){
  level.hidden=!open
  button.setAttribute('aria-expanded',String(open))
 }
 function tick(){score.update(env.light.mode,waterfront(env.at))}
 function sync(){
  const id=++request
  clearInterval(interval);clearTimeout(fade)
  if(!ctx||!score)return
  if(document.hidden||away){ctx.suspend().catch(()=>{});return}
  if(!enabled){
   score.volume(0)
   fade=setTimeout(()=>ctx.suspend().catch(()=>{}),175)
   return
  }
  ctx.resume().then(()=>{
   settled()
   if(id!==request)return
   tick();score.volume(+slider.value/100)
   interval=setInterval(tick,110)
  }).catch(()=>{if(id===request)failed()})
 }
 function failed(){
  enabled=false;paint();button.title='音乐暂时无法播放，点击重试'
  if(ctx)ctx.suspend().catch(()=>{})
 }
 function prepare(){
  if(!ctx)ctx=new Audio()
  if(!score)score=createScore(ctx)
 }
 // Browsers allow sound only after a deliberate action. Keep listening until
 // playback really starts: a touch counts when the finger leaves the screen.
 const gestures=['pointerdown','pointerup','touchend','click','keydown']
 function wake(e){
  if(!enabled||root.contains(e.target)||navigator.userActivation&&!navigator.userActivation.isActive)return
  try{prepare();sync()}catch{failed()}
 }
 function settled(){
  if(ctx?.state!=='running')return
  for(const k of gestures)document.removeEventListener(k,wake,true)
 }
 function uncover(){
  document.querySelector('.drawer:not([hidden]) [data-close]')?.click()
  show(true)
 }
 function toggle(){
  uncover()
  try{
   prepare()
   enabled=!enabled
   paint();sync();remember()
  }catch{failed()}
 }
 slider.oninput=()=>{
  value.value=slider.value+'%'
  if(enabled){
   if(ctx?.state==='running')score.volume(+slider.value/100)
   else try{prepare();sync()}catch{failed()}
  }
  remember()
 }
 // Holding on a touch screen exposes the level without changing playback.
 let hold,held=false
 button.onpointerdown=e=>{
  held=false
  if(e.pointerType==='touch')hold=setTimeout(()=>{held=true;uncover()},420)
 }
 button.onpointercancel=button.onpointerup=()=>clearTimeout(hold)
 button.onclick=e=>{if(!held||!e.detail)toggle();held=false}
 function preview(){
  if(!document.body.classList.contains('hasPanel'))show(true)
 }
 root.onpointerenter=e=>{if(e.pointerType==='mouse')preview()}
 root.onpointerleave=e=>{if(e.pointerType==='mouse'&&!root.querySelector(':focus-visible'))show(false)}
 root.addEventListener('focusin',preview)
 root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget))show(false)})
 root.onkeydown=e=>{
  if(e.key==='ArrowLeft'&&e.target===button){e.stopPropagation();e.preventDefault();uncover();slider.focus()}
  if(e.key==='Escape'&&!level.hidden){e.stopPropagation();button.focus();show(false)}
  if(e.key===' '||e.key==='Enter')e.stopPropagation()
 }
 document.addEventListener('pointerdown',e=>{if(!level.hidden&&!root.contains(e.target))show(false)},true)
 for(const k of gestures)document.addEventListener(k,wake,true)
 document.addEventListener('visibilitychange',sync)
 addEventListener('pagehide',()=>{away=true;sync()})
 addEventListener('pageshow',()=>{away=false;sync()})
 return env.music={get state(){return {enabled,volume:+slider.value,context:ctx?.state||'idle',mode:score?.mode}}}
}
