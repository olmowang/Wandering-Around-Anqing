// Extruded arch rings in coursed brick and rounded limestone keys.
import {PI,sin,cos,mix,abs,min,max,tint,step,rand} from './architecture.mjs'
import {panelSculpt} from './ornaments.mjs'
export function archivolt(f,cx,spring,z,w,rise,band,c,opt={}){
 const {ellipse=false,key=0,depth=.11,lip=.03,back=0,segments=0,flag=1,stretcher=false}=opt
 const n=segments||(f.hi?(ellipse?17:15):7),b=f.at(cx,spring,z)
 const pt=(t,r,at)=>{
  const a=(t-.5)*PI
  if(ellipse)return [sin(a)*(w*.5+r),cos(a)*(rise+r),at]
  // Low segmental openings have straight jambs beneath a circular lintel.
  const R=(w*w*.25+rise*rise)/(2*rise)
  const phi=(t*2-1)*Math.asin(min(.999,w/(2*R)))
  return [(R+r)*sin(phi),(R+r)*cos(phi)+rise-R,at]
 }
 const under=t=>pt(t,0,0)
 for(let j=0;j<n;j++){
  let v=j/n,V=(j+1)/n
  let c1=stretcher&&f.hi?tint(c,.934+.141*rand(5383*j)):c
  const P=pt(v,0,depth),Q=pt(V,0,depth),S=pt(v,band,depth),T=pt(V,band,depth)
  b.face([P,Q,T,S],c1,flag)
  if(f.med){
   b.face([under(v),under(V),Q,P],tint(c,.637),flag)
   b.face([S,T,pt(V,band,0),pt(v,band,0)],tint(c,.875),flag)
   if(lip){
    b.face([S,T,pt(V,band,depth+lip),pt(v,band,depth+lip)],c1)
    b.face([pt(v,band-lip,depth+lip),pt(V,band-lip,depth+lip),pt(V,band,depth+lip),pt(v,band,depth+lip)],tint(c,1.21))
   }
   if(f.hi&&stretcher&&j){
    let a=pt(v,.008,depth+.004),z=pt(v,band-.016,depth+.004)
    b.beam(a,z,.0076,tint(c,1.391),4)
   }
  }
 }
 if(key&&f.med){
  const c1=(key===true?0xe1dac9:key)
  let w1=Math.min(.125,w*.108),v0=rise-.041
  panelSculpt(b,[[-w1*.68,v0],[w1*.68,v0],[w1,v0+band+.128],[-w1,v0+band+.128]],depth-.005,.089,c1)
 }
 if(back){
  b.face([[w*.5,0,.005],...step(n+1,j=>under(1-j/n)).map(p=>[p[0],p[1],.005])].slice(1),back,5)
 }
}
export function clock(f,x,y,z,r,options={}){
 const {bezel=0x43413a,face=0xf3e9c5,hours=10,minutes=8,lit=true}=options,ink=0x302c24
 let b=f.at(x,y,z),n=f.hi?44:f.med?24:12
 b.beam([0,0,0],[0,0,r*.194],r,bezel,n,1,r*.98,true)
 b.beam([0,0,r*.194],[0,0,r*.208],r*.864,face,n,lit?6:1,r*.84,true)
 if(!f.med)return
 let point=(a,R,s=.224)=>[r*R*sin(a),r*R*cos(a),r*s]
 for(let i=0;i<12;i++){
  let a=i*PI/6
  b.beam(point(a,i%3?.652:.599),point(a,.802),r*.024,ink,4)
 }
 let h=(hours+minutes/60)*PI/6,m=minutes*PI/30
 b.beam(point(h,-.12,.24),point(h,.476,.24),.031,ink,6)
 b.beam(point(m,-.172,.26),point(m,.72,.26),.022,ink,6)
 b.beam([0,0,r*.221],[0,0,r*.308],r*.092,bezel,8,1,r*.081,true)
}
export function column(f,width,h,brick,cap,fluted=false){
 let s=width
 f.box(0,h/2,0,s,h,s,brick,0,10)
 if(!f.med)return
 for(const [y,d,t]of [[.107,1.423,.214],[.238,1.26,.064],[.299,1.104,.062],[h-.278,1.112,.063],[h-.192,1.237,.108],[h-.084,1.427,.107],[h-.012,1.443,.048]])
  f.box(0,y,0,s*d,t,s*d,cap)
 if(f.hi&&fluted)for(let j=-1;j<=1;j++)f.box(j*s*.29,h*.5,s/2,s*.113,h-.703,.024,tint(brick,1.141))
}

// A vaulted through-passage. The spandrels, the soffit and both end arches
// are joined at the same ellipse. Side masses are built by the caller.
export function vault(f,width,depth,top,spring,rise,c,o={}){
 const {shade=tint(c,.681),voussoir=tint(c,1.1),key=0,t=.236,base=0,flag=10,lip=.027,lining=0}=o
 const n=f.hi?30:f.med?16:8,D=depth*.5,W=width*.5
 function pt(u,v){
  return [W*sin(u*PI/2),spring+rise*cos(u*PI/2),v]
 }
 for(let i=0;i<n;i++){
  let a=i*2/n-1,b=(i+1)*2/n-1
  f.face([pt(a,-D),pt(b,-D),pt(b,D),pt(a,D)],shade,flag)
  for(let s of [-1,1]){
   const P=pt(a,s*D),Q=pt(b,s*D)
   f.face([P,Q,[Q[0],top,s*D],[P[0],top,s*D]],c,flag)
  }
 }
 f.box(0,top-.045,0,width,.091,depth,tint(c,1.047),0,1)
 for(let s of [-1,1]){
  let g=f.at(0,0,s*D,s>0?0:PI)
  archivolt(g,0,spring,.008,width,rise,t,voussoir,{key,ellipse:true,lip,depth:.062,segments:f.hi?35:11,stretcher:true})
  for(let side of [-1,1])g.box(side*(W+t*.5),.5*(spring+base),.039,t,spring-base,.072,voussoir,0,flag)
  if(lining&&f.hi)for(let j=0;j<n;j++){
   let a=j*2/n-1,b=(j+1)*2/n-1
   let q=x=>[x[0]*.998,x[1]-.001,x[2]]
   f.face([q(pt(a,D*s)),q(pt(b,D*s)),q(pt(b,(D-lining)*s)),q(pt(a,(D-lining)*s))],tint(c,.912),flag)
  }
 }
}
