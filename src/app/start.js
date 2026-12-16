const flags=new URLSearchParams(location.search)
const local=['localhost','127.0.0.1'].includes(location.hostname),qa=local&&flags.has('qa')
const stage=document.getElementById('stage'),loading=document.getElementById('loading')
const canvas=document.getElementById('city')
if(qa){for(const el of stage.children)if(el!==canvas)el.hidden=true}
const finish=()=>{loading.classList.add('finished');setTimeout(()=>loading.hidden=true,590)}
function fail(e){
 console.error(e)
 loading.hidden=true
 const msg=document.createElement('div');msg.id='error'
 msg.textContent='暂时无法载入地图。'
 const button=document.createElement('button');button.textContent='重新载入';button.onclick=()=>location.reload();msg.append(button)
 document.body.append(msg)
}
async function boot(){
 const context=local&&flags.has('flat')?null:canvas.getContext('webgl2',{antialias:qa&&flags.has('plain'),powerPreference:'high-performance',alpha:false})
 const scene=context?import('./main.js').then(m=>m.createScene(canvas,context)):Promise.resolve(null)
 if(qa){await scene;loading.hidden=true;return}
 const view=import('./ui.js')
 const [e,m]=await Promise.all([scene.catch(err=>{console.error(err);return null}),view])
 const ui=await m.setup(e)
 if(e)import('./music.js').then(({setupMusic})=>setupMusic(e)).catch(err=>console.warn('声音暂时不可用',err))
 if(local)window.guide=ui
 if(!e||ui.mode==='map'){finish();return}
 const started=performance.now()
 const home=!flags.has('view')&&!flags.has('place')&&!flags.has('map')&&!flags.has('walk')&&flags.get('tour')!=='air'
 const hero=e.marks.models.filter(o=>['zhenfeng','yingjiang','roadbridge','intake'].includes(o.d.id))
 function waitForCity(){
  const visible=home?hero.every(o=>o.need<0||o.level===o.need):e.marks.ready&&!e.marks.pending
  if((e.frame>2&&visible&&e.city.drawn>1)||performance.now()-started>3500)finish()
  else requestAnimationFrame(waitForCity)
 }
 waitForCity()
}
boot().catch(fail)
