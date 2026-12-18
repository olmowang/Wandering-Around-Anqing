// North of Xiaosu Road. Two overhead sources agree on these four distinct
// roadside silhouettes. Preserve measured storeys, plan and adjacent roads.
import {ordinary,windows,max,round,tint} from './street-walls.mjs'
import {polyArea,triangles,split} from './geometry.mjs'
const style={
 cream:[0xb5ad99,0xd0c4a9,0xb5ab98],
 eastStrip:[0x6c6561,0xa29a8b,0xaaa498],
 westWedge:[0x5c5757,0x9a897f,0xada39a],
 longBlock:[0x706861,0x897f73,0xafa79d],
}
function zone(f,tri,lo,hi,c,planes){
 let p=tri
 for(const fn of planes){if(p.length<3)return;p=split(p,fn)}
 if(p.length>=3&&Math.abs(polyArea(p))>.002)f.prism(p,lo,hi,c,c)
}
export function longshanBeyondXiaosu({f,w,d,h,base,lv,wall,rings,opts}){
 const id=opts.section, east=id==='cream'||id==='eastStrip', long=id==='longBlock'
 const [cap,other,trim]=style[id], roof=h-(long?.17:.25)
 f.m.prism(rings,base+f.y,roof+f.y,wall,cap)
 const plan=triangles(rings).map(t=>t.map(p=>f.inv(...p)))
 for(const t of plan){
  if(long){
   // Observed dark transverse roof subdivisions, not individual roof units.
   for(let j=-3;j<=3;j++){
    const x=j*w/8, width=w*.111
    zone(f,t,roof-.01,h,j%2?0x655f5e:other,[p=>p[0]-x+width/2,p=>x+width/2-p[0],p=>d*.38-p[1],p=>d*.31+p[1]])
   }
  }else{
   zone(f,t,roof-.01,h,other,[p=>w*(id==='cream'?.28:.07)-p[0],p=>p[1]+d*.40])
  }
 }
 const edge=rings[0].map(p=>f.inv(...p))
 if(polyArea(edge)>0)edge.reverse()
 for(let k=0;k<edge.length;k++){
  const q=f.edge(edge[k],edge[(k+1)%edge.length])
  if(q.width<1.4)continue
  const toward=-Math.sin(q.a), front=east?toward<-.54:toward>.54
  const n=max(1,round(q.width/(front?3.05:3.62))), span=q.width/n
  ordinary(q,0,.16,roof-.24,.015,q.width-.17,n,lv,wall)
  q.box(0,roof-.076,.023,q.width-.055,.155,.097,trim)
  if(!front)continue
  const pitch=(roof-.37)/lv
  q.box(0,pitch,.038,q.width-.105,.133,.139,tint(trim,.93))
  for(let j=1;j<lv;j++)for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*span,y=pitch*(j+.45),H=Math.min(1.4,pitch*.46)
   windows(q,x,y-H/2,y+H/2,.040,span*(id==='eastStrip'?.57:.65),2,1,0x6c7476)
   if(long||id==='eastStrip')q.box(x,y-H/2-.056,.059,span*.69,.08,.137,trim)
  }
 }
}
