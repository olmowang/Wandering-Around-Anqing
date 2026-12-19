import {bankApproach,bookApproach,bookLane} from './renmin-places.mjs'
import {street,chain,schoolApproach,westLane,courtLane,landingFloor} from './jin-streets.mjs'
import {longshanAxis,bridgePoint,bridgeUV,bridgeWalk,bridgeOrigin,deckRise,deckSkew,deckHalf} from '../anqing-river/dist/app/longshan.js'
// Foot routes use Road stations, measured cross-sections and the same stair datum
// as the models. Positions are model-space estimates, not real pedestrian guidance.
import {H,read,out,save,mix,clamp} from './geometry.mjs'
import {profile,curve,walkAxis} from './bank-shape.mjs'
import {outlooks} from './outlook.mjs'
import {Footway} from '../anqing-river/dist/app/paths.js'
import {parkY} from './garden-grade.mjs'
import {stair} from '../anqing-river/dist/app/steps.js'
const {sin,cos,hypot,min,max,sqrt,atan2,ceil}=Math
const roads=read(out+'roads.json')
const route=(id,offset=0)=>{
 const poly=roads.find(d=>d[0]===id)[7].map(([x,y])=>[x,-y])
 const stations=[0]
 for(let j=1;j<poly.length;j++)stations.push(stations.at(-1)+hypot(poly[j][0]-poly[j-1][0],poly[j][1]-poly[j-1][1]))
 const length=stations.at(-1)
 const at=s=>{
  s=clamp(s,0,length)
  let j=1;while(j+1<poly.length&&s>stations[j])j++
  const [x,z]=poly[j-1],[X,Z]=poly[j],t=(s-stations[j-1])/(stations[j]-stations[j-1])
  return [mix(x,X,t),mix(z,Z,t)]
 }
 const walk=s=>{
  const [x,z]=at(s),[a,b]=at(s-1),[c,d]=at(s+1),u=typeof offset==='number'?offset:offset(s),l=hypot(c-a,d-b)||1
  const X=x-u*(d-b)/l,Z=z+u*(c-a)/l
  let coarse=H(X,Z)+.123
  if(id==='w1450146018'&&s<28){
   const lo=stair.low+stair.rise*clamp((s-stair.foot)/(stair.end-stair.foot),0,1)
   coarse=mix(lo,coarse,s>16?clamp((s-23)/5,0,1):clamp((7.95-s)/4,0,1))
  }
  return [X,coarse,Z]
 }
 return Object.assign(walk,{stations,lengthM:length})
}
const top=x=>{
 const p=profile(x)
 const off=.156*clamp(min((x+1621)/11,(-x-1408)/14),0,1)
 return p.P(p.lip-p.w*.5+off,p.crest+.01)
}
const sidewalk=x=>{
 const p=profile(x)
 return p.P(5.06,p.path+.037)
}
const park=x=>{
 const p=profile(x),d=curve(walkAxis,x)[1]
 return p.P(d,parkY(p,d)+.14)
}
function sample(id,title,hint,way,from,to,start,heading,tilt,delta,threshold=1.85,breaks=[]){
 const raw=[]
 for(let s=from;s<=to;s+=threshold){
  if(s>to-.001)break
  raw.push(s)
 }
 // Retain vehicle-network vertices exactly, including the sharp route turn.
 const fixed=[from,to,...breaks.filter(s=>s>from&&s<to)]
 for(let i=raw.length-1;i>=0;i--)if(fixed.some(s=>Math.abs(raw[i]-s)<=.08))raw.splice(i,1)
 raw.push(...fixed)
 if(id==='dao')for(let q of [8.5,9.08,12.36,12.76,21.28,24.81])raw.push(q)
 if(id==='park')for(let [x] of walkAxis)if(x>from&&x<to)raw.push(x)
 raw.sort((a,b)=>a-b)
 const line=raw.filter((s,i)=>!i||s-raw[i-1]>.08).map(s=>way(s))
 const dists=[0];for(let i=1;i<line.length;i++)dists.push(dists.at(-1)+hypot(line[i][0]-line[i-1][0],line[i][2]-line[i-1][2]))
 const match=way(start)
 let at=0,d=1e8
 for(let j=0;j<line.length;j++){
  const ds=hypot(line[j][0]-match[0],line[j][2]-match[2])
  if(ds<d){at=dists[j];d=ds}
 }
 return {id,title,hint,at:+at.toFixed(1),heading,tilt,delta,line:line.map(p=>p.map(n=>+n.toFixed(2)))}
}
// Published district accounts identify the east end of 倒扒狮 at 清节堂 and
// the west end of 国货街 at that same junction; use the shared OSM vertex,
// not the nearby C66/cinema entrance or a straight line through a building.
// https://travel.anhuinews.com/lyzixun/202209/t20220920_6409357.html
// https://ah.people.com.cn/n2/2024/0514/c227131-40843072.html
// Detour within the existing paving, around the tree beside the northern mouth.
// Keep both junctions on the original centreline.
const dao=route('w1450146018'),qing=route('w1450146017',s=>s<12?.69*sin(Math.PI*s/12)**2:0)
const guohuo=route('w1450146020'),junction=qing.stations.at(-2)
const shared=qing(junction),daoEnd=dao(dao.lengthM),guohuoStart=guohuo(0)
if([daoEnd,guohuoStart].some(p=>hypot(p[0]-shared[0],p[2]-shared[2])>.16))
 throw Error('清节堂、倒扒狮与国货街没有对准同一巷口')
const renmin=route('w303897681'),qingEntry=qing(0),[qx,,qz]=qingEntry
const renminAxes=roads.find(d=>d[0]==='w303897681')[7]
if(!renminAxes.slice(1).some(([x,z],j)=>{
 const [X,Z]=renminAxes[j],dx=x-X,dz=Z-z
 const u=clamp(((qx-X)*dx+(qz+Z)*dz)/(dx*dx+dz*dz),0,1)
 return hypot(qx-X-u*dx,qz+Z-u*dz)<.2
}))
 throw Error('清节堂街北口没有接上人民路步行街')
const qingDao=s=>s<=junction?qing(s):dao(dao.lengthM-(s-junction))
const qingDaoBreaks=[...qing.stations.slice(1,-1),
 ...[...dao.stations.slice(1,-1),8.5,9.08,12.36,12.76,21.28,24.81].map(s=>junction+dao.lengthM-s)]
// Resolve the east footway independently of the centre of either carriageway.
// The blue-railed sidewalk runs through the gap between the bearing and stairs.
function longshan(){
 const axis=longshanAxis,stations=[0]
 for(const [i,[x,z]] of axis.entries())if(i)stations.push(stations[i-1]+hypot(x-axis[i-1][0],z-axis[i-1][1]))
 const point=s=>{
  let i=1
  while(i<stations.length-1&&s>stations[i])i++
  const [x,z]=axis[i-1],[X,Z]=axis[i],l=stations[i]-stations[i-1],a=(s-stations[i-1])/l
  return [mix(x,X,a),mix(z,Z,a)]
 }
 const way=s=>{
  const [a,b]=point(s-2),[c,d]=point(s+2),len=hypot(c-a,d-b)
  const [x,z]=point(s),pinch=clamp((15-Math.abs(s-418))/9,0,1)
  const offset=9.34-1.06*pinch
  const X=x+offset*(d-b)/len,Z=z-offset*(c-a)/len
  const [u,v]=bridgeUV(X,Z)
  if(v> -102&&v<124){
   const t=clamp(min(v+102,124-v)/16,0,1),k=mix(u,10.55,t)
   const [x,z]=bridgePoint(k,v)
   return [x,bridgeWalk(H,k,v)+.012,z]
  }
  return [X,H(X,Z)+.297,Z]
 }
 return sample('longshan','龙山路 · 孝肃路到江边','从徽商银行街角往南，经过倒扒狮，从滨江桥下走向江堤。',way,5,stations.at(-1)-10,6,0,1,.29,1.24,stations.slice(1,-1))
}
function bridgeTrail(){
 const deck=H(...bridgeOrigin)+deckRise
 const way=s=>{
  const u=20-s,[x,z]=bridgePoint(u,deckHalf-.65+deckSkew*u)
  return [x,deck+.017,z]
 }
 return sample('binjiang','滨江桥 · 桥上望江','沿南侧栏杆看龙山路下坡，桥下是通往江边的车道。',way,0,30.6,20,0,0,.28,.48)
}
function innerTrail(){
 const side=[-59.2,-36.6],len=hypot(...side),entry=qing.stations[1]
 const way=s=>{
  if(s>=0)return qing(entry+s)
  const [u,,v]=qing(entry),x=u-side[0]*s/len,z=v-side[1]*s/len
  return [x,H(x,z)+.131,z]
 }
 return sample('qingnei','清节堂内街 · 墨子巷口','从西侧横巷转入清节堂街，经国货街西口继续往墨子巷。',way,-17.6,qing.lengthM-entry-.91,-16,0,1,.41,.65,[0,...qing.stations.slice(2,-1).map(s=>s-entry)])
}
// The three routes share the mouths of the actual side streets. Stop at
// the school forecourt and the landing, away from the gate and the cells.
function neighbourhood(id,title,hint,line,start,tilt,delta=.5){
 const {at,stops,length}=chain(line)
 const walk=s=>{
  const [x,z]=at(s)
  return [x,id==='jinli'?landingFloor(x,z,H):H(x,z)+.149,z]
 }
 return sample(id,title,hint,walk,0,length,start,0,tilt,delta,.75,stops)
}
function schoolWalks(){
 const [start,first,turn]=street(roads)
 const gate=schoolApproach.slice(0,-1)
 return [
  {...neighbourhood('jinsheng','近圣街 · 高琦小学','从龙山路进近圣街，拐进高琦巷，上坡到校门前。',[start,first,[-2462.36,1977.56],[-2465.21,1976.71],...gate.slice(1),[-2572.91,1984.63]],148,6),aliases:'高崎小学 高琦巷 高琦小学'},
  {...neighbourhood('yangjia','近圣街 · 杨家塘','沿近圣街往西北走，在坡上转进住宅巷。',[start,first,turn,...westLane],160,4),aliases:'近圣街西段'},
  neighbourhood('jinli','近圣街 · 居民院巷','穿过两排老楼，到高低两层的院子看石阶。',courtLane,34,6,.27)
 ]
}
// North pavement of Renmin Road. The stored direction is westbound,
// so its positive lateral normal stays on the north edge. This walk ends
// at Qipanshan Road inside the old-town boundary.
function renminEast(){
 const track=route('w547968829',5.406)
 const east=s=>{
  const [x,,z]=track(track.lengthM-s)
  return [x,H(x,z)+.294,z]
 }
 const end=track.lengthM-332
 const breaks=track.stations.map(s=>track.lengthM-s)
 return {...sample('renmindong','人民路 · 宜城路至棋盘山路','沿北侧人行道向东，经过湖心南路口和沿街商住楼。',east,19.94,end,47.5,0,3,.228,1.27,breaks),
  aliases:'人民路东段 孝肃路 湖心南路 棋盘山路'}
}
export function paths(){
 return [
  sample('dao','倒扒狮步行街','从龙山路拾级上牌坊，沿缓坡走向国货街。',dao,1.9,dao.lengthM,2.1,0,9,.82,.895,[228,...dao.stations.slice(1,-1)]),
  {...sample('qingjie','清节堂街 · 通往倒扒狮','从人民路南下，经国货街街口转入倒扒狮，再到龙山路。',qingDao,1.8,junction+dao.lengthM-1.9,3.5,0,1,.58,.88,qingDaoBreaks),cover:'dao'},
  longshan(),{...bridgeTrail(),aliases:'天桥 龙山路天桥'},innerTrail(),...schoolWalks(),
  {...neighbourhood('bank528','徽商银行 · 人民路广场','从步行街走近柱廊，经西侧拱窗到自助银行。',bankApproach(),3,21),aliases:'人民路528号 徽商银行安庆分行'},
  {...neighbourhood('xinhua','劝业场 · 书店门前','从人民路转进小广场，绕过树池，看新华书店的三连拱。',bookApproach(),31,11),aliases:'前言后记 新华书店 劝业场'},
  {...neighbourhood('xinhuali','劝业场 · 书店右巷','从小广场转向住宅，沿着书店的侧墙往里走。',bookLane(),9,12,.58),aliases:'书店右侧 住宅 书店旁巷'},
  sample('renmin','人民路步行街','沿步行街向东，经过劝业场旧址。',renmin,13,1125,312,0,2,2.87),
  renminEast(),
  sample('waterfront','沿江路堤顶','从大堤上看振风塔和下游的桥。',top,-1613,-640,-1495,0,2,.51),
  sample('west','大南门江堤','往大南门走，点半圆露台，走进去看江。',top,-2701,-2414.5,-2479.6,22,-5.4,.67),
  sample('temple','迎江寺外','隔着沿江路看迎江寺，山门在街对面。',sidewalk,-1277,-958,-1140,-25,12,.49),
  sample('park','江滩公园','沿亲水步道向东，经过圆形小广场。',park,-605,95,-175,11,1,1.47),
  sample('qian','钱牌楼街','沿着老街向东，穿过建设路口的石牌坊。',routeQ,12.4,410.3,385.6,0,5,.624)
 ]
}
const routeQ=route('w1450146016')
const trails=paths()
const westPath=trails.find(p=>p.id==='west'),westLine=new Footway(westPath)
westPath.terraces=outlooks().map(({x,z,radius,neck})=>{
 const {s,d}=westLine.nearest(x,z)
 return [s,d,radius,neck].map(n=>+n.toFixed(3))
})
save(out+'paths.json',trails)
console.log('walking paths',trails.map(d=>[d.id,d.at,d.line.length]))
