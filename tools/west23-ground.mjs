// Ground fixtures, foot line and parking all use the editable street axes.
// The street axes also set the direction of the hospital forecourt and the bus shelter.
import {chain} from './jin-streets.mjs'
import {H,read,out,mix,clamp} from './geometry.mjs'
const {PI,atan2,hypot,ceil,max,min}=Math
const roads=read(out+'roads.json')
function axis(id){
 const points=roads.find(row=>row[0]===id)[7].map(([x,y])=>[x,-y])
 const spine=chain(points)
 function at(s,u=0){
  const p=spine.at(s),a=spine.at(s-.99),b=spine.at(s+.99)
  const c=b[0]-a[0],d=b[1]-a[1],l=hypot(c,d)
  return [p[0]-d*u/l,p[1]+c*u/l]
 }
 return {...spine,at}
}
const wall=axis('w330310437'),shops=axis('w392598912')
const bands=[
 [426.8,1,'-'],[436.08,1,'1'],[451,4,'0-12'],[501.95,2,'-1'],
 [521.48,3,'1-0'],[546,3,'01-'],[568,5,'1-002'],[616.34,1,'-'],
 [625.31,5,'0-12-']
]
const bay=5.97,offset=5.128
const scooters=[[shops,675,3],[shops,725,2],[shops,761,4],[shops,816,3]]
export function westParking(stationary){
 for(const [track,side,a,slots] of kerbParking){
  for(let j=0;j<slots.length;j++)if(slots[j]!=='-')
   stationary(track,a+bay*(j+.5),side*4.176,side<0?PI:0,+slots[j],track===square?.199:.161)
 }
 for(const [from,n,cars] of bands){
  for(let i=0;i<n;i++)if(cars[i]!=='-')
   stationary(wall,from+bay*(i+.5),-offset,PI,+cars[i],.192)
 }
 for(const [track,start,n] of scooters){
  for(let j=0;j<n;j++)stationary(track,start+2.325*j,4.932,-.347,6+j%2,.251)
 }
}

const line=0xe3dfcd
function ribbons({surface,batch},track,station){
 const m=batch(...track.at(station))
 function band(a,b,left,right,e,color,maxStep=2.2){
  const stops=[a,...track.stops.filter(t=>t>a+.03&&t<b-.03),b]
  const sample=(s,u)=>track.at(s,typeof u==='function'?u(s):u)
  for(let k=1;k<stops.length;k++){
   const from=stops[k-1],to=stops[k],steps=ceil((to-from)/maxStep)
   for(let i=0;i<steps;i++){
    const x=mix(from,to,i/steps),y=mix(from,to,(i+1)/steps)
    surface(m,[sample(x,left),sample(x,right),sample(y,right),sample(y,left)],e,color)
   }
  }
 }
 return {m,band}
}
export function westGround(api){
 crossStreets(api)
 wallAprons(api)
 const {frame,quad,path}=api
 const {m,band}=ribbons(api,wall,542)
 band(309,350,-8.91,-5.78,.236,0xb0a592)
 for(let s=310;s<349;s+=1.53)band(s,s+.039,-8.89,-5.79,.267,0x908773)
 // Paint stops at the transverse approaches. The raised apron is interrupted
 // at both the portal threshold and the turn into Taipingsi Street.
 m.set(31005)
 band(420.35,675.5,-6.335,-4.022,.161,0x686968)
 m.set(0)
 const edge=s=>s<519?10.7:s<541.6?mix(10.7,8.65,(s-519)/22.6):s<568?8.61:8.29
 band(420.4,614.6,s=>-edge(s),-6.293,.238,0xb2a68e)
 band(614.6,676.2,-8.11,-6.293,.238,0xa79d8b)
 band(420.4,676.2,-6.52,-6.285,.263,0xb7b09f)
 band(420.4,675.1,-6.285,-6.197,.189,0x565952)
 for(let s=421.6;s<675;s+=2.04){
  band(s,s+.039,-6.505,-6.301,.29,0x756e61)
  if(s<598)band(s,s+.033,-7.726,-6.52,.266,0x978d7c)
 }
 for(let s=427;s<671;s+=7.48){
  if(s>476&&s<500)continue
  band(s,s+2.184,-.58,-.445,.196,0xd9c790)
 }
 for(const [a,b]of [[422,480],[502,670]])band(a,b,2.782,2.891,.187,line)
 for(const [from,n] of bands){
  band(from,from+bay*n,-4.02,-3.898,.213,line)
  for(let j=0;j<=n;j++){
   const s=from+bay*j
   band(s-.056,s+.056,-6.246,-3.922,.217,line)
  }
 }
 // Slope-side planting, open at the northern stone railing.
 for(const [from,to,dist] of [[443,505,8.57],[505,522,8.112],[522,531,7.661]]){
  band(from,to,-dist-.754,-dist+.734,.271,0x6b7146)
  band(from,to,-dist+.673,-dist+.839,.307,0xa09179)

 }
 // Street drains and manhole covers. Keep the iron grilles below the curb.
 for(let s=424;s<669;s+=17.29){
  const [x,z]=wall.at(s,-6.016),[u,v]=wall.at(s+.2,-6.016)
  const f=frame(x,z,atan2(v-z,u-x))
  quad(m,f,0,0,.672,.321,.206,0x494c45)
  for(let j=-3;j<=3;j++)quad(m,f,j*.079,0,.031,.283,.229,0x777775)
 }
 for(const [t,s,u] of [[wall,398.4,2],[wall,472.64,1.38],[wall,595.7,.96],[shops,658.9,1.78],[shops,736,1.35]]){
  const [x,z]=t.at(s,u),y=H(x,z)
  m.pole(x,z,y+.112,y+.165,.359,0x534e46,14)
  m.pole(x,z,y+.164,y+.177,.293,0x6e6456,14)
 }
 // A white diamond and give-way triangle precede the Yulin crossing.
 for(const [s,p] of [[655,[[1.6,0],[0,.48],[-1.6,0],[0,-.48],[1.6,0]]],[673,[[1.84,0],[-.95,.64],[-.95,-.64],[1.84,0]]]]){
  const [x,z]=wall.at(s,1.392),[X,Z]=wall.at(s+.5,1.392)
  path(m,frame(x,z,atan2(Z-z,X-x)),p,.073,.196,line)
 }
 // Extend the southern footway past the trees to the recessed doors.
 const row=ribbons(api,shops,749)
 row.band(665,839,5.62,8.84,.236,0xa99c89)
 row.band(665,839,6.84,7.134,.266,0xbc9756)
 for(let s=666;s<838;s+=1.09){
  row.band(s,s+.032,5.61,8.844,.265,0x928675)
  row.band(s,s+.024,6.84,7.134,.284,0x9f844c)
 }
 for(const [track,start,n] of scooters){
  const {band}=ribbons(api,track,start),a=start-1.187,b=start+n*2.325-.07
  band(a,b,4.26,4.327,.276,line);band(a,b,5.451,5.516,.264,line)
  for(const v of [a,b])band(v,v+.064,4.26,5.517,.28,line)
 }
}

// The older side roads have two opposed lanes with parking on the outer
// margins. The gaps preserve the existing cars, intersections and driveways.
const square=axis('w336607449'),dekuan=axis('w392598908')
const kerbParking=[
 [square,1,20.5,'10-'],[square,1,45,'0-10'],[square,1,88,'-01'],
 [square,-1,25,'00-2'],[square,-1,69,'-10'],[square,-1,105,'2-0'],
 [square,1,131,'10-21-'],[square,-1,150,'-21-0'],[square,1,174,'01-01'],
 [square,-1,195,'2--0'],[square,1,218,'0-20-'],[square,-1,239,'01-'],
 [square,-1,395,'-10-0'],[square,1,402,'01-0'],[square,1,466,'1-0-2'],
 [dekuan,1,1052,'102'],[dekuan,-1,1085,'1-02'],[dekuan,1,1103,'-201'],
 [dekuan,-1,1124,'12-0'],[dekuan,1,1131,'1-0-1'],[dekuan,-1,1153,'1-0'],
 [dekuan,1,1195,'--12'],[dekuan,-1,1220,'01-'],[dekuan,1,1228,'10-1'],
 [dekuan,-1,1252,'01-'],[dekuan,1,1288,'01-'],[dekuan,-1,1306,'-100']
]
const runs=[
 [square,20,113],[square,128,249],[square,370,441],[square,467,519],
 [dekuan,1040,1167],[dekuan,1185,1276],[dekuan,1291,1350],
 [shops,668,774],[shops,799,837]
]
function crossStreets(api){
 for(const [track,a,b]of runs){
  const {band}=ribbons(api,track,a)
  for(let s=a;s<b-3;s+=8.237)band(s,s+2.872,-.064,.064,track===square?.228:.192,track===shops?line:0xdcc784)
 }
 for(const [track,side,a,slots]of kerbParking){
  const {band}=ribbons(api,track,a),y=track===square?.239:.209
  band(a,a+slots.length*bay,side*3.014,side*3.119,y,line)
  for(let j=0;j<=slots.length;j++){
   const s=a+bay*j
   band(s-.054,s+.054,side*3.077,side*5.494,y,line)
  }
 }
 // The hospital gateway has a yellow keep-clear grid. The rear of
 // the forecourt ends at the threshold, well clear of the kerbside trees.
 const {m,band}=ribbons(api,square,453)
 const [x,z]=square.at(451.84),[X,Z]=square.at(454)
 const front=api.frame(x,z,atan2(Z-z,X-x)),paint=0xd9b45d
 band(443.4,458.1,6.02,14.5,.227,0xb7aa96)
 band(416,442.81,8.72,12.77,.241,0xaf9d89)
 band(491.93,515,8.87,11.82,.239,0xa69c8a)
 for(const [a,b] of [[13,29],[36,73],[81,115],[124.3,160.8],[164.7,201.4],[212.1,257.8]]){
  band(a,b,8.65,a>120?14.35:12.73,.216,0xafa699)
  band(a,b,9.26,9.45,.232,0x9c8772)
 }
 for(let j=-2;j<=2;j++){
  const offset=j*2.532
  for(const k of [-1,1]){
   const lo=max(-5.56,-3.61-offset),hi=min(5.56,3.61-offset)
   api.path(m,front,[[lo,1.33+k*(lo+offset)],[hi,1.33+k*(hi+offset)]],.057,.225,paint)
  }
 }
 api.square(m,front,0,1.33,11.12,7.22,.063,.223,paint)
 // Red pavement and a blue framed shelter at the south-side bus stop.
 const d=ribbons(api,dekuan,1265)
 for(const [a,b] of [[1097.2,1169.45],[1182.6,1212.9],[1217.45,1280.75],[1291.11,1355.71]]){
  d.band(a,b,7.11,15.13,.228,0xa47865)
  d.band(a,b,7.498,7.653,.263,0xb49b7f)
  d.band(a,b,11.05,14.89,.253,0xb59d85)
 }
 const [u,v]=dekuan.at(1266.5,10.231),[U,V]=dekuan.at(1267.4,10.231)
 const theta=atan2(V-v,U-u),pos=api.frame(u,v,theta),y=H(u,v)+.227
 const box=(a,b,h,w,d,t,c)=>{
  const [x,z]=pos(a,b)
  m.box(x,y+h,z,w,t,d,c,theta)
 }
 for(const x of [-3.71,-.79,3.72]){
  const [p,q]=pos(x,.547)
  m.pole(p,q,H(p,q)+.132,y+3.086,.094,0x315679,7)
 }
 box(0,.177,3.087,8.24,2.1,.135,0x476889)
 box(0,-.884,2.984,8.26,.117,.249,0x355877)
 box(-2.23,.52,1.63,2.727,.137,1.88,0x4a7199)
 box(1.47,.52,1.63,4.333,.115,1.85,0xbdb297)
 box(-2.23,.429,1.614,2.445,.046,1.566,0xc8ccb9)
 for(let j=0;j<4;j++)box(-2.23,.386,1.17+.237*j,1.835,.061,.066,0x466981)
 box(1.54,.062,.493,3.78,.441,.117,0x877664)
 for(const x of [.017,2.981])box(x,.069,.247,.143,.328,.501,0x526168)
 // Small spherical stone bollards in front of the silver corner.
 for(let j=0;j<7;j++){
  const [x,z]=dekuan.at(1342.17+j*1.968,9.059),y=H(x,z)+.231
  m.pole(x,z,y,y+.173,.137,0x88816e,8,1,.236)
  m.pole(x,z,y+.173,y+.328,.236,0x958c7a,8,1,.176)
  m.pole(x,z,y+.328,y+.421,.176,0xb4a995,8,1,.083)
 }
}

function wallAprons(api){
 const m=api.batch(-2945,2250)
 // A low stone railing along the sloping northern approach. Recessed
 // dark openings approximate the cut-out panels in the street view.
 const at=(s,u=8.012)=>{
  const [x,z]=wall.at(s,-u),y=H(x,z)+.226+1.316*clamp((438-s)/16,0,1)
  return [x,y,z]
 }
 for(let j=0;j<8;j++){
  const s=421.7+j*2.039
  const [x,y,z]=at(s),[X,Y,Z]=at(s+2.039)
  const a=atan2(Z-z,X-x)
  const l=at(s,9.988),r=at(s+2.039,9.988)
  m.face([[x,y,z],[X,Y,Z],r,l],0xb5aa93)
  m.bar([x,y+.351,z],[X,Y+.351,Z],.147,.727,0xb6ac97)
  m.bar([x,y+.781,z],[X,Y+.781,Z],.187,.113,0xd0c4ac)
  m.bar([x,y-.734,z],[X,Y-.734,Z],.131,1.476,0x837b70)
  m.box(x,y+.451,z,.214,.987,.224,0xbeb19d,a)
  m.pole(x,z,y+.913,y+1.039,.122,0xb5a894,5,1,.071)
  const [p,h,q]=at(s+1.02,7.923)
  m.box(p,h+.392,q,1.063,.357,.046,0x776f5d,a)
 }
 // Small planted traffic island below the final turn. The bust is fixed
 // street furniture; no inferred facial detail or text on the pedestal.
 const [x,z]=wall.at(673.03,-5.175),[X,Z]=wall.at(674,-5.175)
 const f=api.frame(x,z,atan2(Z-z,X-x)),y=H(x,z)+.274,a=atan2(Z-z,X-x)
 const cap=0xb2a994
 const ring=[[-4.88,-.22],[-4.15,-1.26],[.25,-1.11],[3.63,-.497],[3.63,.537],[.2,1.03],[-4.41,.948]]
 const pts=ring.map(p=>f(...p))
 m.prism([[...pts].reverse()],y-.39,y+.165,0x8d877a,0x536335)
 for(let j=0;j<pts.length;j++){
  const [x,z]=pts[j],[X,Z]=pts[(j+1)%pts.length]
  for(let t=0;t<2;t++)m.bar([x,y+.254+t*.318,z],[X,y+.254+t*.318,Z],.041,.053,0x404338)
  const n=ceil(hypot(X-x,Z-z)/.514)
  for(let k=0;k<n;k++)m.pole(mix(x,X,k/n),mix(z,Z,k/n),y+.112,y+.669,.029,0x424536,4)
 }
 m.box(x,y+.296,z,1.49,.345,1.292,cap,a)
 m.pole(x,z,y+.453,y+1.885,1.027,0x999381,6,1,.424)
 m.box(x,y+1.911,z,1.018,.129,.893,cap,a)
 m.pole(x,z,y+1.96,y+2.5,.292,cap,8,1,.481)
 m.pole(x,z,y+2.48,y+2.628,.489,cap,8,1,.195)
 m.pole(x,z,y+2.598,y+2.775,.167,cap,8,1,.219)
 m.pole(x,z,y+2.771,y+3.019,.22,cap,8,1,.215)
 m.pole(x,z,y+3.014,y+3.169,.214,cap,8,1,.069)
}

export function yuhongTrail(sample){
 const route=[]
 const point=p=>route.push(p)
 for(let s=834.2;s>665.6;s-=1.1)point(shops.at(s,6.211))
 // At the two painted crossings the path changes sides, then follows the
 // west kerb so the entire wall and arch can be seen across the carriageway.
 for(const d of [5.8,4.25,2,0,-2,-4.4])point(shops.at(664,d))
 for(const d of [-4.5,-2,0,2,3.63])point(wall.at(680.7,d))
 for(let s=679.4;s>371.5;s-=1.109){
  const u=3.66+.982*clamp((411-s)/15,0,1)
  point(wall.at(s,u))
 }
 point([-2952.6,2191.14])
 point([-2955.72,2186.04])
 for(const u of [4.61,2.1,0,-2.1,-4.2,-6.91])point(wall.at(348.79,u))
 for(let s=347.7;s>311.4;s-=1.18)point(wall.at(s,-7.217))
 point([-2976.93,2145.62])
 point([-2976.19,2143.83])
 const line=chain(route)
 const at=s=>{
  const [x,z]=line.at(s)
  return [x,H(x,z)+.239,z]
 }
 return {...sample('yuhong','玉虹街 · 西城墙','从玉琳路转入玉虹街，沿街看城墙和拱门，走到四方城农贸市场。',at,
  0,line.length,257,49,8,.212,1.08),aliases:'玉琳路 四方城街 四方城农贸市场 龙门口街 玉虹街城墙 西门 古城墙'}
}
