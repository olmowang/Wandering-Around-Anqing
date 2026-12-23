import {exerciseCourt} from './bund-exercise.mjs'
import {riversideArt,gardenSigns} from './bund-gallery.mjs'
import {flights,stairLevel} from './bund-steps.mjs'
import {spread as parkingWidth,pocketCuts,walkEdge,bundSlope} from './bund-slope.mjs'
import {marketFronts,shopReach} from './bund-market.mjs'
// Old-city bank. Sections and parapet shapes estimated from photographs.
// The displaced terrain and the parapet on top are separate layers, including an actual open gallery.
import {Mesh,read,save,out,H,clamp,mix,tint,blend,rotate,rand,ring2} from './geometry.mjs'
import {Frame,fix,rect,step,circle,quadUV} from './architecture.mjs'
import {axis,profile,bearing,cuts,gates,portals,between,west,east,curve} from './bank-shape.mjs'
import {viewingTerraces} from './outlook.mjs'
import {portEight} from './harbor-eight.mjs'
import {galleryRoof} from './gallery-roof.mjs'
import {cityPiers} from './harbor-structures.mjs'
import {bench} from './garden-grade.mjs'
import {addGardens} from './quay-ground.mjs'
import {T,crossProfile,boulders} from './tower-shore.mjs'
import {masonry,finish,streetBay,controlBay,entryCentre,cameraOrigin} from './wenming.mjs'


const {abs,sin,cos,tan,atan2,hypot,round,floor,ceil,max,min,sqrt,PI,pow}=Math
const scheduled=new Map(),plants=[],posts=[],guard=[],lamps=[],ornament=[],audit=[],paving=[]
const slate=0x535962,brick=0x656664,iron=0x343c40,lime=0xddd7c8,granite=0xada494,wall=0xa59e90,grout=0x716f65,tile=0xc5b9a9
const railDark=0x353536,pale=0xe1ded2
const low=C=>C.foot,high=C=>C.crest,join=(c,d,u)=>typeof u==='function'?u(c,d):u
const gatePier=x=>abs(x+1647.5)<10.85||abs(x+1777.75)<10.9
const six=(x,n=3)=>+x.toFixed(n)
function tileFor(x,layer){
 const span=[604,290,151][layer],key=round(x/span)
 const j=key+':'+layer
 if(!scheduled.has(j)){
  const cx=key*span,z=round(axis(cx)[1]+29)
  const mesh=new Mesh()
  mesh.name=['老城江堤与石坡','观江平台、闸口与立柱','沿江廊檐与铺地'][layer]
  scheduled.set(j,{cx,z,layer,mesh,job:{mesh,lod:layer,trees:[],inscriptions:[]}})
 }
 return scheduled.get(j)
}
function anchor(x,z,y,a=0,k=1){
 const t=tileFor(x,k)
 t.mesh.set(0,0)
 return new Frame(t.job,x,y,z,a)
}
function addTree(x,z,y,h,k=1,f=.98,tone=1){
 plants.push([x,y,z,h,k,rand(round(x*9+z*827)),f,tone*(.91+rand(round(z*13))* .13)].map(v=>six(v)))
}
function quad(m,ps,col,flag=1,ty=0,uv=null,flip=false){
 m.set(0,ty);m.face(flip?ps.reverse():ps,col,flag,uv)
}
function ruled(m,A,C,l0,h0,l1,h1,col,flag=1,kind=0,back=false){
 // Endpoints in (lateral distance, elevation). Front goes toward water.
 const p=[A.P(join(A,C,l1),join(A,C,h1)),C.P(join(C,A,l1),join(C,A,h1)),C.P(join(C,A,l0),join(C,A,h0)),A.P(join(A,C,l0),join(A,C,h0))]
 quad(m,p,col,flag,kind,null,back)
}
function ribbon(m,a,b,elev,coord,col,r=.04,height=.064,flag=1,bottom=false){
 m.set(0,0);m.bar(a.P(coord(a),elev(a)),b.P(coord(b),elev(b)),r,height,col,flag,bottom)
}
const entrance=(x,s=0)=>gates.find(([c,w,kind])=>abs(x-c)<w/2+s+(kind==='nine'||kind==='eight'?8:0))
const pathHeight=(q,r)=>mix(q.entry,q.benchLevel,clamp((r-q.patio)/max(.1,q.head-q.patio),0,1))
const frontEdge=p=>p.lip,backEdge=p=>p.inner
const mouth=x=>gates.find(([u,w])=>abs(x-u)<w*.5-.00001)
function link(x){
 const n=abs(x+1647.5)<3.21?9:abs(x+1777.75)<3.05?8:0
 return n
}
const jogs=[[-2896,4],[-2823,5.4],[-2732,3.2],[-2524.3,2.83],[-2504.8,2.79],[-2492.5,3.26],[-2408,4.52],[-2353.5,3.2],[-2327,3.41],[-2256,3.82],[-2206,3.18],[-2171,3.14],[-2074,4.52],[-1981,3.94],[-1910.35,4.85],[-1806.5,4.95],[-1777.75,6.1],[-1647.5,6.42],[-1546.5,3.87],[-1336,4.38],[-1314,3.28],[-1280,3.33],[-1250,3.33],[-1123,3.3],[-1043.4,4.5],[-961.7,3.33],[-901,3.42],[-721,4.42],[-642,3.36],[-598,3.15],[-511,3.69],[-349.8,3.13],[-213,4.32],[-84.1,4.81],[-6,3.66],[80,3.51]]
const accessAt=(x,d=0)=>jogs.find(([s,w])=>abs(s-x)<w*.5+d)
const lock=x=>x>=-2411.21&&x<=-2404.1
const shopAt=x=>x>=-2404.1&&x< -2399.34
const gap=(x,front)=>lock(x)||(!front&&shopAt(x))||(front?abs(x+835.06)<1.673||abs(x+2435.68)<1.13||(x>=-2443.111&&x< -2438.126):flights.some(({sign,k,p})=>(x-p)*sign>-.002&&(k-x)*sign>-.002))
const flightAt=(x,buffer=0)=>flights.find(({sign,p,r})=>(x-p)*sign>=-buffer&&(r-x)*sign>=-buffer)
// Stretch identified by the repeated white projecting bays in the 2025
// west oblique. Endpoints are estimates. No assumption of a solid wall on
// the opposite side of the gate or along the rest of the Bund.
const westWall=x=>x>=-2639.32&&x< -2451.87
const pumpWall=x=>westWall(x)||x>=-2436.81&&x< -2387.82&&!lock(x)
const upperWall=x=>x>=-2639.32&&x< -2387.82
const apronGate=x=>x>=-2423.3&&x<=-2394.4
const openRail=[...flights.flatMap(({p,k})=>[p,k]),-836.733,-833.387,-2436.81,-2434.55,-2443.111,-2438.126,-2639.32,-2451.87,-2464.9,-2411.21,-2404.1,-2399.34,-2387.82]
const edges=[...new Set([...cuts(),...pocketCuts,-2938,-2745,-600,122,...openRail,-2410.26,...flights.flatMap(({l,r})=>[l,r]),...jogs.flatMap(([x,w])=>[x-w/2,x+w/2])])].sort((a,b)=>a-b).filter((x,i,a)=>!i||x-a[i-1]>.009)
function vary(x){
 // Projection of the nine-berth ramp is slightly oblique to the quay.
 return clamp((16.1-abs(x+1647.5))/12.66,0,1)
}
function moving(P,u){
 const scale=vary(P.x)
 return P.x+clamp((u-20.12)*.124,0,4.27)*scale
}
const point=(q,u,y)=>[moving(q,u),y,q.road+u]
function blockface(m,A,C,pg,ph,col,flag=1,ty=0){
 quad(m,[pg(A),pg(C),ph(C),ph(A)],col,flag,ty)
}
const pathOuter=p=>p.patio,peak=p=>p.head
// Continuous metric UVs on a curved deck. The outer border is our datum.
let deckStation=2.13
const terrazzo=(m,a,b)=>{
 const A=a.P(a.lip+.14,a.crest),B=b.P(b.lip+.14,b.crest)
 const C=b.P(b.inner-.105,b.crest),D=a.P(a.inner-.105,a.crest)
 const x=deckStation%120.32,dist=(p,r)=>hypot(p[0]-r[0],p[2]-r[2])
 const y=x+dist(A,B)
 quad(m,[A,B,C,D],0xe2d8c3,15,5,[[x,0],[y,0],[y,dist(B,C)],[x,dist(A,D)]])
 deckStation+=y-x
}
function slat(m,A,C,d,side,mat){
 const q=(p,k,h)=>point(p,d(p)+k,h(p)),a=(p)=>p.benchLevel
 blockface(m,A,C,p=>q(p,.02,a),p=>q(p,-.28,a),mat,1)
}
function apron(a,b){
 const x=(a.x+b.x)*.5,height=profile(x),m=tileFor(x,0).mesh,u=tileFor(x,1).mesh,detail=tileFor(x,2).mesh
 const crossing=lock(x)||mouth(x),ship=link(x),yard=gatePier(x),stairs=accessAt(x)
 // City side of the embankment. Road margins remain almost level before the uphill strip.
 const verandah=walkEdge
 const edge=q=>(4.075+parkingWidth(q.x))*hypot(1,(axis(q.x+2)[1]-axis(q.x-2)[1])/4)
 const shops=shopReach(x)
 if(parkingWidth(x)>0){
  const start=p=>edge(p)-parkingWidth(p.x)-.004
  ruled(m,a,b,start,p=>p.y+.158,edge,p=>p.y+.154,0x696a67)
 }
 ruled(m,a,b,edge,p=>p.path+.004,verandah,p=>p.path+.012,shops?0xb39a86:0xb9b2a6,9)
 if(shops&&x> -610){
  ribbon(u,a,b,p=>p.path+.019,p=>edge(p)+.433,0xa37457,.287,.027)
  ribbon(u,a,b,p=>p.path+.021,p=>edge(p)+.727,0xc1995d,.155,.026)
 }
 ruled(m,a,b,edge,p=>p.y-.25,edge,p=>p.path+.008,0x8f9086,1)
 ribbon(u,a,b,p=>p.path+.024,p=>edge(p)+.07,0xd0cabe,.149,.101)
 const clear=flightAt(x)||shopAt(x)||shopReach(x)
 const uphill=(q)=>crossing||yard||clear?q.path+.014:q.path+min(mix(1.66,3.281,q.grass),(q.inner-verandah(q))*.446)
 const roadEdge=q=>q.inner+.063
 if(crossing||yard||clear){
  ruled(m,a,b,verandah,p=>p.path+.012,roadEdge,uphill,shops?0xb9a18b:0xc8bca9,9)
  for(let p of [a,b]){
   if(!crossing&&!clear&&!yard)continue
   if(![...flights.flatMap(a=>[a.p,a.r]),...gates.flatMap(([u,w])=>[u-w*.5,u+w*.5]),-1788.75,-1766.75,-1658.35,-1636.65].some(u=>abs(u-p.x)<.006))continue
   let b0=verandah(p),b1=p.inner+.02
   m.set(0,0);m.tri(p.P(b0,p.path+.009),p.P(b1,uphill(p)),p.P(b1,p.path+min(mix(1.67,3.289,p.grass),(b1-b0)*.45)),0x989382)
  }
 }else{
  ruled(m,a,b,verandah,p=>p.path+.012,roadEdge,uphill,0x727f4b,15,4)
  ribbon(u,a,b,p=>p.path+.076,verandah,0x998f80,.153,.186)
  // The two planted banks opposite the temple have a much steeper
  // green face than the open lawn by the piers. Keep every landing open.
  if(x> -1371&&x< -946||x> -779&&x< -613){
   const A=t=>p=>mix(verandah(p),p.inner,t)
   const green=(p,t)=>mix(p.path+.719,p.crest-.416,t)
   const leaf=(t,top)=>p=>green(p,t)+(top?.129:0)
   ruled(u,a,b,A(.012),leaf(.012,false),A(.423),leaf(.296,true),0x597135,15,4)
   ruled(u,a,b,A(.423),leaf(.296,true),A(.437),leaf(.577,false),0x434e29,15,4)
   ruled(u,a,b,A(.437),leaf(.577,false),A(.764),leaf(.62,true),0x614d35,15,4)
   ruled(u,a,b,A(.764),leaf(.62,true),A(.941),leaf(.983,false),0x394825,15,4)
   ruled(u,a,b,A(.941),leaf(.983,false),A(1.014),leaf(1,true),0x485b32,15,4)
   ruled(u,a,b,A(.012),p=>p.path+.09,A(.012),leaf(.012,false),0x726d60,10)
  }
  if(height.grass>.5){
   const knee=p=>verandah(p)-.354
   ribbon(u,a,b,p=>p.path+.219,knee,0x535e35,.924,.416,1)
   ribbon(u,a,b,p=>p.path+.435,knee,0x798249,.911,.065,1)
  }
 }
 const slab=q=>q.crest-.388
 if(!yard){
  // Gallery rear wall sits under the street-side strip. The river-facing part is hollow.
  if(!crossing){
   ruled(m,a,b,backEdge,uphill,backEdge,slab,0x938d84,15,3)
   ruled(m,a,b,p=>p.gallery,p=>p.base-.17,p=>p.gallery,slab,0x958b7a,15,3,true)
   ruled(u,a,b,p=>p.gallery+.025,p=>p.base,p=>p.gallery+.025,p=>p.base+1.16,0xaea696,15,3,true)
   ruled(u,a,b,p=>p.gallery+.051,p=>p.base,p=>p.gallery+.051,p=>p.base+.15,0x595854)
   ruled(m,a,b,p=>p.inner-.026,p=>p.path+.035,p=>p.inner-.026,p=>p.path+.47,0x796f63,10)
  }else{
   ruled(m,a,b,p=>p.inner-.05,uphill,p=>p.gallery,p=>p.base+.009,0xb8ab97,9)
  }
  // Actual deck soffit, fascia and paving, rather than a solid retaining block.
  // The front face has to be fully inside the white wall. A difference of
  // only 3.5 mm could reverse on a sloping course when quantised at 11 mm.
  const inside=q=>q.inner-.105,edge=q=>q.lip+(upperWall(x)?.094:.14)
  const beamOpening=lock(x)&&x>=-2410.27&&x< -2405.73
  if(!beamOpening)terrazzo(m,a,b)
  if(pumpWall(x)){
   const edge2=p=>p.lip-(westWall(x)?.211:.526)
   ruled(m,a,b,edge2,p=>p.foot-.116,edge2,p=>p.crest-.142,westWall(x)?0x928478:0xa9a195,15,westWall(x)?6:7)
   ribbon(u,a,b,p=>p.foot+.187,edge2,0x877f6f,.177,.355)
   for(let f of [a,b])if(openRail.includes(f.x))quad(m,[f.P(edge2(f),f.foot),f.P(f.gallery,f.foot),f.P(f.gallery,f.crest),f.P(edge2(f),f.crest)],wall,10)
  }
  if(!beamOpening){
   ruled(m,a,b,inside,slab,edge,slab,0x756d63,1,0,true)
   ruled(m,a,b,inside,high,inside,slab,0xb1a899,10)
   ruled(m,a,b,edge,slab,edge,high,0xa49c8d,10)
  }
  for(let side of [-1,1]){
   if(gap(x,side===1))continue
   const lip=q=>side===1?q.lip:q.inner+.04
   if(side===1&&upperWall(x)){
    if(westWall(x)){
     ribbon(u,a,b,p=>p.crest-.622,p=>lip(p)-.278,0xb5aca0,.875,.116)
     continue
    }
    const end=apronGate(x)
    ribbon(m,a,b,p=>p.crest+.139,lip,westWall(x)?0xedece6:0xdedbd2,.287,1.544)
    ribbon(m,a,b,p=>p.crest+.964,lip,westWall(x)?0xe8e4d8:0xcac4b9,.312,.129)
    ribbon(u,a,b,p=>p.crest+.827,p=>lip(p)+.137,0xbcb5a8,.055,.051)
    if(end)ribbon(u,a,b,p=>p.crest+.596,p=>lip(p)+.163,0xdad5c8,.062,.072)
    if(a.x%5===0)detail.box(a.x,a.crest+.161,a.road+a.lip+.141,.021,1.554,.023,0xaaa598)
    ribbon(u,a,b,p=>p.crest-.622,p=>lip(p)-.278,0xb5aca0,.875,.116)
    continue
   }
   ribbon(m,a,b,p=>p.crest+.121,lip,0xc6beaf,.284,.247)
   const paleTop=x>-1462.2&&x< -1341.5&&side===1
   ribbon(m,a,b,p=>p.crest+1.047,lip,paleTop?0x999b91:0x523a32,paleTop?.129:.083,paleTop?.115:.084)
   ribbon(u,a,b,p=>p.crest+.382,lip,iron,.056,.067)
   ribbon(u,a,b,p=>p.crest+.897,lip,railDark,.048,.067)
   ribbon(u,a,b,p=>p.crest-.246,p=>lip(p)+side*.147,0xcfc7b6,.083,.101)
   ribbon(detail,a,b,p=>p.crest+1.108,lip,paleTop?0xb3b4aa:0x72584d,paleTop?.136:.085,.022)
   if(x< -1690||x> -591)ribbon(detail,a,b,p=>p.crest+.012,p=>lip(p)-side*.327,0x746451,.089,.026)
  }
  if(height.w>6.47&&x>-610)ribbon(u,a,b,p=>p.crest+.013,p=>p.lip-p.w*.5,0xf1deab,.077,.019)
 }else if(!ship){
  // End bays of the two larger port buildings.
  ruled(m,a,b,p=>p.inner-.061,uphill,p=>p.lip+.8,p=>p.foot+.073,0xb4a99c,9)
 }
 if(ship)return
 // Lower promenade has an accessible strip in the shadow of the cantilever and open apron in front.
 const inner=p=>p.P(p.gallery-.018,p.base),outer=p=>point(p,p.lip+.711,p.foot+.046)
 const open=p=>point(p,p.patio,p.entry)
 const large=height.garden
 const spread=height.head-height.patio
 const panel=(a0,b0,c,f,ty=0)=>blockface(m,a,b,a0,b0,c,f,ty)
 panel(outer,inner,0xb7aa94,15,2)
 if(!large)panel(open,outer,x>-785&&x< -658?0xb7986e:0xc0b7a6,15,2)
 const edgeLevel=q=>point(q,q.head,q.benchLevel)
 const toe=q=>point(q,q.head+.18,q.revet)
 const runway=q=>point(q,max(q.head-1.61,q.patio),pathHeight(q,max(q.head-1.61,q.patio)))
 const narrow=height.patio-height.lip<3.78
 if(large){
  const A=bench(a),B=bench(b)
  const V=(q,v,i)=>point(q,v[i][0],v[i][1])
  for(let j=0;j<4;j++)quad(m,[V(a,A,j+1),V(b,B,j+1),V(b,B,j),V(a,A,j)],[0x788850,0x728449,0x7a8556,0x707d4c][j],15,4)
 }else if(!stairs&&abs(x+2434)>26&&spread>2.95&&!narrow){
  panel(runway,open,(x>-2110&&x<-2059||x>-1481&&x<-1436)?0xcac1b0:0x7f9257,15,(x>-2110&&x<-2059||x>-1481&&x<-1436)?2:4)
  panel(edgeLevel,runway,0xb8b4a2,15,2)
 }else panel(edgeLevel,open,stairs?0xb6ac99:large?0x829356:0xb3aa9a,15,stairs?2:large?4:2)
 if(height.bankFit>.3){
  panel(toe,edgeLevel,0x9f907b,15,6)
  ribbon(u,a,b,p=>p.benchLevel-.121,p=>p.head+.013,0x978975,.515,.325)
 }else panel(toe,edgeLevel,0x8d887d,10)
 const line=(q,k)=>point(q,q.head+k,q.benchLevel+.045)
 blockface(u,a,b,p=>line(p,.073),p=>line(p,-.30),0xd3c7b6,10)
 if(!large&&!narrow&&!stairs){
  blockface(u,a,b,p=>point(p,p.patio+.076,p.entry+.047),p=>point(p,p.patio-.145,p.entry+.047),0x9b9584,10)
  blockface(u,a,b,p=>point(p,p.patio-.145,p.entry+.002),p=>point(p,p.patio-.145,p.entry+.054),0x91877a,10)
 }
 // The upper lip at the old tower drops into a short, steeper wall. Both
 // seasonal shorelines are intersections with this one continuous slope.
 function slope(q,k){
  const t=T[k]
  const d=q.reach+.43-q.head-.178
  const corner=clamp((13.44-abs(q.x+2439.1))/7.04,0,1)
  const step=clamp((10.84-abs(q.x+2415.05))/3.99,0,1)
  let Y=mix(q.revet,6.129,t)+sin(t*PI)*(.138-.86*clamp(1-abs(q.x+776)/57,0,1))
  Y-=corner*.957*(1-t)*clamp(d*t/.475,0,1)
  Y-=step*1.583*(1-t)*clamp(d*t/1.93,0,1)
  return point(q,...crossProfile(q,k,q.head+.178+d*t,Y))
 }
 const special=height.bankFit>.61
 const steps=height.bankFit>0||a.bankFit>0||b.bankFit>0?T.map((t,i)=>i):[0,1,2,5,7,11]
 for(let i=1;i<steps.length;i++){
  const type=special&&height.u<15?(i<=3?7:i===4?7:i===5?8:i>7?9:1):1
  panel(p=>slope(p,steps[i]),p=>slope(p,steps[i-1]),type===7?0xa79580:type===8?0x9e8d76:0x938470,15,type)
 }
}
for(let i=1;i<edges.length;i++)apron(profile(edges[i-1]),profile(edges[i]))


// Break the colonnade at surveyed openings. Every bay remains open on its river side.
function abut(x,first,last){
 if(lock(x))return
 const q=profile(x),c=q.crest,h=q.foot,y=h-.09,[cx,,face]=q.P(q.lip-.11,y)
 const near=abs(x+829)<106,a=bearing(x)
 const g=anchor(cx,face,y,a,1),j=anchor(cx,face,y,a,2)
 const L=c-y
 const width=first||last?.507:.371, leg=near?0x625d54:0x746c62
 const wider=abs(q.x+1044)<150||abs(q.x+1431)<115
 if(!pumpWall(x)){
 g.box(0,(L-.315)*.5,0,width,L-.315,.46,leg,0,15,false)
 g.box(0,.75,0,width+.028,1.51,.492,wider?0xd0c7b6:0xc4bcae,0,1,false)
 g.box(0,L-.554,-.762,width*.96,.462,2.24,0x736e64,0,1,true)
 if(j.hi){
  j.box(0,.097,0,width+.104,.22,.544,0x827e72)
  j.box(0,.221,0,width+.087,.073,.531,0x9e998d)
  j.box(0,1.477,0,width+.065,.112,.508,0xe0daca)
  j.box(0,L-.818,-.011,width+.131,.138,.593,0x8a7f70)
  j.box(0,L-.874,-.012,width+.07,.067,.535,0x948a79)
  if(near&&x%7>5)j.box(0,1.721,.245,.22,.147,.027,0x2d7297)
 }
 }
 for(let side of [0,1]){
  if(gap(x,side===1)||side===1&&upperWall(x))continue
  let [X,,z]=q.P(side?q.lip:q.inner+.041,c)
  let f=anchor(X,z,c,bearing(x,p=>p.road+(side?p.lip:p.inner)),1)
  const thick=x< -591&&x> -1690
  f.box(0,.604,0,thick?.285:.268,1.176,thick?.285:.274,thick?0xb6aa96:0xcac3b4,0,1,false)
  let d=anchor(X,z,c,a,2)
  d.box(0,1.178,0,thick?.37:.345,.086,thick?.371:.354,0xb4a792)
  d.box(0,1.239,0,thick?.351:.295,.048,thick?.351:.314,0xd2c9b7)
  d.box(0,1.096,0,thick?.358:.291,.056,thick?.368:.298,0x988f7f)
  d.box(0,.31,0,thick?.414:.328,.168,thick?.42:.339,0xc8beac)
 }
}
// In this reach the upper parapet follows the semicircle, leaving its
// full entrance width behind it. Lower support is independent of the recess.
save('checks/10-outlooks.json',viewingTerraces({tileFor,anchor,edges}))
function bay(a,b,j){
 const x=(a.x+b.x)*.5,span=b.x-a.x
 const u=tileFor(x,1).mesh,m=tileFor(x,2).mesh
 // Curved fascia arcs where visible in the water-tower photographs.
 const pt=(t,h,d)=>{
  const top=mix(a.crest,b.crest,t)
  return [mix(a.x,b.x,t),top+h,mix(a.road+a.lip,b.road+b.lip,t)+d]
 }
 const deep=(x>-1410&&x< -649)?.43:.23
 const drop=t=>-.39-deep*(2*t-1)**2
 const c=j%3===0?0xb3a592:0xaea28f
 const N=5
 if(!upperWall(x))for(let k=0;k<N;k++){
  const t=k/N,q=(k+1)/N,p=pt(t,drop(t),.152),r=pt(q,drop(q),.152)
  quad(u,[p,r,pt(q,-.14,.152),pt(t,-.14,.152)],c,15,3)
  m.bar(p,r,.12,.075,0xc8bbac)
  quad(m,[pt(t,drop(t),-.275),pt(q,drop(q),-.275),r,p],0x6e675e)
 }
 const Z=pt(.5,-.391,-.856)
 if(j%2){
  m.box(...Z,.794,.093,.199,0xe6d8b4,0,8)
  m.box(...pt(.5,-.462,-.855),.698,.044,.14,0xf7dec4,0,7)
 }
 if(span>.74){
  const f=(w,q)=>w===0?q.lip:q.inner
  for(const side of [0,1]){
   const points=[a,...openRail.filter(X=>X>a.x+.08&&X<b.x-.08).sort((x,y)=>x-y).map(profile),b]
   for(let i=1;i<points.length;i++){
    const u0=points[i-1],u1=points[i]
    if(gap((u0.x+u1.x)*.5,side===0)||side===0&&upperWall((u0.x+u1.x)*.5))continue
    const A=u0.P(f(side,u0),u0.crest),C=u1.P(f(side,u1),u1.crest)
    const p=A.map((e,i)=>six(e)),r=C.map((e,i)=>six(e))
    guard.push([p,r,0])
    const v=blend(p,r,.5);u.set(0,0)
    u.box(v[0],v[1]+.618,v[2],.065,.816,.078,iron)
   }
  }
 }
 if(!upperWall(x)&&j%5===1&&span>3.25&&!between(x,7)&&abs(x+835.06)>3.48&&abs(x+2435.68)>3.48){
  const [X,Y,Z]=pt(.5,0,-.219)
  const kind=x>=-625?1:(x>-1636&&x< -1389)?2:0
  if(kind!==2)lamps.push([six(X),six(Y),six(Z-.017),six(bearing(x)),kind])
 }
}
let prev=west,index=0
function segment(x0,x1){
 if(x1-x0<.8)return
 const n=max(1,round((x1-x0)/3.964)),step=(x1-x0)/n
 for(let k=0;k<=n;k++){
  const x=x0+k*step
  abut(x,!k,k===n)
  if(k>0){
   const a=profile(x-step),b=profile(x)
   bay(a,b,index++)
   if(x0> -545&&x1< -458)riversideArt(anchor,a,b,k-1)
  }
 }
}
for(let [x,w,style] of gates){
 let half=style==='nine'?10.85:style==='eight'?10.88:w*.5
 segment(prev,x-half-.234)
 prev=x+half+.234
}
segment(prev,east)
// Top walk lights are against the city railing. Lamp arms straddle the path.
for(let x=-1606.57;x< -1410;x+=19.766){
 if(between(x,5)||flightAt(x,1.83))continue
 const p=profile(x)
 lamps.push([six(x),six(p.crest),six(p.road+p.inner+.667),six(bearing(x)+PI/2),2])
}
function ridgeRoof(f,w,d,h,c,flared){
 const base=rect(0,0,w,d)
 const ridgeWidth=max(.17,w-d+.18),top=rect(0,0,ridgeWidth,.131)
 f.box(0,-.143,0,w-.2,.206,d-.2,flared?0x473b32:0xe1d9c9)
 for(let k=0;k<4;k++){
  const a=base[k],b=base[(k+1)%4],t=top[k],s=top[(k+1)%4]
  const len=hypot(a[0]-b[0],a[1]-b[1])
  const P=(u,v)=>{
   const x=mix(a[0],b[0],u),z=mix(a[1],b[1],u)
   const x1=mix(t[0],s[0],u),z1=mix(t[1],s[1],u)
   let y=h*(flared?v*(.61+.39*v):v)+(flared?.31*abs(2*u-1)**4*(1-v):0)
   return [mix(x,x1,v),y,mix(z,z1,v)]
  }
  const ns=flared?6:2,ny=flared?3:1
  for(let i=0;i<ns;i++){
   const u=i/ns,U=(i+1)/ns,v0=P(u,0),V=P(U,0)
   f.bar(v0,V,.134,.23,flared?0x3a3b38:0x906355)
   for(let l=0;l<ny;l++){
    const v=l/ny,w=(l+1)/ny
    const uv=(t,s)=>[t*len,s*3.15]
    f.face([P(u,v),P(U,v),P(U,w),P(u,w)],c,3,[uv(u,v),uv(U,v),uv(U,w),uv(u,w)])
   }
  }
  f.beam(P(0,0),P(0,1),.087,tint(c,1.17),6)
 }
 f.box(0,h+.048,0,ridgeWidth+.34,.172,.269,tint(c,1.104))
 if(flared)f.pole(0,0,h+.126,h+.692,.162,0x3f423f,8,1,.018)
}
// Non-ferry floodgates. Their overall forms are traceable from roof silhouettes.
// The open flights, bays, hinge recesses and rail spacing are visual estimates.
function passage(x,w,kind){
 if(kind==='nine')return
 if(kind==='red'&&x===-2408){
  const [a,y,b,dir]=cameraOrigin
  const frame=k=>anchor(a,b,y,dir,k)
  masonry(frame(0).at(...entryCentre))
  finish(frame(2).at(...entryCentre))
  for(const k of [1,2])streetBay(frame(k).at(...entryCentre))
  for(const k of [1,2])controlBay(frame(k))
  return
 }
 const q=profile(x),h=q.crest-q.path,axisZ=q.road+(q.lip+q.inner)/2
 const p=portals.get(x)??{x,z:axisZ,angle:0,width:w,depth:q.w}
 const frame=anchor(p.x,p.z,q.path,p.angle,1)
 w=p.width
 const half=w*.5,depth=p.depth
 if(kind==='eight'){
  const angle=bearing(x,p=>p.road+p.lip)
  const g=k=>anchor(x,axisZ+.55,q.path,angle,k)
  portEight(g(0),g(1))
  return
 }
 const black=kind==='black',wide=kind==='slot',post=0xd8cbb8
 for(let side of [-1,1]){
  const X=side*(half+.018)
  frame.box(X,h*.5-.121,0,.367,h-.081,depth+.694,0xb6a994,0,10,true)
  frame.box(X-side*.171,h*.5-.139,-depth*.393,.12,h-.14,.233,0x675e54)
  frame.box(X-side*.096,.221,0,.295,.492,depth+.715,0x7c766a)
 }
 // Continue the close railing across the otherwise empty span of each portal.
 for(const side of [0,1]){
  const ends=[-1,1].map(s=>{
   const a=profile(x+s*(p.width*p.C*.5+.234))
   return a.P(side?a.lip:a.inner+.041,a.crest).map(v=>six(v))
  })
  guard.push([...ends,0])
 }
 if(wide)return
 if(black){galleryRoof(frame.at(0,h,0),x,w,depth);return}
 const roofY=q.crest+3.065-q.path
 const f=frame.at(0,h,-.044)
 const D=min(6.33,max(depth,4.49))
 {
  for(let s of [-1,1]){
   for(let k of [-1,1])f.box(s*(half-.15),1.516,k*D*.404,.509,3.056,.511,post)
   f.box(0,2.921,s*D*.404,w+.193,.207,.514,post)
   for(let k=0;k<8;k++){
    const u=k/8,t=(k+1)/8,coord=(u,y)=>[(u-.5)*(w-.523),y,s*(D*.404+.22)]
    const y=t=>2.798-.545*(2*t-1)**2
    f.face([coord(u,y(u)),coord(t,y(t)),coord(t,3.002),coord(u,3.002)],post)
   }
  }
 }
 ridgeRoof(frame.at(0,roofY,0),2*half+1.962,D+1.451,1.4,kind==='blue'?0x597e8a:0xa04d37,false)
}
for(let a of gates)passage(...a)
for(let x of [-2430.73,-2413.776,-2390.721]){const c=profile(x);lamps.push([x,six(c.crest),six(c.road+c.inner+.28),six(bearing(x)),0])}


// Stairs link the road to the high gallery along the wall. Catwalks at the doors are kept clear below.
function stairsAt(stair){
 const {x,sign,p:tail,k:x0,l,depth}=stair,length=abs(l-x0)
 const corners=(u,k,h)=>{
  const s=profile(u)
  return s.P(s.inner-.009-k,h)
 }
 const {lo,hi,n}=stairLevel(stair)
 const d=length/n,t=(hi-lo)/n,g=tileFor(x,1).mesh,detail=tileFor(x,2).mesh
 g.set(0,0)
 const ht0=profile(tail).crest+.008
 const P=(u,d,h=0)=>corners(u,d,(u===tail?ht0:hi)+h)
 quad(g,[P(tail,depth),P(x0,depth),P(x0,-.012),P(tail,-.012)],0xb8afa0,15,2)
 for(let [a,b] of [[[tail,depth],[x0,depth]],[[tail,0],[tail,depth]]]){
  quad(g,[P(...a),P(...b),corners(...b,lo-.12),corners(...a,lo-.12)],0xa1988b,10)
  for(let h of [.12,.51,.956])g.bar(P(...a,h),P(...b,h),h===.12?.18:.074,h===.12?.232:.081,h===.12?0xcac2b5:iron)
  for(let j=0;j<=5;j++){
   const A=blend(P(...a),P(...b),j/5)
   detail.box(A[0],A[1]+.53,A[2],.045,.882,.044,iron)
  }
 }
 for(let i=0;i<n;i++){
  const p=x0+sign*i*d,X=x0+sign*(i+1)*d,Y=hi-i*t
  const A=corners(p,0,Y),B=corners(X,0,Y),C=corners(X,depth,Y),D=corners(p,depth,Y)
  quad(g,[A,B,C,D],0xb0a89b,9)
  quad(g,[B,C,corners(X,depth,Y-t),corners(X,0,Y-t)],0x8d8377)
  quad(g,[C,D,corners(p,depth,lo-.16),corners(X,depth,lo-.16)],0xa19684)
  if(i%4===0)detail.box(C[0],C[1]+.416,C[2],.058,.984,.056,iron)
 }
 for(let delta of [.887,.498,.085]){
  const A=corners(x0,depth,hi+delta),B=corners(x0+sign*length,depth,lo+delta)
  if(delta<.1)g.bar(A,B,.233,.254,0xcfc6b3)
  else detail.bar(A,B,.074,.083,iron)
 }
}
for(let stair of flights)stairsAt(stair)
marketFronts(anchor,flights)
bundSlope(anchor,flightAt)
gardenSigns(anchor)
exerciseCourt(anchor,addTree)
function chainPin(m,p){
 m.box(p[0],p[1]+.429,p[2],.151,.928,.164,0x81796c)
 m.box(p[0],p[1]+.944,p[2],.155,.118,.166,0x9b4931)
}
function hasChain(x){
 if(x> -758.08&&x< -650.89)return false
 const a=profile(x),b=profile(x+2.95)
 return x<east-2.98&&abs(x+1.475+2424.8)>=31.66&&!accessAt(x+1.475,1.724)&&!a.garden&&!b.garden&&a.head-a.lip>=1.19&&b.head-b.lip>=1.19
}
function postChain(a,b,x){
 const pa=q=>point(q,q.head-.44,q.benchLevel+.03)
 const p=pa(a),r=pa(b)
 const m=tileFor(x,1).mesh;m.set(0,0)
 chainPin(m,p)
 if(!hasChain(x+2.95))chainPin(m,r)
 guard.push([p.map(v=>six(v)),r.map(v=>six(v)),1])
}
for(let x=west;x<east-2.98;x+=2.95){
 if(hasChain(x))postChain(profile(x),profile(x+2.95),x)
}
function downSteps(x,w){
 const q=profile(x),run=q.reach-q.head
 if(x>-2533&&x< -2480)return // built against the local section in tower-shore.mjs
 if(link(x)||q.garden||run<9||abs(x+2823)<4||abs(x+2408)<4||abs(x+1910)<4||abs(x+2074)<4||abs(x+2492.5)<4||abs(x+1806.5)<4)return
 const end=6.331,N=max(8,ceil((q.benchLevel-end)/.166))
 const m=tileFor(x,1).mesh,d=tileFor(x,2).mesh
 for(let j=0;j<N;j++){
  const pt=(x,k,v)=>{
   const u=profile(x),h=mix(u.benchLevel+.132,6.322,v/N),s=mix(u.head-.05,u.reach+.45,k/N)
   return u.P(s,h+.169*sin(PI*v/N))
  }
  const l=x-w*.46,r=x+w*.46
  quad(m,[pt(l,j+1,j),pt(r,j+1,j),pt(r,j,j),pt(l,j,j)],0xb0a89b,9)
  quad(m,[pt(l,j+1,j+1),pt(r,j+1,j+1),pt(r,j+1,j),pt(l,j+1,j)],0x938d80)
  for(let t of [l,r]){
   let A=pt(t,j,j),B=pt(t,j+1,j+1)
   A[1]+=.053;B[1]+=.053
   m.bar(A,B,.201,.475,0xafa699,10)
  }
 }
}
for(let [x,w] of jogs)downSteps(x,w)
addGardens({pathHeight,tileFor,quad,anchor,addTree,ornament,lamps,accessAt,flightAt,gatePier,iron,six})
cityPiers(anchor)
boulders(anchor)
function pack(){
 const list=[],quality=[]
 let bytes=0
 for(const {mesh,cx,z,layer,job} of scheduled.values()){
  if(!mesh.total)continue
  const name='r'+list.length+'.glb'
  for(let k=0;k<mesh.data.length;k+=11){
   const X=mesh.data[k],Y=mesh.data[k+1],Z=mesh.data[k+2]
   if(abs(X-cx)>421||Y<2||Y>41||abs(Z-z)>260||!Number.isFinite(Y+Z+X))throw Error('quay: invalid vertex '+[name,X,Y,Z])
  }
  const size=mesh.write(out+'map/'+name,cx,z,[.011,.006,.004][layer],{river:layer,motion:mesh.motion,signs:job.inscriptions.length?job.inscriptions:undefined})
  const d=[3900,574,158][layer]
  list.push([cx,z,name,size,d,[396,213,145][layer]])
  quality.push([name,layer,size,mesh.idx.length/3])
  bytes+=size
 }
 save(out+'bank-index.json',list)
 save(out+'bank-kit.json',{guard,lamps,ornament})
 save('work/bank-plants.json',plants)
 const dim=edges.map(x=>{
  const q=profile(x)
  return [x,q.road,q.inner,q.lip,q.crest,q.foot,q.head,q.benchLevel,q.bank].map(v=>six(v))
 })
 const stats={pieces:list.length,low:bytes,triangles:quality.reduce((n,q)=>n+q[3],0),bays:index,trees:plants.length,railParts:guard.length,lamps:lamps.length,check:dim.filter(([x,road,b,c,top,middle,d,l,bank])=>!Number.isFinite(top)||c<b||c>=d||road+d>bank||middle<=l||top-middle<3.5||b<=5.52)}
 if(stats.check.length)console.log(stats.check.slice(0,5))
 save('checks/bank-detail.json',{stats,quality,axes:dim})
 console.log('Old city quay:',stats)
}
pack()
