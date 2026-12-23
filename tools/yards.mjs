import {xiaosuGround} from './xiaosu-ground.mjs'
import {bundYards} from './bund-yards.mjs'
import {minglunTerrace} from './minglun.mjs'
import {northGround} from './north23-ground.mjs'
import {east23Ground} from './east23-ground.mjs'
import {riverJunction} from './river-junction.mjs'
import {shrubbery} from './planting.mjs'
import {renminGrounds} from './renmin-grounds.mjs'
import {schoolStreet} from './jin-grounds.mjs'
import {qingPassages} from './qing-passages.mjs'
import {bankPlaza} from './bank-528.mjs'
import {terrace} from './east-court.mjs'
import {Frame} from './architecture.mjs'
import {H,read,save,out,Mesh,triangles,polyArea,rand,tint} from './geometry.mjs'
const {abs,hypot,round,min,max}=Math,groups=new Map()
function vertex([x,z],y){return [x,H(x,z)+y,z]}
function fill(m,a,b,c,tone,light,depth=0){
 const points=[a,b,c],d=points.map((p,i)=>hypot(p[0]-points[(i+1)%3][0],p[2]-points[(i+1)%3][2]))
 const best=d.indexOf(max(...d)),p=points[best],q=points[(best+1)%3],r=points[(best+2)%3]
 if(d[best]>8.1&&depth<7){
  const mid=vertex([(p[0]+q[0])/2,(p[2]+q[2])/2],light)
  if(d[best]>41||abs(mid[1]-(p[1]+q[1])/2)>.032){
   fill(m,p,mid,r,tone,light,depth+1);fill(m,mid,q,r,tone,light,depth+1);return
  }
 }
 if(polyArea([[a[0],a[2]],[b[0],b[2]],[c[0],c[2]]])>0)[a,b]=[b,a]
 m.tri(a,b,c,tone,9,null,[0,1,0])
}
// A stable per-polygon seed preserves colours across independent tile edits.
for(const [x,z,v,p,seed,file] of read('work/grounds.json')){
 const key=x+','+z
 if(!groups.has(key)){
  const m=new Mesh();m.name='院落和建筑周边铺地';groups.set(key,{x,z,m,file})
 }
 if(!Number.isSafeInteger(seed)||groups.get(key).file!==file)throw Error('院落分块或序号无效 '+key)
 const m=groups.get(key).m,col=tint([0xb5ac9d,0xb6b3a9,0xb0aea4,0x76904e,0x746e62][v],.91+.142*rand(seed)),y=[.082,.073,.061,.055,.073][v]
 for(const f of triangles(p))fill(m,...f.map(q=>vertex(q,y)),col,y)
}
// The narrow wings between the pairs of tiled roofs are open covered
// passages. Retain their voids instead of adding very small houses.
const court=groups.get('-2496,3120')
if(court)riverJunction(court.m)
if(court)for(const [x,z,l,a] of read('work/passages.json')){
 const f=new Frame({mesh:court.m,lod:0},x,H(x,z)+.079,z,a).set(9,51)
 const L=l*.5+.38
 for(let s of [-1,1]){
  f.box(s*1.243,3.133,0,.179,.258,2*L,0x5f3e2f)
  f.face([[0,3.81,-L],[0,3.81,L],[s*1.759,3.222,L],[s*1.759,3.222,-L]].map(v=>v),0x505251,3,[[0,0],[2*L,0],[2*L,1.78],[0,1.78]])
  f.box(s*1.68,3.186,0,.175,.124,2*L,0x5b5450)
  for(let j of [-1,0,1])f.box(s*1.256,1.364,(L-.252)*j,.151,3.654,.15,0x633b2e)
 }
 f.box(0,3.844,0,.263,.159,2*L+.051,0x65665f)
}
terrace(groups.get('-624,3120').m)
// Low stone planter edges outside the podium. The number of trees and
// the exact joint pattern are estimates, not a street-tree inventory.
for(const [x,z,a] of read('work/chun-planters.json')){
 const m=groups.get(Math.round(x/624)*624+','+Math.round(z/624)*624).m
 const f=new Frame({mesh:m,lod:0},x,H(x,z)+.075,z,a).set(9,39)
 f.box(0,.124,0,5.875,.386,1.91,0xa7a094)
 f.box(0,.345,0,6.03,.126,2.08,0xd1cdc2)
 f.box(0,.429,0,5.517,.097,1.558,0x615744)
 if(z<2610){
  // The low planting and semicircular iron arches are visible from
  // above the junction. Keep the plinth out of the centre walk.
  for(const k of [-1,1])shrubbery(f.at(k*1.489,0,0),2.292,1.307,.465,.467,round(x*13+k),0x5b793e)
  const marble=0x475850
  for(const v of [-.194,.194]){
   for(const k of [-1,1])f.box(k*2.15,1.14,v,.069,1.53,.073,marble)
   const point=j=>[2.15*Math.cos(j*Math.PI/16),1.904+1.541*Math.sin(j*Math.PI/16),v]
   for(let j=0;j<16;j++){
    f.bar(point(j),point(j+1),.076,.097,marble)
    if(v>0&&j%2===0){
     const [u,y]=point(j)
     f.box(u,y,0,.063,.081,.448,marble)
    }
   }
  }
  for(let i=0;i<14;i++){
   const x=-2.41+i*.371
   for(let s of [-1,1])f.pole(x,.648*s,.674,.944+rand(i+19)*.093,.094,(i+s)%3?0x984639:0xddae52,6,1,.172)
  }
 }else{
  for(let j=-4;j<=4;j++)if(j)f.box(.591*j,.507+.071*rand(j+414),0,.636,.48+rand(j+818)*.188,1.534,tint(0x637643,.847+.315*rand(j+17)))
 }
}
schoolStreet(groups.get('-2496,1872').m)
qingPassages(groups.get('-2496,2496').m)
bankPlaza(new Frame({mesh:groups.get('-2496,2496').m,lod:2}))
renminGrounds(groups)
minglunTerrace(groups.get('-2496,2496').m)
northGround(groups)
bundYards(groups)
east23Ground(groups)
xiaosuGround(groups)
const tiles=[]
let tris=0
for(const {x,z,m,file} of groups.values()){
 if(!/^y\d+\.glb$/.test(file))throw Error('无效院落文件名')
 const bytes=m.write(out+'map/'+file,x,z,.011,{signs:m.inscriptions});tris+=m.idx.length/3
 if(bytes)tiles.push([x,z,file,bytes,637,451])
}
save(out+'yards.json',tiles)
console.log('sidewalk tiles',tiles.length,'triangles',tris,'bytes',tiles.reduce((s,o)=>s+o[3],0))
