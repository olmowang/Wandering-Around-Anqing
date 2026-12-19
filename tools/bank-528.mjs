import {shrubbery} from './planting.mjs'
// 人民路528号可见整楼研究。参考下方临街主角度、ATM门牌及后院实拍。
// 模块刻意不负责猜测地块：输入轮廓、已校对街面边及塔楼局部矩形。
import {faces,windows,sash,vent,rails} from './street-walls.mjs'
import {stairs,tint,read,rand} from './architecture.mjs'

const stone=0xc5baaa,trim=0xded3be,shade=0x9d9283,roofDark=0x66625c,glass=0x4b6470
const incl=(r,x,z)=>{
 let a=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [p,q]=r[j],[u,v]=r[i]
  if((q>z)!==(v>z)&&x<p+(u-p)*(z-q)/(v-q))a=!a
 }
 return a
}
function frontEdge(f,r,i){
 if(!Number.isInteger(i)||i<0||i>=r.length)throw Error('bank528 needs confirmed edge')
 const q=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length]))
 if(incl(r,...q.xz(0,.08)))return f.edge(f.inv(...r[(i+1)%r.length]),f.inv(...r[i]))
 return q
}
// Keep the stone, glass and shadow planes separate. Near views show reveal thickness,
// not a colored window painted over a block. Set out the cornices in physical courses.
const deepStone=0xafa194,pale=0xd8cbb6,mortar=0x9a8e80,iron=0x65717a
const plane=(q,l,r,b,t,z,c)=>{ if(r-l>.005&&t-b>.005)q.panel((l+r)/2,(b+t)/2,z,r-l,t-b,c) }
function columns(q,y0,y1,w,z,n,slender=.35){
 const r=Math.max(.21,Math.min(.57,w/n*slender)),length=y1-y0
 for(let j=0;j<n;j++){
  const x=(j/(n-1)-.5)*w
  const scale=length>5?1:.76
  q.block(x,z,r*2.88,r*2.86,y0,y0+.14*scale,deepStone,trim)
  q.block(x,z,r*2.57,r*2.55,y0+.14*scale,y0+.29*scale,pale,trim)
  const profile=[[y0+.29*scale,1.18],[y0+.39*scale,1.22],[y0+.47*scale,1.13],[y0+.57*scale,1.11],[y0+.64*scale,1]]
  const b=y0+.64*scale,t=y1-.56*scale
  for(let k=1;k<=4;k++){
   const y=b+(t-b)*k/5, rr=1-.095*k/5
   profile.push([y-.012,rr,stone],[y,rr-.015,mortar],[y+.018,rr,stone])
  }
  for(const [y,rr] of [[t,.896],[y1-.47*scale,.932],[y1-.42*scale,.99],[y1-.34*scale,1.01],[y1-.24*scale,1.18],[y1-.15*scale,1.22]])profile.push([y,rr])
  q.lathe(x,z,profile.map(([y,k,c])=>[y,r*k,c]),stone,20,1)
  q.block(x,z,r*2.58,r*2.56,y1-.151*scale,y1-.067*scale,pale,trim)
  q.block(x,z,r*2.69,r*2.72,y1-.067*scale,y1,trim)
 }
}
function jointedWall(q,l,r,b,t,z=0,c=stone){
 if(t-b<.58||r-l<.18){plane(q,l,r,b,t,z,c);return}
 const rows=Math.ceil((t-b)/.985)
 for(let j=0;j<rows;j++){
  const lo=b+(t-b)*j/rows,hi=b+(t-b)*(j+1)/rows
  const cuts=[l]
  for(let x=l+1.30+(j%2)*.50;x<r-.26;x+=1.95)cuts.push(x)
  cuts.push(r)
  plane(q,l,r,lo,hi,z-.02,mortar)
  for(let i=0;i+1<cuts.length;i++)plane(q,cuts[i]+(i?.012:0),cuts[i+1]-(i+2<cuts.length?.012:0),lo+(j?.016:0),hi-(j+1<rows?.011:0),z,tint(c,.978+((i*7+j*3)%7)*.008))
 }
}
function windowRecess(q,x,b,w,h,dep=.37,archRise=0){
 const l=x-w/2,r=x+w/2,u=b+h,n=archRise?14:1,v=u-archRise
 const P=(a,y,z)=>[a,y,z]
 q.face([P(l,b,0),P(r,b,0),P(r,b,-dep),P(l,b,-dep)],trim)
 q.face([P(l,b,0),P(l,b,-dep),P(l,v,-dep),P(l,v,0)],deepStone)
 q.face([P(r,b,-dep),P(r,b,0),P(r,v,0),P(r,v,-dep)],stone)
 if(v-b>.009)plane(q,l,r,b,v,-dep,glass)
 let outline=[]
 for(let i=0;i<=n;i++){
  const a=Math.PI*(1-i/n),s=Math.sin(a)
  outline.push([archRise?x+Math.cos(a)*w/2:l+(r-l)*i/n,archRise?v+s*archRise:u])
 }
 if(archRise)for(let i=1;i<=n;i++){
  const [a,A]=outline[i-1],[c,C]=outline[i]
  q.face([P(a,v,-dep),P(c,v,-dep),P(c,C,-dep),P(a,A,-dep)],glass)
 }
 for(let i=1;i<=n;i++){
  const [a,A]=outline[i-1],[c,C]=outline[i]
  q.face([P(a,A,0),P(a,A,-dep),P(c,C,-dep),P(c,C,0)],tint(deepStone,.97+(i%3)*.022))
 }
 const lit=iron
 q.box(x,b-.035,.038,w+.22,.073,.27,deepStone)
 q.box(x,b+.004,.026,w+.29,.046,.235,trim)
 for(const a of [l+.033,x,r-.033]){
  const yy=archRise?(a===x?u-.061:v-.02):u-.02
  if(yy>b+.024)q.box(a,(yy+b)/2,-dep+.034,.061,yy-b,.064,lit)
 }
 for(let j=1;j<4;j++)q.box(x,b+(v-b)*j/4,-dep+.04,w-.065,.046,.072,lit)
 return outline
}
function rectangularBay(q,l,r,b,t,x,bottom,w,h,dep=.4){
 const left=x-w/2,right=x+w/2,top=bottom+h
 jointedWall(q,l,left,b,t)
 jointedWall(q,right,r,b,t)
 jointedWall(q,left,right,b,bottom)
 jointedWall(q,left,right,top,t)
 windowRecess(q,x,bottom,w,h,dep)
}
function archBay(q,l,r,b,t,x,width){
 const y=b+1.10,h=t-b-2.52,rise=width*.49,v=y+h-rise,L=x-width/2,R=x+width/2
 jointedWall(q,l,L,b,t);jointedWall(q,R,r,b,t);jointedWall(q,L,R,b,y)
 const outline=windowRecess(q,x,y,width,h,.54,rise)
 for(let i=1;i<outline.length;i++){
  const [a,A]=outline[i-1],[d,D]=outline[i]
  q.face([[a,A,0],[d,D,0],[d,t,0],[a,t,0]],stone)
  const a0=Math.PI*(1-(i-1)/(outline.length-1)),a1=Math.PI*(1-i/(outline.length-1))
  for(const [delta,z,c] of [[.085,.075,deepStone],[.189,.134,pale],[.265,.087,i%3?stone:trim]]){
   const G=(a,extra)=>[x+Math.cos(a)*(width*.5+delta+extra),v+Math.sin(a)*(rise+delta+extra),z]
   q.face([G(a0,0),G(a1,0),G(a1,.079),G(a0,.079)],c)
  }
 }
 for(const a of [L-.115,R+.115]){
  q.box(a,(v+y)/2,.092,.199,v-y,.223,pale)
  q.box(a,y+.10,.131,.292,.16,.277,shade)
 }
}
function smallRound(q,x,y,z,r){
 const n=24,inner=r*.72,at=(a,R,Z)=>[x+Math.cos(a)*R,y+Math.sin(a)*R,Z]
 for(let i=0;i<n;i++){
  const a=2*Math.PI*i/n,b=2*Math.PI*(i+1)/n
  q.face([at(a,r,z+.064),at(b,r,z+.064),at(b,inner,z+.134),at(a,inner,z+.134)],i%3?trim:stone)
  q.face([at(a,inner,z+.134),at(b,inner,z+.134),at(b,inner,z+.019),at(a,inner,z+.019)],deepStone)
  q.face([[x,y,z+.018],at(a,inner,z+.018),at(b,inner,z+.018)],glass)
 }
 q.box(x,y,z+.051,.048,inner*1.94,.046,iron)
 q.box(x,y,z+.052,inner*1.94,.048,.052,iron)
}
function pediment(q,w,y,rise,z){
 const face=(a,b,c,Z,ink)=>q.face([[a[0],a[1],Z],[b[0],b[1],Z],[c[0],c[1],Z]],ink)
 const A=[-w/2,y],B=[w/2,y],C=[0,y+rise]
 face(A,B,C,z-.06,deepStone)
 face([-w*.42,y+.19],[w*.42,y+.19],[0,y+rise*.79],z-.037,stone)
 for(const [D,Z,w1,H,c] of [[.0,z+.14,.30,.117,trim],[.115,z+.105,.23,.093,pale],[-.062,z+.066,.20,.088,deepStone]])
  for(const [a,b] of [[A,C],[C,B],[A,B]])q.bar([a[0],a[1]+D,Z],[b[0],b[1]+D,Z],w1,H,c)
 q.box(0,y-.107,z+.058,w+.14,.142,.405,pale)
 for(let i=0;i<Math.floor(w/.43);i++)q.box(w*((i+.5)/Math.floor(w/.43)-.5),y-.199,z+.133,.18,.097,.237,trim)
}
function continuousCornice(q,w,level,offset,color){
 for(const [dy,W,H,D,C] of [[-.29,.0,.16,.31,deepStone],[-.12,.03,.19,.40,color],[.015,.08,.081,.56,pale],[.095,.134,.104,.67,trim],[.169,.168,.052,.69,pale]])
  q.box(0,level+dy,offset+D*.5,w+W,H,D,C)
}
function doubleArch(q,x,b,pitch,P){
 const r=pitch-.37,spring=P-3.03-r*.51
 for(const [d,z,c] of [[0,.146,shade],[.142,.23,trim],[.255,.159,deepStone]]){
  const v=i=>[x+(r+d)*Math.cos(i*Math.PI/24),spring+(r+d)*Math.sin(i*Math.PI/24),z]
  for(let i=0;i<24;i++)q.bar(v(i),v(i+1),.116,.126,c)
  for(const sign of [-1,1])q.box(x+(r+d)*sign,(spring+b)/2,z,.111,spring-b,.116,c)
 }
 smallRound(q,x,P-4.26,.12,.64)
}
function portico(q,fw,P,base){
 const floor=q.hill(0,4.4)+1.04,cap=P-3.04
 const width=fw*.785
 // The colonnade is centred on a projecting entrance. The upper and
 // lower lights are separated by an opaque carved spandrel.
 jointedWall(q,-fw/2,fw/2,base,P,-.53)
 const span=width/5
 for(let j=0;j<5;j++){
  const x=(j-2)*span
  for(const [b,t] of [[floor+.06,floor+3.35],[floor+4.32,cap-.42]]){
   windows(q,x,b,t,-.45,span-.63,4,2,0x32474b)
   for(const k of [-1,0,1])q.box(x+k*(span-.63)/2,(t+b)/2,-.37,.119,t-b,.17,0x98907d)
  }
  // Glazed doors in the central bay, transoms and fixed sidelights.
  const lower=q.at(x,floor,-.249),edge=(span-.65)/2
  for(const k of [-1,1]){
   lower.box(k*edge*.593,1.683,.011,.064,3.217,.094,iron)
   if(j===2){
    lower.box(k*.84,1.285,.072,1.58,2.564,.115,0x415452,0,5)
    for(const t of [-1,1])lower.box(k*.84+.775*t,1.26,.164,.067,2.47,.114,0xb6ac99)
    lower.box(k*.84,.138,.163,1.55,.251,.091,0x736250)
    lower.box(k*.108,1.26,.247,.043,.796,.087,0xd4af72)
   }else{
    lower.panel(k*edge*.354,1.37,.029,edge*.606,2.29,0x45605f,5)
    lower.box(k*edge*.354,.251,.058,edge*.64,.097,.123,0x958e7d)
   }
   lower.box(k*edge*.503,1.389,.207,edge-.058,.073,.024,0xb47a59)
  }
  lower.box(0,2.619,.19,edge*2,.095,.186,0x908372)
  lower.box(0,3.37,.657,edge*2-.34,.051,.093,0xf0d5a6,0,7)
  for(const k of [-1,1])for(let j=0;j<3;j++){
   const x=k*(1.03+.431*j)
   lower.box(x,6.695,-.068,.039,4.681,.095,0xb2aa97)
  }
  q.box(x,floor+3.86,-.303,span,.96,.49,pale)
  q.box(x,floor+3.86,-.029,span-.42,.59,.094,deepStone)
  q.box(x,floor+3.86,.031,span-.64,.46,.093,stone)
  for(let k=-1;k<=1;k++)q.box(x+k*1.48,floor+3.86,.092,.245,.27,.056,trim,Math.PI*.25)
 }
 for(let i=0;i<=5;i++){
  const x=(i-2.5)*span
  q.block(x,-.094,.73,.95,base,cap,stone)
  const bay=q.at(x,0,1.61)
  columns(bay,floor,cap,1.22,0,2,.74)
 }
 q.block(0,1.13,width+2.67,3.61,base,floor,shade,pale)
 q.block(0,1.06,width+2.86,3.4,cap,P-.25,stone,roofDark)
 for(const y of [cap+.21,P-.24])continuousCornice(q,width+2.9,y,2.37,pale)
 for(let j=-24;j<=24;j++)q.box(j*.66,P-.77,2.807,.24,.46,.176,trim)
 q.box(0,cap+1.28,2.81,16.72,1.91,.164,pale)
 q.box(-5.66,cap+1.275,2.94,.071,1.285,.121,0x6f6456)
 q.beam([-6.798,cap+1.281,2.897],[-6.798,cap+1.281,3.026],.657,0x8e5844,24,1,.657,true)
 q.beam([-6.798,cap+1.281,3.029],[-6.798,cap+1.281,3.052],.488,pale,24,1,.488,true)
 for(const i of [-1,1])q.box(-6.79+i*.154,cap+1.283,3.069,.136,.588,.05,0x8e5844)
 q.text('徽商银行',0,cap+1.52,2.942,9.11,1.16,0x645e54,0,{modern:true,edge:true})
 q.text('HUISHANG BANK',0,cap+.754,2.945,8.84,.37,0x706a60,0,{modern:true})
}
// Steps, freestanding plinths and planters occupy the plaza rather than the
// pickable building. Use its current south edge as the only plan anchor.
export function bankPlaza(f){
 const site=read('work/along-route.json')['oc-renmin-bank528']
 const [x,z,angle]=site.frame
 const q=f.at(x,0,z,angle).at(0,0,site.d/2-.21)
 const plan=f.at(x,0,z,angle)
 streetEntrance(plan)
 const width=site.w*.785,floor=q.hill(0,4.4)+1.04
 const apron=q.hill(0,5.93)+.14
 stairs(q.at(0,apron,5.92),width+1.5,floor-apron,3.03,{n:6,c:0x978e82,side:.23,rails:true})
 for(const k of [-1,1]){
  const a=q.at(k*(width*.5-2.23),floor,3.12)
  a.block(0,0,1.43,1.33,-.67,.46,shade,pale)
  a.block(0,0,1.51,1.39,.46,.61,pale)
  // Dark, seated guardian silhouettes on the two stair plinths.
  a.lathe(0,0,[[.59,.54],[.77,.49],[.97,.55],[1.29,.373],[1.68,.334],[1.89,.423],[2.15,.33],[2.24,.123]],0x3b4140,10)
  for(let j of [-1,1])a.pole(j*.27,.219,.62,1.45,.127,0x464746,7)
  a.box(0,1.824,.363,.47,.32,.29,0x42423e)
  const garden=q.at(k*12.4,q.hill(k*12.4,11.45),11.45)
  garden.block(0,0,7.56,2.78,-.218,.96,0xb5a490,trim)
  garden.block(0,0,7.68,2.86,.94,1.13,0x996349)
  garden.box(0,1.137,0,7.37,.091,2.63,0x554b36)
  shrubbery(garden,7.046,2.379,1.158,.381,33+13*k,0x526c38)
  for(let i=0;i<42;i++){
   const x=rand(i+77)*6.92-3.46,z=rand(i+402)*2.17-1.085
   garden.pole(x,z,1.432,1.542+rand(i)*.122,.115,i%2?0xcc6767:0xe5c8bd,5,1,.055)
  }
  for(let i=-2;i<=2;i++){
   garden.panel(i*1.38,.54,1.401,1.018,.53,0x5f625c)
   for(let j=-2;j<=2;j++)garden.panel(i*1.38,.54+j*.097,1.427,1.038,.061,0xccc2b2)
  }
 }
}
// The view east from the zebra crossing shows a line of spheres, a light
// booth beside a clipped hedge, and a row of parked two-wheelers. Indexed
// to the building plan so none of these pieces move into the road.
function streetEntrance(f){
 const at=(x,z,t=0)=>f.at(x,f.hill(x,z)+.132,z,t)
 const stoneBall=(x,z)=>{
  const a=at(x,z)
  a.lathe(0,0,[[-.032,.213],[.019,.245],[.086,.218],[.185,.29],[.311,.325],[.443,.299],[.592,.177],[.634,.026]],0x8b8981,12,1,true)
 }
 // Leave the whole lateral walking range open, not only the centre ray.
 for(const side of [-1,1])for(let i=0;i<4;i++){
  stoneBall(-82.859,60.02+side*(3.858+i*1.378))
 }
 for(let i=0;i<7;i++)stoneBall(-47.38+i*1.836,49.74)
 for(let i=0;i<10;i++)if(i!==4&&i!==5)stoneBall(22.69,8.87+i*2.091)
 const hedge=(x,z,w,high)=>{
  const a=at(x,z)
  a.block(0,0,w,1.473,-.336,.26,shade)
  a.box(0,.28,0,w+.067,.126,1.58,pale)
  a.box(0,.343,0,w-.266,.119,1.34,0x67513f)
  shrubbery(a,w-.142,1.372,.376,high-.313,Math.round(w*63),0x3f5f32)
 }
 // Leave the two existing drive openings through to the side elevation.
 hedge(-35.29,42.53,21.83,1.966)
 hedge(-15.93,41.71,13.438,1.739)
 hedge(13.696,42.42,10.67,1.37)
 const a=at(-67.728,49.151)
 a.block(0,0,5.49,2.905,-.38,.957,0xbbbdb2)
 a.block(0,0,5.31,2.808,.952,2.891,0x405052)
 for(const [i,face]of faces(a,5.4,2.88).entries()){
  const w=face.width,n=i%2?3:5
  for(let j=0;j<=n;j++)face.box(w*(j/n-.5),1.857,0,.098,1.853,.161,0xd2d0c7)
  for(const y of [.964,2.343,2.687])face.box(0,y,.017,w+.084,.106,.148,0xc6c9c4)
 }
 a.box(0,2.837,0,5.857,.235,3.253,0xd7d5c9)
 a.box(0,3.012,0,5.62,.148,3.035,0x757875)
 rails(a,0,1.36,3.051,5.471,.583,.631,0xbec0bc)
 const board=at(-23.08,42.326,-Math.PI/2)
 board.block(0,0,4.167,.297,-.237,3.017,0x90553a)
 for(const s of [-1,1]){
  board.box(0,1.681,s*.174,3.841,2.36,.079,0x963b2d)
  for(const y of [.549,2.823])board.box(0,y,s*.222,3.721,.082,.055,0xdca74e)
  for(let i=0;i<6;i++)board.box(0,.944+i*.236,s*.231,i?2.674:1.937,.056,.044,0xd1a36a)
 }
 for(const sign of [-1,1]){
  const t=at(-84.175,60+sign*5.688)
  for(let j=-3;j<=3;j++){
   const d=j*.977
   t.box(0,.093,d,.548,.164,.158,iron)
   for(const k of [-1,1])t.bar([0,.176,d],[0,1.046,d+k*.494],.053,.051,0xe1ac33)
  }
  for(const h of [.233,.944])t.box(0,h,0,.047,.058,6.751,0x777774)
 }
 // Side parking area and the ends of the pedestrian access aisles.
 for(const side of [-1,1])for(let j=0;j<4;j++){
  const x=side*19.817,z=30.22+j*2.61
  const v=(u,w)=>[u,f.hill(u,w)+.177,w]
  f.face([v(x-2.242,z),v(x-2.242,z+.107),v(x+2.242,z+.107),v(x+2.242,z)],0xd8d1be)
 }
}
export function bank528({f,rings,base,h,opts}){
 const r=rings[0],P=opts.podium,front=frontEdge(f,r,opts.front)
 if(front.width<33||opts.pavilions.length!==2||h<P+22)throw Error('bank528: invalid host dimensions')
 f.m.flat(rings,f.y+P,roofDark)
 for(let i=0;i<r.length;i++){
  const q=frontEdge(f,r,i),W=q.width
  if(i===opts.front){
   portico(q.at(0,0,-.21),W,P,base)
   for(const k of [-1,1])q.block(k*(W/2-.19),-.31,.38,.84,base,P,stone)
   continue
  }
  const street=q.hill(0,.4)+.16
  q.block(0,.054,W,.187,base,street+.61,shade)
  continuousCornice(q,W,P-.26,-.28,stone)
  q.box(0,P-2.49,.04,W,.135,.36,deepStone)
  q.box(0,P-2.29,.084,W,.124,.48,pale)
  if(i===opts.west||i===opts.side){
   const east=i===opts.side,bw=4.86,left=east?-W/2+2:W/2-2-6*bw,count=east?4:6
   jointedWall(q,-W/2,left,base,P)
   for(let j=0;j<count;j++){
    const l=left+bw*j
    archBay(q,l,l+bw,street+.24,P-2.18,l+bw/2,bw*.615)
    jointedWall(q,l,l+bw,base,street+.24)
    jointedWall(q,l,l+bw,P-2.18,P)
   }
   for(let j=1;j<count;j+=2)doubleArch(q,left+j*bw,street+.65,bw,P)
   jointedWall(q,left+count*bw,W/2,base,P)
   if(!east){
    const a=q.at(left+bw,street,0)
    a.box(0,4.66,.245,9.51,1.41,.715,0xe0ded5)
    a.box(0,5.37,.41,9.56,.114,.45,0xb3252b)
    a.text('24h',-3.28,4.67,.659,2.11,.96,0xc1232c,0,{modern:true})
    a.text('自助银行服务',1.04,4.74,.665,5.46,.79,0x373334,0,{modern:true})
    a.text('SELF-SERVICE BANKING',1.099,4.284,.677,5.419,.269,0x4c4740,0,{modern:true})
    a.box(-4.67,3.44,.41,.741,.466,.125,0x224879)
    a.text('528号',-4.67,3.426,.488,.621,.21,0xeee8dc,0,{modern:true})
    for(const j of [-1,1]){
     const d=a.at(j*bw/2,0,.233)
     windows(d,0,.76,3.96,.122,bw*.7,3,2,glass)
     for(const u of [-1.66,-.54,.54,1.66])d.box(u,2.347,.211,.076,3.282,.109,0xaaa99f)
     for(const y of [.879,3.353])d.box(0,y,.233,3.41,.087,.105,0xbeb8a8)
     d.box(0,1.892,.272,3.327,.089,.059,0xa7322c)
     d.box(j*.441,1.932,.414,.043,.873,.142,trim)
     d.box(0,3.718,.312,2.342,.041,.093,0xe9e8dc,0,7)
    }
    a.box(4.414,2.086,.427,.838,1.11,.088,0xb22626)
    a.text('24h',4.414,2.149,.511,.714,.418,0xf5ede1,0,{modern:true})
    stairs(a.at(0,0,1.81),9.28,.783,1.82,{n:5,c:0x898989,side:.117,rails:true})
   }
  }else{
   jointedWall(q,-W/2,W/2,base,P)
   windows(q,0,1.7,P-2.68,.044,W*.88,13,2,glass)
  }
 }
 const towers=opts.pavilions.map(([x,z,w,d,drop=0])=>{
  const t=f.at(x,0,z)
  for(const p of [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]])if(!incl(r,...f.xz(...p)))throw Error('bank528: pavilion outside podium')
  return {t,w,d,top:h-drop}
 })
 const core=f.at(0,0,-9.56),ceiling=h-5.39,D=19.04,W=21.26
 core.block(0,0,W,D,P-.08,ceiling,stone,roofDark)
 const drum=core.at(0,ceiling,.47),R=opts.cupola
 drum.pole(0,0,-.08,1.73,R+.71,stone,36)
 for(const y of [.08,1.55])drum.pole(0,0,y,y+.275,R+.97,trim,36)
 const point=(a,v)=>[R*Math.sin(a)*Math.cos(v),1.82+R*.691*Math.sin(v),R*Math.cos(a)*Math.cos(v)]
 for(let i=0;i<32;i++)for(let j=0;j<8;j++){
  const a=i*Math.PI/16,b=a+Math.PI/16,l=j*Math.PI/16,u=l+Math.PI/16
  drum.face([point(a,l),point(b,l),point(b,u),point(a,u)],i%2?0x465c66:0x526875,5)
  if(i%2===0)drum.bar(point(a,l),point(a,u),.078,.076,0x80979d)
 }
 drum.pole(0,0,1.76+R*.691,2.25+R*.691,.237,trim,12)
 for(const [i,q] of faces(core,W,D).entries()){
  const n=i===0?7:6,pitch=q.width/n
  for(let j=0;j<6;j++){
   const y=P+.76+j*3.28
   for(let k=0;k<n;k++){
    const x=(k+.5-n/2)*pitch
    if(j===5&&i===0){
     const a=q.at(x,0,.15)
     windowRecess(a,0,y,1.47,2.16,.11,.715)
     for(let l=0;l<10;l++){
      const p=t=>[.85*Math.cos(t),y+1.44+.85*Math.sin(t),.13]
      a.bar(p(l*Math.PI/10),p((l+1)*Math.PI/10),.15,.15,trim)
     }
    }else sash(q,x,y+1.05,.031,1.52,1.89,2,pale,glass,{flat:true})
   }
   if(j===4||j===5)continuousCornice(q,q.width,y+2.79,-.17,stone)
  }
 }
 for(let j=-3;j<=3;j++)core.box(2.08*j,ceiling+1.28,D/2+.095,.089,2.81,.083,0x686862)
 for(const y of [.31,1.49,2.38])core.box(0,ceiling+y,D/2+.195,13.27,.078,.104,0x716b61)
 core.text('徽商银行',0,ceiling+1.48,D/2+.27,13.5,2.51,0xb37849,0,{modern:true,edge:true})
 for(const {t,w,d,top} of towers){
  const y=top-7.08,cap=top-2.17
  t.block(0,-1.17,w,d-2.34,P-.09,top-.62,stone,roofDark)
  t.block(0,d/2-1.29,w,2.58,P-.09,y,stone)
  const q=faces(t,w,d)[0]
  const step=(y-P-.42)/6
  for(let j=0;j<6;j++)for(let k of [-1,1]){
   const x=k*w*.211,b=P+.38+j*step
   const left=k<0?-w/2:0
   rectangularBay(q.at(0,0,.365),left,left+w/2,b,b+step,x,b+.48,1.67,step*.618,.334)
  }
  q.block(0,-1.04,w+.48,2.93,y-.22,y+.19,trim)
  q.block(0,-1.06,w+.52,2.94,cap,top-1.76,pale)
  for(const k of [-1,1])columns(q.at(k*w*.364,0,0),y+.11,cap,1.09,-.32,2,.6)
  windows(q,0,y+.19,cap-.05,-2.303,w*.79,4,2,0x3f525b)
  continuousCornice(q,w,y-.16,.061,stone)
  continuousCornice(q,w,cap,.03,pale)
  pediment(q,w+.34,top-1.84,1.83,.351)
  for(const [i,a] of faces(t,w,d).entries())if(i){
   const n=i===2?3:4
   for(let j=0;j<6;j++)for(let k=0;k<n;k++){
    const x=(k-(n-1)/2)*(i===2?2.91:3.05)
    sash(a,x,P+.75+(j+.45)*step,.043,1.47,1.85,2,stone,glass,{flat:true})
   }
   a.box(0,y-.115,.042,a.width+.22,.419,.587,pale)
   a.box(0,top-.77,.072,a.width+.37,.27,.711,trim)
  }
  t.block(0,-1.05,w+.46,d-1.51,top-.76,top-.39,pale,roofDark)
  t.block(0,-1.11,w-.41,d-2.43,top-.4,top-.23,deepStone,0x9a9284)
 }
 for(const k of [-1,1])vent(f,k*14.1,15.4,4.85,3.15,P,.98)
}
