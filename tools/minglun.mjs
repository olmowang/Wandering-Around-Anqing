// 四中明伦堂。坐标原点为原始 OSM 矩形中心；局部 +Z 朝向跑道。
// 2023 年操场方向照片约束硬山屋顶、木构门窗、台基和东侧坡面。
// 尺寸均为模型估值，后檐、廊房进深和被遮挡的门窗作简化。
import {Frame,PI,rand,tint,H} from './architecture.mjs'
import {roof} from './traditional.mjs'
import {ordinary,windows,ac} from './street-walls.mjs'
import {facesInClear} from './frontage-space.mjs'
const {sin,cos,min,max,round,abs}=Math
const origin=[-2638.59,2380.104],angle=.02533
const red=0x662d27,wood=0x4d2923,shadow=0x2a2020,slate=0x424345,brick=0x85827a,ash=0xb1aaa0
const ivory=0xddd9cc,granite=0xa09a8c,track=H(-2638.86,2391.02)+.145,stage=1.732
const level=track+stage
const half=9.55,depth=7.69,eave=6.74,ridge=11.07
function gable(f,side){
 const q=f.at(half*side,0,0,-side*PI/2)
 // Six courses follow the two pitched roof planes. Tile ends and the
 // coping are visible from the east ramp, so neither gable is left open.
 const top=x=>{
  const t=1-abs(x)/depth
  return eave+(ridge-eave)*t*(.807+.193*t)+.124*(.92-.24*t)
 }
 const end=depth-.32
 q.block(0,-.148,2*end,.302,.25,eave-.053,brick)
 // Narrow grey-brick courses, with the short stretchers offset in alternate rows.
 for(let j=0;j<68;j++){
  const y=1.93+j*.134
  const halfWidth=y<eave?end:Math.min(end,depth*(1-(y-eave)/(ridge-eave)*1.18))
  if(halfWidth<.284)continue
  q.panel(0,y,.035,2*halfWidth,.011,0x646460)
  for(let k=-9;k<=9;k++){
   const x=k*.768+(j%2?.244:-.119)
   if(abs(x)<halfWidth-.07)q.panel(x,y+.065,.036,.013,.121,0x706f68)
  }
 }
 for(let k=-12;k<12;k++){
  const a=end*k/12,b=end*(k+1)/12
  q.face([[a,eave-.091,.013],[b,eave-.091,.013],[b,top(b),.013],[a,top(a),.013]],brick)
  q.bar([a,top(a)-.135,.059],[b,top(b)-.135,.059],.154,.161,0x75746d)
  q.bar([a,top(a)+.026,.063],[b,top(b)+.026,.063],.185,.124,0x514f49)
 }
 // East wall in both the 2005 view and the field photograph. The
 // unseen western side repeats the same openings as an approximation.
 for(const [x,y]of [[.37,10.2],[-1.75,8.76],[.34,8.76],[2.47,8.76],[-2.77,5.72],[3.75,5.72]])q.panel(x,y,.048,.093,.313,0x343635)
 q.box(0,4.68,.038,end*2,.048,.061,0x6b6860)
 q.box(0,1.968,.041,end*2,.44,.072,tint(brick,.82))
 for(const s of [-1,1]){
  const x=s*(end-.187)
  q.box(x,5.483,.064,.352,.257,.32,0x77746c)
  for(let i=0;i<4;i++)q.box(x+s*.04*i,5.645+i*.177,.064,.409+.059*i,.168,.343,0x928e81)
 }
}
// 2004 年近照可辨居中的八扇格心和深色匾额。上楣为交叉斜格，
// 避免把整扇门套成现代玻璃，也不将活动灯笼和横幅固定在建筑上。
function leaves(f,w,y,n){
 const pitch=(w-.082)/n,h=3.133-y
 f.panel(0,y+h/2,.122,w-.057,h,shadow)
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*pitch,q=f.at(x,y,.147)
  q.box(-pitch*.44,h*.5,0,.054,h,.077,red)
  q.panel(0,h*.174,.006,pitch*.776,h*.281,0x532924)
  for(const k of [.03,.317,.392,.834,.972])q.box(0,k*h,.014,pitch*.919,.066,.081,wood)
  if(!f.hi)continue
  for(const a of [-.22,0,.22])q.panel(pitch*a,h*.606,.031,.023,h*.45,0x632a24)
  for(const k of [.504,.743,.909])q.panel(0,h*k,.034,pitch*.862,.023,red)
  for(const k of [-1,1])q.bar([0,h*.84,.051],[k*pitch*.357,h*.936,.051],.026,.034,red)
 }
 f.panel(0,3.484,.149,w-.105,.573,shadow)
 for(let j=-12;j<=12;j++){
  const x=j*(w-.148)/24
  for(const k of [-1,1]){
   const l=max(x-.266,-w*.5+.068),r=min(x+.266,w*.5-.068)
   f.bar([l,3.493+k*(l-x),.166],[r,3.493+k*(r-x),.166],.018,.024,red)
  }
 }
}
function tablet(q){
 const f=q.at(0,5.355,5.346)
 f.box(0,0,0,2.327,.935,.158,0x3e2730)
 f.panel(0,0,.086,2.183,.814,0x483344)
 for(const k of [-1,1]){
  f.box(0,k*.397,.094,2.153,.034,.037,0xa48047)
  f.box(k*1.064,0,.094,.031,.811,.038,0xa48047)
  f.box(k*.814,.522,-.068,.134,.415,.154,wood)
 }
 f.text('堂倫明',0,.012,.121,1.813,.513,0xc4a969,0,{edge:true})
}
export function minglun({f,base}){
 const q=f.at(0,track-f.y,0)
 q.block(0,-.154,18.905,14.102,base-.12,stage+.14,0x938e80,ash)
 q.block(0,-1.103,18.787,12.109,stage+.073,eave-.059,0xb6ae9e,wood)
 // Three middle bays sit behind the front columns. The two narrower
 // end bays project, with lattice panels above a solid timber sill.
 const posts=[-9.211,-5.927,-2.101,2.101,5.927,9.211]
 for(let i=0;i<posts.length;i++){
  const x=posts[i]
  q.pole(x,6.853,stage,stage+.302,.311,0xb3ab9d,10)
  q.pole(x,6.853,stage+.247,6.321,.222,tint(red,.89+rand(i+88)*.158),12,1,.194)
  const a=q.at(x,6.296,6.853)
  for(let j=0;j<4;j++){
   a.box(0,j*.107-.184,.111+j*.061,.412+.137*j,.096,.562+.117*j,j%2?0x674335:wood)
   a.box(0,j*.125-.22,.253+j*.119,.251,.102,.378,0x80553c)
  }
  a.bar([0,-.853,.073],[0,-.18,.66],.145,.183,0x6f4936)
  a.bar([0,-.711,.195],[0,-.204,.641],.174,.087,0x7c8772)
  for(let v=0;v<3;v++)a.box(0,-.631+v*.175,.281+v*.148,.177,.074,.117,v===1?0xa08250:0x487575)
  if(!i)continue
  const edge=i===1||i===5,w=x-posts[i-1]-.267,mid=x-(x-posts[i-1])/2
  const z=edge?6.831:5.014
  if(edge)q.block(mid,5.794,w+.206,2.013,stage+.119,6.314,red)
  const t=q.at(mid,stage+.121,z)
  const y=edge?.743:0
  t.box(0,1.931,.046,w,3.833,.119,wood)
  leaves(t,w,y,i===3?8:6)
  for(let dy of [y+.06,3.183,3.826])t.box(0,dy,.185,w,.103,.132,wood)
  if(edge){
   t.box(0,.341,.129,w,.642,.122,0x67352a)
   t.box(0,.689,.15,w+.11,.096,.323,0x8e6450)
  }
 }
 for(const s of [-1,1]){
  gable(q,s)
  q.box(0,6.257,s*6.915,19.027,.285,.352,wood)
  q.box(0,6.502,s*7.219,19.18,.204,.261,0x4e3128)
  for(let i=0;i<68;i++)q.box((i-33.5)*.28,6.543,s*7.274,.121,.133,.631,0x593729)
  for(let i=0;i<6;i++)q.box(0,6.549+.413*i,s*(6.62-i*1.37),19.051,.226,.192,wood)
 }
 tablet(q)
 q.box(0,6.477,0,18.993,.168,14.722,0x422d27)
 q.box(0,6.024,5.041,18.391,.614,.22,0x492e26)
 q.box(0,5.726,5.171,18.57,.146,.24,wood)
 q.box(0,6.324,5.979,18.435,.127,1.91,0x291e1a)
 for(let j=0;j<62;j++)q.box((j-30.5)*.299,6.238,5.995,.121,.132,1.907,wood)
 for(const s of [-1,1]){
  q.box(0,6.788,s*7.586,19.039,.082,.269,slate)
  q.box(0,ridge-.089,s*.225,18.852,.088,.074,0xa9a499)
  for(let j=0;j<78;j++){
   const x=(j-38.5)*.242
   q.beam([x,6.781,s*7.486],[x,6.749,s*7.727],.079,tint(0x575751,.836+.244*rand(j*251)),6,1,.091,true)
   if(s>0)q.face([[x+.039,6.724,7.731],[x+.124,6.627,7.746],[x+.201,6.724,7.731]],0x474741)
  }
 }
 roof(q.at(0,eave,0),19.117,depth*2,ridge-eave,{tile:slate,edge:0x525250,under:0x3e2c26,open:true,camber:.193,turn:.124,ornament:0,rib:.235,crest:.161})
 for(const s of [-1,1]){
  const g=q.at(s*9.317,ridge+.297,0)
  g.box(0,.095,0,.451,.203,.327,0x555554)
  g.pole(0,0,.115,.411,.154,slate,6,1,.1)
  g.beam([s*.056,.377,0],[-s*.177,.502,0],.097,slate,6,1,.069,true)
  g.beam([-.17*s,.38,.027],[-.246*s,.643,.034],.081,slate,6,1,.051,true)
  g.beam([.142*s,.15,.018],[.212*s,.345,0],.079,slate,6,1,.106,true)
  g.pole(.157*s,0,.278,.477,.088,slate,6,1,.049)
 }
}
function balustrade(q,width,count){
 const w=width/count
 for(let i=0;i<=count;i++){
  const x=i*w
  q.block(x,0,.164,.185,-.051,1.071,ivory)
  for(let y of [.066,.804,1.016])q.box(x,y,0,.186,.064,.201,0xd7d1c4)
  q.pole(x,0,1.054,1.13,.102,ivory,8,1,.079)
  if(i===count)continue
  const a=q.at(x+w/2,0,0)
  a.box(0,.808,0,w-.12,.105,.157,ivory)
  a.box(0,.352,0,w-.122,.411,.108,0xd0cec2)
  for(let s of [-1,1]){
   a.box(0,.347,s*.059,w-.308,.263,.024,ivory)
   a.box(0,.345,s*.079,w-.431,.169,.018,0xcec9ba)
   a.box(s*w*.342,.64,0,.083,.192,.113,ivory)
   a.box(s*w*.369,.122,0,.157,.194,.167,ivory)
  }
  for(let y of [.158,.556])a.box(0,y,0,w-.119,.078,.164,ivory)
 }
}
function flag(q,colour,h,symbol=false){
 const iron=0xb5b6b0
 q.pole(0,0,0,h,.06,iron,9,1,.039)
 q.pole(0,0,h-.018,h+.054,.084,iron,9)
 q.pole(0,0,0,.232,.133,0x969994,8)
 // Gentle folds. The centre flag opens towards the right. The other two
 // hang closer to their poles, as in the sports ground reference.
 const P=(u,v)=>[.031+u*(symbol?1.878:.716)*(.91-.224*v)+.068*sin(v*4+u*3),
  h-.273-u*(symbol?1.178:1.684)-v*(symbol?1.576:1.358),.045+u*(symbol?.18:.597)+.092*sin(u*8+v*2)]
 for(let i=0;i<10;i++)for(let j=0;j<4;j++){
  const a=i/10,b=(i+1)/10,c=j/4,d=(j+1)/4,rect=[P(a,c),P(b,c),P(b,d),P(a,d)]
  q.face(rect,colour);q.face(rect.reverse(),colour)
 }
 if(symbol)for(let [x,y,r]of [[.19,.279,.114],[.353,.093,.037],[.425,.201,.037],[.427,.362,.037],[.368,.456,.037]]){
  const p=i=>P(x+sin(i*.62832)*r*(i%2?.39:1),y-cos(i*.62832)*r*(i%2?.39:1))
  for(let i=0;i<10;i++)q.face([P(x,y),p(i+1),p(i)].map(([X,Y,Z])=>[X,Y,Z+.029]),0xf3c842)
 }
}
function cycad(q){
 q.pole(0,0,.027,.538,.43,0x735245,10,1,.541)
 q.pole(0,0,.532,.623,.577,0x9e8170,10)
 q.pole(0,0,.573,1.373,.221,0x59412c,7,1,.181)
 for(let j=0;j<37;j++){
  const a=q.at(0,1.33,0,j*2.4),length=1.123+.646*rand(j*232),lift=.735+rand(j*71)*1.167,c=tint(0x304a27,.83+.378*rand(j))
  const p=(t,s)=>[.108*s*sin(PI*t),lift*t*(2.231-2.077*t),length*t]
  for(let i=0;i<5;i++){
   const t=i*.2,u=t+.2,b=[p(t,-1),p(u,-1),p(u,1),p(t,1)]
   a.face(b,c);a.face(b.reverse(),tint(c,.83))
   if(j%2)continue
   for(const side of [-1,1]){
    const k=t+.106,[,y,z]=p(k,0)
    const leaf=[p(t,0),[side*.248*sin(PI*k),y-.132,z+.148],p(u,side*.51)]
    a.face(leaf,c);a.face(leaf.reverse(),tint(c,.785))
   }
  }
 }
}
export function minglunTerrace(m){
 const f=new Frame({mesh:m,lod:1},origin[0],track,origin[1],angle).set(0,23)
 const L=-16.31,R=13.19,F=x=>10.43+.053*x
 // The front is uninterrupted. The narrow flight is embedded in the
 // east ramp. The side of the platform tapers towards the running track.
 const top=[[L,F(L)],[R,F(R)],[R,-9.0],[-13.488,-16.01],[-13.488,8.71],[L,8.71]]
 f.prism(top,-.463,stage,granite,0xb9ad9e)
 const face=f.edge(top[0],top[1]),w=face.width
 face.box(0,stage-.056,.049,w+.113,.13,.28,0xc3baab)
 for(let j=0;j<9;j++){
  const pitch=w/48,z=.032+(8-j)*.027
  for(let i=0;i<48+j%2;i++){
   const A=max(0,i-(j%2)*.5),B=min(48,i+1-(j%2)*.5)
   face.box(((A+B)*.5-24)*pitch,j*.193+.026,z-.105,(B-A)*pitch-.012,.182,.219,
    tint(0xa7a395,.923+.108*rand(421*j+i)))
  }
 }
 for(let j=0;j<8;j++){
  const q=face.at((j-3.5)*w/8,stage-.164,.171)
  q.box(0,0,0,.268,.165,.348,0xb9b3a6)
  q.beam([0,-.022,.181],[0,-.022,.196],.05,0x57564c,7,1,.052,true)
 }
 for(let i=0;i<2;i++)face.panel(w*.415+i*.676-.34,.912,.199,.658,.432,i?0x464846:0x565553)
 balustrade(face.at(-w*.5+.113,stage,-.094),w-.215,21)
 balustrade(f.at(R-.093,stage,F(R)-.136,-PI/2),5.862,5)
 // 西端有一小段向西下行的白栏。西翼前可见的坡脚很窄。
 const west=f.at(L,0,F(L)-.111)
 for(let j=0;j<11;j++){
  const h=stage*(1-j/11)
  west.block(-.166-j*.332,.145,.333,1.02,-.171,h,0x938b81,0xb8ae9b)
 }
 for(let j=0;j<4;j++){
  const x=-1.193*j,y=stage*(1-j/3)
  west.block(x,.538,.157,.168,y-.175,y+.967,ivory)
  if(j===3)continue
  for(let h of [.171,.785])west.bar([x,y+h,.538],[x-1.193,y+h-stage/3,.538],.131,.116,ivory)
 }
 const end=F(R)+.29,run=6.021,edge=R+4.708
 f.block((R+edge)/2,-2.046,edge-R,14.796,-.543,stage,0x888378,0x958d7e)
 const flight=R+2.215,halfWidth=.442,landing=1.08
 for(const [left,right]of [[R,flight-halfWidth],[flight+halfWidth,edge]]){
  f.face([[left,stage,end-run],[left,-.036,end],[right,-.036,end],[right,stage,end-run]],0x9a9181,1)
  for(const x of [left,right]){
   const a=[[x,stage,end-run],[x,-.036,end],[x,-.451,end],[x,-.45,end-run]]
   f.face(a,0x8e887e);f.face(a.reverse(),0x8e887e)
  }
 }
 const s=end-run,z0=s+landing,high=stage*(run-landing)/run,left=flight-halfWidth,right=flight+halfWidth
 f.face([[left,stage,s],[left,high,z0],[right,high,z0],[right,stage,s]],0x9a9181)
 for(let i=0;i<15;i++){
  const r=(run-landing)/15,y=high*(1-i/15)-.051
  f.block(flight,z0+r*(i+.5),halfWidth*2+.004,r+.003,-.461,y,0x534c46,0x807768)
  f.box(flight,y+.004,z0+r*(i+.971),halfWidth*2,.024,.042,0xa89d89)
 }
 for(let i=0;i<6;i++){
  const z=end-.127-i*1.093,y=i*stage/5.5
  f.block(edge-.077,z,.167,.187,y-.177,y+1.05,ivory)
  if(i<5)for(const a of [.231,.813])f.bar([edge-.077,y+a,z],[edge-.077,y+a+stage/5.5,z-1.093],.146,.106,ivory)
 }
 for(let j=0;j<9;j++){
  const offset=(8-j)*.022
  for(let k=0;k<10+j%2;k++){
   const a=max(0,k-(j%2)*.5),b=min(10,k+1-(j%2)*.5)
   f.box(R+offset-.049,.089+j*.191,F(R)+offset-(a+b)*.298,.173,.177,(b-a)*.596-.012,tint(0xa09a8d,.903+rand(71*j+k)*.144))
  }
 }
 for(let [i,colour]of [0x57834d,0xca302d,0x31547b].entries())flag(f.at(2.946+i*1.413,stage,9.41),colour,[9.4,9.954,9.393][i],i===1)
 for(const x of [-10.858,9.437])cycad(f.at(x,stage,8.627))
}
export function minglunGallery({f,w,d,base}){
 const t=level-f.y,y=4.714
 f.block(0,-.34,w-.42,d-.786,base,y,0xc5bfb0)
 f.box(0,t+.149,-.325,w-.36,.418,d-.687,0x686861)
 f.block(0,d/2-.39,w-.175,1.346,base,t+.031,0x978c78,0xb9ae9b)
 for(let j=0;j<9;j++){
  const x=(j-4)*(w-.93)/9
  const q=f.at(x,t,d/2-.693)
  q.panel(0,1.104,.059,1.263,2.146,0x514942)
  for(const s of [-1,1]){
   q.box(.627*s,1.122,.078,.079,2.244,.094,0x554437)
   q.box(.323*s,1.116,.083,.568,2.089,.081,j%4===0?0x544334:0x6b5c4b)
   q.box(.056*s,1.073,.146,.028,.218,.068,0xa09277)
  }
  q.box(0,2.231,.083,1.331,.117,.112,0x504032)
  q.box(-1.528,1.489,.219,.163,3.11,.209,0x544238)
  q.box(0,2.818,.093,3.465,.192,.206,wood)
 }
 const lip=d/2-.003
 f.box(0,y-.157,lip,w,.205,.326,0x433934)
 for(let j=-56;j<=56;j++)f.box(j*.278,y-.081,lip+.212,.111,.123,.398,0x51413a)
 roof(f.at(0,y,0),w+.137,d+.615,.986,{turn:.065,tile:0x535451,under:wood,end:0xaaa497,ornament:0,rib:.24})
}
export function minglunWest({f,base,h,rings}){
 const ps=rings[0].map(p=>f.inv(...p))
 f.prism(ps,base,h-.966,0xc5c0b4,0x756e66)
 for(let i=0;i<ps.length;i++){
  const q=f.edge(ps[i],ps[(i+1)%ps.length])
  for(let t of facesInClear(q,.65,2.39)){
   const n=max(1,round(t.width/3.65)),b=t.width/n
   for(let j=0;j<n;j++){
    const x=(j+.5-n/2)*b
    for(let k=0;k<2;k++){
     const y=2.048+k*3.89
     windows(t,x,y-1.199,y+1.109,.049,b-.434,5,3,0x49534e)
     for(let l=0;l<6;l++)t.panel(x+(l-2.5)*(b-.448)/5,y,.089,.047,2.356,0xb8b4a9)
    }
    t.pole(x-b*.5+.202,.149,base,h-.821,.172,0x894337,9)
   }
   t.box(0,h-.972,.179,t.width+.111,.174,.543,0xd4cbb8)
  }
 }
 // Shallow transverse caps over the two wings, leaving the central joint.
 for(const s of [-1,1]){
  const p=f.at(s<0?.564:0,h-.897,s*4.626),w=s<0?11.081:12.047
  p.box(0,-.049,0,w-.11,.258,9.836,0xbcb5aa)
  roof(p,w,9.925,.993,{tile:0x686762,turn:.068,ornament:0,end:0xcccbc0})
  for(const dir of [-1,1]){
   const g=p.at(dir*(w/2-.161),0,0,-dir*PI/2)
   g.face([[-4.86,-.159,0],[4.86,-.159,0],[0,.894,0]],0x9f9b94)
  }
 }
}
export function minglunRear({f,h,lv,base,rings,wall}){
 const ps=rings[0].map(p=>f.inv(...p)),grey=0xbcbab1
 f.prism(ps,base,h-.317,wall,0x837e72)
 for(let j=0;j<ps.length;j++){
  const q=f.edge(ps[j],ps[(j+1)%ps.length])
  for(const t of facesInClear(q,1.213,2.08)){
   const w=t.width,side=t.xz(0,1)[1]>t.z+.635
   if(!side){ordinary(t,0,.142,h-.458,.026,w-.115,max(1,round(w/3.45)),lv,wall);continue}
   // Six exposed window rows are readable at the east end. Continue the
   // rhythm behind the low roof without assigning a surveyed floor count.
   const n=max(1,round(w/3.66)),pitch=w/n
   const step=2.839,skirt=h-.513-step*lv
   t.block(0,.087,w-.055,.225,.011,skirt,0x7f7769)
   if(j===3){
    const b=t.at(-w*.5,0,0)
    b.block(8.843,.369,2.604,1.11,skirt,h+.887,0x968c7a)
    b.box(8.843,h+.989,.031,2.833,.215,2.287,0x877b6a)
    for(let k=0;k<lv;k++)b.panel(8.734,skirt+step*(k+.621),.954,1.46,1.076,0x57605d)
    b.block(4.301,.292,6.456,.901,h-.449,h+.249,0xc4ad92)
    b.box(4.301,h+.251,.706,6.641,.138,.262,0x736b5e)
    for(let k=0;k<=18;k++)b.box(1.108+.354*k,h+.71,.718,.041,.913,.047,0xa59e8b)
    b.box(4.291,h+1.146,.716,6.502,.071,.096,grey)
    b.box(3.685,h+.36,-.996,2.231,1.165,1.931,0x7d7466)
    b.box(3.685,h+.992,-.996,2.422,.119,2.074,0x53534b)
   }
   for(let i=0;i<n;i++){
    const x=(i+.5)*pitch-w/2,proj=i===n-2||i%6===1?.693:i%4===2?.343:0
    if(j===3&&x+w*.5>7.61&&x+w*.5<10.16)continue
    for(let k=0;k<lv;k++){
     const seed=i+k*21+j*141,y=skirt+step*(k+.536)
     if(proj)t.box(x,y-.121,proj*.5,pitch-.027,step-.014,proj,tint(wall,.886+.095*rand(i*41+j)))
     const a=t.at(x,y,proj),c=rand(seed*73)>.39?grey:0x767975
     a.panel(0,0,.049,pitch-.122,1.815,tint(rand(seed+763)>.69?0x69757a:0x3c474c,.719+rand(seed)*.64),5)
     if(rand(seed+34)>.669)a.panel(.113,.073,.076,pitch*.41,1.51,rand(seed+89)>.58?0x586781:0x353635)
     if(rand(seed+484)>.66)a.box(0,1.01,.256,pitch-.064,.126,.618,0x77776d)
     for(let l=-2;l<=2;l++)a.panel(l*(pitch-.15)/4,0,.087,.053,1.857,c)
     a.box(0,-.936,.111,pitch-.04,.127,.278,0x746d63)
     if(rand(seed+141)>.218){
      for(let l=-4;l<=4;l++)a.panel(l*(pitch-.172)/8,0,.24,.027,1.92,grey)
      for(let l=-2;l<=2;l++)a.box(0,l*.423,.242,pitch-.105,.025,.047,grey)
     }
     if(k>0&&rand(seed*139)>.491)ac(a,pitch*.236,-1.33,.058)
    }
    if(i%3===0)t.box(x-pitch*.5+.028,h/2,proj+.08,.063,h-.36,.079,copper)
   }
   t.box(0,h-.345,.229,w+.15,.287,.841,0x66655d)
   t.box(0,h-.132,.145,w+.09,.167,.467,0xc5b498)
  }
 }
}
const copper=0x796557
