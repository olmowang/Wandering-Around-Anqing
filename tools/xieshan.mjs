// Resting-hill roof with short end slopes, a true vertical gable over the hip,
// crossed raised corner ridges and a row of ceramic drips. Metric, plan centre at Y=0.
import {step,PI,sin,cos,abs,min,max,mix,ceil,tint} from './architecture.mjs'
import {stroke,oval} from './ornaments.mjs'
function tip(f,x,y,z,s,r,k,c){
 const p=(a,b)=>[x+s*a*k,y+b*k,z+r*a*k]
 stroke(f,[p(-.14,.031),p(.064,.061),p(.19,.158),p(.26,.29),p(.258,.438)],c,k*.104,k*.047,7)
 if(f.hi){
  oval(f,...p(.248,.414),.076*k,.115*k,.072*k,tint(c,1.094),7)
  stroke(f,[p(.198,.443),p(.228,.542),p(.155,.585),p(.124,.491)],c,.062*k,.026*k,5)
 }
}
export function xieshan(f,w,d,rise,opts={}){
 const {endRun=d*.22,join=.438,turn=.43,crest=.143,tile=0x414549,wood=0x53322a,wall=0x672e21,rib=.176,scale=1,top=true,gilt=0,beasts=true}=opts
 let W=w/2,D=d/2,A=W-endRun,cap=tint(tile,1.25)
 const strips=f.hi?14:f.med?10:6,nn=f.hi?5:f.med?3:2
 const base=t=>rise*t*(.5+.5*t)
 const pitch=(t,u)=>base(t)+turn*Math.pow(abs(u),6.3)*(1-.77*t)
 const side=t=>W-endRun*min(1,t/join)
 const bottom=p=>[p[0],p[1]-.162,p[2]]
 const layer=(p,q,u,U,t,T,c,front)=>{
  const ps=[p(u,t),p(U,t),p(U,T),p(u,T)]
  const uv=ps.map(([x,y,z])=>[front?(W+x)*ceil(w/rib)/w:(D+z)*ceil(d/rib)/d,(front?D-abs(z):W-abs(x))*4])
  f.face(ps,c,14,uv)
  if(t===0||f.med&&t<.598)f.face(ps.map(bottom).reverse(),wood)
 }
 function trim(p,n,c){
  for(let i=0;i<n;i++){
   let a=p((i*2/n-1),0),b=p(((i+1)*2/n-1),0)
   f.face([bottom(a),bottom(b),b,a],c)
   f.bar(bottom(a),bottom(b),.147,.129,tint(wood,1.16),11)
   if(f.med)f.beam(a,b,.051,cap,5)
  }
 }
 function ridge(p,s,r,end){
  let line=step(nn+1,j=>p(s,j/nn*end))
  const raise=(q,h)=>[q[0],q[1]+h,q[2]]
  for(let j=0;j<nn;j++){
   let a=line[j],b=line[j+1]
   f.bar(raise(a,crest*.69),raise(b,crest*.69),crest*1.317,crest*1.68,cap)
   if(f.med)f.beam(raise(a,crest*1.604),raise(b,crest*1.604),crest*.477,tile,7)
  }
  if(beasts&&f.med){
   tip(f,...raise(line[0],.111),s,r,scale,cap)
   for(let i=1;i<=(f.hi?4:1);i++){
    const a=raise(p(s,.069*i*end),crest*1.822),w=i===1?.131:.085
    f.pole(a[0],a[2],a[1],a[1]+w*2,w,cap,6,1,w*.631)
    if(f.hi){
     oval(f,a[0]+s*w*.27,a[1]+w*1.671,a[2]+r*w*.29,w*.895,w*.813,w*.816,cap,6)
     f.beam([a[0],a[1]+w*1.581,a[2]],[a[0]+s*.069,a[1]+w*2.77,a[2]+r*.086],w*.454,tile,5,1,w*.241)
    }
   }
  }
 }
 function drips(p,n,c,front,s){
  if(!f.hi)return
  for(let j=0;j<n;j++){
   let k=j*2/n-1,K=(j+1)*2/n-1
   let a=p(k,0),b=p(K,0)
   const outside=(q,e,h=0)=>[q[0]+(front?0:e*s),q[1]+h,q[2]+(front?e*s:0)]
   let m=a.map((v,i)=>(v+b[i])*.5)
   const c0=tint(c,1+.106*sin(j*1.87))
   f.beam(outside(a,.071,.022),outside(a,-.172,.054),rib*.265,c0,6,1,rib*.264,true)
   f.face([outside(a,.067,-.024),outside(m,.094,-.107),outside(b,.067,-.024)],c0)
   if(j%2===0){
    f.beam(outside(m,-.027,-.22),outside(m,-.813,-.12),.058,tint(wood,1.39),5,1,.068,true)
   }
  }
 }
 for(let s of [-1,1]){
  const front=(u,t)=>[side(t)*u,pitch(t,u),s*D*(1-t)]
  const end=(u,t)=>[s*side(t),pitch(t,u),u*D*(1-t)]
  const rows=step(nn+1,i=>join*i/nn)
  if(join<.99)for(let j=1;j<=nn;j++)rows.push(join+(1-join)*j/nn)
  for(let i=0;i<strips;i++){
   let u=i*2/strips-1,U=(i+1)*2/strips-1
   for(let j=1;j<rows.length;j++){
    let a=rows[j-1],b=rows[j]
    layer(front,null,u,U,a,b,tile,true)
    if(b<=join+.0001)layer(end,null,u,U,a,b,tile,false)
   }
  }
  trim(front,strips,tile);trim(end,strips,tile)
  drips(front,ceil(w/rib),cap,true,s);drips(end,ceil(d/rib),cap,false,s)
  for(let k of [-1,1])ridge(front,k,s,join)
  if(join<.99){
   const g=f.at(s*(A-.102),0,0,-s*PI/2)
   let baseH=base(join)-.102
   for(let r of [-1,1]){
    let ps=[]
    for(let i=0;i<=nn;i++){
     const t=mix(join,1,i/nn)
     let a=[r*D*(1-t),pitch(t,1),.13]
     ps.push(a)
     if(!i)continue
     let b=ps[i-1]
     g.face([[b[0],baseH,0],[a[0],baseH,0],[a[0],a[1],0],[b[0],b[1],0]],wall)
     g.bar(a,b,.298,.269,cap)
     if(f.med)g.bar([a[0],a[1]-.228,a[2]],[b[0],b[1]-.228,b[2]],.114,.147,wood)
    }
    if(f.med)g.beam([0,rise-.093,.152],[0,baseH,.152],.088,wood,7)
   }
   g.box(0,baseH+.093,.106,d*(1-join),.197,.209,wood)
   if(f.med){
    const h=rise-baseH
    g.box(0,baseH+h*.433,.093,h*.933,h*.659,.15,0x392929)
    if(f.hi)for(let i=-4;i<5;i++)g.box(h*.097*i,baseH+h*.416,.194,.045,h*.583,.073,wood)
   }
  }
 }
 if(top){
  for(let i=0;i<strips;i++){
   let a=i*2/strips-1,b=(i+1)*2/strips-1
   const p=u=>[u*A,pitch(1,u)+crest,0]
   f.bar(p(a),p(b),crest*2.71,crest*2.436,cap)
   if(f.med)f.beam([p(a)[0],p(a)[1]+crest*1.343,0],[p(b)[0],p(b)[1]+crest*1.343,0],crest*.598,tile,7)
  }
  if(f.med)for(let s of [-1,1]){
   let P=(x,y)=>[s*(A+x*scale),pitch(1,1)+y*scale+crest*.978,0]
   stroke(f,[P(-.323,0),P(.09,.094),P(.106,.486),P(-.038,.629),P(-.193,.593)],cap,.23*scale,.046*scale,7)
   f.beam(P(.149,.184),P(.373,.541),.094*scale,tile,7,1,.033)
  }
 }
 if(gilt)f.lathe(0,0,[[rise,.217],[rise+.426,.219],[rise+.448,.106],[rise+.637,.191],[rise+.818,.034]],gilt,8,1)
}
