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
export function paths(){
 return [
  sample('dao','倒扒狮步行街','从龙山路拾级上牌坊，沿缓坡走向国货街。',dao,1.9,dao.lengthM,2.1,0,9,.82,.895,[228,...dao.stations.slice(1,-1)]),
  {...sample('qingjie','清节堂街 · 通往倒扒狮','从人民路南下，经国货街街口转入倒扒狮，再到龙山路。',qingDao,1.8,junction+dao.lengthM-1.9,3.5,0,1,.58,.88,qingDaoBreaks),cover:'dao'},
  sample('renmin','人民路步行街','沿步行街向东，经过劝业场旧址。',renmin,13,1125,312,0,2,2.87),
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
