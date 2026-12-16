import {Mesh,read,save,grid,H,out,polyArea,triangles,ring2,clamp,mix,rand,tint,rotate,blend} from './geometry.mjs'
const {cos,sin,atan2,hypot,round,abs,max,min,floor,ceil,PI}=Math
import {transition} from './fringe-terrace.mjs'
const fringe=process.argv.includes('--fringe')
const bund=read('work/bund.json'), docks=read('work/piers.json')
const stone=0xbfb49d,lime=0xd8cfbc,iron=0x43555c,base=0x857d70,paint=0x637776
const data=new Map(),list=[]
function batch(x,z,kind=0){
 const w=kind?320:920,X=round(x/w)*w,Z=round(z/w)*w,key=[X,Z,kind].join(',')
 if(!data.has(key)){
  const m=new Mesh()
  m.name=kind?'滨江栏杆与台阶':'江堤、栈桥与趸船'
  data.set(key,{m,X,Z,kind})
 }
 return data.get(key).m
}
const plane=(m,a,b,c,d,col,flag=1)=>m.face([a,b,c,d],col,flag,null,[0,1,0])
const interp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
function section(x){
 const pos=clamp((x-bund[0][0])/5,0,bund.length-1.00001),k=floor(pos)
 return interp(bund[k],bund[k+1],pos-k)
}
const [west,east]=[-3080,1470]
const access=[-2823,-2493,-2408,-2252,-2074,-1911,-1806,-1777,-1643,-1538,-1293,-1166,-1045,-900,-815,-650,-351,-202,-43,83,225,378,591,832,923,1140,1350]
const wide=[-2823,-1777,-1643,-1045,-815]
const get=x=>{
 const [,road,bank,y]=section(x)
 const h=max(y,H(x,road))
 const apron=bank-(fringe?36:x< -720?12.7:Math.min(24,(bank-road)*.21)),wall=road+10.4
 const lowerY=max(H(x,apron-2.15),H(x,apron),fringe?15.49:0)+.149
 return {x,road,bank,y:h,apron,wall,lowerY}
}
function prepare(a,k,y){return [a.x,y,a[k]]}
function strip(m,a,b,p,q,h,k,col,flag=1){
 plane(m,[a.x,h(a),q(a)],[b.x,h(b),q(b)],[b.x,k(b),p(b)],[a.x,k(a),p(a)],col,flag)
}
function roadEdge(a){return a.road+5.36}
const top=a=>a.y+.195
const end=a=>a.wall,mid=a=>a.apron,foot=a=>a.bank
function bank(a,b){
 const m=batch(a.x,a.road)
 const x=(a.x+b.x)/2,gate=access.find(s=>abs(s-x)<(wide.includes(s)?5.5:3.4))
 // White limestone promenade and built granite retaining wall. Elevations in metres.
 const ya=top(a),yb=top(b),d=abs(b.x-a.x)
 strip(m,a,b,roadEdge,end,top,top,gate?0xb5a488:0xd0c4ad,9)
 for(const [s,t,c] of [[.18,.36,0x938c7e],[.48,.56,0xe1d8c6],[2.68,2.79,0xb4a58e]])strip(m,a,b,h=>h.wall-t,h=>h.wall-s,h=>top(h)+.021,h=>top(h)+.021,c)
 const na=[a.x,a.wall],nb=[b.x,b.wall]
 m.panel(na,nb,6,ya,6,yb,tint(0xada493,.976+rand(round(x/3))*.044),10)
 m.panel([a.x,a.wall+.02],[b.x,b.wall+.02],ya-.84,ya-.7,yb-.84,yb-.7,0x918572)
 m.panel([a.x,a.wall+.027],[b.x,b.wall+.027],ya-.36,ya,yb-.36,yb,0xd0c7ad)
 if(!gate){
  m.bar([a.x,ya+.34,a.wall-.16],[b.x,yb+.34,b.wall-.16],.36,.71,0xd8cfba)
  m.bar([a.x,ya+.674,a.wall-.16],[b.x,yb+.674,b.wall-.16],.437,.113,0xeee3ca)
  m.bar([a.x,ya+.992,a.wall-.17],[b.x,yb+.992,b.wall-.17],.066,.071,iron)
  const near=batch(x,a.wall,1)
  for(let j=0;j<2;j++){
   const t=j/2
   near.box(mix(a.x,b.x,t),mix(ya,yb,t)+.854,mix(a.wall,b.wall,t)-.17,.074,.33,.072,iron)
  }
  if(a.x%8===0)near.box(a.x,ya+.492,a.wall-.175,.36,1.077,.425,lime)
 }
 // Lower footpath and a sloping apron end at the actual OSM bank.
 if(fringe&&(x>=176&&x<220||x< -2992&&x>=-3000))return
 const lower=h=>h.lowerY
 const first=h=>h.apron-2.18,second=h=>h.apron+2.23
 strip(m,a,b,first,second,lower,lower,0xc5b59b,9)
 m.panel([a.x,second(a)],[b.x,second(b)],a.lowerY-1.42,a.lowerY,b.lowerY-1.42,b.lowerY,0x928978,10)
 strip(m,a,b,h=>second(h)-.29,second,h=>h.lowerY+.035,h=>h.lowerY+.035,lime)
 if(x< -570&&x> -2900){
  for(let j=0;j<4;j++){
   const offset=h=>mix(second(h),foot(h),j*.25),next=h=>mix(second(h),foot(h),(j+1)*.25)
   const elev=h=>H(h.x,offset(h))+.081,far=h=>H(h.x,next(h))+.081
   strip(m,a,b,offset,next,far,elev,tint(0x9d9486,.91+.09*rand(j*90+round(x))),10)
  }
 }else if(x>-555&&x<255){
  // Short inner promenade follows the verified riverfront park trace.
  const c=h=>h.wall+(h.apron-h.wall)*.52+2.8*sin(h.x*.021)
  const u=h=>c(h)-1.21,v=h=>c(h)+1.21
  strip(m,a,b,u,v,h=>H(h.x,v(h))+.1,h=>H(h.x,u(h))+.1,0xb6aea1,9)
 }
}
for(let x=west;x<east;x+=4)if(!fringe||x< -2992||x>=176)bank(get(x),get(x+4))
function steps(x){
 const a=get(x),m=batch(x,a.wall,1)
 const w=wide.includes(x)?7.9:4.89
 const z=a.wall-.02,Z=a.apron-1.45,top=a.y+.24,btm=a.lowerY+.094
 const n=ceil((top-btm)/.17)
 const tread=(Z-z)/n,h=(top-btm)/n
 if(tread<.212)return
 for(let j=0;j<n;j++){
  const z0=z+j*tread,z1=z0+tread,y=top-h*j
  const c=j%5?0xbab3a2:0xc7bda6
  m.face([[x-w/2,y,z1],[x+w/2,y,z1],[x+w/2,y,z0],[x-w/2,y,z0]],c,9)
  m.wall([x-w/2,z1],[x+w/2,z1],y-h-.012,y,0x948b7e,10)
 }
 for(let sign of [-1,1]){
  const X=x+sign*w/2
  for(let j=0;j<n;j+=5){
   let y=top-h*j
   m.box(X,y+.474,z+j*tread,.109,1.04,.107,iron)
  }
  m.bar([X,top+1.026,z],[X,btm+1.022,Z],.115,.096,iron)
  m.bar([X,top+.096,z],[X,btm+.073,Z],.286,.278,lime)
  m.panel([X,z],[X,Z],top-3.5,top,btm-1.72,btm,base)
 }
}
for(let x of access)if(x>=west&&x<=east&&(!fringe||x< -2940||x>=124))steps(x)
function bound(m,rings,elev,deep,col,wall){
 for(let face of triangles(rings)){
  if(polyArea(face)>0)face.reverse()
  m.face(face.map(([x,z])=>[x,elev(x,z),z]),col,9)
 }
 for(let r of rings)for(let j=0;j<r.length;j++){
  const a=r[j],b=r[(j+1)%r.length],u=elev(...a),v=elev(...b)
  m.panel(a,b,u-deep,u,v-deep,v,wall)
 }
}
// Some T-shaped OSM piers combine one gangway and a moored pontoon in a single polygon.
const docksTop={
 a880881024:[16.3,3006.25,65.8,11.85,-.066,0x7a918b],a880881035:[-1642.1,3094.48,46.6,9.95,-.05,0x537389],a880881036:[-1778.5,3106.33,38.9,16.99,.004,0x477391],
 a879517805:[900.65,2990.47,47.04,11.58,.015,0x789ca4],a880881042:[-2825.9,2941.27,65.2,13.74,.046,0x807d70],a880881043:[-3469.93,2988.45,67.3,26.6,-.181,0x757870],
 a880881044:[-3576.1,3057.58,64.18,12.77,-.201,0x60686b]
}
function raft(m,X,Z,w,d,a,c){
 const frame=(u,v)=>{const [dx,dz]=rotate(u,v,a);return [X+dx,Z+dz]}
 const box=(u,y,v,w,h,d,co,f=1)=>{let [x,z]=frame(u,v);m.box(x,y,z,w,h,d,co,a,f,true)}
 box(0,6.77,0,w,2.1,d,0x373e40);box(0,7.56,0,w+.36,.28,d+.36,0x87473c)
 box(0,7.91,0,w+.6,.26,d+.51,0xb8b4a8,9)
 const l=min(w*.639,35.7),q=min(d*.57,8.1),cx=-w*.095
 box(cx,9.385,.835,l,2.809,q,0xe4dfcc);box(cx,10.93,.835,l+.95,.31,q+.87,c)
 for(let v of [-1,1]){
  for(let i=0;i<floor(l/1.93);i++)box(cx-l/2+(i+.67)*1.93,9.69,.835+v*(q/2+.016),1.44,1.173,.064,0x324e5d,5)
  box(cx,8.467,.835+v*(q/2+.052),l,.28,.081,c)
  for(let i=0;i<round(w/3.34);i++)box(-w/2+1.64+i*3.34,8.51,v*(d/2-.122),.113,.922,.104,iron)
  box(0,9.002,v*(d/2-.122),w,.104,.087,iron)
  for(let i=0;i<w-2;i+=6.14){
   const [x,z]=frame(i-w/2+1.87,v*(d/2+.184));m.pole(x,z,6.38,7.62,.376,0x2c3337,8)
  }
 }
 box(cx+l*.229,11.352,.924,2.12,.632,1.94,0xb8b8a9)
}
for(let [id,name,f,rect,rings] of docks){
 const [x,z]=rect||rings[0];if(fringe&&x>=-2940&&x<124&&z<3400)continue
 const m=batch(x,z)
 if(!rect){
  for(let j=1;j<rings.length;j++){
   let [u,v]=rings[j-1],[s,t]=rings[j]
   m.bar([u,max(7.9,H(u,v)+.4),v],[s,max(7.9,H(s,t)+.4),t],3.05,.561,0xc2b7a6)
  }
  continue
 }
 const special=docksTop[id],flat=f||max(...rings[0].map(q=>H(...q)))<6.95
 const y=(u,v)=>flat?7.81:max(7.88,H(u,v)+.39)
 bound(m,rings,y,1.84,0xb5aea0,0x6d7371)
 if(special)raft(m,...special)
 else if(rect[2]>16&&flat&&rect[3]>9&&rect[2]<100)raft(m,x,z,rect[2]*.952,rect[3]*.911,rect[4],0x687b83)
 // Gangway guardrails and small landing piles are interpreted, not surveyed.
 for(let r of rings)for(let i=0;i<r.length;i++){
  let p=r[i],q=r[(i+1)%r.length],l=hypot(q[0]-p[0],q[1]-p[1])
  if(l<12||l>135)continue
  let a=[p[0],y(...p)+.93,p[1]],b=[q[0],y(...q)+.93,q[1]]
  m.bar(a,b,.091,.086,0x4b6366)
  for(let j=0,n=ceil(l/4.64);j<=n;j++){
   let [u,w,v]=blend(a,b,j/n)
   m.box(u,w-.472,v,.111,1.033,.115,iron)
   if(j%3===0&&abs(p[1]-q[1])>14)m.pole(u,v,5.68,w-1,.32,0x787878,7)
  }
 }
}
if(fringe)transition(batch,get)
for(const {m,X,Z,kind} of data.values()){
 const name=(fringe?'f':'q')+list.length+'.glb'
 const size=m.write(out+'map/'+name,X,Z,.008)
 list.push([X,Z,name,size,kind?510:2490,kind?290:765])
}
save(out+(fringe?'quays-outer.json':'quays.json'),list)
console.log('Bund and docks',list.length,'files',list.reduce((v,a)=>v+a[3],0),'bytes')
