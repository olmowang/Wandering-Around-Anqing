import {streetViews} from './street-views.js'
import {guestbook,countVisitors} from './guestbook.js'
import {airPose,airDuration,airTitle} from './aerial.js'
import {json,binary} from './io.js'
import {clamp} from './geo.js'
import {Scope,deg} from './scope.js'
import {Footway} from './paths.js'
import {catalogue,walking,tourOrder,prettyDistance} from './guide.js'
import {roadBook,describeRoad,describeUnit} from './info.js'
import {makeChart} from './chart.js'
import {makeRig} from './camera.js'
import {annotations} from './labels.js'
import {bindControls} from './controls.js'
import {symbols,icon,escapeText as esc} from './icons.js'
import {shareLink,copyText,readStep,readFocus,readTime} from './share.js'
const $=id=>document.getElementById(id)
const all=q=>[...document.querySelectorAll(q)]
const hidden=(id,b)=>$(id).hidden=!!b
const expanded=(id,yes)=>$(id).setAttribute('aria-expanded',String(!!yes))
const pressed=(id,yes)=>$(id).setAttribute('aria-pressed',String(!!yes))
const svg=(name,label='')=>'<i>'+icon(name)+'</i>'+label
const {min,max,hypot,round,abs}=Math
const timeNames={sun:'晴天',dusk:'黄昏',night:'夜景'}
const simple=s=>s.toLowerCase().replace(/[\s·—、,，.。-]+/g,'').replaceAll('倒爬狮','倒扒狮').replaceAll('倒趴狮','倒扒狮').replaceAll('清洁堂','清节堂').replaceAll('振丰塔','振风塔').replaceAll('振峰塔','振风塔')
const small=()=>innerWidth<=750
const arrow=icon('right'),closeBtn=(cls='')=>'<button class="iconBtn '+cls+'" aria-label="关闭" data-cmd="exit">'+icon('close')+'</button>'
export async function setup(env){
 symbols()
 const [town,records,streets,lines,data,query]=await Promise.all([json('data/oldtown.json'),env?.marks.data||json('data/landmarks.json'),env?.roads||json('data/roads.json'),json('data/paths.json'),env&&binary('data/clearance.bin'),env&&import('./hit.js')])
 const scope=new Scope(town,data),places=catalogue(records),byID=new Map(places.map(p=>[p.id,p])),paths=lines.map(row=>new Footway(row))
 const views=streetViews(paths)
 const book=roadBook(streets,scope),chart=makeChart($('chart'),scope,streets,book)
 const rig=env?env.rig=makeRig(env,scope):null
 const hits=env?query.selection(env,scope,book):null
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const ui={env,scope,places,paths,book,chart,mode:'scene',selected:null,menu:null,panel:null,names:true,tour:null,clear:false,
  visit,walk,tap,commentPlace,home,zoom,freeMotion,playPause,escape,closePanels,setTime,setWater,mapMode,open,bare,road,selectUnit,notice}
 const labels=annotations(ui)
 ui.labels=labels
 if(env&&window.viewer===env)ui.inspectAt=hits.cast
 const root=document.body,result=$('resultList'),search=$('query'),note=$('note'),bar=$('playback')
 let cache=null,after=0,copied=0,group='全部',token=0,clock=0,previous=0,activeTour=0,scaleMark='',memory=null,walkingButton=null
 const goMode=m=>{ui.mode=m;root.dataset.mode=m}
 const set=(id,action)=>$(id).addEventListener('click',action)
 goMode('scene')
 const kbd=bindControls(ui)
 const showThread=guestbook()
 countVisitors(labels.refresh)
 const flags=new URLSearchParams(location.search)
 function notice(msg,msec=2750){
  clearTimeout(after)
  const el=$('status')
  el.textContent=msg;el.hidden=false;labels.refresh()
  after=setTimeout(()=>{el.hidden=true;labels.refresh()},msec)
 }
 function update(){
  expanded('places',ui.panel==='places');expanded('searchBtn',ui.panel==='search')
  expanded('walk',ui.panel==='walk');expanded('help',ui.panel==='manual')
  expanded('sceneBtn',ui.menu==='scene');expanded('moreBtn',ui.menu==='more');expanded('joinBtn',ui.panel==='join')
  pressed('toggleLabels',ui.names)
  $('walk').classList.toggle('active',ui.mode==='walk'||ui.panel==='walk')
  $('places').classList.toggle('active',ui.panel==='places')
  const airborne=!!ui.tour?.air
  $('tour').classList.toggle('active',!!ui.tour&&!airborne)
  $('air').classList.toggle('active',airborne)
  pressed('tour',ui.tour&&!airborne);pressed('air',airborne)
  const flat=ui.mode==='map'
  if($('mapBtn').dataset.flat!==String(flat)){
   $('mapBtn').dataset.flat=String(flat)
   $('mapBtn').innerHTML=svg(flat?'city':'map')+'<span>'+(flat?'返回三维':'路网')+'</span><kbd>M</kbd>'
  }
  hidden('mapTitle',!flat);hidden('mapScale',!flat)
  hidden('directory',!['places','search','walk'].includes(ui.panel))
  hidden('guestbook',ui.panel!=='guestbook')
  hidden('manual',ui.panel!=='manual');hidden('join',ui.panel!=='join')
  hidden('options',ui.menu!=='scene');hidden('more',ui.menu!=='more')
  root.classList.toggle('hasPanel',!!ui.panel)
  root.classList.toggle('hasMenu',!!ui.menu)
  root.classList.toggle('hasNote',!!ui.selected)
  root.classList.toggle('hasPlayback',!bar.hidden)
  root.classList.toggle('touring',!!ui.tour)
  labels.refresh()
 }
 function closePanels(){
  if(ui.panel||ui.menu){
   // Return keyboard focus to the control that opened a closing menu.
   const key=ui.menu==='more'?'moreBtn':'sceneBtn'
   if(ui.menu&&$(ui.menu==='more'?'more':'options').contains(document.activeElement))$(key).focus({preventScroll:true})
   const leavingGuestbook=ui.panel==='guestbook'
   if(leavingGuestbook&&!ui.selected){hits?.clear();chart.select(null)}
   ui.panel=null;ui.menu=null
   if(document.activeElement===search)search.blur()
   update()
   if(leavingGuestbook){
    const opener=ui.selected&&note.querySelector('[data-cmd=comments]')
    ;(opener||$(ui.mode==='map'?'chart':'city')).focus({preventScroll:true})
   }
  }
 }
 function open(key){
  bare(false)
  const was=ui.panel===key
  if(ui.menu||ui.panel)closePanels()
  if(was)return
  ui.resetHands()
  if(ui.tour){ui.tour.run=false;syncBar()}
  if(rig?.walker){rig.follow(false);syncBar()}
  ui.panel=key
  hidden('status',true)
  if(key==='manual'||key==='join'||key==='guestbook'){update();return}
  search.value='';group='全部'
  const isWalk=key==='walk'
  $('drawerTitle').textContent=isWalk?'步行路线':key==='search'?'搜索安庆':'老城地标'
  search.parentElement.hidden=isWalk
  $('groups').hidden=isWalk
  if(isWalk)showPaths()
  else renderItems()
  update()
  result.scrollTop=0
  if(key==='search')search.focus({preventScroll:true})
 }
 function pathButtons(items){
  return items.map(p=>'<button class="result" data-walk="'+p.id+'"><img alt="" width="73" height="54" loading="lazy" src="assets/path-'+esc(p.cover||p.id)+'.webp"><span><strong>'+esc(p.title)+'</strong><small class="walkTip">'+prettyDistance(p.length)+' · '+esc(p.hint)+'</small></span>'+arrow+'</button>').join('')
 }
 function showPaths(){result.innerHTML=pathButtons(paths)}
 function renderItems(){
  const term=simple(search.value)
  const sections=['全部','古迹','街巷','江岸','道路']
  $('groups').innerHTML=sections.map(g=>'<button data-group="'+g+'" aria-pressed="'+(g===group)+'">'+g+'</button>').join('')
  const rows=places.filter(p=>(group==='全部'||group===p.group)&&simple(p.find).includes(term))
  const roads=group==='全部'||group==='道路'?book.roads.filter(r=>simple(r.find).includes(term)):[]
  if(term){
   const rank=p=>p.title===term?0:p.title.startsWith(term)?1:p.title.includes(term)?2:3
   rows.sort((a,b)=>rank(a)-rank(b));roads.sort((a,b)=>rank(a)-rank(b))
  }
  const first=rows.map(m=>'<button class="result" data-visit="'+m.id+'"><img loading="lazy" alt="" src="assets/'+m.id+'.webp" width="73" height="54"><span><strong>'+esc(m.title)+'</strong><small>'+esc(m.area)+(m.distant?' · 远眺':m.approx?' · 大致位置':'')+'</small></span>'+arrow+'</button>').join('')
  const list=roads.map(r=>'<button class="result" data-road="'+r.id+'">'+svg('road')+'<span><strong>'+esc(r.title)+'</strong><small>'+esc(describeRoad(r.row).story)+'</small></span>'+arrow+'</button>').join('')
  const walking=env&&term&&(group==='全部'||group==='街巷')
  const routes=walking?pathButtons(paths.filter(p=>simple(p.title+' '+(p.aliases||'')).includes(term))):''
  const angles=walking?views.map((v,i)=>simple(v.title+' '+v.terms).includes(term)?
   '<button class="result" data-angle="'+i+'">'+svg('walk')+'<span><strong>'+esc(v.title)+'</strong><small>街景视角</small></span>'+arrow+'</button>':'').join(''):''
  result.innerHTML=first+(list&&first?'<h3>道路</h3>':'')+list+(routes?'<h3>步行路线</h3>'+routes:'')+angles
  if(!first&&!list&&!routes&&!angles)result.innerHTML='<p class="empty">没有找到匹配项<br>试试“振风塔”“老水塔”或“人民路”</p>'
  result.scrollTop=0
 }
 search.addEventListener('input',()=>{group='全部';renderItems()})
 search.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Enter'){e.preventDefault();result.querySelector('button')?.click()}
  else if(e.key==='ArrowDown'){e.preventDefault();result.querySelector('button')?.focus()}
 })
 $('groups').addEventListener('click',e=>{const b=e.target.closest('button');if(b){group=b.dataset.group;renderItems()}})
 result.addEventListener('keydown',e=>{
  const b=e.target.closest('button')
  if(!b||!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault();e.stopPropagation()
  const rows=[...result.querySelectorAll('button')],next=rows[rows.indexOf(b)+(e.key==='ArrowUp'?-1:1)]
  if(next)next.focus()
  else if(e.key==='ArrowUp'&&ui.panel!=='walk')search.focus()
 })
 result.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return
  const d=b.dataset
  if(d.angle!=null){
   const v=views[+d.angle]
   if(v)walk(v.id,v.s,undefined,v.step)
  }else if(d.walk)walk(d.walk)
  else if(d.visit)visit(byID.get(d.visit))
  else if(d.road!=null){const rec=book.roads.find(q=>q.id===+d.road);if(rec)road(rec.id,rec,true)}
 })
 function clearInfo(silent=false){
  if(!silent&&ui.mode==='scene'&&ui.selected?.kind==='place')rig?.center()
  token++;hits?.clear();ui.selected=null;note.hidden=true
  chart.select(null)
  if(!silent)update()
 }
 function showInfo(item,add=[]){
  token++;ui.selected=item
  const mark=item.kind==='place',building=item.kind==='building'
  hits?.mark(building?item.id:null);chart.select(item)
  const kindIcon=mark?'pin':building?'building':'road'
  const title=esc(item.title),area=esc(item.area),more=esc(item.more||item.detail)
  let markup='<div class="noteTop"><div><div class="sub">'+svg(kindIcon)+area+'</div><h2>'+title+'</h2></div><button data-cmd="comments" aria-controls="guestbook" title="查看或写留言">'+svg('labels','留言')+'</button>'+closeBtn()+'</div>'
  markup+='<p'+(building?' class="value"':'')+'>'+esc(item.story)+'</p>'
  if(building)markup+='<p>'+more+'</p>'
  const actions=add.map(([k,name,img])=>'<button class="primary" data-cmd="'+k+'">'+svg(img,name)+'</button>')
  if(mark&&more)actions.push('<button data-cmd="more" aria-expanded="false">建模说明 '+icon('down')+'</button>')
  if(actions.length)markup+='<div class="noteActions">'+actions.join('')+'</div>'
  if(mark)markup+='<p class="extra" hidden>'+esc([item.dimensions,item.detail].filter(Boolean).join('。').replaceAll('。。','。'))+'</p>'
  note.innerHTML=markup;note.hidden=false;note.scrollTop=0;update()
 }
 function showPlace(m,focus=false){
  const add=[]
  if(env&&!ui.tour&&ui.mode==='map')add.push(['view','三维视角','city'])
  else if(env&&!ui.tour&&ui.mode==='walk')add.push(['view','看全景','expand'])
  else if(env&&!ui.tour&&walking[m.id])add.push(['near','附近步行','walk'])
  else if(env&&!ui.tour&&!focus)add.push(['view','正面视角','expand'])
  showInfo({...m,kind:'place'},add)
 }
 function visit(m,auto=false,ms){
  if(!m)return
  closePanels()
  if(!auto)endTour()
  if(ui.mode==='map'){
   const zoom=m.distant?Math.max(innerWidth/4800,innerHeight/3350):clamp(min(innerHeight,innerWidth)/(m.range*2.9),.8,3.2)
   if(m.distant)chart.center(33,2820,zoom)
   else chart.center(m.focus[0],m.focus[2]+25/zoom,zoom)
   showPlace(m,true)
   return
  }
  if(rig.walker){goMode('scene');bar.hidden=true;ui.resetHands()}
  rig.go(m,ms);showPlace(m,true)
 }
 function road(id,point,go=false){
  if(!streets[id])return
  closePanels();endTour()
  let rec=streets[id]
  if(go){
   const {x,z,angle}=point
   if(ui.mode==='map')chart.center(x,z+15,1.36)
   else{goMode('scene');bar.hidden=true;rig.jump(x,z,232,Math.sin(angle)<0?angle+Math.PI:angle,59*deg)}
  }
  const target={...describeRoad(rec),row:rec,spot:point}
  const links=env&&ui.mode!=='walk'?[['streetView',ui.mode==='map'?'在三维中查看':'拉近','expand']]:[]
  const w=nearestPath(point.x,point.z,23)
  if(w&&env&&ui.mode!=='walk')links.push(['along','去街上','walk'])
  showInfo(target,links)
 }
 async function selectUnit(id,spot,writing=false){
  endTour();const current=++token
  hits?.mark(id)
  try{
   const unit=env?await env.city.lookup(id):(await (cache??=json('data/units.json')))[id-1]
   if(current!==token||!unit)return
   const place=unit[0]==='a1136905580'?'post':unit[0].startsWith('oc-mint-')?'mint':null
   if(place){hits?.clear();return writing?commentPlace(byID.get(place)):showPlace(byID.get(place))}
   const info=describeUnit(unit,id)
   if(writing)return comment({...info,spot})
   const add=env&&ui.mode!=='walk'?[['building',ui.mode==='map'?'在三维中查看':'环看楼房','expand']]:[]
   showInfo({...info,spot},add)
  }catch{if(token===current)notice('暂时无法读取这栋楼的资料。')}
 }
 function nearestPath(x,z,limit=Infinity){
  let best=null,top=limit
  for(const p of paths){
   const {d,s}=p.nearest(x,z)
   if(d<top){best={p,s};top=d}
  }
  return best
 }
 // Nothing but the picture stays on screen, so a tap must bring it all back.
 function bare(on){
  if(ui.clear===on)return
  if(on){
   closePanels()
   if(ui.selected)clearInfo()
   document.activeElement?.blur()
  }
  ui.clear=on;root.classList.toggle('bare',on)
  if(on)notice('点一下画面或按 Esc 恢复界面',2000)
  else{clearTimeout(after);hidden('status',true);labels.refresh()}
 }
 function commentPlace(m){comment({...m,kind:'place'})}
 function comment(item){
  if(ui.tour)endTour()
  if(ui.panel||ui.menu)closePanels()
  if(item!==ui.selected){
   clearInfo(true)
   if(item.kind==='building')hits?.mark(item.id)
   chart.select(item)
  }
  open('guestbook')
  showThread(item)
 }
 function tap(x,y,writing=false){
  if(ui.clear){bare(false);return}
  if(ui.panel||ui.menu){closePanels();return}
  if(ui.tour)endTour()
  const flat=ui.mode==='map',m=flat?chart.hit(x,y,writing):hits.cast(x,y,writing)
  if(!m){clearInfo();return}
  if(m.far){clearInfo();notice('已到老城浏览边界，可转动视角看远景。');return}
  if(m.place){
   const site=byID.get(m.place)
   if(site)return writing?commentPlace(site):showPlace(site)
  }
  if(m.building){selectUnit(m.building,m,writing);return}
  if(writing){
   if(m.road!==undefined&&streets[m.road])return comment({...describeRoad(streets[m.road]),row:streets[m.road]})
   const road=book.nearest(m.x,m.z,42),name=streets[road]?.[1]
   return comment({kind:'spot',code:round(m.x/30)+','+round(m.z/30),title:name?name+'附近':'老城一隅'})
  }
  if(m.road!==undefined){road(m.road,m);return}
  clearInfo()
  if(flat){chart.center(m.x,m.z,chart.scale*1.49);return}
  if(rig.walker){rig.find(m.x,m.z);return}
  const range=clamp(min(rig.state.r*.69,m.distance*.638),29,1700)
  rig.jump(m.x,m.z,range,rig.state.yaw,clamp(rig.state.pitch,27*deg,79*deg),reduced.matches?0:580)
 }
 function zoom(f){
  closePanels();freeMotion()
  if(ui.mode==='map')chart.zoom(f)
  else if(rig.walker)rig.shift(f<1?4.3:-4.3)
  else rig.zoom(f)
 }
 function freeMotion(){
  if(ui.tour)endTour()
  if(ui.selected)clearInfo()
  else token++
 }
 function home(){
  closePanels();endTour();clearInfo(true);ui.resetHands()
  if(ui.mode==='map')chart.fit()
  else{goMode('scene');bar.hidden=true;rig.home()}
  update()
 }
 function escape(){
  if(ui.clear){bare(false);return}
  if(ui.menu||ui.panel){closePanels();return}
  if(ui.tour){endTour();clearInfo();return}
  if(ui.selected){clearInfo();return}
  if(ui.mode==='walk'){endWalk();return}
  if(env&&ui.mode==='map')mapMode(false)
 }
 note.addEventListener('click',e=>{
  const button=e.target.closest('button'),item=ui.selected
  if(!button||!item)return
  const k=button.dataset.cmd
  if(k==='exit'){clearInfo();return}
  if(k==='comments')return comment(item)
  if(k==='more'){
   const extra=note.querySelector('.extra')
   extra.hidden=!extra.hidden;button.setAttribute('aria-expanded',String(!extra.hidden))
   if(!extra.hidden)extra.scrollIntoView({block:'nearest',behavior:'instant'})
   labels.refresh();return
  }
  if(k==='near'){walk(walking[item.id]);return}
  if(k==='along'){
   const p=nearestPath(item.spot.x,item.spot.z)
   if(p)walk(p.p.id,p.s)
   return
  }
  if(ui.mode==='map')mapMode(false,true)
  if(k==='view')visit(byID.get(item.id))
  if(k==='streetView'){
   const {x,z}=item.spot
   rig.jump(x,z,93,rig.state.yaw,47*deg)
   showInfo(item)
  }
  if(k==='building'){
   const b=env.city.envelope(item.id)
   rig.jump(b.x,b.z,clamp(hypot(b.w,b.d,b.h)*1.85,42,275),rig.state.yaw,42*deg)
   showInfo(item)
  }
 })

 // Tour and walk share a single bar. No interval runs behind the road map.
 function playPanel(foot){
  const air=ui.tour?.air,seek=air||foot,mode=air?'巡航':'步行'
  const nav=(cmd,ico,label)=>'<button data-cmd="'+cmd+'" title="'+label+'" aria-label="'+label+'">'+icon(ico)+'</button>'
  bar.innerHTML='<div class="move">'+nav('back',foot?'down':'left',foot?'向后走':air?'后退十秒':'上一站')+nav('play','play','播放')+nav('next',foot?'up':'right',foot?'向前走':air?'前进十秒':'下一站')+'</div>'+
    '<div class="section '+(seek?'walkSection':'')+'"><div><b></b><small></small></div>'+
    (seek?'<input type="range" aria-label="'+(air?'空中巡航进度':'步行位置')+'" min="0" step="0.1" max="'+(air?airDuration:rig.walker.path.length)+'">':'<div class="bar"><i></i></div>')+'</div>'+
    (seek?'<button title="'+mode+'速度" aria-label="切换'+mode+'速度" data-cmd="speed" class="compactSpeed">1×</button>':'')+
    '<span class="vline"></span>'+closeBtn()
  bar.hidden=false;clock=0
  syncBar();update()
 }
 function syncBar(){
  if(bar.hidden)return
  const foot=rig?.walker,t=ui.tour
  if(!foot&&!t)return
  const auto=foot?foot.auto:t.run
  const play=bar.querySelector('[data-cmd=play]'),next=auto?'暂停':'播放'
  if(play.dataset.action!==next){
   play.innerHTML=icon(auto?'pause':'play');play.dataset.action=next;play.title=next;play.setAttribute('aria-label',next)
  }
  if(foot){
   const distance=prettyDistance(foot.s),length=prettyDistance(foot.path.length)
   bar.querySelector('b').textContent=foot.path.title
   bar.querySelector('small').textContent=distance
   const input=bar.querySelector('input')
   input.value=foot.s;input.setAttribute('aria-valuetext',distance+'，全长 '+length)
   bar.querySelector('.compactSpeed').textContent=round(foot.speed/1.65)+'×'
  }else if(t?.air){
   const input=bar.querySelector('input'),time=stamp(t.time)
   bar.querySelector('b').textContent=airTitle(t.time)
   bar.querySelector('small').textContent=time+' / '+stamp(airDuration)
   input.value=t.time;input.setAttribute('aria-valuetext',time+'，全长 '+stamp(airDuration))
   bar.querySelector('.compactSpeed').textContent=t.rate+'×'
  }else if(t){
   bar.querySelector('b').textContent=byID.get(tourOrder[t.i]).title
   bar.querySelector('small').textContent=(t.i+1)+' / '+tourOrder.length
   bar.querySelector('.bar i').style.transform='scaleX('+clamp(t.time/t.period,0,1)+')'
   bar.querySelector('b').style.cursor='pointer'
  }
 }
 function walk(id,s,ms,step){
  if(!env)return
  closePanels();endTour();ui.resetHands()
  const path=paths.find(p=>p.id===id)
  if(!path)return
  if(ui.mode==='map')mapMode(false,true)
  clearInfo(true);goMode('walk')
  rig.walk(path,s??path.at,ms,step);playPanel(true)
 }
 function endWalk(){
  if(!rig?.walker)return
  ui.resetHands();rig.endWalk();clearInfo(true);goMode('scene');bar.hidden=true;update()
 }
 function advance(dir=1){
  if(!ui.tour)return
  const t=ui.tour
  t.i=(t.i+dir+tourOrder.length)%tourOrder.length;t.time=0
  visit(byID.get(tourOrder[t.i]),true)
  syncBar()
 }
 function stamp(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
 function airAt(t){return airPose(t,env.screen.w/env.screen.h)}
 function launchAir(direct=false,at=null){
  if(!env)return
  closePanels()
  const was=ui.tour?.air
  if(ui.tour)endTour()
  clearInfo()
  if(was)return
  if(ui.mode==='map')mapMode(false,true)
  ui.resetHands();goMode('scene')
  ui.tour={air:true,run:at===null,time:clamp(at??0,0,airDuration),rate:1,period:airDuration}
  rig.track(airAt(ui.tour.time),!direct)
  playPanel(false)
 }
 function seekAir(value){
  const t=ui.tour
  t.time=clamp(value,0,airDuration)
  if(t.time>=airDuration)t.run=false
  rig.track(airAt(t.time))
  syncBar()
 }
 function drive(t){
  kbd(t)
  const trip=ui.tour
  if(!trip?.air||!trip.run||rig.flying||ui.panel||ui.menu)return
  const elapsed=previous?clamp(t-previous,0,135):0
  trip.time=min(airDuration,trip.time+elapsed*.001*trip.rate)
  rig.track(airAt(trip.time))
  if(trip.time>=airDuration){trip.run=false;syncBar()}
 }
 function launch(){
  if(!env)return
  closePanels()
  if(ui.tour?.air)endTour()
  if(ui.tour){endTour();clearInfo();return}
  if(ui.mode==='map')mapMode(false,true)
  ui.resetHands()
  goMode('scene')
  const i=ui.selected?.kind==='place'?tourOrder.indexOf(ui.selected.id):0
  ui.tour={i:max(i,0),run:true,time:0,period:6790}
  advance(0);playPanel(false)
 }
 function endTour(){
  if(!ui.tour)return
  if(ui.tour.air)rig.stop()
  ui.tour=null;bar.hidden=true;update()
 }
 function playPause(){
  closePanels()
  if(ui.tour?.air&&ui.tour.time>=airDuration)seekAir(0)
  if(ui.tour){ui.tour.run=!ui.tour.run;syncBar();return}
  if(rig?.walker){rig.follow(!rig.walker.auto);syncBar();return}
  if(env&&ui.mode!=='map')launch()
 }
 bar.addEventListener('input',e=>{
  if(e.target.type==='range'&&ui.tour?.air){seekAir(+e.target.value);return}
  if(e.target.type==='range'&&rig.walker){
   rig.follow(false);rig.shift(+e.target.value,0,true);syncBar();freeMotion()
  }
 })
 bar.addEventListener('pointerdown',e=>{
  if(!rig.walker)return
  const b=e.target.closest('button'),command=b?.dataset.cmd
  if(!['back','next'].includes(command))return
  e.preventDefault()
  const dir=command==='next'?1:-1
  b.setPointerCapture(e.pointerId);walkingButton=e.pointerId
  freeMotion();rig.hold(dir);rig.shift(.267*dir)
 })
 for(const k of ['pointerup','pointercancel','lostpointercapture'])bar.addEventListener(k,e=>{
  if(walkingButton!==e.pointerId)return
  walkingButton=null;rig.hold(0);syncBar()
 })
 bar.addEventListener('click',e=>{
  const b=e.target.closest('button'),cmd=b?.dataset.cmd
  if(e.target.matches('b')&&ui.tour&&!ui.tour.air){ui.tour.run=false;endTour();showPlace(byID.get(ui.selected?.id)||byID.get(tourOrder[0]),true);return}
  if(cmd==='exit'){if(ui.tour){endTour();clearInfo()}else endWalk();return}
  if(cmd==='play'){playPause();return}
  if(cmd==='speed'){
   const t=ui.tour
   if(t?.air)t.rate=t.rate===1?1.5:t.rate>1?.75:1
   else rig.changeSpeed()
   syncBar();return
  }
  if(cmd==='next'||cmd==='back'){
   const dir=cmd==='next'?1:-1
   if(ui.tour?.air)seekAir(ui.tour.time+dir*10)
   else if(ui.tour)advance(dir)
   else if(rig.walker&&e.detail===0)rig.shift(dir*.81)
  }
 })
 async function mapMode(value,skip=false,focus=null){
  if((!env&&!value)||value===(ui.mode==='map'))return
  closePanels();endTour();ui.resetHands()
  const item=ui.selected
  if(value&&item?.kind==='place')rig?.center()
  clearInfo(true)
  if(value){
   const walkPoint=rig?.walker?.path.point(rig.walker.s)
   memory={from:ui.mode,center:null,scale:0}
   if(rig?.walker){rig.follow(false);bar.hidden=true}
   if(env)env.suspended=true
   goMode('map');update()
   const p=focus||(walkPoint?[walkPoint[0],walkPoint[2],1.27]:!rig||rig.target==='home'?null:[rig.state.x,rig.state.z,clamp(innerHeight/rig.state.r*.59,.32,1.31)])
   try{
    const show=chart.show(p)
    // A map opened from a link has no earlier camera to return to.
    memory.center=focus?null:chart.focus;memory.scale=chart.scale;ui.onChart?.()
    await show
    if(ui.mode!=='map')return
    if(item?.kind==='place'){chart.select(item);labels.refresh()}
   }catch{
    notice('路网底图未载入，请重新打开。')
   }
  }else{
   const [a,b]=chart.focus,change=!memory?.center||hypot(a-memory.center[0],b-memory.center[1])>2||abs(chart.scale-memory.scale)>.01
   chart.hide();env.suspended=false;env.resume?.()
   if(!skip&&memory?.from==='walk'&&!change&&rig.walker){goMode('walk');playPanel(true)}
   else{
    goMode('scene')
    if(!skip&&(change||rig.walker))rig.jump(a,b,clamp(innerHeight/chart.scale*.895,90,1860),0,72*deg,0)
   }
   update()
  }
 }
 function setTime(key){
  if(!env||ui.mode==='map'||!timeNames[key])return
  if(env.light.mode!==key)env.light.set(key,reduced.matches?0:1060)
  all('[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.time===key)))
  mood();update()
 }
 function setWater(high){
  if(!env||ui.mode==='map')return
  if(env.river.high!==high)env.river.set(high,reduced.matches?0:1750)
  all('[data-water]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.water==='high')===high)))
  mood();update()
 }
 function mood(){
  const time=env.light.mode,label=timeNames[time]+' · '+(env.river.high?'丰水':'枯水')
  $('sceneBtn').innerHTML=svg(time,'<span>'+label+'</span>')+svg('down')
  $('sceneBtn').setAttribute('aria-label',label+'，切换天色和江水')
 }
 function menu(type){
  const was=ui.menu===type
  closePanels()
  if(was)return
  ui.menu=type;update()
 }
 document.addEventListener('pointerdown',e=>{
  if(ui.menu&&!e.target.closest('#options,#more,#sceneBtn,#moreBtn,canvas'))closePanels()
 })
 set('home',home);set('brand',home)
 set('searchBtn',()=>open('search'));set('places',()=>open('places'));set('help',()=>open('manual'))
 set('joinBtn',()=>open('join'));set('joinLink',()=>open('join'))
 set('bareBtn',()=>bare(true));set('shareBtn',()=>{closePanels();shareLink(ui)})
 set('copyPrompt',async()=>{
  const label=$('copyPrompt').querySelector('span')
  label.textContent=await copyText($('joinPrompt').textContent)?'已复制':'请长按模板手动复制'
  clearTimeout(copied);copied=setTimeout(()=>label.textContent='复制模板',2400)
 })
 set('tour',launch);set('air',()=>launchAir());set('walk',()=>open('walk'))
 set('mapBtn',()=>env&&mapMode(ui.mode!=='map'));set('mapExit',()=>mapMode(false))
 set('toggleLabels',()=>{closePanels();ui.names=!ui.names;chart.names(ui.names);update()})
 set('north',()=>{if(rig&&ui.mode!=='map'){closePanels();freeMotion();rig.rotateNorth()}})
 set('sceneBtn',()=>env&&menu('scene'));set('moreBtn',()=>menu('more'))
 all('[data-time]').forEach(b=>b.onclick=()=>setTime(b.dataset.time))
 all('[data-water]').forEach(b=>b.onclick=()=>setWater(b.dataset.water==='high'))
 all('[data-close]').forEach(b=>b.onclick=closePanels)
 chart.onDraw=()=>{
  const size=65/chart.scale,exp=10**Math.floor(Math.log10(size)),step=[1,2,5,10].map(n=>exp*n).reduce((a,b)=>abs(a-size)<abs(b-size)?a:b)
  const val=step+'/'+chart.scale
  if(val!==scaleMark){scaleMark=val;$('mapScale').style.width=round(step*chart.scale)+'px';$('mapScale').textContent=prettyDistance(step)}
  labels.refresh()
 }
 function overlay(t){
  const dt=clamp(t-previous,0,135);previous=t
  if(rig.moving||activeTour!==rig.state.yaw){
   activeTour=rig.state.yaw
   $('dial').style.transform='rotate('+(-rig.state.yaw/deg)+'deg)'
  }
  if(ui.tour?.run&&!ui.tour.air&&!rig.flying&&!ui.panel&&!ui.menu){
   if(env.marks.ready||!env.marks.active)ui.tour.time+=dt
   if(ui.tour.time>=ui.tour.period)advance()
  }
  if(!bar.hidden&&t-clock>=96){syncBar();clock=t}
  labels.show(t)
 }
 if(env){
  rig.onWalkChange=syncBar;env.input=drive;env.overlay=overlay
  env.onResize=()=>{if(ui.tour?.air)rig.track(airAt(ui.tour.time));rig.resize();if(ui.mode==='map')chart.resize();labels.refresh()}
  setTime(env.light.mode);setWater(env.river.high)
  env.canvas.addEventListener('webglcontextlost',event=>{
   event.preventDefault()
   notice('三维图形暂不可用，已切到路网。可刷新页面恢复三维。',8000)
   bare(false)
   const failed=env
   if(!failed)return
   failed.suspended=true
   if(ui.mode==='map')clearInfo()
   mapMode(true);root.classList.add('fallback')
   env=ui.env=null
   addEventListener('resize',()=>{chart.resize();labels.refresh()})
  })
  if(flags.get('place')&&byID.has(flags.get('place')))visit(byID.get(flags.get('place')),false,0)
  else if(flags.has('walk')){
   const step=readStep(flags.get('step'))
   walk(flags.get('walk'),step?.s,0,step)
  }else if(flags.has('map'))await mapMode(true,false,readFocus(flags.get('focus'),innerWidth,innerHeight))
  else if(flags.get('tour')==='air')launchAir(true,readTime(flags.get('t')))
 }else{
  root.classList.add('fallback')
  addEventListener('resize',()=>{chart.resize();labels.refresh()})
  await mapMode(true,false,readFocus(flags.get('focus'),innerWidth,innerHeight))
  if(byID.has(flags.get('place')))visit(byID.get(flags.get('place')),false,0)
  notice('此设备未能启动 WebGL 2，已切换到二维路网。仍可搜索和点选。',7250)
 }
 update()
 return ui
}
