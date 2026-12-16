import {PI,cos,sin,min,max,abs,ceil,round,rand,tint,lattice,stairs,arch,circle} from '../architecture.mjs'
import {archivolt,vault} from '../brickwork.mjs'
import {xieshan} from '../xieshan.mjs'
import {guardian} from '../guardians.mjs'
import {panelSculpt,oval,stroke} from '../ornaments.mjs'
// Anqing bell tower. Door position and colour vary between historical views.

const X=-2699.36,Z=2242.31,A=.06719,Y=31.163,depth=16.296,W=34.18,H=4.202
// Photo ratio to half roof width is about 1.25–1.56 on the north face.
const stairX=12.86
const stone=0xa7a298,rock=0x807d75,brick=0x817e74,grey=0x66645f,slate=0x454849,tile=0x4e5150,wood=0x5c3023,rust=0x7b3927,oak=0x673123,edge=0x958775,iron=0x3a3831
function parapet(f,w,h=1.074){
 const n=round(w/.277),d=w/n
 f.box(0,.043,0,w,.193,.439,0xac9080)
 f.box(0,h-.05,0,w+.029,.113,.452,0x95887c)
 if(!f.med){f.box(0,h/2,0,w,h-.18,.314,brick);return}
 for(let j=0;j<3;j++)f.box(0,.194+.371*j,0,w,.117,.368,brick,0,10)
 for(let k=0;k<2;k++){
  let y=k?.754:.387
  for(let j=0;j<n;j++){
   const x=-w*.5+d*(j+.5+.296*k)
   f.box(x,y,0,d*.461,.276,.312,tint(brick,.889+.191*rand(j*41+k)),0,10,false)
  }
 }
 for(let s of [-1,1])f.box(s*(w/2-.093),h/2,0,.219,h-.137,.329,brick,0,10)
 if(f.hi)for(let j=0;j<w/.71;j++)f.box(-w*.5+j*.71,.031,.222,.015,.171,.006,0x56473d)
}
function capstone(g){
 g.box(0,.039,0,.324,.141,.368,0x7f7f83)
 if(!g.hi)return
 const body=0x787e89
 g.box(0,.153,0,.256,.128,.282,body)
 g.pole(0,0,.213,.364,.122,body,7,1,.074)
 oval(g,0,.407,.026,.106,.122,.115,0x909193,8)
 oval(g,0,.398,.144,.059,.047,.034,0x626161,6)
 for(let j of [-1,1]){
  g.beam([.077*j,.236,.073],[j*.076,.364,.091],.032,0x86888c,6)
  oval(g,j*.062,.23,.115,.041,.028,.043,0x8d8e92,6)
 }
}
function frontWall(f,back){
 const w=5.034
 for(const s of [-1,1]){
  const d=W/2-w/2
  const mass=(l,r)=>{
   f.block(s*(l+r)/2,-.087,r-l,.213,-1.04,H,brick,brick,0,10)
   f.box(s*(l+r)/2,.02,.102,r-l,.217,.222,stone)
  }
  if(back&&s===-1){mass(w*.5,stairX-.832);mass(stairX+.832,W*.5)}
  else mass(w*.5,W*.5)
  parapet(f.at(s*(W/2-d*.5),H,.017),d-.02)
  f.block(s*2.324,.21,.398,.469,-.432,H,0x8a837a,0x958a7e,0,10)
  if(f.med){
   f.box(s*2.668,.39,.079,.187,.846,.125,0xae896f,0,12)
   f.box(s*3.241,.923,.055,1.209,.227,.129,0xb69980,0,12)
   f.box(s*2.369,.339,.459,.269,.728,.126,0xb29773,0,12)
   for(let j=0;j<4;j++)f.box(s*2.397,[.116,.849,2.917,3.133][j],.463,[.332,.298,.313,.233][j],.147,.072,tint(0xbda285,1-.044*j),0,12)
   f.box(s*2.639,2.903,.033,.249,.296,.067,stone,0,10)
   f.box(s*2.732,3.131,.034,.373,.154,.074,stone,0,10)
   f.box(s*2.48,H+.54,.158,.121,1.034,.54,0x89847d,0,10)
   capstone(f.at(s*2.455,H+1.081,.307))
  }
 }
 f.box(0,H+.579,.208,5.038,1.102,.528,0x77736e,0,10)
 f.box(0,H+.038,.292,5.091,.169,.506,0xb89a86)
 f.box(0,H+1.087,.25,5.067,.087,.581,0x9a887c)
 f.box(0,H+.561,.482,1.573,.595,.089,0x77756b)
 f.box(0,H+.562,.524,1.429,.44,.042,0xe6e6e6)
 f.text(back?'阅经楼':'白日青天',0,H+.563,.549,1.305,.363,0x1b3568,0,{rtl:true})
 if(!f.med)return
 for(let j=-3;j<=3;j++)f.box(j*.68,H+.037,.55,.014,.169,.007,0x68564b)
 // Short radial bricks laid in two rings. The outer joints are offset by half a brick.
 for(const [a,b,n,base] of [[.004,.221,66,0x918a84],[.224,.294,77,0xa9a297]]){
  let prev
  for(let j=0;j<n;j++){
   const p=(d,u)=>[(2.125+d)*sin(PI*(u/n-.5)),1.348+(2.085+d)*cos(PI*(u/n-.5)),.542+.005*(d+.2)]
   const c=tint(base,.781+.473*rand((j+n)*101))
   f.face([p(a,j),p(a,j+1),p(b,j+1),p(b,j)],c,12)
   if(j&&f.hi)f.beam(p(a,j),p(b,j),.0065,0xc8bdae,4)
  }
 }
 for(const s of [-1,1])for(let j=0;j<6;j++)f.box(s*2.246,.119+.218*j,.522,.234,.211,.034,tint(0xa49883,.843+rand(j+s)*.349),0,12)
}
function knocker(g,x,y,r){
 g.beam([x,y,0],[x,y,.025],r,0x58442e,10,1,r*.9,true)
 if(!g.hi)return
 g.beam([x,y,.024],[x,y,.101],.399*r,0x775d3c,7,1,.299*r,true)
 let p
 for(let i=0;i<=17;i++){
  const q=[x+.723*r*sin(2*PI*i/17),y-r*.813+r*.894*cos(2*PI*i/17),.068]
  if(p)g.beam(p,q,r*.104,0x745e39,5)
  p=q
 }
}
function doors(f){
 f.set(6,65)
 const board=0x693126
 for(let s of [-1,1]){
  const p=f.at(s*2.098,0,5.462,s<0?-.036:1.32)
  let width=2.086, k=-s*width*.5
  p.box(k,.884,0,width,1.496,.136,0x3d261d)
  for(let j=0;j<11;j++){
   let x=(j+.5)*(-s)*width/11
   const l=x-width/22+.003,r=x+width/22-.003
   const get=u=>min(3.411,1.35+2.057*Math.sqrt(max(0,1-((2.091-(s<0?.998:.247)*abs(u))/2.126)**2)))
   const c=tint(board,.789+.331*rand(j+41))
   const a=[l,.13,.094],b=[r,.13,.094],d=[l,get(l),.094],e=[r,get(r),.094]
   p.face([a,b,e,d],c,11)
   for(let [A,B] of [[d,e],[e,b],[a,d]])p.face([A,B,[B[0],B[1],-.086],[A[0],A[1],-.086]],wood,11)
   p.face([[r,.13,-.089],[l,.13,-.089],[l,get(l),-.089],[r,get(r),-.089]],wood,11)
  }
  if(!f.med)continue
  for(let j=0;j<8;j++){
   const x=(j+.5)*(-s)*width/8
   if(f.hi)for(let t=0;t<7;t++){
    const y=.493+t*.361
    if(s>0&&y>1.35+2.05*Math.sqrt(max(0,1-((2.091-.241*abs(x))/2.126)**2)))continue
    p.beam([x,y,.087],[x,y,.145],.04,0xa37740,7,1,.019,true)
   }
  }
  knocker(p.at(0,0,.101),-s*1.919,1.532,.145)
  for(let y of [.296,1.063,1.667,2.327])p.box(k,y,-.096,width,.106,.105,0x562e21)
 }
 f.block(0,5.401,4.246,.512,-.172,.129,0x886d60,0xa08e7f,0,12)
 f.set(6,9)
}
// Flight rises from an auxiliary arch in the north side and reaches the parapet
// through an open well. Keep it recessed below the terrace until the top step.
function stairWell(f){
 const y=H+.001,dy=(y-.034)/22
 const p=f.at(stairX,0,-8.229,PI)
 vault(p.at(0,0,-.759),1.664,1.517,4.201,1.811,.754,brick,{t:.176})
 const flight=p.at(0,0,-.372)
 for(let i=0;i<22;i++){
  const z=.277*i+(i<2?0:.748),t=i===1?1.028:.279,h=(i+1)*dy+.034
  const c=tint(0xbe9c85,.937+.156*rand(i*173))
  flight.block(0,-z-t*.5,1.661,t,-.39,h,0xb1927d,c,0,12)
  if(f.hi)flight.box(0,h-.031,-z,1.659,.063,.023,0xb99a87,0,12)
 }
 for(let s of [-1,1]){
  const q=p.at(s*.811,0,-.456,s*.987)
  q.box(-s*.381,1.073,0,.782,2.236,.087,0x602c22,0,11)
  if(f.med){
   for(let j=0;j<6;j++){
    const h=2.416
    q.block(-s*(j+.5)*.129,.037,.123,.079,.054,h,tint(0x773535,.928+.21*rand(j)),wood,0,11)
   }
   knocker(q.at(0,0,.081),-s*.711,1.14,.089)
  }
  f.box(stairX+s*.936,y+.287,-4.218,.201,.648,7.345,brick,0,10)
  f.box(stairX+s*.936,y+.659,-4.218,.243,.109,7.364,stone)
 }
}
function schoolCourt(f){
 // Main courtyard photo 06. Avoid inferring a continuous perimeter beyond this opening.
 if(!f.med)return
 const g=f.at(0,-.217,-14.311)
 const metal=0x425455
 for(let j=-5;j<=5;j++)g.box(j*1.913,1.127,0,.043,2.578,.052,metal)
 for(let h of [.171,1.085,2.309])g.box(0,h,0,19.131,.037,.034,metal)
 if(f.hi){
  for(let i=0;i<4;i++)g.box(0,.439+i*.467,.002,19.114,.012,.012,0x646c68)
  for(let j=-5;j<5;j++)for(let k=1;k<9;k++)g.box((j+k/9)*1.913,1.228,0,.011,2.178,.009,0x59656a)
 }
 // Short shoots at the foot of the north elevation. Fine leaves are instanced.
 const ivy=f.at(2.619,0,-8.206,PI)
 for(let i=0;i<14;i++){
  const x=(i-5)*.083
  const u=ivy.at(x,0,.168+.043*cos(i*3))
  let prev
  for(let j=0;j<6;j++){
   let P=[-.102*j+.108*sin(j*.847+i*.987),.336+.533*j,.063*cos(i*1.17+j*1.014)]
   if(prev)u.beam(prev,P,.014,0x484830,4)
   prev=P
  }
 }
}
function foundation(f){
 f.set(6,9)
 const hw=W/2
 vault(f,4.25,depth+.94,H,1.348,2.085,0x8a8379,{base:-.166,shade:0x928e88,voussoir:0x998f84,t:.173,lip:0})
 for(let s of [-1,1]){
  const wall=(l,r)=>f.block((l+r)*.5,0,r-l,depth,-1.081,H,brick,0x948a76,0,10)
  if(s<0)wall(-hw,-2.125)
  if(s>0){
   wall(2.125,stairX-.832);wall(stairX+.832,hw)
   f.block(stairX,3.889,1.667,8.487,-.694,H-.009,brick,stone,0,10)
  }
  parapet(f.at(s*(hw-.131),H,0,-s*PI/2),depth+.481,1.059)
  frontWall(f.at(0,0,s*depth/2,s===1?0:PI),s===-1)
 }
 f.block(0,0,4.266,depth+1.021,-1.033,.036,rock,0x929190,0,9)
 doors(f)
 stairWell(f)
 f.block(3.782,-9.374,24.313,2.824,-.588,.042,rock,0x998f83,0,9)
 f.block(stairX,-7.14,1.661,3.278,-.48,.037,stone,0x9a8d7a,0,9)
 f.bar([0,.012,-10.541],[0,-.218,-14.828],6.614,.146,0x98907f,9)
 for(let side of [-1,1])if(f.med){f.tree(side*17.925,-8.783,-.221,7.117,2,1.03,.91);f.tree(side*20.927,-5.23,-.23,8.855,0,.966,.915)}
 schoolCourt(f)
}
function gallery(f){
 f.set(8,91)
 const h=7.034,span=14.9,deep=10.65
 f.block(-.392,0,12.883,8.522,H-.04,H+.123,rock,stone)
 f.block(0,.232,10.434,6.583,H+.112,8.96,0x482b21)
 const p=[-7.45,-5.286,-2.634,2.634,5.286,7.45]
 for(let s of [-1,1]){
  let g=f.at(0,H,s*(deep/2-.178),s<0?PI:0)
  for(let i=0;i<p.length;i++){
   let x=p[i]
   g.pole(x,0,.092,2.639,.138,0x9a4335,f.hi?12:7,11,.126)
   if(f.med&&abs(abs(x)-2.634)<.001){
    g.box(x,1.516,.172,.384,1.574,.093,0xb65831,0,11)
    if(f.hi)for(const u of [-.134,.134])g.box(x+u,1.613,.209,.01,1.334,.014,0xba7744)
   }
   if(f.med){
    g.lathe(x,0,[[.008,.275],[.111,.272],[.182,.207],[.222,.261],[.326,.178]],rock,8)
    g.box(x,2.472,.026,.253,.456,.852,wood)
    for(let b of [-1,1])g.bar([x,2.256,.012],[x+.324*b,2.554,.012],.114,.165,rust)
   }
  }
  g.box(0,2.541,0,span+.33,.277,.316,wood)
  g.box(0,2.777,0,span+.694,.136,.337,rust)
  if(f.med)for(let j=1;j<5;j++){
   const c=(p[j]+p[j+1])*.5
   if(c>4.984)continue
   lattice(g,c,1.342,s>0?-1.598:-2.043,p[j+1]-p[j]-.133,2.302,rust,0x342627,4)
  }
  for(let j=-1;j<=1;j++){
   let x=s*span*.49,z=deep*j*.246
   if(s>0)x=7.45
   f.pole(x,z,H+.04,h-.107,.168,rust,8)
  }
 }
 const opts={tile,wood,turn:.412,rib:.181,scale:.71,crest:.124}
 xieshan(f.at(0,h,0),18.647,14.139,1.479,{...opts,endRun:4.739,join:1,top:false})
 f.box(0,h+.967,0,12.81,1.55,6.472,0x3b2926)
 f.box(0,h+1.479,0,13.32,.18,6.988,rust)
 xieshan(f.at(0,h+1.867,0),15.673,10.331,2.262,{...opts,endRun:2.517,join:.451,turn:.416,scale:.83,crest:.148,gilt:0x80725c})
}
function forecourt(f){
 f.set(6,32)
 // Light, patch-repaired granite apron. A shade discontinuity below the arcade is intentional.
 for(let j=0;j<16;j++){
  let a=8.207+j*1.417,b=a+1.419
  for(let i=-7;i<7;i++){
   let x=i*2.455,X=x+2.457
   let p=(v,z)=>[v,max(.022-(z-8.23)*.023,f.hill(v,z)+.113),z]
   f.face([p(x,a),p(x,b),p(X,b),p(X,a)],tint(0x878583,.94+.124*rand(j*16+i)),9)
  }
 }
 const u=f.at(3.698,0,8.562)
 u.block(0,0,1.198,.826,-.426,.294,0x373738)
 u.box(0,.489,.028,1.071,.368,.659,0x37383a)
 u.box(0,.996,0,.918,.612,.387,0x302f31)
 u.box(0,.298,0,1.226,.056,.835,0x515252)
 u.box(0,.673,0,1.201,.073,.769,0x47484b)
 u.text('安徽省文物保护单位',0,1.191,.198,.723,.067,0xd9c78d)
 u.text('安庆谯楼',0,1.001,.199,.694,.129,0xe4d5a4)
 if(f.hi){
  u.box(-.416,1.789,-.342,.661,.472,.079,0x514f4a)
  u.box(.348,1.789,-.342,.659,.472,.079,0xc7a257)
  for(let j=0;j<5;j++)for(let k=0;k<24;k++){
   if(rand(j*23+k)<.29)continue
   let w=.009+rand(k*31+j)*.023
   u.panel((k-11.5)*.035,.389+.041*j,.361,w,.012,0xb2a884)
  }
 }
 if(!f.med)return
 for(let s of [-1,1]){
  const g=f.at(4.827*s,-.077,12.674)
  guardian(g,s)
 }
}
const real=(x,y,z)=>[X+x*cos(A)-z*sin(A),Y+y,Z+x*sin(A)+z*cos(A)].map(v=>+v.toFixed(3))
export default [{id:'qiaolou',title:'谯楼',area:'安庆一中南侧',category:'老建筑',keywords:'鼓楼 白日青天 阅经楼 城台 谯楼街',origin:[X,Y,Z],a:A,focus:real(0,5.459,2.5),pose:[...real(3.26,3.202,35.49),...real(0,5.481,4.874),35.9],range:28,near:121,medium:436,priority:2,
 story:'青砖台基托起重檐歇山顶。南面券门上题「白日青天」，穿过门洞回望，北面题的是「阅经楼」。',dimensions:'五开间楼阁约 14.9 × 10.65 米，门洞约宽 4.25 米',detail:'基座采用现状可辨的约 34 米主体。部分文史资料记载全长 54 米，范围不明。未推建延伸部分。',build:f=>{foundation(f);gallery(f);forecourt(f)}}]
