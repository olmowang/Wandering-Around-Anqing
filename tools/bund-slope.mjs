// 沿江中路街侧的植坡、退入堤脚的港湾和迎江寺对面的闸口。
// 不移动河岸线。停车带、路缘和步行相机共同使用同一条加宽曲线。
import {profile,bearing,between,portals} from './bank-shape.mjs'
import {sin,cos,PI,rand,tint,clamp} from './architecture.mjs'
const {min,max,abs}=Math
const strips=[[-1859,-1800],[-1762,-1745],[-1721,-1665],[-1628,-1581],[-1530,-1480],[-1443,-1395]]
export const spread=x=>{
 for(const [a,b]of strips)if(x>=a&&x<=b){
  const t=clamp(min(x-a,b-x)/5.1,0,1)
  return 2.288*t*t*(3-2*t)
 }
 return 0
}
export const pocketCuts=strips.flatMap(([a,b])=>[a,a+2.55,a+5.1,b-5.1,b-2.55,b])
export const walkOffset=x=>5.06+spread(x)+.607*clamp(min((x+1622)/23,(-x-1347)/23),0,1)
export const walkEdge=q=>max(5.89,(q.inner-1.67)*(1-q.grass)+(7.999+spread(q.x)*.984)*q.grass)
function spaces(){
 const bays=[]
 for(const [a,b]of strips){
  const n=Math.floor((b-a-10.21)/6.21),w=(b-a-10.21)/n
  for(let i=0;i<n;i++)bays.push([a+5.105+(i+.5)*w,w])
 }
 return bays
}
export function embankmentCars(park){
 for(const [i,[x]]of spaces().entries()){
  if(i%4===1||i%9===7||i===18)continue
  const p=profile(x),a=bearing(x,t=>t.road)
  park(x,p.y+.181,p.road+5.257/cos(a),a,(profile(x+1).y-profile(x-1).y)*.5,[0,1,2,0,0,3,2][i%7])
 }
}
function spacePaint(anchor){
 for(const [x,w]of spaces()){
  const p=profile(x),a=bearing(x,t=>t.road)
  const f=anchor(x,p.road+5.253/cos(a),p.y+.174,a,2)
  const edge=w*.499/cos(a)
  for(const s of [-1,1]){
   f.box(edge*s,0,0,.059,.017,2.067,0xd2cebc)
   for(const k of [-1,1])f.box((edge-.346)*s,0,k,.714,.016,.077,0xd2cebc)
  }
 }
}
// Trimmed bushes have relatively smooth faces near the kerb. The two
// sloping tiers behind them are continuous, with sparse irregular crowns.
function trim(anchor,flightAt){
 let j=0
 for(let x=-2684;x< -644;x+=4.711,j++){
  const q=profile(x),off=walkEdge(q),space=q.inner-off
  if(space<1.289||between(x,3.611)||flightAt(x,3.445)||abs(x+2409)<14)continue
  const a=bearing(x,t=>t.road+walkEdge(t)),z=q.road+off
  const f=anchor(x,z,q.path,a,1),mid=x>=-2033&&x< -1640
  const shade=(j%11<4&&x> -1956)?0x664532:0x43572d
  const h=.54+rand(j+9)*.089
  f.block(0,.111,4.747,.36,-.024,.451,0x8c8376,0xb7ad9c)
  f.box(0,.448,.096,4.729,.066,.433,0xb2a695)
  f.block(0,.537,4.761,.953,.442,h+.391,0x45552b,0x697735)
  if(x< -2033||mid&&j%3===0){
   const t=f.at(0,h+.527,.874),r=.832+rand(j*13)*.363
   t.pole(0,0,-.421,.204,r*.686,0x46572c,7,1,r)
   t.pole(0,0,.203,.656,r,0x56662f,7,1,r*.892)
   t.pole(0,0,.655,.963,r*.892,0x667736,7,1,r*.419)
  }
  if(q.grass>.29||space>2.82){
   const y=min(2.93,(space-.85)*.446)
   f.block(0,space-.71,4.733,1.256,y-.16,y+.639,shade,tint(shade,1.218))
  }
  if(j%2===0&&x> -1395){
   const g=anchor(x,z,q.path,a,2)
   for(let n=0;n<4;n++){
    const y=.947+rand(n*71+j)*.211,X=(n-1.5)*1.117
    g.pole(X,.449,.701,y,.687,tint(0x637731,.91+.215*rand(n+j)),6,1,.434)
   }
  }
 }
}
function drainGate(anchor){
 const x=-1043.4,q=profile(x),p=portals.get(x),h=q.crest-q.path
 const f=anchor(p.x,p.z,q.path,p.angle+PI,1).at(0,0,p.depth/2+.171)
 const g=anchor(p.x,p.z,q.path,p.angle+PI,2).at(0,0,p.depth/2+.171)
 const wall=0x88594e,rail=0x303439
 for(let i=0;i<3;i++)f.block(0,1.999-i*.34,4.499,.355,-.12,.109*(i+1),0x705d52,0xa99986)
 f.block(0,-.532,4.498,3.429,-.148,.333,0x8f7f72,0xaba092)
 for(const s of [-1,1]){
  const X=s*2.193
  f.block(X,.099,.887,.823,-.146,h-.041,wall)
  for(const k of [1,2,3,4,5,6])g.panel(X,k*.51,.526,.899,.029,0x69433b)
  f.pole(s*1.796,.561,.123,h-.151,.236,0x7f5045,10)
  for(const y of [.358,1.957,h-.428])f.pole(s*1.796,.56,y-.145,y+.133,.278,0xa38e7a,10)
 }
 f.box(0,h-.181,.327,5.572,.649,1.002,0x785044)
 f.box(0,h+.131,.377,5.682,.098,1.09,0x94786b)
 g.panel(0,h-.086,.849,5.191,.539,0x466575)
 for(let y of [.608,1.036,2.182])g.box(0,y,-.306,3.975,.049,.069,rail)
 const arch=a=>[1.945*sin(a),2.35+.593*cos(a),-.304]
 for(let j=0;j<=22;j++){
  const X=(j-11)*.174,y=2.383+.589*Math.sqrt(1-(X/1.946)**2)
  g.box(X,(y+.35)/2,-.31,.033,y-.35,.052,rail)
  if(j%4===3)g.box(X,1.463,-.31,.066,2.251,.074,rail)
  if(j===22)continue
  const a=PI*(j/22-.5),b=a+PI/22
  for(const k of [0,.168])g.at(0,k,0).bar(arch(a),arch(b),.057,.051,rail)
 }
 g.box(0,1.652,-.293,.106,2.743,.084,rail)
}
// Solar light heads, side rubbish bins and curb drains are restricted
// to the wider landings on the street side of the dyke.
function fittings(anchor,flightAt){
 let i=0
 for(const x of [-2608,-2516,-2368,-2231,-2132,-2064,-2019,-1956,-1891,-1807,-1719,-1660,-1578,-1472,-1424,-1378,-1306,-1249,-1186,-1127,-1062,-1021,-957,-895,-776,-658,-471,-399,-321,-183,-75,19,63]){
  const p=profile(x)
  if(flightAt(x,.75)||between(x,2.15)||walkEdge(p)<6.133)continue
  const u=walkEdge(p)-.173,a=bearing(x,t=>t.road),f=anchor(x,p.road+u,p.path,a,2)
  f.pole(0,0,.011,.873,.105,0x3a5780,8)
  f.pole(0,0,.829,5.689,.067,0xb4b4aa,8,1,.049)
  f.bar([0,5.291,0],[0,5.422,-.873],.067,.079,0x93958b)
  f.box(0,5.419,-.85,.308,.088,.746,0x71746f)
  f.box(0,5.363,-.85,.246,.046,.564,0xdde4d2,0,7)
  f.bar([-.42,5.871,-.08],[.42,5.622,-.08],.533,.068,0x434c53)
  if(i++%3!==1||u<7.23)continue
  f.block(-1.242,0,1.136,.687,-.028,.994,0x3e4948)
  for(const j of [-1,1])f.box(-1.242+j*.254,.516,-.344,.448,.836,.058,j<0?0x3a536a:0x44704d)
  f.box(-1.242,1.047,0,1.252,.096,.751,grey)
 }
}
const grey=0xa6a99c
export function bundSlope(anchor,flightAt){
 spacePaint(anchor)
 trim(anchor,flightAt)
 drainGate(anchor)
 fittings(anchor,flightAt)
}
