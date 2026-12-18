import {clamp,mix,segmentDist} from './geo.js'
import {json} from './io.js'
import {smooth} from './scope.js'
const {hypot,cos,sin,abs,min,max,PI}=Math
const ink={land:'#f3f0e9',school:'#ece6d8',hospital:'#f2e4df',religious:'#ece6d5',commercial:'#eee8df',water:'#a9d5dd',park:'#cde1c0',sport:'#c3dbba',parking:'#e4e2db',square:'#eee9df'}
const focusRoads=['人民路步行街','沿江中路','沿江东路','龙山路','菱湖南路','湖心南路','大南门街','大二郎巷','棋盘山路','宜城路','孝肃路','玉琳路','建设路','沿江西路','倒扒狮步行街','清节堂街','国货街','四牌楼街','钱牌楼街','玉虹街','任家坡街','天台里街']
const inView=(box,b)=>!(box[0]>b[2]||box[1]>b[3]||box[2]<b[0]||box[3]<b[1])
const path=(list,closed=true)=>{
 const p=new Path2D()
 let x=1e6,z=1e6,X=-1e6,Z=-1e6
 for(const ring of list){
  for(let i=0;i<ring.length;i+=2){
   const a=ring[i]*.1,b=ring[i+1]*.1
   x=min(x,a);z=min(z,b);X=max(X,a);Z=max(Z,b)
   if(i===0)p.moveTo(a,b);else p.lineTo(a,b)
  }
  if(closed)p.closePath()
 }
 return {p,b:[x,z,X,Z]}
}
function labelAngles(line){
 const route=line.map(([x,y])=>[x,-y])
 let stations=[0],length=0
 for(let i=1;i<route.length;i++){
  length+=hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1])
  stations.push(length)
 }
 const sample=s=>{
  let j=1
  while(j<stations.length-1&&stations[j]<s)j++
  const a=route[j-1],b=route[j]
  const u=clamp((s-stations[j-1])/(stations[j]-stations[j-1]||1),0,1)
  return [mix(a[0],b[0],u),mix(a[1],b[1],u)]
 }
 const points=[]
 for(let j=0,n=1+Math.floor(length/190);j<n;j++){
  const mid=length*(j+.5)/n
  const [x,z]=sample(mid),[a,b]=sample(mid-36),[u,v]=sample(mid+36)
  let theta=Math.atan2(v-b,u-a)
  if(theta>1.56)theta-=PI
  if(theta< -1.56)theta+=PI
  points.push([x,z,theta])
 }
 return {length,points}
}
export function makeChart(canvas,scope,rows,book){
 const ctx=canvas.getContext('2d',{alpha:false})
 let w,h,pixel,map=null,visible=false,scheduled=false,loading
 let x=scope.center[0],z=scope.center[1],scale=.5,selected=null,low=0,route=null,spot=null,showNames=true
 const roads=[]
 rows.forEach((row,index)=>{
  const [code,name,type,width,,,,line]=row
  if(!line.some(([e,n])=>e>-7200&&e<4450&&n<2470&&n>-7050))return
  const major=['motorway','trunk','primary','secondary'].includes(type)
  const id=focusRoads.indexOf(name)
  const group=major?3:type==='tertiary'?2:type==='walk'?0:1
  // Keep the historic pedestrian streets continuous through mixed OSM
  // service / walk classifications. Widths here describe visible paving.
  const laneWidth=({'w1450146017':5.4,'w1450146018':6.8,'w1450146019':5.9,'w1450146020':5.9,'w303897681':16})[code]
  const r={...path([line.flatMap(([a,b])=>[10*a,-10*b])],false),index,width:laneWidth||width,group,name,major,paved:!!laneWidth,rank:id<0?120-group*8:id}
  if(name)Object.assign(r,labelAngles(line))
  roads.push(r)
 })
 roads.sort((a,b)=>a.group-b.group)
 const edge=path([scope.ring.flatMap(([x,z])=>[x*10,z*10])])
 function prepare(data){
  map={}
  for(const k of ['areas','blocks','sites'])map[k]=data[k].map(([id,rings])=>({id,...path(rings)}))
 }
 function resize(){
  w=innerWidth;h=innerHeight;pixel=min(devicePixelRatio||1,2.25)
  canvas.width=Math.round(pixel*w);canvas.height=Math.round(pixel*h)
  low=Math.max(w/5070,h/3470)
  scale=clamp(scale,low,5.8)
  schedule()
 }
 function world(u,v){return [x+(u-w/2)/scale,z+(v-h*.5)/scale]}
 function project(u,v){return [(u-x)*scale+w/2,(v-z)*scale+h*.5]}
 function line(obj,color,width){
  ctx.lineWidth=width/scale;ctx.strokeStyle=color;ctx.stroke(obj.p)
 }
 function type(text,u,v,angle,size,foreground,back){
  ctx.save();ctx.translate(u,v);ctx.rotate(angle)
  ctx.font='560 '+size+'px "PingFang SC","Microsoft YaHei",sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle=foreground;ctx.strokeStyle=back;ctx.lineJoin='round';ctx.lineWidth=3.36
  ctx.strokeText(text,0,0);ctx.fillText(text,0,0);ctx.restore()
 }
 function lettering(lines,edges){
  const used=[],ranked=[]
  for(const r of lines){
   if(!r.name||r.length*scale<r.name.length*11+8)continue
   if(!r.major&&scale<.455&&r.rank>44)continue
   if(scale<.25&&r.rank>24)continue
   for(const [x,z,a] of r.points){
    const [u,v]=project(x,z)
    if(u<-41||v<-42||u>w+40||v>h+40)continue
    const d=hypot(u-w*.5,v-h*.5)
    ranked.push({u,v,a,r,score:r.rank+d*.002})
   }
  }
  ctx.setTransform(pixel,0,0,pixel,0,0)
  const taken={}
  for(const {u,v,a,r} of ranked.sort((a,b)=>a.score-b.score)){
   const name=r.name,f=r.major?13.1:r.group===2?12.18:11.72
   if(taken[name]?.some(([a,b])=>hypot(u-a,v-b)<420))continue
   const half=name.length*(f*.54),hw=half*abs(cos(a))+11,hh=half*abs(sin(a))+12
   if(u<hw||u>w-hw||v<hh+16||v>h-hh-8)continue
   const box=[u-hw,v-hh,u+hw,v+hh]
   if(used.some(b=>inView(box,b)))continue
   used.push(box);(taken[name]??=[]).push([u,v])
   type(name,u,v,a,f,r.major?'#5f5844':'#616668',r.major?'#fff0cf':'#fffefb')
  }
  for(const [s,a,b,t,c]of [['长  江',-1610,3425,-.01,false],['长  江',-260,3308,.007,false],['菱 湖',-1248,953,.04,false],['菱湖公园',-1030,1300,0,true]]){
   const [u,v]=project(a,b)
   if(u<-20||v<-20||u>w+20||v>h+20)continue
   type(s,u,v,t,c?14:18,c?'#51704f':'#407d89',c?'#d3e6c8':'#b3dbe1')
  }
  chart.letters=used
 }
 function render(){
  scheduled=false
  if(!visible)return
  const b=[...world(-42,-42),...world(w+42,h+42)]
  ctx.setTransform(pixel,0,0,pixel,0,0);ctx.fillStyle=ink.land;ctx.fillRect(0,0,w,h)
  ctx.translate(w/2-x*scale,h*.5-z*scale);ctx.scale(scale,scale)
  ctx.lineCap='round';ctx.lineJoin='round'
  if(map){
   for(const a of map.areas){
    if(!inView(b,a.b))continue
    ctx.fillStyle=ink[a.id]||ink.land;ctx.fill(a.p,'evenodd')
    if(a.id==='water')line(a,'#91c7ce',1.06)
   }
   for(const t of map.blocks){
    if(!inView(b,t.b))continue
    const pick=selected===t.id
    ctx.fillStyle=pick?'#c37e5f':scale>=.72?'#dbd7cd':'#e2ded5'
    ctx.fill(t.p,'evenodd')
    if(scale>.72||pick)line(t,pick?'#99472d':'#c8c3b9',pick?1.6:.68)
   }
   for(const t of map.sites){
    if(!inView(b,t.b))continue
    ctx.fillStyle=t.id===selected?'#daa18c':'#e4c3a9';ctx.fill(t.p,'evenodd')
    line(t,'#c58d6d',.86)
   }
  }
  const lines=roads.filter(r=>inView(r.b,b))
  const width=r=>Math.max(r.group===3?4.6:r.group===2?3.3:1.6,r.width*scale)
  for(let layer=0;layer<2;layer++)for(const r of lines){
   if(scale<.18&&r.group<2)continue
   const c=r.group===3?'#ffe6ad':r.paved?'#fff4de':r.group===0?'#fffaf0':'#ffffff'
   line(r,layer?c:r.major?'#d6be8b':r.paved?'#cbb693':'#d3cec4',width(r)+(layer?0:r.major?2.05:1.4))
  }
  if(scale>.74){
   // A restrained dashed centre distinguishes the connected promenade
   // from vehicle lanes, without adding another floating map control.
   ctx.setLineDash([2.6/scale,5.5/scale])
   for(const r of lines)if(r.paved)line(r,'#c1a77b',min(1.6,scale*.92))
   ctx.setLineDash([])
  }
  if(scope.ring.length){
   ctx.setLineDash([6/scale,5/scale]);line(edge,'rgba(34,100,83,.55)',1.23);ctx.setLineDash([])
  }
  if(spot){
   const name=rows[spot.index][1]
   for(const r of lines)if(r.index===spot.index||name&&r.name===name)line(r,'#be6b49',Math.max(3.38,width(r)*.48))
  }
  if(route){
   line(route,'white',7.7);line(route,'#236857',4.77)
   for(const t of [route.a,route.b0]){
    ctx.beginPath();ctx.arc(t[0],t[2],5.14/scale,0,2*PI);ctx.fillStyle='#276452';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2/scale;ctx.stroke()
   }
  }
  if(showNames)lettering(lines,b)
  else chart.letters=[]
  chart.onDraw?.()
 }
 function schedule(){
  if(!scheduled&&visible){scheduled=true;requestAnimationFrame(render)}
 }
 function center(u,v,k=scale){
  ;[x,z]=scope.clamp(u,v)
  scale=clamp(k,low,5.8)
  schedule()
 }
 function fit(){
  center(scope.center[0],scope.center[1]+35,min((w-74)/3142,(h-235)/1766))
 }
 async function show(point){
  visible=true;canvas.hidden=false;resize()
  if(point)center(point[0],point[1],point[2]??max(.38,low*1.43))
  else fit()
  if(!map){
   loading??=json('data/chart.json').then(prepare).catch(e=>{loading=null;throw e})
   await loading;schedule()
  }
 }
 function hide(){visible=false;canvas.hidden=true;canvas.width=canvas.height=1}
 function zoom(f,u=w*.5,v=h*.5){
  const [a,b]=world(u,v),k=clamp(scale/f,low,5.8)
  center(a-(u-w*.5)/k,b-(v-h*.5)/k,k)
 }
 function pan(dx,dy){center(x-dx/scale,z-dy/scale)}
 function select(t){
  selected=t?.kind==='building'?t.id:t?.id??null
  spot=t?.kind==='road'?{index:rows.indexOf(t.row)}:null
  if(spot?.index===-1)spot=null
  route=t?.line?{...path([t.line.flatMap(([x,,z])=>[x*10,z*10])],false),a:t.line[0],b0:t.line.at(-1)}:null
  schedule()
 }
 function hit(u,v,writing=false){
  const [x,z]=world(u,v),pos={x,z}
  const far=scope.test(x,z).distance>75
  if(far&&!writing)return {...pos,far:true}
  const point=[x,z,x,z]
  const isIn=t=>inView(point,t.b)&&ctx.isPointInPath(t.p,x,z,'evenodd')
  ctx.save();ctx.resetTransform()
  const place=map?.sites.find(isIn),b=map?.blocks.find(isIn)
  ctx.restore()
  if(place)return {...pos,place:place.id}
  if(b)return {...pos,building:b.id}
  if(far)return {...pos,far:true}
  const road=book.nearest(x,z,max(2,4/scale))
  if(road!=null)return {...pos,road}
  return pos
 }
 const chart={show,hide,hit,zoom,project,world,center,pan,select,resize,fit,
  names(enabled){showNames=enabled;schedule()},
  get shown(){return visible},get focus(){return [x,z]},get scale(){return scale},get ready(){return !!map},letters:[]}
 return chart
}
