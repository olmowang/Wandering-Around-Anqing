import {moziReturns} from './mozi-layout.mjs'
import {neighbourIndex} from './frontage-space.mjs'
import {moziReturn} from './mozi.mjs'
import {longshanPlinth} from './longshan-plinth.mjs'
import {revised,alongRoute} from './street-buildings.mjs'
import {cornerReturn,returnWalls} from './qian-corners.mjs'
import {extent,include,streamSubset,summary} from './block-envelope.mjs'
import {renjiapo} from './wang-neighbour.mjs'
import {parishApartment,gardenApartment} from './parish-neighbours.mjs'
import {westMarket} from './dao-fronts.mjs'
import {postHouse} from './post-house.mjs'
import {mintHouse} from './mint.mjs'
import {handOver} from './chun-build.mjs'
import {eaveCorner} from './temple-block.mjs'
import {adjacentHalls,redEnd,whiteCorner} from './east-court.mjs'
import {newBund} from './riverside-shops.mjs'
import {flankingGallery} from './gate-shops.mjs'
import fs from 'node:fs'
import {Mesh,grid,H,out,read,save,tint,split,triangles,rand,clamp,mix,polyArea,ring2,horizontal} from './geometry.mjs'
const {abs,min,max,hypot,cos,sin,round,floor}=Math
const names=['lane','courtyard','arcade','block','tower','office','factory']
const palette=[
 // East and west of the old town: whitewashed plaster, faded brick and gray tile.
 [0xe0dcd0,0xdecebb,0xd1cbbb,0xc8beb3,0xcbb8a3,0xd7cab9,0xcab4a5,0xe0dacb,0xe5ddcc],
 [0xf1eddf,0xeae7dc,0xf2f0e5,0xe4e2d9,0xdfdcd0,0xf4ead1,0xd8d6c9],
 [0xf1e5cd,0xd2baa1,0xc4ae91,0x9b7260,0x877d71,0xe9d8be,0xcac9be],
 [0xe6e0d2,0xdad4c7,0xd1c2ae,0xe6d1bb,0xdad9cf,0xc6c1b4,0xdbc6af,0xd0b698],
 [0xe3d9c8,0xe5dcc7,0xd6d3cb,0xe7d9bf,0xeee1c9,0xd6c1a2,0xc1b7a9,0xdacbb5],
 [0xccc9bf,0xc4d2d4,0xbccacd,0xe3ded2,0xc8cbca,0xd7c9b1,0xa9babf,0xe4e4de],
 [0xbfc4c2,0xccd1d2,0xb6bfc1,0xacc3cc,0xcaccc8,0xaabac7,0xd4d1c5]
]
const roofs=[
 [0x777575,0x666664,0x585757,0x716e66,0x8d877d,0x915f4c,0x896253,0x716c62,0x637986,0x9b9a90],
 [0x514f4b,0x5e5a57,0x5d5c59,0x696661,0x504f4f],
 [0x7c5d4c,0x715351,0x7e6854,0x626058],
 [0xb5b1a6,0xafa89d,0xadaaa4,0xaba8a0,0xaeada8,0xb8b0a9,0xadab9f,0xaba595],
 [0xb3b2aa,0xc4c0b6,0xaba9a4,0xb2afa9,0xc3bbb0],
 [0xbebdb4,0xb6b9b6,0xb7b9b1,0xc0b9ae,0xaaa9a4],
 [0xc1c6c7,0xd1d3cf,0xbfc7cb,0x8fabbc,0x7096b7,0x8ca4ae,0x849ca7,0x969e9f,0x728899]
]
const choose=(p,r)=>p[Math.floor(r*p.length)%p.length]
const tileList=read('work/oldrows.json'),spec=[],B=Buffer.alloc(tileList.reduce((s,d)=>s+d[2].length*24,0))
const neighbours=neighbourIndex(tileList)
const registry=read(out+'units.json')
const fronts=new Map(read('tools/shopfronts.json').map(t=>[t.id,t]))
if(fs.existsSync('work/arcades.json'))for(const [key,source]of Object.entries(read('work/arcades.json')))fronts.set(key,source)
const streetStyle=[
 [3,4,0,0,2,4,1,2,3,1,4,2,5,0,5,0,1,6,4,2,5],
 [1,2,4,3,3,1,0,4,2,1,3,0,4,2,5,1,0,5,3,5,1]]
let bytes=0,vert=0,tris=0,added=0,nid=0,maxFile=0
const dir=out+'block/'
fs.mkdirSync(dir,{recursive:true})
function overview(offset,rect,base,h,col,rcol,type,seed,levels){
 const [x,z,w,d,angle]=rect,k=offset*24
 B.writeInt16LE(round(x*2),k);B.writeInt16LE(round(z*2),k+2)
 B.writeUInt16LE(round(w*20),k+4);B.writeUInt16LE(round(d*20),k+6)
 B.writeInt16LE(round(angle*10000),k+8)
 B.writeUInt16LE(round(max(base,0)*10),k+10);B.writeUInt16LE(round(h*10),k+12)
 B[k+14]=type;B[k+15]=seed;B[k+16]=col>>16;B[k+17]=col>>8;B[k+18]=col;B[k+19]=levels
 B[k+20]=rcol>>16;B[k+21]=rcol>>8;B[k+22]=rcol;B[k+23]=0
}
// Preserve the lower Qing fork's modeled historic frontage and ridge geometry.
const qingForkRoofTones=new Map([
 ['fr019',[0x6b6862,0x605e58]],['fr020',[0x646360,0x565855]],['fr021',[0x515358,0x494b4f]]
])
function structure(m,row){
 const [id,rings,rect,h,lv,name,seed,fine,pole]=row,type=names.indexOf(name),r=k=>rand(seed+k*7351)
 const key=registry[id-1][0],front=fronts.get(key),sidewalk=front?.review==='w1450146018',monument=front?.review==='w1450146016'
 const singled=front&&['w1450146020','w1450146019'].includes(front.review),market=type===1&&(sidewalk||singled||monument)
 const portal=sidewalk&&['fr001','fr002','fr022','fr023'].includes(key)
 const corner=monument?(key==='oc-qian-1006'?8:key==='oc-qian-1011'?16:key==='oc-qian-1012'?32:0):0
 const riverside=key.startsWith('rb')||key==='a1322160061'
 let w=rect[2],d=rect[3],a=rect[4]
 const [x,z]=rect,[px,pz,clearance]=pole
 let design=floor(r(3)*255.99)
 if(market){
  const serial=Number(key.slice(2))-1
  const form=key==='fr024'?0:front.form??(key==='fr022'||key==='fr023'?4:(streetStyle[serial<21?0:1][serial%21]??2))
  design=7*floor(r(3)*36)+form
  // Most of the small connected shop buildings face the street under a common eave.
  const axisAngle=front.angle??(x< -2435?.608:.798)
  if(abs(cos(a-axisAngle))<.5&&form!==5&&form!==6){a+=a>0?-Math.PI/2:Math.PI/2;[d,w]=[w,d]}
 }
 let wall=tint(choose(palette[type],r(0)),.943+.11*r(5)),roof=tint(choose(roofs[type],r(1)),.957+.08*r(9))
 if(singled&&type===2)design=5*floor(r(3)*50)+front.form
 if(type===1&&design%7===1)wall=tint(0x99958d,.9+.13*r(19))
 if(type===1&&design%7===3)wall=tint(0x94735a,.87+.23*r(17))
 if(type===2&&design%5===3)wall=tint(0xa3745a,.91+.15*r(17))
 if(market)roof=tint(0x616265,.861+.272*r(98))
 if(key==='fr001'||key==='fr002'){wall=0x754435;roof=0x835442}
 if(key==='fr022'||key==='fr023'){wall=0xefece3;roof=0x464a4d}
 if(key==='fr003'||key==='fr024'){wall=0xe9e5df;roof=0x545456}
 if(monument){
  wall=front.form===5?0xaca696:front.form===1?0x978f84:0xe9e6dc
  roof=0x555458
 }
 if(key==='a1178724634'){wall=0xe9e4d9;roof=0x8d4437}
 if(key==='oc-yw-1069'){wall=0xb3b3ac;roof=0x848281}
 if(key==='m065'){wall=0xbfa784;roof=0xaaa798}
 if(key==='m094'||key==='m095'){wall=key==='m094'?0xd8bf8b:0xddbb73;roof=0xb7ac99}
 if(singled&&type===2){wall=tint([0xd8c3aa,0xb6afa1,0xba9a81,0x907c74][front.form],.976+.065*r(28));roof=0x686464}
 if(riverside){wall=tint(0xa66453,.937+.109*r(19));roof=tint(0x98837a,.924+.103*r(17))}
 if(key.endsWith('eastcourt-1071')){wall=0xc0c3b8;roof=0x94bba9}
 if(key.endsWith('eastcourt-1072')){wall=0xc8c7c0;roof=0xd8d8d1}
 if(key.endsWith('eastcourt-1073')){wall=0xe1dfd9;roof=0x686a6c}
 if(key.endsWith('eastcourt-1074')){wall=0xa8a8a6;roof=0xd8d7cd}
 if(key.endsWith('eastcourt-1075')){wall=0xb7b0a3;roof=0x577e94}
 const blueRidge=['oc-c5-0712','qaG04-149','oc-rooftest-1076','go1178729978','go1178729977','go1178729976','go1178724552'].includes(key)
 if(blueRidge)roof=tint(0x6b879f,.88+.29*r(42))
 if(returnWalls[key])[wall,roof]=returnWalls[key]
 if(key==='cm6816'){wall=0xc4b2a0;roof=0x867f76}
 if(key==='a1136905580'){wall=0xd5cabb;roof=0x60504a}
 if(key.startsWith('oc-mint-')){wall=0x8e8a82;roof=0x595958}
 if(key.startsWith('oc-chun-')){wall=type===4?0xcbd0cf:0x687b85;roof=0xbbbdb9}
 if(key==='oc-rooftest-1078')roof=0xdddcd3
 if(key==='oc-rooftest-1082'){roof=0x6c6b66;wall=0xcec7bb}
 if(key==='oc-rooftest-1084'){roof=0xa5998b;wall=0xe6dcca}
 if(key==='oc-rooftest-1085')roof=0x6d7071
 if(key==='oc-rooftest-1086')roof=0x955446
 if(key.startsWith('iv')){wall=tint(0xeadccc,.91+.074*r(19));roof=0xc6bfb0}
 if(key.startsWith('wy')){wall=tint(0xe9d4b1,.9+.1*r(19));roof=0xbab4a8}
 if(key.startsWith('yj')){wall=tint(0xd2c1ad,.953+.07*r(19));roof=0xa69788}
 const revisedModel=revised(key),revisedStreet=fine?revisedModel:null
 if(revisedStreet){wall=revisedStreet.wall;roof=revisedStreet.roof}
 const levels=max(1,lv),A=cos(a),C=sin(a),side=p=>-(p[0]-x)*C+(p[1]-z)*A,along=p=>(p[0]-x)*A+(p[1]-z)*C
 const typSeed=design
 const samples=rings[0].map(p=>H(...p)),y=H(px,pz),ymin=min(...samples,y),ymax=max(...samples,y)
 const g=mix(y,max(y,ymax-.4),.65)+.10,floorY=min(ymin-.52,g-.93)
 const isPitched=key!=='cb765827'&&key!=='m065'&& (blueRidge||key==='oc-rooftest-1086'||type===1||type===6||(type===0&&r(12)>.21)||(type===2&&(singled?design%5!==2:(design%5!==2&&r(12)>.38)))||(type===3&&r(12)>.83&&h<24))
 const pitch=isPitched?min((type===6?.097:type===1?.248:.227)*d,max(.68,h*(type===6?.18:type===1?.207:.255)),type===6?3.7:2.75):0
 const eave=g+h-pitch,ridge=g+h,thin=type===6
 const step=[3.16,2.9,3.2,3.23,3.35,2.45,5.22][type]*(.9+.22*r(7))
 const height=p=>eave+pitch*max(0,1-2*abs(side(p))/d)
 m.set(id,type,typSeed)
 // For a deep podium with a much narrower upper mass, the one-box distant LOD
 // tracks the tower silhouette rather than stretching the full footprint to its top.
 let overviewRect=[x,z,w,d,a]
 if(revisedModel?.opts.towerOverview){
  const [u,v,span,depth]=revisedModel.opts.tower,[fx,fz,angle]=revisedModel.frame
  overviewRect=[fx+u*cos(angle)-v*sin(angle),fz+u*sin(angle)+v*cos(angle),span,depth,angle]
 }
 overview(id-1,overviewRect,g,h,wall,roof,type,typSeed,levels)
 B[(id-1)*24+23]=(market?1:0)|(portal?2:0)|(singled?4:0)|corner
 if(!fine)return id
 if(revisedStreet){
  B[(id-1)*24+23]=64
  alongRoute(m,id,type,typSeed,revisedStreet,g,floorY,h,levels,rings,neighbours(rings[0]))
  if(key==='oc-d1-0779'){m.set(id,type,typSeed);longshanPlinth(m,key,rings[0],g,wall)}
  return id
 }
 if(returnWalls[key]){
  B[(id-1)*24+23]=64;cornerReturn(m,id,key,rings,g,floorY,h,levels);return id
 }
 if(key==='a1136905580'){
  B[(id-1)*24+23]=64;postHouse(m,id,rings,floorY);return id
 }
 if(key==='oc-yw-1069'){
  B[(id-1)*24+23]=64;renjiapo(m,id,typSeed,rings,g,floorY,h,levels)
  return id
 }
 if(key.startsWith('oc-mint-')){
  B[(id-1)*24+23]=64;mintHouse(m,id,g,floorY);return id
 }
 if(key.startsWith('oc-chun-')){
  B[(id-1)*24+23]=64;handOver(m,id,typSeed,rings,rect,g,floorY,h,levels,key);return id
 }
 if(/^oc-eastcourt-107[12]$/.test(key)){
  B[(id-1)*24+23]=64
  adjacentHalls(m,key,rect,g,h,id,typSeed)
  return id
 }
 if(key==='a1178724634'){
  B[(id-1)*24+23]=64;eaveCorner(m,rings[0],floorY,g,h,id,typSeed);return id
 }
 if(key==='oc-eastcourt-1073'){
  B[(id-1)*24+23]=64;whiteCorner(m,rings,floorY,g,h,id,typSeed);return id
 }
 if(front?.review==='dananmen'){
  B[(id-1)*24+23]=64
  const base=Math.min(g,H(x,z)+.27)
  if(!flankingGallery(m,key,base,floorY,h))newBund(m,x,z,base,w,d,a,h,levels,floorY,front,seed,key)
  return id
 }
 for(const path of rings){
  for(let j=0;j<path.length;j++){
   const l=path[j],v=path[(j+1)%path.length],L=hypot(l[0]-v[0],l[1]-v[1]);if(L<.03)continue
   const bays=max(1,round(L/step)),u=type===6&&L<5||L<1.99?1:0
   const gable=abs(side(l)-side(v))>d*.65
   const redSide=key.startsWith('rb')&&L>d*.69&&Math.abs(along(l))>w*.462&&Math.abs(along(l)-along(v))<.46
   const c=redSide||portal||corner?1:type===1&&gable&&(market||r(25)>.23)?1:u
   let start=side(l),end=side(v)
   // Interior storey heights are independent of the buried foundation wedge.
   // Starting the first window at the lowest point of the foundation put its
   // bottom half underground on sloping roads.
   const datum=g-.045
   m.panel(l,v,floorY,datum,floorY,datum,tint(wall,.63),1)
   if(key==='cb765827'&&L>20&&v[0]>l[0]){
    gardenApartment(m,id,l,v,datum,eave,levels);m.set(id,type,typSeed)
   }else if(key==='m065'&&L>50&&v[0]>l[0]){
    parishApartment(m,id,l,v,datum,eave,levels);m.set(id,type,typSeed)
   }else if(key==='cm6816'){
    m.set(id,3,typSeed)
    m.panel(l,v,datum,eave,datum,eave,wall,u,[[0,0],[max(1,round(L/3.382)),0],[max(1,round(L/3.382)),levels],[0,levels]])
    m.set(id,type,typSeed)
   }else if(sidewalk&&westMarket(m,id,key,l,v,floorY,eave))m.set(id,type,typSeed)
   else m.panel(l,v,datum,eave,datum,eave,wall,c,[[0,0],[bays,0],[bays,levels],[0,levels]])
   if(redSide)redEnd(m,l,v,g,h,levels,wall,id,typSeed)
   if(pitch>0){
    let segments=[l]
    if(start*end<0){let t=start/(start-end);segments.push([mix(l[0],v[0],t),mix(l[1],v[1],t)])}
    segments.push(v)
    for(let j=0;j<segments.length-1;j++){
     const aa=segments[j],bb=segments[j+1],ha=height(aa),hb=height(bb)
     if(max(ha,hb)<eave+.016)continue
     const f=[[aa[0],eave,aa[1]],[bb[0],eave,bb[1]]]
     if(hb>eave+.01)f.push([bb[0],hb,bb[1]])
     if(ha>eave+.01)f.push([aa[0],ha,aa[1]])
     m.face(f,wall,1)
    }
   }
  }
 }
 if(moziReturns.includes(key))moziReturn(m,key,rings[0],g,eave-g,typSeed,neighbours(rings[0]))
 const faces=triangles(rings)
 const expand=type===1?.40:type===0?.235:type===6?.28:.075
 const projected=(p,s)=>{
  // The rear eave of the Daobashi corner shop faces a 20 cm party gap.
  // Leave the original tiled overhang on the street side only.
  const e=key==='fr021'&&s<0?.112:expand
  return [p[0]-C*s*e,height(p)-abs(s)*e*pitch*2/d,p[1]+A*s*e]
 }
 for(const tri of faces){
  if(!pitch){m.face(tri.map(p=>horizontal(p,ridge)),roof,2,null,[0,1,0]);continue}
  for(const dir of [-1,1]){
   const part=split(tri,side,dir===1)
   if(part.length<3||abs(polyArea(part))<.001)continue
   const uv=part.map(p=>[max(0,along(p)+w*.5),max(0,side(p)+d*.5)])
   const coords=part.map(p=>projected(p,side(p)*2/d))
   m.face(coords,qingForkRoofTones.get(key)?.[dir===1?0:1]??roof,thin?4:3,uv)
  }
 }
 if(pitch&&(market||singled||type===1&&w*d<520&&rings[0].length<9)){
  // A real crest along each clipped ridge. Do not bridge gaps left by narrow courtyards.
  const cuts=[]
  for(const ring of rings)for(let k=0;k<ring.length;k++){
   const p=ring[k],q=ring[(k+1)%ring.length],s=side(p),e=side(q)
   if((s<0)!==(e<0))cuts.push(mix(along(p),along(q),s/(s-e)))
  }
  cuts.sort((a,b)=>a-b)
  for(let t=0;t+1<cuts.length;t+=2){
   const l=cuts[t],r=cuts[t+1],u=(l+r)*.5
   if(r-l<1.85)continue
   m.box(x+u*A,ridge+.051,z+u*C,r-l+.112,.198,.273,tint(roof,1.243),a,1,false,tint(roof,1.13))
   if(market){
    m.box(x+u*A,ridge+.172,z+u*C,r-l+.164,.068,.348,tint(roof,.856),a,1)
    for(const side of [-1,1]){
     const p=side<0?l:r
     m.box(x+p*A,ridge+.221,z+p*C,.143,.327,.277,tint(roof,1.19),a,1)
    }
   }
  }
 }
 if(key==='oc-rooftest-1082'){
  // Two roof lights over the wide space behind the north-facing shops.
  for(const [cx,cz,span,depth,angle] of [[-2096.8,2484.6,22,15,.14],[-2069.6,2489,12.8,21.3,.276]]){
   const pane=(u,v,w,d,y,h,c)=>m.box(cx+cos(angle)*u-sin(angle)*v,ridge+y,cz+cos(angle)*v+sin(angle)*u,w,h,d,c,angle,1)
   pane(0,0,span+.4,depth+.4,.165,.37,0x97968e)
   pane(0,0,span,depth,.397,.130,0x455762)
   for(let j=0;j<11;j++)pane((j/10-.5)*span,0,.128,depth,.475,.085,0xa7a8a7)
   for(let j=0;j<9;j++)pane(0,(j/8-.5)*depth,span,.113,.49,.087,0x858482)
  }
 }else if(key==='oc-rooftest-1085'){
  const h=[[-1214.4,2521.5],[-1184.8,2521.2],[-1184.4,2555.1],[-1214,2555.3]].map(p=>horizontal(p,ridge+.044))
  const left=[-1206.6,ridge+1.64,2538.13],right=[-1192.4,ridge+1.64,2538.05]
  m.quad(h[0],left,right,h[1],roof,3)
  m.tri(h[1],right,h[2],roof,3)
  m.quad(h[2],right,left,h[3],roof,3)
  m.tri(h[3],left,h[0],roof,3)
 }else if(!pitch&&clearance>2.32&&h>6&&type!==0){
  const f=min(1,clearance/4.6),cw=min(7.2,clearance*1.34),cd=min(clearance*.92,4.2)
  const coreH=min(3.36,max(1.6,h*.073))
  m.box(px,ridge+coreH/2,pz,cw,coreH,cd,tint(wall,.91),a,1,false,tint(roof,1.09))
  if(type===4&&clearance>5&&w>22){
   m.box(px-r(82)*.5,ridge+coreH+.28,pz,cw+1.25,.57,cd+1.12,0xb3aaa1,a)
  }
 }
 if(riverside){
  const xyz=(u,v)=>[x+u*A-v*C,z+u*C+v*A]
  const n=w>62?3:2,step=w/n
  for(let j=0;j<n;j++){
   const center=step*(j+.5)-w/2,core=xyz(center,-d*.24)
   m.box(core[0],ridge+1.025,core[1],6.63,2.18,4.201,0x9e604d,a,1,false,0xab9e8e)
   m.box(core[0],ridge+2.35,core[1],7.38,.472,4.802,0xd4a790,a)
   for(const dir of [-1,1]){
    let p=xyz(center+step*dir*.29,d*.39)
    m.box(p[0],ridge+.478,p[1],3.816,1.215,1.01,0xb17158,a,1,false,0xc49678)
    p=xyz(center+step*dir*.19,d*.46)
    m.box(p[0],g+h*.51,p[1],.652,h*.994,.262,0x914832,a)
   }
  }
 }
 // Extra facade geometry is materialised around the viewer from these metric rings.
 return id
}
for(let n=0;n<tileList.length;n++){
 const [x,z,rows]=tileList[n]
 const m=new Mesh();m.name='安庆街坊 '+n
 for(const row of rows){
  const start=m.data.length
  structure(m,row)
  if(row[7]){
   const t=extent(row,registry[row[0]-1][0])
   for(let i=start;i<m.data.length;i+=11)include(t,m.data[i],m.data[i+1],m.data[i+2])
   if(t.out>3)throw Error('Out of range before compression: '+JSON.stringify(summary(t,registry[row[0]-1][0])))
  }
 }
 const path=dir+n+'.glb'
 const size=m.write(path,x,z,m.inscriptions?.length ? .006 : .02,{trades:m.trades,foliage:m.foliage,signs:m.inscriptions})
 const row=[x,z,nid,rows.length,size,+rows.some(b=>b[7])]
 const subset=streamSubset(rows,m.data)
 spec.push(subset?[...row,subset]:row)
 nid+=rows.length;vert+=m.total;tris+=m.idx.length/3
 bytes+=size;maxFile=max(maxFile,size)
}
fs.writeFileSync(out+'skyline.bin',B);save(out+'blocks.json',spec)
console.log('glTF / blocks / total bytes / max tile / vertices / triangles',nid,spec.length,bytes,maxFile,vert,tris)
