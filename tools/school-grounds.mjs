import {fourthApproach} from './fourth-campus.mjs'
// Small mixed-use play spaces. Relative bay sizes are traced on registered
// images, court markings and equipment are representative. All surfaces
// follow the local ground independently of the façade platform.
import {read,H} from './geometry.mjs'
import {Frame} from './architecture.mjs'
const {round,min,max,hypot,cos,sin,PI}=Math
const white=0xe4e1cb,track=0xa1584b,grass=0x648256
// The Fourth School has three adjacent courts, with straights extending
// past both end baskets. The radii are independent of the court width.
// A racetrack with semicircular ends cuts across the two outer courts.
function fourthTrack(m,f,surface,path,arc){
 const dx=21.706,dz=10.287,outer=12.048,span=1.128
 const points=r=>{
  const edge=[]
  for(let i=0;i<4;i++){
   const x=i===1||i===2?-dx:dx,z=i>1?-dz:dz
   edge.push(...arc(x,z,r,r,14,i*.5*PI,(i+1)*.5*PI))
  }
  return [...edge,edge[0]]
 }
 // A series of transverse strips stays on the shallow slope of the site.
 for(let j=-34;j<34;j++){
  const x=t=>t*(dx+outer)/34
  const half=t=>dz+Math.sqrt(max(0,outer**2-max(0,Math.abs(x(t))-dx)**2))
  for(let i=-6;i<6;i++){
   const p=(t,k)=>f(x(t),k*half(t)/6)
   surface(m,[p(j,i),p(j,i+1),p(j+1,i+1),p(j+1,i)],.14,0x547969)
  }
 }
 const inner=points(outer-4*span),edge=points(outer)
 for(let j=0;j<edge.length-1;j++){
  const at=(a,b,t)=>f(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
  const n=Math.ceil(hypot(edge[j][0]-edge[j+1][0],edge[j][1]-edge[j+1][1])/3.75)
  for(let k=0;k<n;k++){
   const p=(set,i)=>at(set[j],set[j+1],i/n)
   surface(m,[p(inner,k),p(edge,k),p(edge,k+1),p(inner,k+1)],.166,0xa44d3e)
  }
 }
 for(let j=0;j<=4;j++)path(m,f,points(outer-j*span),.026,.195,j&&j<4?0xdba38e:0xe0d6b9)
}
export function schoolGrounds({frame,batch,quad,square,path,arc,infield,oval,surface}){
 for(const [key,X,Z,A,u,v,b,w,d,n] of read('work/school-plans.json')){
  const F=frame(X,Z,A)
  const [x,z]=F(u,v),f=frame(x,z,A+b),m=batch(x,z)
  const four=key==='fourth',west=key==='foreign',Y=.127
  const patch=(t,h,k,a,l,c,g)=>{
   const s=Math.ceil(a/3.88),r=Math.ceil(l/3.88)
   for(let j=0;j<s;j++)for(let i=0;i<r;i++){
    quad(m,t,h+((j+.5)/s-.5)*a,k+((i+.5)/r-.5)*l,a/s+.004,l/r+.004,g,c)
   }
  }
  if(four)fourthTrack(m,(a,b)=>f(a+1.8,b),surface,path,arc)
  if(west){
   infield(m,f,w,d,track,Y)
   infield(m,f,w-6.91,d-6.91,0x547559,Y+.035)
   oval(m,f,w-7.08,d-7.08,3,track)
   for(let side of [-1,1])for(let j=0;j<3;j++){
    const start=w*.5-12.8-j*1.8
    path(m,f,[[start*side,-d/2],[start*side,-d/2+3.495]],.054,.193,white)
   }
  }
  {
   const L=four?27.7:west?23.84:25.1,W=four?15.15:13.47
   patch(f,four?1.8:0,0,four?50.49:west?41.512:w,four?30.2:west?25.87:d,four?0x517a6b:west?0x507e6a:0x628577,.201)
   for(let k=0;k<n;k++){
    const offset=(four?1.8:0)+(k-(n-1)*.5)*(four?17.1:west?24.2:15.466)
    const h=(a,b)=>f(offset+b,-a)
    const zone=four?0x537d6e:west?0x638774:0xb66350
    for(let sg of [-1,1]){
     const end=sg*L*.5,free=end-5.66*sg
     patch(h,end-sg*2.827,0,5.66,4.76,zone,.22)
     square(m,h,end-sg*2.827,0,5.66,4.76,.048,.266,white)
     path(m,h,arc(free,0,1.765,1.765,18),.046,.267,white)
     path(m,h,arc(end-sg*1.31,0,6.29,6.29,18,PI*(sg>0?.5:-.5),PI*(sg>0?1.5:.5)),.049,.268,white)
     const [px,pz]=h(end+sg*.809,0),post=new Frame({mesh:m,lod:0},px,H(px,pz)+.229,pz,A+b+(sg===1?0:PI))
     post.block(0,-.141,1.31,1.089,-.051,.547,0x305f5b)
     post.bar([0,.35,0],[0,3.68,.686],.193,.223,0x2e6568)
     post.bar([0,2.151,.411],[0,3.249,1.948],.132,.119,0x396d69)
     post.bar([0,3.592,.588],[0,3.592,1.974],.162,.164,0x376e70)
     post.box(0,3.454,1.974,1.803,1.032,.09,0xd7d6c9)
     if(four){
      for(const s of [-1,1]){
       post.box(s*.292,3.278,2.033,.047,.461,.032,0x47695f)
       post.box(0,3.278+s*.207,2.033,.603,.047,.032,0x47695f)
       post.bar([0,3.568,1.304],[s*.612,3.283,1.914],.051,.071,0x385a54)
      }
      post.box(0,3.025,2.106,.131,.112,.192,0x98512c)
      const rim=(i,r,y)=>[r*sin(i*PI/8),y,2.391+r*cos(i*PI/8)]
      for(let i=0;i<16;i++){
       post.beam(rim(i,.233,3.05),rim(i+1,.233,3.05),.018,0xc34d28,5)
       if(i%2===0)for(const s of [-1,1])post.bar(rim(i,.23,3.039),rim(i+s*2,.15,2.664),.012,.012,white)
      }
     }else{
      post.box(0,3.136,2.068,.641,.302,.059,0x466860)
      post.pole(0,2.391,3.026,3.089,.245,0xc25130,8)
     }
    }
    square(m,h,0,0,L,W,.052,.27,white)
    path(m,h,[[0,-W/2],[0,W/2]],.057,.272,white)
    path(m,h,arc(0,0,1.824,1.824,24),.049,.273,white)
   }
  }
  if(four){
   patch(F,.71,58.347,53.355,33.48,0xc9bca1,.113)
   fourthApproach(m)
  }
  if(key==='primary'){
   patch(F,-20.68,11.737,49.433,48.78,0xc2b69b,.114)
   for(let i of [-39,-29,-18,-8])for(let v of[-8,3,14,25,35]){
    if(i===-39&&v===35||v===3&&i!=-39||v===-8&&i===-8)continue
    quad(m,F,i,v,3.737,3.44,.163,grass)
   }
  }
 }
}
