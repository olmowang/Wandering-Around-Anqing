import {xinheGrounds} from './renmin-grounds.mjs'
import {renminSpan,bridgeHeight} from '../anqing-river/dist/app/renmin-bridge.js'
import {renminBridge} from './renmin-bridge.mjs'
import {binjiang} from '../anqing-river/dist/app/longshan.js'
import {makeBinjiang} from './binjiang.mjs'
import {read,save,Mesh,H,out,mix,clamp,tint,rand,polyArea} from './geometry.mjs'
import {roadAxis,roadGrade}from '../anqing-river/dist/app/geo.js'
const {min,max,abs,hypot,floor,ceil,round,sin,cos,PI}=Math
const spec=read('work/deckspec.json'),rows=read(out+'roads.json')
const sections=new Map(),grades={},vegetation=[]
const calc=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const axis=(points,i)=>{
 const q=points[Math.max(i-1,0)],p=points[Math.min(points.length-1,i+1)],D=calc(p,q)||1
 return [-(p[1]-q[1])/D,(p[0]-q[0])/D]
}
function batch(x,z,local=false){
 const w=local?540:2000,X=round(x/w)*w,Z=round(z/w)*w,id=[X,Z,local].join('/')
 if(!sections.has(id)){
  const m=new Mesh();m.name=local?'桥边栏杆':'高架与桥台';sections.set(id,{m,X,Z,local})
 }
 return sections.get(id).m
}
function ramp(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function top(m,v,c,flag=1){
 if(polyArea(v.map(p=>[p[0],p[2]]))>0)v.reverse()
 m.face(v,c,flag,null,[0,1,0])
}
function banks(){
 for(const [id,y,points] of read('work/lake-edges.json')){
  const rim=id==='a328989933'?.31:.24
  const at=([x,z,u,v,w],s,h)=>[x+u*s,y+h,z+v*s]
  const lip=q=>at(q,min(.31,q[4]*.4),rim+.041)
  const heel=q=>{const p=at(q,q[4],0);p[1]=min(y+rim+.27,H(p[0],p[2])-.03);return p}
  for(let j=0;j<points.length;j++){
   const a=points[j],b=points[(j+1)%points.length]
   const m=batch(a[0],a[1]),v=rand(j*978+15)
   const color=tint(0x9c9a84,.92+v*.12)
   if(min(a[4],b[4])<.11)continue
   m.face([at(a,-.12,-.62),at(b,-.12,-.62),at(b,0,rim),at(a,0,rim)],color,10)
   top(m,[at(a,0,rim),at(b,0,rim),lip(b),lip(a)],0xb7b19c)
   top(m,[lip(a),lip(b),heel(b),heel(a)],tint(0x869c5b,.955+v*.05))
  }
 }
}
function compile(j){
 const row=rows[j],[id,name,k,w,l,o,r,path]=row
 if(!(j in spec)&&r!==2)return
 const points=roadAxis(row),len=points.length,labels=spec[j]||[6.3,true],water=labels[0],city=labels[1]
 if(len<2)return
 if(renminSpan.includes(id)){
  grades[j]=points.map(([x])=>round(bridgeHeight(x)*1000)/1000)
  return
 }
 if(id===binjiang){
  const y=makeBinjiang(batch(...points[0]),rows)
  grades[j]=points.map(()=>round(y*100)/100)
  return
 }
 const walk=k==='walk',rail=k==='rail',causeway=walk&&!r,wide=k==='motorway'||k==='trunk'
 const dis=[0];for(let i=1;i<len;i++)dis.push(dis[i-1]+calc(points[i],points[i-1]))
 const span=dis[len-1],a=H(...points[0]),b=H(...points.at(-1))
 const level=[],info=[]
 const depth=walk?.38:rail?1.72:wide?1.45:.98
 const urbanLanding=walk&&water!=null?water+1.04:-1e4
 const low=Math.max(a,urbanLanding),high=Math.max(b,urbanLanding),reach=walk?6.55:wide?119:rail?182:49
 for(let i=0;i<len;i++){
  const p=points[i],[x,z]=p,s=dis[i],h=H(x,z)
  const nearest=Math.min(s,span-s)
  const t=s/span
  const mixEnds=mix(low,high,t)
  let y
  if(walk){
   let arch=water==null?Math.min(1.9,span*.047):Math.min(1.29,span*.043)
   y=causeway?Math.max(h+.14,urbanLanding):Math.max(h+.116,mixEnds+.14+arch*(1-Math.pow((2*t-1),2)))
  }else{
   const clearance=(rail?6:wide?5.72:4.75),nearWater=water!=null&&span<180
   const gain=ramp(nearest/reach)
   const middle=water!=null?Math.max(water+1.78,h-.1):h
   const threshold=Math.max(water==null?0:water+.64,Math.min(1.95,span*.018)+mixEnds)
   if(nearWater)y=max(h+.16,mix(mixEnds,threshold,4*t*(1-t))+.17)
   else y=max(h+.165,Math.min(mixEnds+4,Math.max(middle,h))+gain*clearance+.17)
   if(r===2){
    const v=roadGrade(id,h,x,z,2)+.18
    const floor=mix(h+.16,v,min(1,nearest/(rail?490:215)))
    y=floor
   }
  }
  level.push(y)
 }
 if(!walk&&span>167&&r!==2){
  for(let n=0;n<6;n++){
   const prev=level.slice()
   for(let i=1;i<len-1;i++)level[i]=max(H(...points[i])+.215,prev[i]*.44+prev[i-1]*.28+prev[i+1]*.28)
  }
 }
 grades[j]=level.map(f=>round(f*100)/100)
 let support=walk?3:13
 for(let i=0;i<len;i++){
  const [x,z]=points[i],y=level[i],dir=axis(points,i),off=walk?w*.5+.105:w*.5+.061
  let line=(u,v)=>[x+u*dir[0],y+v,z+u*dir[1]]
  info.push({line,x,z,dir,y})
  if(!i)continue
  const prev=info[i-1],s=dis[i],run=s-dis[i-1]
  const m=batch((x+prev.x)/2,(z+prev.z)/2),site=walk&&abs(x)<1600&&z<1590&&z>-900
  const big=r===2
  // Main spans will be provided by their measured, separately compiled structures.
  const inner=big&&(rail?abs(x-18135)<709:abs(z-3463)<528)
  if(inner){support=s+26;continue}
  const railTone=walk?0xb9b6a1:0xb0b3af,under=walk?0x89867b:0x919594
  const P=prev.line,F=line
  let A=P(-off,-.034),B=F(-off,-.034),C=F(off,-.034),D=P(off,-.034)
  for(const sign of [-1,1]){
   const u=sign*off,v=sign*(off-.3)
   const ya=causeway?-2.49:-depth
   const side=sign>0?[P(u,ya),F(u,ya),F(u,-.034),P(u,-.034)]:[F(u,ya),P(u,ya),P(u,-.034),F(u,-.034)]
   m.face(side,under,10)
   if(causeway){
    top(m,[P(u,.01),F(u,.01),F(u+sign*2.1,-.23),P(u+sign*2.1,-.23)],0x819459)
    top(m,[P(u+sign*2.1,-.23),F(u+sign*2.1,-.23),F(u+sign*3.25,-1.32),P(u+sign*3.25,-1.32)],0x7e8670)
   }else{
    if(rail&&o===0&&sign===-1)continue
    const curb=sign*(off-.069),base=walk?.116:.395
    top(m,[P(u,.012),F(u,.012),F(v,.012),P(v,.012)],railTone)
    m.face([P(curb,0),F(curb,0),F(curb,base),P(curb,base)],railTone)
    if(city||big)m.bar(P(curb,walk?.95:.788),F(curb,walk?.95:.788),walk?.108:.116,walk?.093:.115,walk?0x99715a:0x919b9c)
    if(site||(city&&run<28&&abs(x)<7500&&abs(z)<5500)){
     const near=batch(x,z,true)
     const n=max(1,ceil(run/(walk?2.44:4.83)))
     for(let j=0;j<n;j++){
      const a=P(curb,base),b=F(curb,base),f=j/n
      let u=mix(a[0],b[0],f),v=mix(a[1],b[1],f),w1=mix(a[2],b[2],f)
      near.box(u,v+(walk?.423:.195),w1,walk?.114:.101,walk?.877:.372,walk?.114:.099,walk?0xc0ad92:0x808d8e)
     }
     if(walk)near.bar(P(curb,.461),F(curb,.461),.073,.066,0xb09377)
    }
   }
  }
  if(!causeway)m.face([P(-off,-depth),F(-off,-depth),F(off,-depth),P(off,-depth)],0x767b7b)
  if(causeway)continue
  while(s>=support){
   const t=clamp((s-support)/run,0,1)
   const u=mix(x,prev.x,t),v=mix(z,prev.z,t),Y=mix(y,prev.y,t)-depth
   const bottom=Math.min(H(u,v)-.73,water==null?1e3:water-1.18)
   const w0=walk?.235:big?1.02:wide?.82:rail?.761:.498
   if(Y>bottom+.28){
    const offset=walk?.62:w*.277
    if(w>7||walk){
     for(let side of [-1,1])m.pole(u+side*offset*dir[0],v+side*offset*dir[1],bottom,Y+.14,w0,0x9e9e93,6)
    }else m.pole(u,v,bottom,Y+.16,w0,0xa8a79a,6)
    if(!walk)m.box(u,Y-.36,v,w*.826,1.1,2.36,0x9b9d96,Math.atan2(dir[1],dir[0]))
   }
   support+=walk?6.97:big?39:rail?32.6:25.8
  }
 }
}
for(let j=0;j<rows.length;j++)compile(j)
banks()
// A separate near tile keeps the detail precision through both forecourts.
// Small railing-only tiles are not included in the published street index.
const xinhe=new Mesh()
xinhe.name='人民路桥与新河两岸'
renminBridge(xinhe)
xinheGrounds(xinhe)
sections.set('xinhe',{m:xinhe,X:480,Z:2581,local:false,range:737,radius:307})
const manifest=[]
for(const {m,X,Z,local,range,radius} of sections.values()){
 if(!m.total)continue
 const name='b'+manifest.length+'.glb',size=m.write(out+'map/'+name,X,Z,.009)
 manifest.push([X,Z,name,size,range??(local?490:2480),radius??(local?482:1610)])
}
save(out+'grades.json',grades);save(out+'elevated.json',manifest)
console.log('bridge axes',Object.keys(grades).length,'files',manifest.length,'bytes',manifest.reduce((s,a)=>s+a[3],0))
