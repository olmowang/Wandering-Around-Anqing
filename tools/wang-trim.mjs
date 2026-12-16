import {PI,sin,cos,rand,tint} from './architecture.mjs'
import {plinth,scroll,stroke,oval} from './ornaments.mjs'
export function plaque(f){
 // The tablet tips out towards the street. Tilt the letters with the frame.
 const p=f.at(0,3.231,-1.029),a=.302,t=cos(a),s=sin(a)
 const P=(x,y,z)=>[x,y*t-z*s,z*t+y*s]
 const frame=(w,h,z,depth,col)=>{
  let r=w/2,k=h/2
  const V=(x,y)=>P(x,y,z)
  p.face([V(-r,-k),V(r,-k),V(r,k),V(-r,k)],col)
  for(const q of [-1,1]){
   p.face([V(q*r,-k),V(q*r,k),P(q*r,k,z-depth),P(q*r,-k,z-depth)],tint(col,.703))
   p.face([V(-r,q*k),V(r,q*k),P(r,q*k,z-depth),P(-r,q*k,z-depth)],tint(col,.861))
  }
 }
 frame(1.952,.918,-.006,.163,0x88541d)
 frame(1.927,.896,.006,.029,0xefb439)
 frame(1.573,.546,.022,.028,0x255d87)
 if(f.hi){
  for(const m of [-1,1]){
   for(let [x,y,r] of [[.928,.415,.014],[.786,.271,.012],[.811,.293,.007]]){
    p.beam(P(-x,y*m,.027),P(x,y*m,.027),r,0xffd85b,4)
    p.beam(P(x*m,-y,.027),P(x*m,y,.027),r,0xd39933,4)
   }
   for(let i=0;i<10;i++){
    const x=-.811+i*.18
    for(let j=0;j<2;j++){
     const q=j===0?1:-1,d=q*.083
     const l=[[-d,.334],[-d*.486,.374],[d*.104,.367],[d*.24,.342],[0,.325],[-d*.223,.337]]
     stroke(p,l.map(([x1,y])=>P(x+x1,m*(j?.708-y:y),.023)),j?0xb2862b:0xffdf68,.011,.0038)
    }
   }
  }
  const [x,y,z]=P(0,0,.038)
  p.text('英王府',x,y,z,1.331,.442,0xffd164,0,{rtl:false,pitch:a,edge:true})
 }
}
export function entranceStone(f){
 const stone=0xd3c9b7,shell=0xc3b9a9,m=0xac9c84
 for(let [lo,hi,w,c] of [[-.016,.066,.373,shell],[.066,.128,.342,stone],[.128,.391,.292,0xb0a18b],[.391,.456,.334,0x968769],[.456,.54,.358,shell],[.54,.563,.349,0x79705d],[.563,.664,.288,stone]]){
  if(f.hi)plinth(f,w,.956,lo,hi,c,.019)
  else f.block(0,0,w,.95,lo,hi,c)
 }
 f.profile([[.561,.26],[.848,.136],[1.126,-.34],[1.166,-.974],[.206,-.985],[.207,-.361]],-.129,.129,shell)
 const y=1.016
 const wheel=(r,x,X,c,k=r)=>f.beam([x,y,.029],[X,y,.029],r,c,f.hi?38:18,1,k,true)
 wheel(.443,-.131,.131,stone)
 if(!f.hi)return
 for(let s of [-1,1]){
  wheel(.441,s*.13,s*.148,stone,.415)
  wheel(.402,s*.146,s*.155,shell,.391)
  wheel(.386,s*.153,s*.157,stone)
  for(let j=-8;j<=8;j++){
   const t=j*.124,u=.113*s
   f.beam([u,y+sin(t)*.434,.029+.434*cos(t)],[u,y+sin(t)*.466,.029+.465*cos(t)],.011,shell,5)
  }
  const q=f.at(s*.145,.267,.002,-s*PI/2)
  for(let i=-1;i<=1;i++)scroll(q,.26*i,0,.003,.101,0xcbbba1,.014,-1,s,.924,9,1.08)
  stroke(f,[[s*.089,.376,.493],[s*.07,.264,.501],[s*.058,.213,.493],[0,.192,.493]],0xdccdb8,.017,.01)
  const g=f.at(0,1.011,.479)
  oval(g,s*.061,.034,.006,.035,.026,.021,stone,5)
  stroke(g,[[s*.078,.116,-.028],[s*.046,.078,.021],[s*.008,.069,.032]],shell,.016,.023)
  stroke(g,[[s*.047,-.009,.017],[s*.087,-.028,.014],[s*.066,-.061,.012],[0,-.082,.007]],m,.012,.006)
 }
 f.box(0,.315,.489,.018,.154,.031,0xdbc9ab)
 oval(f,0,1.012,.477,.034,.034,.051,stone,7)
 f.box(0,.976,.492,.097,.012,.029,shell)
}
// Clustered fine bamboo. Few stems cross the stone plaques.
export function screen(b,L,s,seed){
 const rng=()=>rand(3879*++seed+391)
 const n=Math.ceil(L*(b.hi?(L>4?4.9:6.7):2.61))
 for(let j=0;j<n;j++){
  const q=(j+rng())/n
  const x=L*(q-.5),z=-.259+rng()*.464
  const clear=L<4&&Math.abs(x)<.573
  const tuft=clear?j%5===2:j%9!==5
  const h=(tuft?1.716:1.021)+rng()*(tuft?1.87:.724),u=(rng()-.5)*.814
  const P=t=>[x+u*(.316*t+.684*t*t),.354+t*h,z+.186*t+.076*sin(t*2.56+j*4)]
  const colour=tuft?0x978443:0x5f6e2d,rank=.7+rng()*.464
  const m=b.hi?6:3
  const radius=.009+rng()*.0062
  for(let i=0;i<m;i++){
   const t=(i+1)/m,pt=P(t),w=radius*(1.-.718*t)
   b.beam(P(i/m),pt,w+.002,tint(colour,rank),3,1,w)
   if(i===0&&tuft)continue
   const side=i%2?1:-1,v=.32*rng()-.14
   const len=.123+rng()*.388,dh=.179+.33*rng()
   const leaves=tuft?0x7e8043:0x394924
   const Q=r=>[pt[0]+r*len*side,pt[1]+dh*r*(1.671-r*.67),pt[2]+r*v]
   if(b.hi)b.beam(pt,Q(1),.0068,0x595128,3,1,.0027)
   const k=b.hi?(L>4?8:13):7
   for(let j=0;j<k;j++){
    const [x1,y,z1]=Q((j+.24)/k),l=.083+rng()*.134
    const alpha=(rng()-.61)*1.73+(.55-j/k)*.874
    const sign=j%3?side:-side,s=l*cos(alpha)*sign,W=b.hi?.007+.009*rng():.041
    let dz=l*(rng()-.37),drop=sin(alpha)*l
    b.face([[x1,y,z1],[x1+.33*s,y+.037+W+drop*.43,z1+dz*.355-.004],[x1+s,y+drop,z1+dz],[x1+.45*s,y+.029-W+drop*.478,z1+dz*.471+.012]],tint(leaves,.858+rng()*.684))
   }
  }
 }
}
