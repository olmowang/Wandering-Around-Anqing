import {exerciseFloor} from './bund-exercise.mjs'
import {flights,stairLevel} from './bund-steps.mjs'
import {pocketCuts,walkOffset} from './bund-slope.mjs'
import {yuhongTrail} from './west23-ground.mjs'
import {walkYicheng} from './north23-axis.mjs'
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
  let coarse=H(X,Z)+(id==='w138551446'?.286:.123)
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
  neighbourhood('jinli','近圣街 · 居民院巷','穿过两排老楼，到高低两层的院子看石阶。',courtLane,35.13,4,.27)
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
// On Huazhong West, the south side has the continuous apron. Leave the
// furniture strip at 5.1 m clear and end west of the Qipanshan crossing.
function huazhongWalk(){
 const line=route('w458969028',6.44)
 function way(s){
  const [x,,z]=line(s)
  return [x,H(x,z)+.254,z]
 }
 return {...sample('huazhong','华中西路 · 湖心南路到棋盘山路','沿南侧人行道往东走，经过北三巷和少年宫东路，在棋盘山路口看弧形阳台。',way,24,1040,532,-26.6,8.7,.267,1.84,[...line.stations,532.63]),
  aliases:'华中路 华中西路北三巷 少年宫东路 湖心南路 棋盘山路'}
}
// A short walk from the shopfronts to the upper gallery. The sharp
// turn at the top is inside the real break in the landward parapet.
function ascend(){
 const stair=flights.find(f=>f.x===-458&&f.sign===-1)
 const {k,l,p,depth}=stair,{hi,lo}=stairLevel(stair)
 const X=(k+p)*.5,rise=4.584
 const A=profile(X),side=A.inner-depth*.5,mid=A.lip-A.w*.5
 const path=s=>{
  if(s>=X+rise)return top(s-rise)
  if(s>=X)return A.P(mix(side,mid,(s-X)/rise),A.crest+.014)
  const q=profile(s),t=clamp((s-l)/(k-l),0,1),u=clamp((s-l+4.15)/3.62,0,1)
  const z=mix(5.246,q.inner-depth*.5,u)
  const y=s<l?mix(q.path+.021,lo,u):mix(lo+.068,hi,t)
  return q.P(z,y)
 }
 return {...sample('huajie','花木广场 · 拾级上堤','从花木铺前走上西侧石阶，穿过廊柱，沿堤顶往观江亭走。',path,-500,-381+rise,-474.55,-2,9,.212,.404,[l-4.15,l-.53,l,k,X,X+rise]),
  aliases:'沿江东路 上堤楼梯 江岸 观江亭'}
}
function flowerWalk(x){
 const q=profile(x)
 const pinch=clamp(min((x+599)/5,(-x-583)/3),0,1)
 return q.P(5.06-.495*pinch,q.path+.035)
}
export function paths(){
 return [
  sample('dao','倒扒狮步行街','从龙山路拾级上牌坊，沿缓坡走向国货街。',dao,1.9,dao.lengthM,2.1,0,9,.82,.895,[228,...dao.stations.slice(1,-1)]),
  sample('qingjie','清节堂街 · 通往倒扒狮','从人民路南下，经国货街街口转入倒扒狮，再到龙山路。',qingDao,1.8,junction+dao.lengthM-1.9,3.5,0,1,.58,.88,qingDaoBreaks),
  longshan(),{...bridgeTrail(),aliases:'天桥 龙山路天桥'},innerTrail(),...schoolWalks(),
  {...neighbourhood('bank528','徽商银行 · 人民路广场','从步行街走近柱廊，经西侧拱窗到自助银行。',bankApproach(),3,21),aliases:'人民路528号 徽商银行安庆分行'},
  {...neighbourhood('xinhua','劝业场 · 书店门前','从人民路转进小广场，绕过树池，看新华书店的三连拱。',bookApproach(),31,11),aliases:'前言后记 新华书店 劝业场'},
  {...neighbourhood('xinhuali','劝业场 · 书店右巷','从小广场转向住宅，沿着书店的侧墙往里走。',bookLane(),23,9,.58),aliases:'书店右侧 住宅 书店旁巷'},
  sample('renmin','人民路步行街','沿步行街向东，经过劝业场旧址。',renmin,13,1125,312,0,2,2.87),
  renminEast(),
  {...sample('minglun','四中后操场 · 明伦堂','在球场看明伦堂台基、东侧坡道和后排廊房。此处为模型视角。',s=>{
   const x=-2619.875-s,z=2407.69-s*.099
   return [x,H(x,z)+.216,z]
  },0,42,2.25,52.35,6.5,.52,.74),aliases:'第四中学 文庙 操场 安庆四中'},
  {...sample('huamu','沿江东路 · 花木广场','从迎江寺东侧往东走，沿堤下店面经过花木广场和上堤石阶。',flowerWalk,-958,116,-492,36,4,.234,1.335),aliases:'迎江花木广场 防洪墙 盆景 花鸟市场'},
  {...sample('hepan','阳光花园外 · 江边健身场','沿江畔的铺砖平台走，经过柳树、双杠和健身器材。',x=>{
   const p=profile(x),u=19.737
   return p.P(u,exerciseFloor(p,u)+.012)
  },-754,-652,-751.3,44,1,.778,1.154),aliases:'江滩公园 江边健身广场 双杠 器械'},
  ascend(),
  {...sample('huabi','花木广场 · 江堤画廊','沿临江一侧的柱廊看十六幅墙画。题材来自报道，画面为模型重新创作。',x=>{
   const p=profile(x),d=p.lip+3.812
   return p.P(d,parkY(p,d)+.174)
  },-545,-458,-515.26,-62.4,1,.487,.917),aliases:'江滩公园 迎江花木广场 彩绘墙 长江大桥 轮渡 江豚'},
  {...sample('jiangting','沿江东路 · 堤上亭廊','沿堤顶走过红柱攒尖亭和花架，一侧看江滩公园，一侧看沿江东路。',top,-640,116,-409,7,5,.43,1.56),aliases:'长江 堤顶 观景亭 江滩公园'},
  {...sample('jiangxi','沿江西路 · 江堤西段','在西段堤顶看沿街住宅的封窗阳台和商铺，往东接近龙山路口。',top,-2938,-2701,-2890,-43,6,.39,1.27),aliases:'沿江西路 西门 龙山路'},
  {...sample('matou','沿江中路 · 八九号码头','沿江堤内侧向东，经过八号、九号码头和宜城路口。',x=>{
   const p=profile(x)
   return p.P(walkOffset(x),p.path+.037)
  },-2390,-1277,-1532,-48,12.6,.257,1.41,pocketCuts),aliases:'长江公安 八号码头 九号码头 滨江花园大厦 宜城路'},
  walkYicheng(sample),
  huazhongWalk(),
  {...sample('xiaosu','孝肃路 · 建设路至宜城路','沿南侧人行道过建设路，经过市一院，到宜城路口看对面两座转角楼。',route('w138551446',6.526),674,1227,1065.7,-95.19,12.5,.282,1.25),aliases:'市第一人民医院 孝肃路院区 宇虹大厦 格林豪泰'},
  sample('waterfront','沿江路堤顶','从大堤上看振风塔和下游的桥。',top,-1613,-640,-1495,0,2,.51),
  sample('west','大南门江堤','往大南门走，点半圆露台，走进去看江。',top,-2701,-2414.5,-2479.6,22,-5.4,.67),
  sample('temple','迎江寺外','隔着沿江路看迎江寺，山门在街对面。',sidewalk,-1277,-958,-1140,-25,12,.49),
  sample('park','江滩公园','沿亲水步道向东，经过圆形小广场。',park,-605,95,-175,11,1,1.47),
  yuhongTrail(sample),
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
