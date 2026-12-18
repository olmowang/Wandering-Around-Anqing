// Guohuo Street: documented one-bay timber elevation. Existing footprint and height contain all but the evidenced short overhang.
import {polyArea,split,triangles,tint} from './geometry.mjs'
const plaster=0xcac7b9,wood=0x6f5b46,frame=0x594a3a,shadow=0x473b30,gray=0x8f8b7d
export function qingGalleryFront({f,rings,h,base,opts}){
 const r=rings[0],side=opts.streetEdge
 if(rings.length!==1||r.length!==4||side!==1||h<7.0)throw Error('Guohuo timber gallery requires reviewed four-point envelope')
 const q=f.edge(f.inv(...r[side]),f.inv(...r[(side+1)%r.length])), local=r.map(p=>q.inv(...p))
 const w=q.width,depth=-Math.min(...local.map(p=>p[1])),y=f.y,e=h-1.18
 const rise=x=>e+1.18*Math.max(0,1-Math.abs(x[1]+depth/2)/(depth/2))
 for(let i=0;i<r.length;i++){
  if(i===side)continue
  const a=r[i],b=r[(i+1)%r.length],aa=local[i],bb=local[(i+1)%r.length]
  f.m.wall(a,b,y+base,y+e,plaster)
  const t1=aa[1]+depth*.5,t2=bb[1]+depth*.5
  const s=t1*t2<0?[[a,aa],[[a[0]+(b[0]-a[0])*t1/(t1-t2),a[1]+(b[1]-a[1])*t1/(t1-t2)],[0,-depth*.5]],[b,bb]]:[[a,aa],[b,bb]]
  for(let j=0;j+1<s.length;j++){
   const [p0,l0]=s[j],[p1,l1]=s[j+1],Y0=rise(l0),Y1=rise(l1)
   if(Math.max(Y0,Y1)>e+.006)f.m.panel(p0,p1,y+e,y+Y0,y+e,y+Y1,plaster)
  }
 }
 const shape=polyArea(local)<0?local:[...local].reverse()
 for(const pos of [true,false]){
  const band=split(shape,p=>p[1]+depth*.5,pos)
  if(band.length<3)continue
  for(const t of triangles([band])){
   const corners=t.map(p=>[p[0],rise(p),p[1]]),[a,b,c]=corners
   const ny=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2])
   q.face(ny>=0?corners:corners.reverse(),pos?0x494b49:0x454746,3)
  }
 }
 const pil=.30,menu=w-2*pil,lower=3.34,upper=3.82,ceil=e-.39
 // Actual end piers, lower stone sill and broad timber transom. Open depth is retained ahead of the closed doors.
 for(const side of [-1,1]){
  const x=side*(w/2-pil*.5)
  q.block(x,-.19,pil,.39,base,e,plaster)
  q.block(x,-.112,pil*.93,.32,base,.27,gray)
  for(let j=0;j<3;j++)q.box(x,lower+.11+j*.12,.108+j*.053,pil+.05,.098,.17,tint(plaster,.72+.06*j))
 }
 q.block(0,-.08,menu,.31,base,.108,gray)
 q.block(0,-.18,menu,.28,lower-.25,lower+.16,wood)
 q.block(0,.008,menu,.46,lower+.212,lower+.384,shadow)
 q.block(0,.083,menu,.548,upper-.16,upper-.061,wood)
 const upperWall=Math.max(.2,ceil-upper-.34)
 q.panel(0,upper+.17+upperWall*.5,-.46,menu,upperWall,shadow)
 const leaves=f.med?10:5,bw=menu/leaves
 for(let i=0;i<leaves;i++){
  const x=((i+.5)/leaves-.5)*menu,color=tint(wood,.86+.037*(i%5))
  q.panel(x,1.69,-.248,bw*.958,3.06,frame)
  q.panel(x,.73,-.237,bw*.864,1.10,color)
  q.panel(x,2.18,-.239,bw*.864,1.62,shadow)
  q.box(x-bw*.47,1.71,-.186,.060,3.05,.102,tint(color,1.12))
  for(const yy of [.136,1.29,1.43,2.91,3.034])q.box(x,yy,-.181,bw*.969,.06,.102,tint(color,1.11))
  if(f.med){
   const barCount=f.hi?6:3
   for(let j=0;j<barCount;j++)q.box(x+(j-(barCount-1)*.5)*bw*.115,2.17,-.178,.025,1.43,.033,tint(color,1.15))
   for(const yy of [1.76,2.06,2.36,2.66]){
    q.box(x,yy,-.173,bw*.79,.025,.04,tint(color,1.08))
    if(f.hi){
     q.bar([x-bw*.32,yy,-.164],[x+bw*.32,yy+.2,-.164],.027,.027,tint(color,1.07))
     q.bar([x+bw*.32,yy,-.164],[x-bw*.32,yy+.2,-.164],.027,.027,tint(color,1.07))
    }
   }
  }
 }
 for(const a of [-1,1])q.box(a*menu*.166,upper-.272,.168,.214,.219,.571,tint(wood,.89))
 q.block(0,.168,menu,.095,upper,upper+.088,wood)
 q.block(0,.175,menu,.105,upper+.732,upper+.82,tint(wood,1.09))
 const railn=f.med?Math.max(8,Math.round(menu/.183)):14
 for(let j=0;j<=railn;j++)q.box((j/railn-.5)*menu,upper+.404,.175,.057,.696,.075,tint(wood,.85+.041*(j%5)))
 const upperBays=4
 for(let j=0;j<upperBays;j++){
  const span=menu/upperBays,x=((j+.5)/upperBays-.5)*menu
  const bottom=upper+.95,hh=Math.max(.35,ceil-bottom-.18),cc=bottom+hh/2
  q.panel(x,cc,-.448,span*.91,hh+.142,wood)
  q.panel(x,cc,-.432,span*.82,hh,shadow)
  if(f.med){
   for(let k=-4;k<=4;k++)q.box(x+k*span*.082,cc,-.407,.031,hh,.053,wood)
   for(let k=1;k<8;k++)q.box(x,bottom+k*hh/8,-.403,span*.816,.033,.050,wood)
  }
  q.box(x-span*.46,upper+1.50,-.115,.115,Math.max(.36,ceil-upper-.18),.126,wood)
 }
 // Two stepped eave courses and short supporting ends, not a porch roof spanning the next property.
 q.block(0,.01,w,.58,e-.25,e-.16,frame)
 q.block(0,.04,w,.72,e-.160,e-.083,0x494947)
 q.block(0,.046,w,.67,e-.085,e-.02,0x4d4d4a)
 if(f.hi){ const N=Math.floor(w/.162); for(let i=0;i<N;i++)q.box((i+.5-N/2)*.162,e-.094,.365,.119,.054,.094,0x454643) }
}
