import * as T from '../lib/three.js'
import {clamp,mix} from './geo.js'
import {stair} from './steps.js'
import {streetMaterial} from './paving.js'
const {min,max,abs,sqrt,round,hypot,floor}=Math
function sampleWay(p){
 const cumulative=[0]
 for(let i=1;i<p.length;i++)cumulative.push(cumulative.at(-1)+hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
 const L=cumulative.at(-1)
 let k=0
 function at(s){
  s=clamp(s,0,L)
  while(k&&cumulative[k]>s)k--
  while(k+2<p.length&&cumulative[k+1]<s)k++
  let f=(s-cumulative[k])/(cumulative[k+1]-cumulative[k]||1),a=p[k],b=p[k+1]
  return [mix(a[0],b[0],f),-mix(a[1],b[1],f)]
 }
 return {at,L}
}
function median(row,s){
 if(!row)return 0
 const [d,p]=row,n=min(p.length-1,s/d),j=floor(n),a=p[j],b=p[min(p.length-1,j+1)]
 return a&&b?mix(a,b,n-j):a||b
}
export function buildSections(env,rows,sections,group){
 const batches=new Map(),material=streetMaterial(env),ground=env.grid.height
 function batch(x,z){
  const u=round(x/705),v=round(z/705),key=u+':'+v
  if(!batches.has(key))batches.set(key,{pos:[],rid:[],profile:[],extra:[],idx:[],normal:[]})
  return batches.get(key)
 }
 for(const [key,[mode,records]]of Object.entries(sections)){
  const ri=+key,[id,name,type,width,lanes,one,,path]=rows[ri]
  const {at,L}=sampleWay(path),med=env.dividers[key]
  const walkway=mode<=9,waterfront=mode===11,major=mode===12||mode===11
  const shade=(one?-1:1)*((id==='w458969002'?16:id==='w458968998'?4:mode)*10+lanes)
  const baseY=walkway?.116:major?.164:type==='service'?.096:.119
  let prev=null,block=null,base=0
  for(let it=0;it<records.length;it++){
   const [station,left,right,weight]=records[it],s=station/10
   const [ax,az]=at(s-.77),[x,z]=at(s),[bx,bz]=at(s+.77)
   const len=hypot(bz-az,bx-ax)||1
   const nx=(az-bz)/len,nz=(bx-ax)/len,dist=median(med,s)
   const rim=width*.5
   let inside=dist?min(rim,dist*.5+.011):rim,outside=rim
   if(mode===10){inside+=1.03;outside-=.07}
   const bias=walkway?0:(outside-inside)*.5,half=walkway?rim:(outside+inside)*.5
   const l=left*.05,r=right*.05
   const hl=floor((weight%121)/11)*.1,hr=(weight%11)*.1
   const h=waterfront?env.streetHeight:ground
   const centre=ground(x,z)
   let height=baseY
   if(mode===9&&s>185)height=.143
   const dual=one&&dist>0
   const fade=floor(weight/121)*.1
   const island=dual?dist-2*inside:0
   let line=[]
   function vertex(u,up=0,face=0,zone=0,trans=0){
    const X=x+u*nx,Z=z+u*nz
    let y=h(X,Z)
    if(mode===5&&s>=8.37&&s<=25.3){
     const q=clamp((s-stair.side)/(stair.join-stair.side),0,1)
     y=mix(stair.low,stair.top,q)-height-.009
    }
    if(waterfront&&nz>.64&&u>0)y=max(y,h(x,z))
    const point=[X,y+height+up,Z,u-bias,zone,trans,face]
    line.push(point)
   }
   if(walkway){
    // Extra vertices hold each edge on steep, triangulated ground.
    const gutter=mode===5
    vertex(-l,-.014,0,0,-1)
    if(gutter){
     vertex(-min(l*.83,1.92),-.017,0,0,-.648)
     vertex(-min(l*.721,1.647),-.034,0,0,-.552)
     vertex(-min(l*.597,1.417),-.016,0,0,-.433)
    }
    if(mode===6||mode===9)vertex(-min(l*.74,5),0,0,0,-.5)
    vertex(0,.007)
    if(gutter){
     vertex(min(r*.597,1.417),-.016,0,0,.433)
     vertex(min(r*.721,1.647),-.034,0,0,.552)
     vertex(min(r*.83,1.92),-.017,0,0,.648)
    }
    if(mode===6||mode===9)vertex(min(r*.74,5),0,0,0,.5)
    vertex(r,-.014,0,0,1)
   }else{
    const verge=dual&&island>.67?1:0
    const rise=major?.141:mode===10?.126:.113
    const leftCurb=hl*rise,rightCurb=hr*rise
    const a=max(inside+.007,l),b=max(outside+.007,r)
    // Two distinct strips meet at each curb. An almost flush ramp replaces
    // the upright stone near a crossing. A lowered edge closes the outermost apron.
    vertex(-a,-.27,1,2,hl)
    vertex(-a,.66*leftCurb,0,verge,hl)
    vertex(-inside-.052,leftCurb,0,verge,hl)
    vertex(-inside,0,1,0,hl)
    vertex(0,.013,0,0,1)
    vertex(outside,0,0,0,hr)
    vertex(outside+.052,rightCurb,-1,0,hr)
    vertex(b,.66*rightCurb,0,0,hr)
    vertex(b,-.27,-1,2,hr)
   }
   const data={line,s,x,z,shade,ri,half,fade,island,nx,nz,dual}
   if(prev){
    const chunk=batch((x+prev.x)*.5,(z+prev.z)*.5)
    function add({line,s,shade,ri,half,fade,island,nx,nz,dual}){
     const first=chunk.pos.length/3
     for(const [X,Y,Z,u,zone,trans,face]of line){
      chunk.pos.push(X,Y,Z);chunk.rid.push(ri)
      chunk.profile.push(u,s,half,shade)
      chunk.extra.push(zone,trans,fade,dual?island+2:-2)
      if(mode===5&&s>35.66){
      const sx=ground(X-.55,Z)-ground(X+.55,Z),sz=ground(X,Z-.55)-ground(X,Z+.55)
      const q=hypot(sx,1.1,sz)
      chunk.normal.push(sx/q,1.1/q,sz/q)
     }else chunk.normal.push(nx*face*.675,sqrt(1-face*face*.455625),nz*face*.675)
     }
     return first
    }
    let j=chunk===block?base:add(prev),k=add(data)
    for(let i=1;i<line.length;i++)chunk.idx.push(j+i-1,j+i,k+i-1,k+i-1,j+i,k+i)
    base=k;block=chunk
   }
   prev=data
  }
 }
 for(const block of batches.values()){
  const g=new T.BufferGeometry(),put=(k,v,n)=>g.setAttribute(k,new T.Float32BufferAttribute(v,n))
  put('position',block.pos,3);put('normal',block.normal,3);put('road',block.profile,4);put('quay',block.extra,4)
  g.setAttribute('_rid',new T.Uint16BufferAttribute(block.rid,1))
  g.setIndex(block.idx);g.computeBoundingSphere();g.computeBoundingBox()
  const mesh=new T.Mesh(g,material);mesh.name='老城路面 · 人行道与路缘'
  mesh.receiveShadow=true;group.add(mesh)
 }
 env.crossSections=sections
}
