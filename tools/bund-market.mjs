// 迎江花木广场与沿江西路堤下店面。量体沿既有防洪墙的内缘放样。
// 街侧照片只约束店面类型、开口节奏和屋顶轮廓，花木与陈列为示意。
import {profile,portals,gates,bearing,between} from './bank-shape.mjs'
import {rand,tint} from './architecture.mjs'
import {windows} from './street-walls.mjs'

const {sin,cos,abs,PI,max,min,round,hypot}=Math
const tile=0x42494c,stone=0xbeb2a2,iron=0x424541,wood=0x783b2c,red=0x9e4332
export const shopReach=x=>(x>=-600&&x<122)||(x>=-2938&&x< -2745)

// The open pavilions sit over existing gaps. Keep their posts out of
// the centre of the upper walk. The eaves rise at the corners on every tier.
function canopy(f,r,y,rise,top,fly){
 const rings=f.med?10:6,levels=f.med?4:3
 for(let side=0;side<4;side++){
  const q=f.at(0,y,0,side*PI/2)
  function point(t,k){
   const span=r*(1-k)+top*k
   return [span*t,rise*k*(.5+.5*k)+fly*Math.pow(abs(t),4)*(1-k),span]
  }
  for(let j=0;j<rings;j++){
   const a=2*j/rings-1,b=2*(j+1)/rings-1,A=point(a,0),B=point(b,0)
   q.bar(A,B,.143,.162,tile)
   q.bar([A[0],A[1]-.121,r-.068],[B[0],B[1]-.121,r-.068],.123,.154,wood)
   for(let k=0;k<levels;k++){
    const u=k/levels,v=(k+1)/levels
    const p=[point(a,u),point(b,u),point(b,v),point(a,v)]
    q.face(p,tile,3,[[0,u*3],[r*.93,u*3],[r*.93,v*3],[0,v*3]])
    if(k<2)q.face(p.map(([x,h,z])=>[x,h-.14,z]).reverse(),0x5e3329)
   }
   if(f.med)q.bar([A[0],A[1]-.18,r],[A[0]*.67,-.12,r*.67],.084,.106,red)
  }
  for(let j=0;j<levels;j++)q.beam(point(1,j/levels),point(1,(j+1)/levels),.104,0x535b5d,6)
  const corner=point(1,0)
  q.beam(corner,[r+.146,fly+.51,r+.146],.115,tile,7,1,.031,true)
 }
 f.box(0,y-.193,0,1.53*r,.25,1.53*r,0x683227)
 f.box(0,y+rise-.063,0,top*2+.09,.154,top*2+.09,tile)
}
function pagoda(f,tiers){
 const multi=tiers>1,h=multi?3.96:3.18,r=multi?2.21:1.741
 for(const x of [-r,r])for(const z of [-r,r]){
  f.pole(x,z,-.143,.31,.291,0x93877b,8)
  f.pole(x,z,.23,h,.19,wood,10,1,.171)
  for(let j=0;j<3;j++)f.box(x,h-.646+j*.162,z,.483+.179*j,.148,.483+.179*j,j===1?0xd2a366:red)
 }
 for(let j=0;j<4;j++){
  const b=f.at(0,0,0,j*PI/2)
  b.box(0,h-.479,r,r*2+.39,.281,.296,wood)
  b.box(0,h-.661,r,r*2-.175,.077,.251,0x9b7045)
  for(const s of [-1,1])b.bar([s*(r-.11),h-1.384,r],[s*(r-1.09),h-.588,r],.154,.18,wood)
 }
 for(let k=0;k<tiers;k++){
  const last=k===tiers-1,R=(multi?3.584:2.709)-k*.51,Y=h+k*1.381
  if(k){
   f.box(0,Y-.641,0,(R-.824)*2,1.111,(R-.824)*2,wood)
   for(let j=0;j<4;j++)f.at(0,0,0,j*PI/2).box(0,Y-.412,R-.808,(R-.758)*2,.133,.085,0xb88049)
  }
  canopy(f,R,Y,last?1.744:.972,last?.104:R-1.256,multi?.768:.531)
 }
 const y=h+(tiers-1)*1.381+1.746
 f.lathe(0,0,[[y-.1,.219],[y+.189,.274],[y+.305,.121],[y+.442,.156],[y+.893,.018]],0x54524a,8)
}
function trellis(f,w,covered=false,depth=3.5){
 const n=Math.max(1,round(w/4.4)),span=w/n,z=depth/2
 for(const s of [-1,1]){
  for(let j=0;j<=n;j++){
   const x=(j-n/2)*span
   f.block(x,s*z,.415,.414,-.13,.34,0x948e83)
   f.box(x,1.774,s*z,.277,3.105,.281,0xccc7b8)
   f.box(x,3.009,s*z,.453,.379,.439,stone)
  }
  f.box(0,3.224,s*z,w+1,.291,.306,stone)
  f.box(0,3.405,s*z,w+1.107,.115,.361,0xd9d5c8)
 }
 const count=round(w/.747)
 for(let i=0;i<=count;i++)f.box((i/count-.5)*(w+.45),3.528,0,.174,.199,depth+1.36,0xd8d5c5)
 if(covered){
  for(const s of [-1,1]){
   const a=f.at(0,0,0,s<0?PI:0),L=w*.5+.79,D=z+.791
   a.face([[-L,3.681,D],[L,3.681,D],[L,4.07,0],[-L,4.07,0]],tile,3,[[0,0],[w,0],[w,D],[0,D]])
   a.box(0,3.643,D,w+1.623,.161,.213,tile)
  }
  f.box(0,4.047,0,w+1.752,.165,.173,tile)
 }
}
function pavilions(anchor){
 for(const [x,tiers]of [[-582.3,1],[-545,3],[-458,1],[-391,3],[-347,1],[32,1],[78,3]]){
  const p=portals.get(x),q=profile(x)
  pagoda(anchor(p.x,p.z,q.crest,p.angle,1),tiers)
 }
 for(const [x,w,c,d] of [[-553.8,8.25,1],[-536.5,8.02,1],[-514.6,9.51],[-478.8,7.6],[-420,6.47],
  [-319,7.16],[-237,6.24],[-222,4.24,0,4.1],[-182,13.4,1],[-147.3,7.64],[-94,8.15,0,5.16],
  [-66,14.84,1],[69.2,8.34],[86.9,8.46],[113,5.87]]){
  const p=profile(x),a=bearing(x),z=p.road+(p.inner+p.lip)/2
  trellis(anchor(x,z,p.crest,a,1),w,c,d)
 }
}
// Pots are clustered on shelves rather than scattered along the pedestrian band.
function display(q,n){
 const rack=n%3===1
 if(rack){
  q.box(0,.36,0,2.09,.081,.631,0x665343)
  for(let x of [-.913,.913])q.box(x,.164,0,.081,.407,.467,iron)
 }
 for(let k=-1;k<=1;k++){
  const t=rand(n*147+k),r=.184+.084*t,h=r*1.31
  const a=q.at(k*.659,rack?.396:.016,(t-.5)*.141)
  const c=[0x995845,0x98673e,0xb99571,0x747e82,0xb19d8b][(n+k+6)%5]
  a.pole(0,0,-.046,h,r*.713,c,7,1,r)
  a.pole(0,0,h-.053,h+.021,r*1.093,tint(c,1.15),7)
  const g=tint(t>.51?0x65793f:0x435d31,.83+t*.384)
  if(n%7===0){
   for(let i=1;i<4;i++)a.pole(0,0,h*i,h*(i+1),r*.702,tint(c,1-.084*i),7,1,r)
  }else{
   const y=h+.21+.483*t
   a.pole(0,0,h,y,.046,0x705038,5)
   for(let j=0;j<3;j++){
    const f=a.at(.211*cos(j*2.09),0,.158*sin(j*2.09))
    f.pole(0,0,y-.236,y+.132,.064,tint(g,.826+j*.095),6,1,.29)
    f.pole(0,0,y+.132,y+.466,.294,tint(g,1+j*.066),6,1,.061)
    if(k===1||n%4===0){
     const c=[0xb74953,0xe29047,0xcc5f84,0xe4b752,0xd6cb9f][(n+j)%5]
     f.pole(0,0,y+.288,y+.53,.132,c,6,1,.059)
     if(n%3===1)for(const s of [-1,1]){
      const x=s*.134
      f.pole(x,.053,y+.267,y+.411,.078,tint(c,1.052),5,1,.042)
     }
    }
   }
  }
 }
}
const labels=['花卉','盆景','陶艺','园艺','花木','绿植','花盆','花艺']
function bay(anchor,a,b,n){
 const p=profile(a),q=profile(b),x=(a+b)/2
 const [X,,Z]=p.P(p.inner,p.path),[U,,V]=q.P(q.inner,q.path)
 const A=Math.atan2(V-Z,U-X)+PI,w=hypot(U-X,V-Z),h=min(p.crest-p.path,q.crest-q.path)-.389
 const f=k=>anchor((X+U)/2,(Z+V)/2,(p.path+q.path)*.5,A,k)
 const g=f(1),r=f(2),v=rand(n*7919),east=x> -650,live=v>(east?.32:.54)
 const c=[0x873f33,0x295570,0x595945,0x7a3631,0x295745,0x584539,0x41515f][n%7]
 const top=h-.682
 g.box(0,h-.028,.185,w+.036,.85,.432,0xcabeac)
 g.box(0,h+.333,.229,w+.054,.093,.574,0xddd1ba)
 g.box(0,top+.043,.286,w-.172,.548,.218,c)
 g.box(-w/2,top*.452,.167,.281,top+.392,.534,0xa39587)
 g.box(-w/2,.247,.209,.329,.572,.561,0x81786d)
 g.box(0,top*.473,.095,w-.201,top+.116,.171,live?0x293537:0x6e7673)
 for(let j=0;j<4;j++){
  const y=h-.361+j*.192
  r.panel(0,y,.414,w,.018,0x928b7d)
  for(let i=-4;i<=4;i++){
   const u=(i+(j%2)*.5)*.427
   if(abs(u)<w*.496)r.panel(u,y+.092,.419,.014,.162,0x938d80)
  }
 }
 r.box(0,top-.27,.357,w-.274,.104,.483,0x544d46)
 r.box(0,top-.333,.36,w*.649,.035,.124,0xf2dcb4,0,7)
 if(live){
  const rail=n%3===1?0x74634f:0x9d9d94
  windows(r,0,.16,top-.348,.203,w-.32,4,2,tint(0x465956,.76+.51*rand(n*721)))
  for(let k of [-1,1]){
   r.box(k*w*.188,top*.433,.257,.053,top-.318,.058,rail)
   r.box(k*.089,1.117,.309,.031,.506,.081,0xc7b497)
  }
  r.box(0,top*.433,.259,.046,top-.338,.064,rail)
  r.box(0,top-.693,.251,w-.322,.056,.072,rail)
  if(n%3!==2)r.box(0,.427,.237,w-.354,.492,.078,tint(c,.811))
  r.box(0,.106,.326,w-.345,.171,.557,0x93877b)
  if(east&&n%4!==1)display(r.at(w*.171,0,.977),n)
  if(east||n%2===0)r.text(east?labels[n%labels.length]:['五金','劳保','商店','维修'][n%4],0,top+.054,.418,min(w*.62,1.895),.356,0xe4ce94,0,{modern:true})
 }else{
  const shutter=[0x8c877c,0x415877,0x606f69,0xa39777][n%4]
  r.panel(0,(top-.294)*.5,.208,w-.298,top-.294,shutter)
  for(let j=1;j<15;j++)r.panel(0,j*(top-.315)/15,.224,w-.342,.024,tint(shutter,.684))
  r.box(0,.114,.232,w-.302,.104,.075,0x454a46)
 }
}
function entries(anchor){
 for(const [x,w,kind] of gates){
  if(kind!=='slot')continue
  const p=portals.get(x),q=profile(x),f=anchor(p.x,p.z,q.path,p.angle+PI,2).at(0,0,p.depth/2+.254)
  const h=q.crest-q.path
  f.box(0,h-.233,.1,p.width+.59,.71,.356,0x907767)
  for(let s of [-1,1]){
   f.box(s*(p.width*.5+.023),h*.43,.108,.453,h*.904,.387,0x83746b)
   for(let j=0;j<6;j++)f.panel(s*(p.width*.5+.023),.451+j*.471,.309,.451,.026,0x594f49)
  }
  if(x===-458)f.text('迎江花木广场',0,h-.201,.313,3.757,.427,0xe3c68a,0,{edge:true})
 }
}
// Subdivide only the intervals left after reserving doors and the entire
// stair, including the lower landing. The river edge and water levels stay put.
export function marketFronts(anchor,flights){
 pavilions(anchor)
 entries(anchor)
 for(const [low,high]of [[-2938,-2745],[-600,122]]){
  const breaks=[low,high]
  for(const [x,w]of gates)if(x>low-10&&x<high+10){
   const ends=flights.filter(s=>s.x===x).map(s=>s.r)
   breaks.push(max(low,min(x-w/2-.58,...ends)),min(high,max(x+w/2+.58,...ends)))
  }
  breaks.sort((a,b)=>a-b)
  for(let k=0;k<breaks.length-1;k+=2){
   const a=breaks[k]+.268,b=breaks[k+1]-.258,n=round((b-a)/4.38)
   if(n<1)continue
   for(let j=0;j<n;j++)bay(anchor,a+j*(b-a)/n,a+(j+1)*(b-a)/n,round(a+3000)+j)
  }
 }
}
