import {clamp} from './geo.js'
import {deg} from './scope.js'
// A link stores what is on screen, never an account or a device. Lengths are
// scene metres, angles are degrees. Missing or damaged values are ignored so
// an old link still opens the city.
const {sqrt,tan,atan,round}=Math
const num=(v,n=1)=>String(round(v*10**n)/10**n+0)
const row=(...list)=>list.join(',')
function numbers(text,count){
 const list=(text||'').split(',').map(v=>v.trim()===''?NaN:+v)
 return list.length===count&&list.every(Number.isFinite)?list:null
}
// A tall phone and a wide desktop cannot show the same rectangle. Split the
// difference between height and width, as the two authored home views do.
function adaptFov(fov,from,to){
 const k=clamp((from/to)**.24,.7,1.45)
 return clamp(2/deg*atan(tan(fov*deg*.5)*k),8,96)
}
export function writeView(s,ratio){
 return row(num(s.x),num(s.y),num(s.z),num(s.r),num((s.yaw/deg%360+360)%360,2),num(s.pitch/deg,2),num(s.fov,2),num(ratio,2))
}
export function readView(text,ratio){
 const v=numbers(text,8)
 if(!v)return null
 const [x,y,z,r,yaw,pitch,fov,from]=v
 if(Math.abs(x)>2e4||Math.abs(z)>2e4||y<-5||y>400||r<1||r>2600||pitch<-70||pitch>89||fov<5||fov>110||from<.2||from>6)return null
 return {x,y,z,r,yaw:yaw*deg,pitch:pitch*deg,fov:adaptFov(fov,from,ratio),offset:0,shift:0}
}
export function writeStep(w){return row(num(w.s),num(w.side,2),num(w.turn/deg),num(w.lift/deg))}
export function readStep(text){
 const v=numbers(text,4)
 if(!v)return null
 const [s,side,turn,lift]=v
 return {s:Math.max(0,s),side,turn:turn*deg,lift:clamp(lift,-53,69)*deg}
}
// Map links carry the distance seen across the screen, not a pixel scale.
export function writeFocus([x,z],scale,w,h){return row(num(x,0),num(z,0),num(sqrt(w*h)/scale,0))}
export function readFocus(text,w,h){
 const v=numbers(text,3)
 return v&&v[2]>0?[v[0],v[1],sqrt(w*h)/v[2]]:null
}
export function readTime(text){
 const v=numbers(text,1)
 return v?Math.max(0,v[0]):null
}
export function shareQuery(ui,w,h){
 const {env,mode,tour,selected,chart}=ui,rig=env?.rig,q=[]
 if(mode==='map')q.push(['map','1'],['focus',writeFocus(chart.focus,chart.scale,w,h)])
 else if(rig?.walker)q.push(['walk',rig.walker.path.id],['step',writeStep(rig.walker)])
 else if(tour?.air)q.push(['tour','air'],['t',num(tour.time)])
 else if(rig&&rig.target!=='home'){
  // An untouched landmark view is recomposed for the next screen.
  const id=rig.target?.id
  if(id&&selected?.id===id)q.push(['place',id])
  else q.push(['view',writeView(rig.goal,w/h)])
 }
 if(env)q.push(['time',env.light.mode],['water',env.river.high?'high':'low'])
 // Commas are legal in a query and keep the link short in chat apps.
 return '?'+q.map(([k,v])=>k+'='+encodeURIComponent(v).replaceAll('%2C',',')).join('&')
}
export async function copyText(text){
 try{await navigator.clipboard.writeText(text);return true}catch{}
 // Some in-app browsers expose only the older selection command.
 const back=document.activeElement,box=document.createElement('textarea')
 box.value=text;box.readOnly=true;box.style.cssText='position:fixed;top:0;left:0;opacity:0'
 document.body.append(box);box.select();box.setSelectionRange(0,text.length)
 let done=false
 try{done=document.execCommand('copy')}catch{}
 box.remove();back?.focus?.({preventScroll:true})
 return done
}
export async function shareLink(ui){
 const url=location.origin+location.pathname+shareQuery(ui,innerWidth,innerHeight)
 const wechat=/MicroMessenger/i.test(navigator.userAgent)
 // WeChat forwards the address of the page itself from its own menu.
 if(wechat)history.replaceState(null,'',url)
 else if(navigator.share&&matchMedia('(pointer:coarse)').matches){
  try{await navigator.share({title:document.title,url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 if(await copyText(url))ui.notice(wechat?'链接已复制。也可点右上角转发当前画面。':'链接已复制，打开就是现在的画面。',3200)
 else prompt('请手动复制链接',url)
}
