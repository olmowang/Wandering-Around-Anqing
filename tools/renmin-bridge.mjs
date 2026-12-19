// The centre of the roadway is kept entirely free of internal bridge
// rails. A slab under both carriageways closes the asymmetric end seams.
import {bridgeCentre,bridgeHeight,leftAbutment,rightAbutment} from '../anqing-river/dist/app/renmin-bridge.js'
import {H,tint,rand} from './geometry.mjs'
const {ceil,abs,min,max}=Math
const stone=0xbdbbae,iron=0x545c5c,silver=0xaeae9d
export function renminBridge(m){
 const x0=leftAbutment,x1=rightAbutment
 const point=(x,z,h=0)=>[x,bridgeHeight(x)+h,bridgeCentre(x)+z]
 const n=ceil((x1-x0)/2.72)
 const deck=9.308,walk=11.481
 const cap=(a,b,l,r,y,c)=>{
  m.face([point(a,l,y),point(a,r,y),point(b,r,y),point(b,l,y)],c)
 }
 for(let i=0;i<n;i++){
  const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n
  const P=(t,z,y)=>point(a+(b-a)*t,z,y)
  cap(a,b,-deck,deck,-.052,0x62666a)
  m.face([P(0,-walk,-.743),P(1,-walk,-.743),P(1,walk,-.743),P(0,walk,-.743)],0x716f69)
  for(const side of [-1,1]){
   const inner=side*deck,edge=side*walk
   const c=tint(stone,.943+.057*rand(i+side+81))
   const face=(z,lo,hi,colour,normal=side)=>{
    let v=[P(0,z,lo),P(1,z,lo),P(1,z,hi),P(0,z,hi)]
    if(normal<0)v.reverse()
    m.face(v,colour)
   }
   face(edge,-.744,.166,0x918c7f)
   face(inner,-.052,.167,0xa29d92,-side)
   cap(a,b,min(inner,edge),max(inner,edge),.166,c)
   m.bar(P(0,inner,.149),P(1,inner,.149),.267,.073,0xb7b3a6)
   m.bar(P(0,edge,-.539),P(1,edge,-.539),.249,.192,stone)
   for(const z of [.492,.511,.534])m.bar(P(0,inner+z*side,.183),P(1,inner+z*side,.183),.016,.024,0xba9f67)
   for(let j=0;j<4;j++)m.bar(P(j/4,inner,.166),P(j/4,edge,.166),.024,.015,0x85857d)
   const railing=edge-side*.132
   for(let k=0;k<2;k++){
    if(k&&i<n-1)continue
    const [x,y,z]=P(k,railing,.166)
    m.box(x,y+.573,z,.183,1.146,.217,silver)
    m.box(x,y+1.142,z,.257,.141,.257,stone)
    m.box(x,y+.097,z,.286,.211,.262,0x8a8b84)
   }
   m.bar(P(0,railing,1.281),P(1,railing,1.281),.154,.122,stone)
   m.bar(P(0,railing,.355),P(1,railing,.355),.074,.073,iron)
   for(let k=1;k<14;k++){
    const [x,y,z]=P(k/14,railing,.798)
    m.box(x,y,z,.044,.927,.048,iron)
   }
  }
 }
 // The photographed canal runs diagonally under the deck. These short
 // tapered abutments are independent of the distant Yangtze water stages.
 for(const x of [x0,x1]){
  const z=bridgeCentre(x),y=bridgeHeight(x)
  m.box(x,y-1.137,z,1.183,1.92,walk*2+.141,0x938f84)
  m.box(x,y-.19,z,.447,.267,deck*2,0x7b7971)
  for(const side of [-1,1]){
   m.box(x,y+.368,z+side*(walk-.126),.746,1.678,.453,stone)
   m.box(x,y+1.249,z+side*(walk-.126),.897,.135,.568,silver)
  }
 }
 for(const x of [441.71,457.527]){
  const z=bridgeCentre(x),y=bridgeHeight(x)
  for(const side of [-1,1])m.pole(x,z+side*5.876,min(H(x,z)-.68,12.428),y-.726,.636,0x736f63,10)
  m.box(x,y-.752,z,1.194,.751,18.681,0x89857b)
 }
 // Low stone retaining walls on the two riverbanks and the two landings.
 const banks=[[[443.65,2507.95],[442.65,2553.05],[427.85,2608.65],[399.7,2656.1]],
  [[471.05,2561.4],[459.15,2600.85],[431.89,2651.3]]]
 for(const bank of banks)for(let j=1;j<bank.length;j++){
  const [x,z]=bank[j-1],[u,v]=bank[j],n=ceil(Math.hypot(u-x,v-z)/3.58)
  for(let i=0;i<n;i++){
   const p=t=>{
    const X=x+(u-x)*t/n,Z=z+(v-z)*t/n
    return [X,max(14.112,H(X,Z)+.171),Z]
   }
   const a=p(i),b=p(i+1)
   if(abs((a[2]+b[2])*.5-2580.6)<11)continue
   m.bar(a,b,.538,.256,0x979387)
   m.bar([a[0],a[1]-.515,a[2]],[b[0],b[1]-.515,b[2]],.448,.897,0x76756a)
   m.bar([a[0],a[1]+.786,a[2]],[b[0],b[1]+.786,b[2]],.105,.085,iron)
   for(let k=0;k<7;k++){
    const [X,Y,Z]=p(i+k/7)
    m.box(X,Y+.436,Z,.065,.791,.065,iron)
   }
  }
 }
}
