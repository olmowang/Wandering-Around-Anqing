import {PI,TAU,step,tint,rand,mix,cos,sin,rect,stairs,lattice,railing} from './architecture.mjs'
import {plinth,oval,stroke,panelSculpt} from './ornaments.mjs'
import {roof} from './traditional.mjs'
import {stand} from './zhao-hall.mjs'
import {tiledWall,lime} from './compound.mjs'
// The 2025 conversion has a three-bay middle and deep, open balcony ends.
// Story heights 4.20 + 3.50 m. Area 815.08 m² over two floors, assumed equal here.
const tile=0x62615d,brick=0xb5ada1,teak=0x4b2b27,wood=0x3b2926,glass=0x493f3b,ash=0xc5b7a5,iron=0x4a4b47
const W=19.618,D=20.775
function grating(g,w,h,bays=3){
 g.box(0,0,-.021,w+.083,h+.042,.122,wood)
 for(let i=0;i<bays;i++){
  const dx=w/bays,x=(i+.5)*dx-w*.5
  const b=g.at(x,0,.059)
  b.panel(0,0,0,dx*.866,h*.929,glass,5)
  b.box(dx*.458,0,.036,.053,h,.081,teak)
  if(!g.hi)continue
  for(let k of [-1,1]){
   b.panel(-.371*dx*k,.016,.036,.027,h*.72,0x926752)
   b.panel(0,k*h*.424,.039,dx*.702,.045,teak)
   let a=dx*.5-.122
   for(let s of [-1,1]){
    let p=[[a*s,.243*h*k],[a*.56*s,.24*h*k],[a*.56*s,.327*h*k],[.009*s,.333*h*k],[.009*s,.417*h*k]]
    for(let n=1;n<p.length;n++){
     let x=p[n-1],X=p[n],du=X[0]-x[0],dv=X[1]-x[1]
     b.panel((x[0]+X[0])*.5,(x[1]+X[1])*.5,.043,Math.abs(du)+.018,Math.abs(dv)+.019,0x65412b)
    }
   }
  }
 }
}
function annex(f,flank){
 let w=W,d=D,post=0x492b2b
 // Full masonry sides with three fire walls in profile following the two parallel roof slopes.
 f.set(7,4);f.block(0,-D*.5-.977,w,d-2.544,-.794,7.68,brick,0x847568,0,10)
 f.set()
 f.block(0,-d*.5,w+.38,d+.284,-.996,0,0x94897b,0xb8ac9f,0,9)
 f.set(7,4)
 for(let s of [-1,1])f.block(s*(w+.703)*.25,-1.106,(w-1.336)*.5,2.097,-.08,3.957,brick,brick,0,10)
 f.block(0,-1.092,2.019,2.087,3.044,3.957,brick,brick,0,10)
 f.set()
 f.box(0,1.549,-2.151,1.956,3.141,.192,0x494640)
 f.box(0,.024,-1.081,2.129,.096,2.35,0x69645c)
 f.set(7,4)
 f.block(0,-.051,12.213,.349,3.903,7.685,brick,brick,0,10)
 f.block(0,-.119,w,.482,7.482,7.748,brick,brick,0,10)
 f.set()
 for(let k of [-1,1]){
  const a=f.at(7.863*k,0,0)
  a.set(7,4)
  a.block(k*1.801,.097,.387,.642,-.536,7.52,brick,brick,0,10)
  for(let c of [-1,1])a.block(c*1.761,-.809,.273,2.434,4.174,7.513,brick,brick,0,10)
  a.set()
  a.box(0,7.417,-.796,3.501,.181,2.216,0x978b7e)
  a.box(0,4.191,-.839,3.633,.133,2.394,ash)
  grating(a.at(0,5.575,-1.598),1.832,2.739)
  a.box(0,4.625,-.247,3.342,.063,.08,wood)
  if(f.hi)for(let i=0;i<19;i++)a.box((i-9)*.171,4.418,-.247,.031,.439,.033,wood)
  let q=f.at(k*4.03,5.992,.16)
  grating(q,1.724,1.882,4)
  q.box(0,-.972,.014,1.82,.089,.284,0x897465)
  if(k>0&&f.med){
   let l=q.at(.838,0,.102,-.88)
   grating(l.at(0,0,.179),.41,1.851,1)
  }
  grating(f.at(k*7.69,1.937,-.044),1.761,1.819)
  for(let u of [1.026,2.937,4.514]){
   let r=f.at(k*u,0,-.027)
   if(u===1.026)r.box(.36*k,1.524,.073,.869,3.043,.115,0x302c2e)
   else grating(r.at(0,1.644,.193),u===1.026?1.64:1.327,2.928,3)
   if(u!==1.026)r.box(0,.612,.219,u===4.514?1.227:1.501,1.012,.093,wood)
   if(f.hi&&u!==1.026)for(let j of [-.537,0,.537])r.box(j,.634,.279,.026,.816,.018,0x65463b)
  }
  let R=f.at(2.192*k,0,1.979)
  R.pole(0,0,.052,3.693,.101,post,8)
  R.pole(0,0,.026,.341,.15,ash,8)
  let l=f.at(k*5.015,0,2.049)
  l.box(0,.152,-.285,6.128,.117,.517,wood)
  l.box(0,.731,0,6.157,.123,.124,teak)
  for(let i of [-2.896,-1.676,0,1.676,2.896]){
   l.box(i,.372,0,.078,.756,.074,teak)
   l.box(i,.095,0,.221,.199,.221,ash)
  }
  // Tiled bands over real stepped end walls. The building includes a return shed behind the principal ridge.
  for(let i=0;i<2;i++){
   let g=f.at(k*(w*.5-.028),0,-d*.5*(i+.5))
   flank(g,d*.5+.266,7.744,i===0?2.434:1.811,k,true)
  }
  for(let z of [-3.1,-7.1,-12.3,-16.1]){
   let b=f.at((w*.5+.177)*k,5.836,z,-k*PI*.5)
   grating(b,1.337,1.684,3)
  }
 }
 let p=f.at(0,6.092,.191)
 p.box(0,0,.028,4.796,1.329,.127,0x715b4b)
 p.box(0,0,.103,4.584,1.132,.049,0xe6d5b9)
 // No title was visible on the plaque in the construction-completion photograph.
 f.box(0,3.088,.128,3.812,.137,.159,teak)
 for(let s of [-1,1]){
  grating(f.at(s*1.412,1.478,.231),.98,2.935,2)
  const g=f.at(s*.893,1.488,.182,-1.216*s)
  grating(g.at(s*.438,0,.061),.881,2.975,2)
  g.box(s*.438,-.853,.146,.833,1.045,.097,0x613d37)
 }
 if(f.hi)for(let x of [-7.22,-3.638,0,3.639,7.221]){
  f.box(x,7.276,.196,.254,.147,.17,0xb4b1a4,0,7)
 }
 f.box(0,7.703,.217,w+.281,.218,.45,teak)
 f.box(0,3.38,2.091,w-.137,.252,.224,post)
 f.box(0,3.197,2.119,w-.137,.113,.267,wood)
 for(let x of [-8.611,-6.576,6.576,8.611]){
  f.box(x,1.671,2.036,.172,3.366,.197,teak)
  f.box(x,.141,2.035,.28,.297,.286,ash)
 }
 f.set()
 if(f.hi)for(let j=-28;j<=28;j++){
  let x=j*.321
  f.bar([x,4.211,-.021],[x,3.34,2.643],.072,.141,wood)
 }
 f.face([[-w*.488,4.397,-.117],[-w*.475,3.498,2.651],[w*.475,3.498,2.651],[w*.488,4.397,-.117]],tile,14,[[0,9],[0,0],[91,0],[91,9]])
 f.box(0,3.497,2.637,w*.952,.167,.102,0x504841)
 if(f.hi){
  for(let i=-45;i<=45;i++){
   const x=i*.205
   f.beam([x,3.552,2.726],[x,3.66,2.41],.071,0x746f67,5,1,.057,true)
  }
  for(let s of [-1,1]){
   const g=f.at(s*2.463,-.775,4.185)
   g.box(0,.359,0,.102,.811,.103,0x443e38)
   g.box(0,.746,0,.172,.231,.154,0xf5e4c9,0,8)
   g.box(0,.892,0,.211,.069,.192,0x332f2f)
   for(let i of [-1,1])g.box(.083*i,.707,.073,.025,.356,.032,0x342d2b)
  }
 }
 f.box(0,4.339,.158,w+.114,.157,.137,0x7a6854)
 for(let i=0;i<2;i++){
  roof(f.at(0,7.791,-d*.5*(i+.5)),w+.167,d*.5+.914,i===0?2.486:1.882,{tile,edge:0x58554f,turn:.047,rib:.226,ornament:.05,crest:.219,under:wood,end:brick})
 }
 f.box(0,-.397,1.291,w,.734,2.68,0x9a8e74)
 f.box(0,-.053,1.291,w,.226,2.72,ash)
 stairs(f.at(0,-.921,4.534),4.101,.972,2.042,{side:.33,c:ash,n:6})
}
function shrubs(g,width,depth){
 g.block(0,0,width,depth,-1.39,.12,ash,0x594838,0,9)
 for(let i of [-1,1]){
  g.box(0,.135,i*(depth*.5-.06),width,.3,.132,ash)
  g.box((width*.5-.062)*i,.137,0,.135,.286,depth-.082,ash)
 }
 if(!g.med)return
 let n=width*depth*1.06
 for(let j=0;j<n;j++){
  let x=(rand(926*j+752)-.5)*(width-.954),z=(rand(j*193+276)-.5)*(depth-.611)
  const h=rand(j*757+17)*.538+.164
  const shade=tint(0x4f612e,.689+.432*rand(j*432))
  oval(g,x,.165+h*.434,z,.413+h*.211,h*.638,h*.496+.213,shade,g.hi?8:5)
  if(g.hi)for(let i=0;i<16;i++){
   const a=i*2.39996,r=rand(i*92+j*37),d=(.427+h*.224)*Math.sqrt(1-r*r)
   let v=g.at(x+d*sin(a),.173+h*(.426+r*.59),z+d*cos(a),-a)
   v.face([[-.073,.016,0],[.029,.109,.051],[.149,.037,.026],[.072,.013,-.056]],tint(shade,1.03+rand(i*974+j*13)*.614))
  }
 }
}
function young(g){
 // Branched sapling at the west bed. The completion photo shows a mostly open crown.
 const twig=0x695040,bark=0x614437
 const p=[[0,0,0],[-.08,.76,0],[.176,1.636,-.04],[.007,2.703,-.16],[-.23,3.662,.073],[.082,4.671,.222],[.26,5.73,.293],[.017,6.329,.357]]
 for(let i=1;i<p.length;i++)g.beam(p[i-1],p[i],.087-i*.009,bark,6,1,.077-i*.009)
 if(!g.hi)return
 let seed=281
 const R=()=>rand(seed+=377)
 const branch=(a,h,o,F,N)=>{
  let u=[a[0]+sin(o)*.52*h,a[1]+h*.428,a[2]+cos(o)*.492*h]
  let v=[u[0]+sin(o+.23)*.221*h,u[1]+h*.798,u[2]+cos(o+.29)*.281*h]
  g.beam(a,u,F,twig,4,1,F*.711);g.beam(u,v,F*.711,twig,3,1,F*.316)
  if(N===0){
   for(let k=0;k<4;k++){
    let b=(R()-.5)*.17
    g.face([[v[0],v[1],v[2]],[v[0]+b,v[1]+.08,v[2]-.072],[v[0]+b*2,v[1]+.179,v[2]-.02],[v[0]+b,v[1]+.087,v[2]+.063]],R()>.45?0x7e8e42:0x526528)
   }
   return
  }
  branch(u,h*(.435+.3*R()),o+1.451,F*.552,N-1)
  branch(v,h*(.366+.219*R()),o-.974,F*.469,N-1)
 }
 for(let i=0;i<14;i++)branch(p[1+Math.floor(i*.384)],2.32-i*.062,i*2.401,.044-i*.0018,2)
}
export function eastern(f,flank){
 // OSM x=50 m is the line of Xilin Street. The exact wall openings and return are uncertain.
 const u=34.287,v=1.871,h=.707
 const a=f.at(u,h,v)
 annex(a,flank)
 for(let k of [-1,1]){
  shrubs(a.at(k*5.927,-.956,4.42),6.978,2.982)
  shrubs(a.at(k*9.536,-.966,9.114),2.157,8.662)
  if(k>0)a.tree(k*9.432,9.409,-.731,4.683,2,.884,.821)
  else young(a.at(-9.231,-.791,5.376))
 }
 let V=[-1.4,2.041,4.883,6.056,8.346,12,17,22,29,33,38,41,42.73]
 const s=x=>x>33?-.611:-.227
 const world=(x,z)=>[x,mix(-.244,Math.max(f.hill(x,z)+.081,s(x)),Math.min(1,Math.max(0,(z-6)*.051))),z]
 let xs=[21.189,24.287,28.383,31.382,36.614,41.413,45.687]
 for(let i=1;i<xs.length;i++)for(let j=1;j<V.length;j++){
  const l=xs[i-1],r=xs[i],t=V[j-1],b=V[j]
  f.face([world(l,t),world(r,t),world(r,b),world(l,b)],0xa39e95,9)
 }
 for(let [start,end]of [[-20,8],[13.71,36.604]]){
  let g=f.at(45.814,-.431,(start+end)*.5,-PI*.5),w=end-start
  tiledWall(g,w,2.959,0xcec9bb)
  if(f.med)for(let u=2;u<w-.5;u+=4.465){
   const p=g.at(u-w*.5,1.61,.203)
   p.box(0,0,0,1.34,1.235,.092,0x8f8577)
   p.panel(0,0,.053,1.167,1.091,0x4d483e)
   for(let i=-2;i<=2;i++){
    p.box(.211*i,0,.067,.036,1.135,.052,0xbeb7a5)
    p.box(0,.202*i,.073,1.149,.036,.053,0xbeb7a5)
   }
   if(f.hi)for(let k of [-1,1])for(let h of [-1,1]){
    p.bar([k*.396,0,.097],[0,h*.399,.097],.083,.071,0xbbb3a1)
   }
  }
 }
 for(let k of [-1,1]){
  const x=k===-1?23.883:44.656
  for(let j of k<0?[27.763,34.926]:[17.72,23.336,29.474,35.672]){
   const y=f.hill(x,j)
   let g=f.at(x,y,j)
   g.block(0,0,1.426,1.883,-.315,.284,0x857f72,0x614332)
   g.tree(0,0,.241,5.184+rand(Math.round(j*73))*1.294,2,.79,.888)
  }
 }
}
