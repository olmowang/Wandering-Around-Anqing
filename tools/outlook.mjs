// Small semicircular recesses on the river side of the parapet, upstream of
// the old water works. Top and stripe follow both faces of the return. The
// arc is read from an oblique and a river-facing night photograph, not a survey.
import {profile,bearing} from './bank-shape.mjs'
import {mix,rand,tint} from './geometry.mjs'
const {cos,sin,hypot,PI,round,max,min,abs,sqrt}=Math
const radius=1.248,neck=.376,half=.133,cap=.166
const start=-2639.32,finish=-2451.87
const rstone=0xcabdaa,pale=0xe2ded4,brown=0x805443,gloss=0xcbbea6
const pts=Array.from({length:15},(_,j)=>-2628.99+11.882*j)
export function outlooks(){
 return pts.map(x=>{
  const q=profile(x),a=bearing(x),c=cos(a),s=sin(a)
  const z=q.road+q.lip,L=profile(x-radius*c),R=profile(x+radius*c)
  const mid=t=>[x+t*c,q.crest+t*(R.crest-L.crest)/(2*radius),z+t*s]
  return {x,z,q,a,c,s,radius,neck,mid}
 })
}
export function viewingTerraces({tileFor,anchor,edges}){
 const nodes=[],circleSteps=20,footings=[]
 // Position is offset by d normal to the wall, with the exact same corner
 // mitres for cap, inset course, wall panels and vertical joints.
 function sample(x){
  const p=profile(x),a=bearing(x)
  return {x,at:(d,h)=>[x-d*sin(a),p.crest+h,p.road+p.lip+d*cos(a)]}
 }
 let previous=start;nodes.push(sample(start))
 function straight(end){
  const chain=[previous,...edges.filter(x=>x>previous+.055&&x<end-.055),end]
  for(let i=1;i<chain.length;i++){
   const a=chain[i-1],b=chain[i]
   const N=max(1,round((b-a)/.94))
   for(let k=1;k<=N;k++)nodes.push(sample(mix(a,b,k/N)))
  }
  previous=end
 }
 for(const [j,{x,z,q,a,c,s,mid}] of outlooks().entries()){
  straight(x-radius*c);nodes.pop()
  const uv=(u,v,h)=>{const p=mid(u);return [p[0]-s*v,p[1]+h,p[2]+c*v]}
  const ret=sign=>({x:x+sign*radius*c,at:(d,h)=>uv(sign*(radius+d),d,h),arc:true})
  nodes.push(ret(-1))
  const angle=i=>PI*(i/circleSteps-.5)
  const arc=[]
  for(let i=0;i<=circleSteps;i++){
   const A=angle(i),tx=sin(A),tz=cos(A)
   const point={x,arc:true,n:i,at:(d,h)=>uv(tx*(radius+d),neck+tz*(radius+d),h)}
   nodes.push(point);arc.push(point)
  }
  nodes.push(ret(1))
  previous=x+radius*c
  // Floor flush with the walk. The original deck already extends 14 cm
  // beyond the parapet datum. Start its extension *inside* that border,
  // tapering from below grade to form a clean, slight outer drainage fall.
  const m=tileFor(x,0).mesh,t=tileFor(x,1).mesh
  const job=anchor(x,z,q.crest,a,0),fine=anchor(x,z,q.crest,a,2)
  const ring=[{at:(d,h)=>uv(-radius-d,.045,h)},...arc,{at:(d,h)=>uv(radius+d,.045,h)}]
  const center=uv(0,.056,-.019)
  const low=(p,d)=>p.at(d,-.382)
  for(let i=1;i<ring.length;i++){
   const A=ring[i-1],B=ring[i],u=half+.005
   m.set(0,5)
   const a1=A.at(u,-.016),b1=B.at(u,-.016)
   const uvOf=t=>[25+(t[0]-x)*c+(t[2]-z)*s,10+(t[0]-x)*s-(t[2]-z)*c]
   m.tri(center,a1,b1,0xd8ccba,15,[center,a1,b1].map(uvOf))
   m.tri(uv(0,.049,-.384),low(B,u),low(A,u),0x827c70)
   m.set(0,6)
   m.quad(low(A,u),low(B,u),b1,a1,0xc7bfb2,1)
   t.set(0,6)
   t.quad(A.at(u+.016,-.341),B.at(u+.016,-.341),B.at(u+.016,-.296),A.at(u+.016,-.296),0x95897b)
  }
  // The lower shaft is a structural pier. It ends below the walking surface.
  const bulge=(r,v)=>Array.from({length:13},(_,k)=>[-r*cos(PI*k/12),v+r*sin(PI*k/12)])
  const lowRing=bulge(.985,-.135),head=bulge(1.216,.359)
  const H=q.crest-q.foot
  job.set(6,5);job.loft(lowRing,lowRing,-H-.08,-.796,j%2?0xa19788:0xa3988a,15)
  job.loft(lowRing,head,-.797,-.448,0xa69d8e)
  job.prism(head,-.451,-.329,0xc1b7a8)
  const u=anchor(x,z,q.crest,a,1)
  u.prism(bulge(1.037,-.137),-H-.064,-H+.207,0x857c71,0xada291)
  // Brass drain and a narrow, dark strip on the first course inside the bay.
  fine.set(0,6)
  fine.box(0,.005,.122,2.24,.02,.064,0x787367)
  // A local foot placement, used by the two-dimensional walk check.
  footings.push({x,z,base:q.crest,radius,neck,a})
 }
 straight(finish)
 for(let i=1;i<nodes.length;i++){
  const A=nodes[i-1],B=nodes[i]
  const x=(A.x+B.x)/2,solid=tileFor(x,0).mesh,detail=tileFor(x,2).mesh
  const edge=(m,lo,yl,up,yh,col,flag=1,type=6)=>{
   m.set(0,type,223)
   m.quad(A.at(lo,yl),B.at(lo,yl),B.at(up,yh),A.at(up,yh),col,flag)
  }
  const stripe=tint(brown,.962+.081*rand(i*19))
  const inside=tint(rstone,.977+.05*rand(37*i+9))
  const outside=tint(pale,.974+.035*rand(39*i))
  const top=tint(gloss,.965+.061*rand(91*i+16))
  // Walls only along the perimeter. There is no chord across the entrance.
  edge(solid,half,-.095,half,.978,outside)
  edge(solid,-half,.975,-half,-.089,inside)
  edge(solid,half,.977,cap,.978,gloss)
  edge(solid,cap,.965,cap,1.023,gloss)
  edge(solid,cap,1.023,cap-.019,1.037,0xe4d6c3)
  edge(solid,cap-.019,1.037,-cap+.019,1.037,top)
  edge(solid,-cap+.019,1.037,-cap,1.023,0xe3d5bf)
  edge(solid,-cap,1.023,-cap,.958,0xb8ab96)
  edge(solid,-cap,.958,-half,.958,0x847968)
  const band=tileFor(x,1).mesh
  edge(band,-half-.012,.811,-half-.012,.707,stripe)
  edge(band,-half-.012,.826,-half-.012,.812,0x89654b)
  edge(band,-half-.012,.707,-half-.012,.685,0x76503c)
  edge(band,-half-.017,.112,-half-.017,-.053,0x918679)
  edge(detail,-half-.015,.949,-half-.015,.936,0x755d4f)
  edge(detail,-half-.016,.816,-half-.016,.802,0xb8825c)
  edge(detail,-half-.016,.698,-half-.016,.682,0x60412e)
  const length=hypot(...[0,2].map(k=>A.at(0,0)[k]-B.at(0,0)[k]))
  if(length>.093&&(!A.arc||A.n===undefined||A.n%4===0)){
   const t=d=>A.at(d,1.042),e=-half-.016
   const joint=(p,q,w)=>detail.bar(p,q,w,.006,0x9a8e79,1,false)
   detail.set(0,0);joint(t(-cap+.02),t(cap-.02),.009)
   const u=A.at(e,.002),v=A.at(e,1.023)
   detail.beam(u,v,.0065,0x826f5c,4,1,.0065,false)
   detail.beam(A.at(half+.006,-.091),A.at(half+.006,.985),.008,0xa9a095,4,1,.008,false)
  }
 }
 return footings
}
