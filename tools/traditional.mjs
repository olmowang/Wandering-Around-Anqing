import {PI,TAU,cos,sin,mix,abs,max,min,ceil,round,step,clamp,rand,hypot,sqrt,rect,tint,quadUV,color,lattice,lantern} from './architecture.mjs'
// Stretched, cambered tile courses with separate fascia, ridges and return walls.
export function roof(f,w,d,rise,o={}){
 const {tile=0x555551,under=0x392c28,edge=tint(tile,1.12),hip=0,turn=.4,end=0xeee5cf,thick=.22,ornament=1,light=0,crest=.18,open=false,brackets=false,rib=0,straight=false,ridge=true}=o
 const n=f.hi?12:f.med?8:4,layers=f.hi?6:f.med?4:2
 const camber=o.camber??.527
 const pitch=(u,v)=>rise*(straight?v:v*(1-camber+camber*v))+turn*abs(u)**5*(.92-v*.24)
 const span=.5*w,run=.5*d,over=min(hip,w*.463),slant=hypot(run,rise)
 const xy=(u,v,s)=>[u*(span-over*v),pitch(u,v),s*run*(1-v)]
 for(let s of [-1,1]){
  for(let i=0;i<n;i++){
   let u=(i/n*2-1)*s,U=((i+1)/n*2-1)*s,A=xy(u,0,s),B=xy(U,0,s)
   const below=P=>[P[0],P[1]-thick,P[2]]
   f.face([below(A),below(B),B,A],edge,light||1)
   if(f.med){
    f.bar([A[0],A[1]-thick,A[2]-s*.075],[B[0],B[1]-thick,B[2]-s*.075],.176,.089,under)
    if(f.hi)f.beam(A,B,.063,tint(tile,1.08),5,light||1)
   }
   for(let j=0;j<layers;j++){
    let v=j/layers,V=(j+1)/layers
    const point=(u,v)=>xy(u,v,s),uv=(u,v)=>rib?[(span+u*(span-over*v))*ceil(w/rib)/w,slant*v*3.4]:[span+u*(span-over*v),slant*v]
    const surface=[point(u,v),point(U,v),point(U,V),point(u,V)]
    f.face(surface,tile,rib?14:3,[uv(u,v),uv(U,v),uv(U,V),uv(u,V)])
    if(f.med&&(j/layers<.46||open||over))f.face(surface.map(below).reverse(),under)
   }
  }
  if(f.hi&&rib){
   const num=ceil(w/rib)
   for(let i=0;i<=num;i++){
    let x=w*i/num-span,lim=over?min((span-abs(x))/over,.995):1
    const pt=v=>[x,pitch(x/(span-over*v),v)+.031,s*run*(1-v)]
    let a=pt(0)
    for(let j=1;j<=1&&lim>.04;j++){
     let b=pt(lim*.086);f.beam(a,b,rib*.223,tint(tile,i%2?1.021:1.06),4,1,rib*.223,j===1);a=b
    }
   }
  }
  if(!hip&&!open){
   const count=f.med?layers:1
   for(let i=0;i<count;i++){
    let u=i/count,v=(i+1)/count,y=t=>pitch(s,t)-thick*.2,z=t=>run*(1-t)
    for(let side of [-1,1]){
     const l=side*s<0?u:v,r=side*s<0?v:u
     f.face([[span*s,-.3,z(l)*side],[span*s,-.3,z(r)*side],[span*s,y(r),z(r)*side],[span*s,y(l),z(l)*side]],end)
    }
   }
  }
  // End slope of a hipped roof is a triangular fan, separate from the gable ridge.
  if(over){
   const E=span*s,top=[(span-over)*s,pitch(s,1),0]
   const pt=(u,v)=>[s*(span-over*v),mix(pitch(u,0),top[1],v)-min(.4,turn*.55)*sin(PI*v)*(1-abs(u)),run*u*(1-v)]
   for(let i=0;i<n;i++){
    const u=1-2*i/n,U=1-2*(i+1)/n,A=pt(u*s,0),B=pt(U*s,0)
    const below=q=>[q[0],q[1]-thick,q[2]]
    f.face([below(A),below(B),B,A],edge,light||1)
    for(let j=0;j<layers;j++){
     let v=j/layers,V=(j+1)/layers
     const surface=[pt(u*s,v),pt(U*s,v),pt(U*s,V)]
     if(j<layers-1)surface.push(pt(u*s,V))
     // Match the curved side ridges at the two boundaries.
     for(let p of surface){
      const st=abs((span-abs(p[0]))/over),t=abs(p[2])/max(.00001,run*(1-st))
      p[1]+=min(1,t)**2*(pitch(1,st)-mix(pitch(1,0),top[1],st))
     }
     f.face(surface,tile,3,surface.map(q=>[q[2]+run,(span-abs(q[0]))*hypot(over,rise)/over]))
     if(f.med&&j<layers*.5)f.face(surface.map(below).reverse(),under)
    }
   }
  }
  if(f.med&&brackets){
   let n=round((w-1)/.94)
   for(let j=0;j<=n;j++){
    const X=(w-1.1)*(j/n-.5),Y=pitch(X/span,0)-.24,Z=s*(run-.57)
    f.box(X,Y-.07,Z,.154,.204,1.05,tint(under,1.15))
    if(f.hi){
     f.box(X,Y-.299,Z-.175*s,.186,.23,.814,under)
     f.box(X,Y-.172,Z-.07*s,.54,.135,.181,tint(under,1.27))
    }
   }
  }
  if(ridge)for(let side of [-1,1]){
   let lift=p=>[p[0],p[1]+crest*.56,p[2]],start=lift(xy(s,0,side)),prev=start
   for(let j=1;j<=layers;j++){
    const B=lift(xy(s,j/layers,side))
    f.bar(prev,B,crest*1.1,crest*1.55,edge)
    if(f.hi)f.beam([prev[0],prev[1]+crest*.84,prev[2]],[B[0],B[1]+crest*.84,B[2]],crest*.381,edge,6)
    prev=B
   }
   if(ornament&&f.med){
    let [x,y,z]=start
    f.beam(start,[x+s*.091*ornament,y+.396*ornament,z+side*.2*ornament],.154*ornament,edge,6,1,.051*ornament)
    if(f.hi)for(let j=1;j<=3;j++){
     let p=lift(xy(s,j*.075,side))
     f.pole(p[0],p[2],p[1]+.088,p[1]+(.32-.026*j)*ornament,.088*ornament,edge,6,1,.044*ornament)
    }
   }
  }
 }
 if(!ridge)return
 const length=span-over,roofY=u=>pitch(u,1)
 for(let i=0;i<n;i++){
  const u=i*2/n-1,v=(i+1)*2/n-1,a=[length*u,roofY(u)+crest*.66,0],b=[length*v,roofY(v)+crest*.66,0]
  f.bar(a,b,crest*1.76,crest*2,edge)
  if(f.med)f.beam([a[0],a[1]+crest,0],[b[0],b[1]+crest,0],crest*.55,edge,7)
 }
 if(ornament&&f.med)for(let side of [-1,1]){
  const X=length*side,y=roofY(side),k=ornament
  f.beam([X-side*.35,y+.31,0],[X+side*.15*k,y+.42*k+.4,0],.22*k,edge,6,1,.183*k,true)
  f.beam([X+side*.15*k,y+.42*k+.4,0],[X-side*.137*k,y+.755*k+.4,0],.18*k,edge,6,1,.04*k)
 }
}
export function horseHead(f,w,h,c=0xf1ebd8,edge=0x4c504f,levels=3,th=.36){
 const step=w/(2*levels-1),rise=h/levels
 for(let j=0;j<levels;j++){
  const length=w-2*j*step,y=j*rise+rise
  f.box(0,y-rise/2,0,length,rise+.014,th,c)
  if(f.med)f.box(0,y-.051,0,length+.069,.136,th+.135,tint(c,.91))
  f.box(0,y+.075,0,length+.142,.16,th+.256,edge)
  if(f.hi)for(let k of [-1,1]){
   const p=length*.5*k
   f.box(p,y+.09,0,.19,.236,th+.273,edge)
   f.box(p-k*.123,y-.216,0,.267,.226,th+.116,tint(c,.84))
  }
 }
}
export function hall(f,w,d,h,o={}){
 const {bays=5,body=color.porcelain,wood=color.wood,panel=0x3a2927,tile=0x535350,base=0xaca89e,front=1.3,eaves=.83,eaveH=h*.6,plinth=.45,hip=0,turn=.54,rib=0,r=.235,windows=4,lanterns=false,detail=1,field=1,redgate=false,open=false,ornament=1,light=0,sign='',signColor=0xd1ad6a,sideWall=false,back=false,cut=.19,topRidge=.18}=o
 const spacing=(w-2*cut)/bays,hi=eaveH-.24
 f.block(0,0,w+.4,d+.43,-.57,plinth,base)
 f.block(0,0,w+.52,d+.57,plinth-.18,plinth+.021,tint(base,1.13))
 if(!open){
  f.block(0,-front/2,w,d-front,plinth,hi+.4,body,body,0,field)
  if(f.med){
   f.box(0,plinth+.31,-front/2,w+.14,.582,d-front+.097,tint(base,.75))
   f.box(0,hi-.31,-front/2,w+.2,.61,d-front+.15,wood)
  }
 }
 if(f.med||open){
  for(let i=0;i<=bays;i++){
   let x=spacing*(i-bays*.5)
   for(let z of open?[d/2-.19,-d/2+.19]:[d/2-.19]){
    f.pole(x,z,plinth,hi+.422,r,wood,f.hi?10:6,1,r*.94)
    if(f.hi){
     f.lathe(x,z,[[plinth,r*1.5],[plinth+.21,r*1.26],[plinth+.36,r*1.47],[plinth+.432,r]],base,8)
     f.box(x,hi-.2,z,r*2.56,.32,r*2.54,tint(wood,1.4))
     f.box(x,hi+.01,z,r*4.51,.21,r*2.69,wood)
     if(detail)for(let s of [-1,1])f.beam([x,hi-.87,z],[x+s*.893,hi-.24,z],.119,wood,6,1,.15)
    }
   }
  }
  for(let side of [-1,1]){
   f.box(0,hi-.14,side*(d/2-.17),w+.18,.35,.41,wood)
   if(f.hi)f.box(0,hi-.414,side*(d/2-.145),w,.13,.427,tint(wood,1.23))
  }
  if(!open)for(let j=0;j<bays;j++){
   let X=spacing*(j-(bays-1)*.5),Y=(hi+plinth)/2-.197,Z=d/2-front+.036,inner=hi-plinth-.42
   let win=sideWall&&(j===0||j===bays-1)
   if(redgate){
    if(j===Math.floor(bays/2))continue
   }else{
    const bWidth=spacing-(win?.75:.31)
    if(f.hi){
     lattice(f,X,Y+(win?.37:0),Z,bWidth,inner-(win?.9:0),wood,panel,windows)
     if(back)lattice(f.at(0,0,-d/2-.046,PI),X,Y,0,bWidth,inner,wood,panel,windows)
    }else f.panel(X,Y+(win?.37:0),Z,bWidth,inner-(win?.9:0),tint(wood,.83))
   }
   if(lanterns&&abs(X)>.18&&f.hi)lantern(f,X,hi-1.21,d*.5+.32,.491)
  }
  if(sign){
   let W=min(w*.66,max(spacing*.93,sign.length*.84)),Y=hi-.734
   f.box(0,Y,d*.5+.078,W,1.19,.176,0x49312a)
   f.text(sign,0,Y,d*.5+.19,W*.903,.902,signColor,0,{rtl:true})
  }
 }else if(!open)f.panel(0,(hi+plinth)/2,d/2-front+.05,w*.81,hi-plinth-.31,wood)
 roof(f.at(0,eaveH,0),w+2*eaves,d+eaves*2,h-eaveH,{tile,end:body,turn,hip,ornament,light,under:tint(wood,.93),brackets:!!detail,rib,crest:topRidge})
}
