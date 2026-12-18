import {clamp} from './geo.js'
const {hypot,min,max,abs}=Math
const el=id=>document.getElementById(id)
export function bindControls(guide){
 const rig=guide.env?.rig,chart=guide.chart
 const held=new Set()
 const point=new Map()
 let dragged=false,kind='',multitouch=false,last=performance.now(),previousTap=null
 let pinch=null,twinFrame=0
 function pair(){
  const [p,q]=Array.from(point.values())
  return {x:(p.x+q.x)/2,y:(p.y+q.y)/2,r:hypot(p.x-q.x,p.y-q.y)}
 }
 // iOS sends successive pointer moves for the two fingers. Read their common
 // centre once per frame so a symmetric pinch does not also pan the scene.
 function pairedMove(){
  twinFrame=0
  if(!pinch||point.size!==2)return
  const s=pair(),dx=s.x-pinch.x,dy=s.y-pinch.y,m=hypot(dx,dy)
  const spread=abs(s.r-pinch.r)
  if(!pinch.kind&&max(spread,m)<3.2)return
  const kind=pinch.kind||(spread>m*1.11?'zoom':'pan')
  if(kind==='pan'){
   if(chartOn())chart.pan(dx,dy)
   else rig.pan(dx,dy)
  }else if(pinch.r>8&&s.r>8){
   if(chartOn())chart.zoom(pinch.r/s.r,s.x,s.y)
   else rig.zoom(pinch.r/s.r)
  }
  pinch={...s,kind}
 }
 const chartOn=()=>guide.mode==='map'
 const walk=()=>guide.mode==='walk'
 function delegates(canvas){
  canvas.addEventListener('contextmenu',e=>e.preventDefault())
  canvas.addEventListener('pointerdown',e=>{
   if(!e.isPrimary&&point.size===0)return
   if(e.pointerType==='mouse'&&e.button!==0&&e.button!==1&&e.button!==2)return
   if(guide.menu||guide.panel){guide.closePanels();return}
   if(point.size===0){dragged=false;multitouch=false;kind=(e.button===2||e.ctrlKey||e.shiftKey||e.button===1)?'pan':'spin'}
   if(point.size>1)return
   const {clientX:x,clientY:y}=e
   point.set(e.pointerId,{x,y,X:x,Y:y,start:performance.now(),right:e.button===2||e.ctrlKey})
   if(point.size>1){dragged=multitouch=true;pinch=pair();previousTap=null}
   canvas.setPointerCapture(e.pointerId)
   canvas.focus({preventScroll:true})
  })
  canvas.addEventListener('pointermove',e=>{
   const a=point.get(e.pointerId)
   if(!a)return
   const {clientX:x,clientY:y}=e
   if(!dragged&&hypot(x-a.X,y-a.Y)<(e.pointerType==='touch'?6:3.5))return
   dragged=true
   guide.freeMotion()
   const dx=x-a.x,dy=y-a.y
   if(point.size===2){
    if(!twinFrame)twinFrame=requestAnimationFrame(pairedMove)
   }else if(!multitouch){
    if(chartOn())chart.pan(dx,dy)
    else if(kind==='pan')rig.pan(dx,dy)
    else rig.orbit(dx,dy)
   }
   a.x=x;a.y=y
  })
  function release(e,ok){
   const p=point.get(e.pointerId)
   if(!p)return
   if(pinch){if(twinFrame)cancelAnimationFrame(twinFrame);pairedMove();pinch=null}
   point.delete(e.pointerId)
   if(ok&&!multitouch&&!dragged&&(p.right||e.pointerType==='touch'&&performance.now()-p.start>=500)){
    previousTap=null
    guide.tap(p.X,p.Y,true)
   }else if(ok&&!multitouch&&!dragged&&e.button===0&&kind==='spin'){
    const t=performance.now(),x=e.clientX,y=e.clientY
    if(previousTap&&t-previousTap.t<330&&hypot(previousTap.x-x,previousTap.y-y)<11){
     if(chartOn())chart.zoom(.57,x,y)
     else if(!walk())rig.zoom(.56)
     previousTap=null
    }else{
     guide.tap(x,y);previousTap={x,y,t}
    }
   }
   if(!point.size)multitouch=false
  }
  canvas.addEventListener('pointerup',e=>release(e,true))
  for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>release(e,false))
  canvas.addEventListener('wheel',e=>{
   e.preventDefault()
   if(guide.menu||guide.panel)return
   guide.freeMotion()
   const factor=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1
   const f=Math.exp(clamp(e.deltaY*factor*(e.ctrlKey?.008:.00178),-.413,.413))
   if(chartOn())chart.zoom(f,e.clientX,e.clientY);else rig.zoom(f)
  },{passive:false})
 }
 delegates(el('chart'))
 if(guide.env)delegates(el('city'))
 function syncWalk(){
  if(!walk())return
  rig.hold(Number(held.has('w'))-Number(held.has('s')),Number(held.has('d'))-Number(held.has('a')))
 }
 const reset=()=>{held.clear();point.clear();pinch=null;previousTap=null;if(twinFrame)cancelAnimationFrame(twinFrame);twinFrame=0;rig?.hold(0,0)}
 addEventListener('blur',reset)
 document.addEventListener('visibilitychange',reset)
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
  const k=e.key.toLowerCase()
  if(k==='escape'){e.preventDefault();guide.escape();return}
  if(e.target.matches('input[type=search],input[type=text],textarea,select,[contenteditable=true]'))return
  if(e.target.matches('input[type=range]')&&k.startsWith('arrow'))return
  if(e.target.matches('button,a')&&(k==='enter'||k===' '&&e.target.matches(':focus-visible')&&!guide.tour&&!walk()))return
  if(e.repeat&&!['+','=','-','_'].includes(k))return
  if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown'].includes(k)){
   e.preventDefault()
   if(guide.panel||guide.menu)return
   guide.freeMotion()
   held.add(k);syncWalk();return
  }
  const actions={
   '/':()=>el('searchBtn').click(),'?':()=>el('help').click(),h:guide.home,
   '+':()=>guide.zoom(.739),'=':()=>guide.zoom(.739),'-':()=>guide.zoom(1.352),'_':()=>guide.zoom(1.352),
   u:()=>guide.bare(!guide.clear),
   f:()=>el('air').click(),m:()=>el('mapBtn').click(),n:()=>el('north').click(),l:()=>el('toggleLabels').click(),
   r:()=>guide.env&&!chartOn()&&guide.setWater(!guide.env.river.high),
   '1':()=>guide.setTime('sun'),'2':()=>guide.setTime('dusk'),'3':()=>guide.setTime('night'),
   ' ':()=>guide.playPause()
  }
  const fn=actions[k]
  if(fn){e.preventDefault();fn()}
 })
 addEventListener('keyup',e=>{held.delete(e.key.toLowerCase());syncWalk()})
 function keyboard(t){
  const dt=clamp((t-last)/1000,0,.076);last=t
  if(!held.size||guide.panel||guide.menu)return
  const dx=Number(held.has('a'))-Number(held.has('d')),dy=Number(held.has('w'))-Number(held.has('s'))
  const yaw=Number(held.has('arrowright'))-Number(held.has('arrowleft')),pitch=Number(held.has('arrowup'))-Number(held.has('arrowdown'))
  if(chartOn()){
   chart.pan((dx-yaw)*444*dt,(dy+pitch)*444*dt)
   return
  }
  if(yaw||pitch)rig.orbit(yaw*dt*(walk()?-234:223),pitch*dt*191)
  if(!walk()&&(dx||dy)){
   const unit=clamp(rig.state.r*.622,5.1,729)*dt
   rig.pan(dx*unit,dy*unit,true)
  }
 }
 function chartKeys(t){if(chartOn()&&held.size)keyboard(t);if(chartOn())requestAnimationFrame(chartKeys)}
 guide.onChart=()=>requestAnimationFrame(chartKeys)
 guide.resetHands=reset
 return keyboard
}
