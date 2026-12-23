import {westGround} from './west23-ground.mjs'
import {schoolGrounds} from './school-grounds.mjs'
import {Mesh,grid,H,out,read,triangles,polyArea,mix,clamp,tint,ring2} from './geometry.mjs'
const {cos,sin,hypot,max,min,round,PI}=Math
const fields=read(out+'spaces.json'),furn=read(out+'furniture.json')
const line=0xf1ecd5,mark=0xe5e4d5
function frame(x,z,a){
 const c=cos(a),s=sin(a)
 return (u,v)=>[x+c*u-s*v,z+s*u+c*v]
}
function pt(p,e){return [p[0],H(...p)+e,p[1]]}
function surface(m,ps,e,col){
 if(ps.length<3)return
 let q=ps.map(p=>pt(p,e));if(polyArea(ps)>0)q=q.reverse()
 m.face(q,col,1,null,[0,1,0])
}
function quad(m,f,u,v,w,d,e,col){
 surface(m,[f(u-w/2,v-d/2),f(u+w/2,v-d/2),f(u+w/2,v+d/2),f(u-w/2,v+d/2)],e,col)
}
function path(m,f,ps,r,e,col){
 for(let i=1;i<ps.length;i++){
  const [x,z]=f(...ps[i-1]),[X,Z]=f(...ps[i]),d=hypot(x-X,z-Z)
  if(d<.001)continue
  const steps=Math.ceil(d/7)
  const a=(Z-z)/d*r,b=-(X-x)/d*r
  for(let n=0;n<steps;n++){
   const u=mix(x,X,n/steps),v=mix(z,Z,n/steps),U=mix(x,X,(n+1)/steps),V=mix(z,Z,(n+1)/steps)
   surface(m,[[u+a,v+b],[u-a,v-b],[U-a,V-b],[U+a,V+b]],e,col)
  }
 }
}
function square(m,f,x,z,w,d,r,e,col){
 path(m,f,[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2],[x-w/2,z-d/2]],r,e,col)
}
function arc(x,z,w,d,n=32,a=0,b=2*PI){
 return Array.from({length:n+1},(_,i)=>[x+w*cos(mix(a,b,i/n)),z+d*sin(mix(a,b,i/n))])
}
function oval(m,f,w,d,tracks=5,track=0xae573c){
 const r=d/2,offset=w/2-r
 const outline=j=>[...arc(offset,0,r+j,r+j,28,-PI/2,PI/2),...arc(-offset,0,r+j,r+j,28,PI/2,1.5*PI),[offset,-r-j]]
 const edge=outline(tracks*1.18)
 const inner=outline(0)
 for(let i=0;i<edge.length-1;i++){
  surface(m,[f(...inner[i]),f(...edge[i]),f(...edge[i+1]),f(...inner[i+1])],.15,track)
 }
 for(let j=0;j<=tracks;j++)path(m,f,outline(j*1.18),.043,.18,j===0||j===tracks?0xf0e5ce:track===0x4e719b?0xa3bed6:0xdbb099)
}
function game(m,f,w,d,football,baseY){
 const a=w/2,b=d/2
 for(let j=0;j<12;j++){
  const n=5
  for(let k=0;k<n;k++)quad(m,f,-a+(j+.5)*w/12,-b+(k+.5)*d/n,w/12+.02,d/n+.02,baseY,football?j%2?0x699456:0x729c5f:j%2?0x6f9688:0x72978b)
 }
 const e=baseY+.075,r=football?.083:.047
 square(m,f,0,0,w,d,r,e,line)
 path(m,f,[[0,-b],[0,b]],r,e,line)
 const rad=football?w*.083:d*.10
 path(m,f,arc(0,0,rad,rad),r,e,line)
 for(let side of [-1,1]){
  const x=side*a,u=football?w*.157:w*.193,v=football?d*.57:d*.32
  square(m,f,x-side*u/2,0,u,v,r,e,line)
  if(football){
   square(m,f,x-side*w*.029,0,w*.058,d*.246,r,e,line)
   path(m,f,arc(x-side*w*.108,0,w*.09,w*.09,14,PI*(side>0?.68:-.32),PI*(side>0?1.32:.32)),r,e,line)
   const [gx,gz]=f(x,0)
   const half=min(3.66,d*.082),gy=H(gx,gz)+e
   let a1=f(x,-half),a2=f(x,half)
   m.pole(a1[0],a1[1],gy,gy+2.34,.061,line,5);m.pole(a2[0],a2[1],gy,gy+2.34,.061,line,5)
   m.beam([a1[0],gy+2.34,a1[1]],[a2[0],gy+2.34,a2[1]],.067,line,5)
  }else{
   path(m,f,arc(x-side*u,0,d*.132,d*.132),r,e,line)
   path(m,f,arc(x-side*w*.059,0,d*.41,d*.41,20,PI*(side>0?.5:-.5),PI*(side>0?1.5:.5)),r,e,line)
  }
 }
}
const surfaceMeshes=new Map()
function batch(x,z){
 const a=round(x/2200),b=round(z/2200),k=a+','+b
 if(!surfaceMeshes.has(k))surfaceMeshes.set(k,{x:a*2200,z:b*2200,m:new Mesh()})
 return surfaceMeshes.get(k).m
}
// The campus on B1 has two OSM playing pitches inside one running oval.
// Map the oval separately so its end caps stay clear of all roof footprints.
const measuredTracks=read('work/athletics.json')
function infield(m,f,w,d,col,lift=.052){
 const r=d*.5,l=w*.5-r,count=Math.ceil(l*.45),end=16,n=end*2+count,p=(j,i)=>{
  const u=j<end?j/end:j>n-end?(n-j)/end:1
  let x=j<end?-l-r*cos(u*PI/2):j>n-end?l+r*cos(u*PI/2):l*(2*(j-end)/count-1)
  return f(x,r*sin(u*PI/2)*i/7)
 }
 for(let j=0;j<n;j++)for(let i=-7;i<7;i++)surface(m,[p(j,i),p(j+1,i),p(j+1,i+1),p(j,i+1)],lift,col)
}
for(const [key,x,z,w,d,a,n]of measuredTracks){
 if(key==='a4')continue
 const f=frame(x,z,a),m=batch(x,z)
 if(!n){
  for(let i=0;i<12;i++)for(let j=0;j<7;j++)quad(m,f,(i-5.5)*5.037,(j-3)*4.463,5.04,4.484,.062,0xb46249)
  infield(m,f,w,d,0x698b45,.178)
 }else{
  const blue=key==='a3',base=blue?0x5479a3:key==='c6'?0x8f4939:0x965440
  infield(m,f,w-.4,d-.4,base)
  if(!blue)infield(m,f,w-2*n*1.18+.6,d-2*n*1.18+.6,0x668654,.098)
  oval(m,f,w-2*n*1.18,d-2*n*1.18,n,blue?0x4e719b:0xb05840)
 }
}
for(const [id,k,sport,x,z,w,d,a,area,rings] of fields){
 const m=batch(x,z),f=frame(x,z,a)
 if(k==='pitch'&&sport==='soccer'&&w>39&&d>20){
  const campus=id==='a841681107'||id==='a841680986'||id==='a841681038'||id==='a841681147'||id==='a1582019011'
  if(id==='a610781356'||id==='a577339096')continue
  let pitchW=w*.94,pitchD=d*.92
  if(campus||area/(w*d)<.918){
   let D=campus?d+5.1:d-14,W=campus?w+29:w-14
   if(id!=='a396640247')oval(m,f,W,D,5)
   pitchW=campus?w*.933:min(w*.62,105);pitchD=campus?d*.937:min(d*.61,67)
  }
  game(m,f,pitchW,pitchD,true,.164)
 }else if(k==='pitch'&&sport==='basketball'&&d>=11&&w/d<2.6&&w<36){
  // The two west-campus OSM courts are inset in the footprint of the
  // oval, below. Do not paint a second displaced pair through the track.
  if(!['a841681143','a841681144'].includes(id))game(m,f,w*.893,d*.89,false,.17)
 }else if(k==='pitch'&&sport==='tennis'){
  square(m,f,0,0,w*.87,d*.78,.058,.142,line)
  path(m,f,[[0,-d*.45],[0,d*.45]],.06,.17,line)
 }else if(k==='swimming_pool'){
  for(const tri of triangles(rings.map(path=>path.map(([u,v])=>[u,-v]))))surface(m,tri,.121,0x539caa)
 }
}
function floorTri(m,a,b,c,depth=0){
 const d=Math.max(hypot(a[0]-b[0],a[1]-b[1]),hypot(a[0]-c[0],a[1]-c[1]),hypot(b[0]-c[0],b[1]-c[1]))
 if(depth>2||d<12){surface(m,[a,b,c],.213,0x6e7274);return}
 const mid=(x,y)=>[(x[0]+y[0])/2,(x[1]+y[1])/2]
 const ab=mid(a,b),bc=mid(b,c),ca=mid(c,a)
 for(const q of [[a,ab,ca],[ab,b,bc],[bc,c,ca],[ca,ab,bc]])floorTri(m,...q,depth+1)
}
for(const rings of read('work/plates.json')){
 const m=batch(...rings[0][0])
 m.set(31005)
 for(const face of triangles(rings))floorTri(m,...face)
 m.set(0)
}
const byRoad=new Map()
for(const [x,z,a,w,ri,mode] of furn.cross){
 let bb=byRoad.get(ri)||[]
 if(bb.some(q=>hypot(x-q[0],z-q[1])<5.9))continue
 bb.push([x,z]);byRoad.set(ri,bb)
 const m=batch(x,z),f=frame(x,z,a)
 m.set(31006)
 const n=round((w-1)/.86)
 for(let j=0;j<n;j++){
  quad(m,f,0,(j+.5-n/2)*.86,min(4.8,2.98+w*.05),.41,.278,mark)
 }
 if(mode)quad(m,f,2.77,mode===2?0:-w*.237,.214,mode===2?w*.901:w*.437,.282,mark)
 m.set(0)
}
schoolGrounds({frame,batch,quad,square,path,arc,infield,oval,surface})
westGround({frame,batch,surface,quad,path,square})
const manifest=[]
for(const o of surfaceMeshes.values()){
 if(!o.m.total)continue
 const name='p'+manifest.length+'.glb'
 o.m.name='路口与运动场'
 const size=o.m.write(out+'map/'+name,o.x,o.z,.01)
 manifest.push([o.x,o.z,name,size])
}
console.log('street patches',manifest.length,'bytes',manifest.reduce((s,t)=>s+t[3],0))
import fs from 'node:fs'
fs.writeFileSync(out+'surfaces.json',JSON.stringify(manifest))
