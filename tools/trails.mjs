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
 return s=>{
  const [x,z]=at(s),[a,b]=at(s-1),[c,d]=at(s+1),u=typeof offset==='number'?offset:offset(s),l=hypot(c-a,d-b)||1
  const X=x-u*(d-b)/l,Z=z+u*(c-a)/l
  let coarse=H(X,Z)+.123
  if(id==='w1450146018'&&s<28){
   const lo=stair.low+stair.rise*clamp((s-stair.foot)/(stair.end-stair.foot),0,1)
   coarse=mix(lo,coarse,s>16?clamp((s-23)/5,0,1):clamp((7.95-s)/4,0,1))
  }
  return [X,coarse,Z]
 }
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
function sample(id,title,hint,way,from,to,start,heading,tilt,delta,threshold=1.85){
 const raw=[]
 for(let s=from;s<=to;s+=threshold){
  if(s>to-.001)break
  raw.push(s)
 }
 raw.push(to)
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
export function paths(){
 return [
  sample('dao','倒扒狮步行街','从龙山路拾级上牌坊，沿缓坡走向国货街。',route('w1450146018'),1.9,228,2.1,0,9,.82,.895),
  sample('renmin','人民路步行街','沿步行街向东，经过劝业场旧址。',route('w303897681'),13,1125,312,0,2,2.87),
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
