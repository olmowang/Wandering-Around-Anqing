import {walkEdge,spread} from './bund-slope.mjs'
import {shrubbery} from './planting.mjs'
import {mix,clamp,rand} from './geometry.mjs'
import {bench,walkAxis,parkY} from './garden-grade.mjs'
import {west,east,profile,axis,between,bearing} from './bank-shape.mjs'
const {ceil,sin,cos,atan2,hypot,min,max,abs}=Math
export function addGardens({pathHeight,tileFor,quad,anchor,addTree,ornament,lamps,accessAt,flightAt,gatePier,iron,six}){
// Visible inner promenades and garden ribbons. Plan coordinates are offsets from
// the measured road, not from a smoothed river. Rolls account for the terrace grade.
const parkPaths=[
 [4.58,0xc0b39c,walkAxis],
 [4.815,0xbcaf93,[[-546,18.82],[-526,19.134],[-507,19.522],[-476,19.344],[-457,19.166]]],
 [2.32,0x918e85,[[-615,12.53],[-602,23.67],[-592,22.37],[-584,18.35],[-565,20.06],[-550,20.51],[-525,24.16],[-507,24],[-489,25.4],[-472,24.12],[-463,23.45],[-454,18.7]]],
 [2.68,0x958f81,[[-460,19.3],[-437,22.6],[-407,24.35],[-373,25.45],[-354,27.6],[-342,24],[-311,27.64],[-277,29.7],[-251,30.95],[-234,31.33],[-219,33.07],[-197,35.83],[-168,38.05],[-151,40.12],[-139,42.01]]],
 [2.33,0xb6ad9a,[[-96,17.17],[-90,30],[-87,38.44],[-85,47.02],[-81,54.72],[-65,64.77],[-49,66.78],[-15,63.57],[20,60.87],[44,57.47],[68,60.74],[89,59.58],[106,53],[124,50.94]]],
 [1.84,0xb7aa94,[[-132,39.34],[-112,48.53],[-96,57.49],[-80,65.07],[-67,72.02]]],
 [2.36,0x9f9688,[[-97,27.16],[-70,26.09],[-41,27.05],[-25,29.35],[3,31.05],[17,33.9],[30,38.58],[42,45.23],[46,50.92],[43,57.09],[37,69.5],[36,78.2]]],
 [2.58,0xafa796,[[-583,13.37],[-588,21.86],[-594,33],[-598,43.57],[-607,48.74]]],
 [2.42,0xa59c8d,[[-347,15.93],[-341,24.62],[-341,32.8],[-351,38.09],[-348,54.22]]],
 [2.83,0x9f988a,[[-222,16.25],[-217,26.46],[-209,36.75],[-207,43.2],[-208,51.37],[-211,61.4],[-213,67.28]]],
 [3.09,0xc1b7ac,[[-94,17.65],[-90,32.88],[-88,47],[-90,53.28],[-88,61.78],[-84,69.21],[-84,74]]],
 [2.61,0xb4ab99,[[32,16.67],[26,24.74],[23,30.51],[12,36.18],[-5,40.65],[-12,46.42],[-12,56.65],[-8,66],[-6,78.93]]],
 [2.01,0xaa9b86,[[78,15.77],[84,27.54],[94,42.6],[106,53.23]]],
 [2.4,0xbfb3a4,[[-458,16],[-456,25],[-459,36.86],[-464,45.59],[-455,49.26]]],
 [2.2,0xc5b6a3,[[-391,15],[-391,21],[-385,27],[-383,32.46],[-382,34.56]]]
]
function gardenY(x,d){
 const q=profile(x),edge=q.lip+.711
 if(x>=-631.99)return parkY(q,d)
 if(d<edge)return q.foot+.046
 if(d<=q.patio)return mix(q.foot+.046,q.entry,clamp((d-edge)/(q.patio-edge),0,1))
 if(d<=q.head)return pathHeight(q,d)
 return mix(q.revet,6.13,clamp((d-q.head)/(q.reach-q.head),0,1))
}
const garden=(x,d,h=0)=>[x,gardenY(x,d)+h,axis(x)[1]+d]
const treeAvoid=[]
function trail(w,col,p,index){
 let t=[]
 for(let i=1;i<p.length;i++){
  const [X,Z]=p[i-1],[x,z]=p[i],n=ceil(hypot(x-X,z-Z)/1.71)
  for(let j=0;j<n;j++)t.push([mix(X,x,j/n),mix(Z,z,j/n)])
 }
 t.push(p.at(-1))
 const dirs=t.map(([x,z],i)=>{
  const s=t[max(0,i-1)],r=t[min(t.length-1,i+1)]
  const a=atan2(r[1]-s[1],r[0]-s[0])
  treeAvoid.push([x,z,w/2])
  return (l,h)=>garden(x-l*sin(a),z+l*cos(a),h+.13+.016*index)
 })
 const face=(m,A,C,u,v,dh,c,flag=9)=>quad(m,[A(v,dh),C(v,dh),C(u,dh),A(u,dh)],c,flag,2)
 for(let k=1;k<t.length;k++){
  const [x,d]=t[k],A=dirs[k-1],C=dirs[k]
  if(x>east+.12||d>profile(x).head-.66||d<profile(x).lip+.497)continue
  const m=tileFor(x,0).mesh,u=tileFor(x,1).mesh
  face(m,A,C,-w/2,w/2,0,col,15)
  for(let s of [-1,1]){
   const j=w*.5*s
   face(u,A,C,j-.081,j+.081,.033,s<0?0xc9beac:0xcfc2ab,1)
   quad(u,[A(j,-.38),C(j,-.38),C(j,.025),A(j,.025)],0x8d8476)
  }
 }
}
for(let [i,l] of parkPaths.entries())trail(...l,i*.24)
// Curving paved apron and the broad stone lookout immediately east of the ferry slips.
function landing(x0,x1,lo,hi,h=.106){
 const m=tileFor((x0+x1)*.5,0).mesh
 const n=ceil((x1-x0)/3.05),d=(x1-x0)/n
 for(let j=0;j<n;j++){
  const x=x0+j*d,y=x+d,N=max(3,ceil((hi-lo)/2.24))
  for(let k=0;k<N;k++){
   const z=mix(lo,hi,k/N),t=mix(lo,hi,(k+1)/N)
   quad(m,[garden(x,t,h),garden(y,t,h),garden(y,z,h),garden(x,z,h)],0xc8bda8,15,2)
  }
 }
}
landing(-1467,-1458,19.7,40.5)
const overlook=profile(-1452),zBase=overlook.road+39.82
const look=anchor(-1452,zBase,overlook.benchLevel+.049,0,0)
look.block(0,2.21,36.13,20.21,-8.31,.17,0x917f69,0xc1b299,0,10)
look.box(0,.2,1.91,34.16,.121,18.22,0xbbae9a,0,9)
look.box(0,.277,2.37,28.47,.091,14.41,0xd5c3a5,0,9)
for(let k of [-1,1]){
 look.box(k*17.773,.457,2.35,.53,.58,20.1,0xc8bdad)
 look.box(k*17.773,.984,2.35,.106,.097,20.14,iron)
}
look.box(0,.456,12.27,36.13,.598,.5,0xc8bdad)
look.box(0,.982,12.27,36.13,.097,.106,iron)
for(let j=0;j<=12;j++)look.box(-17.8+j*2.96,.78,12.27,.158,.723,.158,0xcfc4b4)
// Garden planting clusters follow visible open and shaded bands, with exact positions estimated.
for(let j=0;j<350;j++){
 const x=-2938.3+j*8.72+rand(j*55)*2.51,p=profile(x)
 if(x>east-3||between(x,5.8)||accessAt(x,2.5)||gatePier(x))continue
 const clearance=p.head-p.patio
 if(p.garden)continue
 if(x<-2778||x>-2735&&x< -2653||x>-2056&&x< -1633||x>-1599&&x< -1476||x>-737&&x< -655){
  const d=mix(p.patio,p.head-.9,.32+rand(j*935)*.35)
  if(clearance>=3.36&&d>p.lip+2.88)addTree(x,p.road+d,gardenY(x,d)-.067,4.97+rand(j*131)*3.281,j%4===0?2:1,.844+.172*rand(j*43))
 }
 const land=p.inner-5.93
 if(!flightAt(x,2.1)&&p.grass<.25&&land>4.21&&x< -1040&&rand(j*91)>.34){
  const d=spread(x)>.01?walkEdge(p)+.296:5.93+land*.36
  addTree(x,p.road+d,p.path+.21,5.07+rand(j*27)*3.42,j%3?2:1,.861)
 }
}
// Broken hedge and sparsely planted trees at the foot of Longshan.
// The green slope is on the city side of the wall, behind the curb.
for(let j=0;j<36;j++){
 const x=-2746.72+j*2.081,q=profile(x)
 if(between(x,2.88)||flightAt(x,2.168)||accessAt(x,2.767)||q.inner<7.29)continue
 const d=q.inner-.892,z=q.road+d
 const a=bearing(x,v=>v.road+v.inner)
 if([2,5,10,17,20,28,33].includes(j))addTree(x,z,q.path+.256,5.86+rand(j+227)*1.894,0,.866)
 if(j%6!==3)shrubbery(anchor(x,z,q.path+.137,a,1),2.113,1.043,0,.934+.298*rand(30+j),232+j,0x516538)
}
// Willows on the wide bank beyond the lookout. In the 2024 high-water
// photograph the water is already above the lower promenade.
for(let j=0;j<29;j++){
 const x=-1439+j*3.258+rand(j*467)*.54,p=profile(x)
 const d=mix(p.head-1.28,p.patio+.355,.437+rand(j*93)*.09)
 if(between(x,4.5)||accessAt(x,2.23))continue
 addTree(x,p.road+d,gardenY(x,d)-.083,5.057+rand(j*917)*1.527,1,.509+.128*rand(j*33),.746)
}
// Thin, broken willow belt beyond the pale promenade. The band and gaps
// can be seen in the 2021 long view and the two plan panels b09/b10.
// Positions, species and canopy radii are estimates. Leave the cross walks open.
for(let i=0;i<137;i++){
 const x=-602.4+i*5.303+rand(i*18)*1.233
 if(x>east-2||accessAt(x,2.288)||x>-19&&x<6||x>98&&x<108)continue
 const p=profile(x),edge=bench(p)[3][0]
 let d=Math.min(p.head-.598,edge+1.501+.532*rand(i*37))
 if(p.head-edge<1.738||x>-389&&x< -303&&i%7<2||rand(i*367)>.938)continue
 const quality=.71+.313*rand(i*9)
 const h=5.17+3.92*rand(i*317)
 addTree(x,p.road+d,gardenY(x,d)-.093,h,i%9===3?2:1,.621+.326*rand(i*53),quality)
}
for(let x=-594,j=0;x<east-5;x+=26.54,j++){
 const p=profile(x)
 if(accessAt(x,2.16)||x> -157&&x< -97)continue
 const edge=bench(p)[2][0]
 if(edge-p.lip<2.4)continue
 const d=edge-.649
 if(abs(x+15.891)<4.949&&abs(d-42.349)<2.5||x>3&&x<27&&abs(d-50.713)<3.17)continue
 if(treeAvoid.some(([s,t,w])=>w<2.2&&(x-s)**2+(d-t)**2<(w+.531)**2))continue
 lamps.push([six(x),six(gardenY(x,d)),six(p.road+d),six(bearing(x)),0])
}
for(const [x,d] of [[-145,44.4],[-135.11,27.5],[-110.2,35],[-101.2,56.1]]){
 lamps.push([six(x),six(gardenY(x,d)),six(axis(x)[1]+d),0,0])
}
// Match b10's tree runs as the detailed lawn meets the first coarser strip.
// Relative tree heights and positions only. Keep both path approaches clear.
for(const [x,d] of [[112,23],[121,29],[126,23],[134,26],[137,31],[145,24],[144,38],[161,42],[158,37],[166,27],[133,68],[124,61],[128,64],[139,72],[153,68],[145,71],[147,61],[166,73],[170,69],[177,76],[184,71]]){
 const p=profile(x)
 addTree(x,p.road+d,p.y-.295,5.67+3.42*rand(x+d),x%4===0?1:2,.87+.181*rand(d))
}
// Compact stands, shrubs and low benches. No planting across either stair or gate.
let planted=[]
for(let i=0;i<1510;i++){
 const x=-625+rand(i*1066)*742.5,p=profile(x)
 const d=mix(p.lip+6.35,p.head-2.26,rand(i*573+9560))
 if(x>-149&&x< -98&&d<73&&d>24||abs(x+3)<6.04&&d>41||between(x,1.4)&&d<24||accessAt(x,3.5)&&d>p.patio-13)continue
 if(abs(x+15.891)<4.949&&abs(d-42.349)<2.5||x>3&&x<27&&abs(d-50.713)<3.17)continue
 if(treeAvoid.some(([s,t,w])=>(x-s)**2+(d-t)**2<(w+1.18)**2)||planted.some(([s,t])=>(x-s)**2+(d-t)**2<32))continue
 if(x<-162&&rand(i*774)*.75<(d-p.lip)/(p.head-p.lip)*.436)continue
 const type=rand(i*2287),r=rand(i*253)
 if(x>-81&&r>.652)continue
 const h=type>.88?3.81+3*r:5.475+r*6.449
 planted.push([x,d]);addTree(x,p.road+d,gardenY(x,d)-.061,h,type>.71?1:type>.34?2:3,.9+.19*rand(i*984))
}
for(let x=-2931,j=0;x<east;x+=29.3,j++){
 const q=profile(x)
 if(between(x,6.61)||accessAt(x,2.63)||gatePier(x))continue
 const d=q.lip+1.346
 if(q.patio-q.lip>4.65&&j%3&&x< -641){
  ornament.push([x,gardenY(x,d),q.road+d,bearing(x),1,j].map(a=>six(a)))
 }else if(j%5===2&&q.head-q.lip>6.2&&!q.garden){
  ornament.push([x,q.benchLevel,q.road+q.head-.139,bearing(x),3,j].map(a=>six(a)))
 }
}
for(let [x,d] of [[-806,15.7],[-888,23.4],[-1125,19.5],[-1974,28.5],[-1459,35.22]]){
 const q=profile(x);ornament.push([x,gardenY(x,d),q.road+d,bearing(x),3,4].map(a=>six(a)))
}
}
