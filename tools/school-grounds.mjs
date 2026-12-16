// Small mixed-use play spaces. Relative bay sizes are traced on registered
// images, court markings and equipment are representative. All surfaces
// follow the local ground independently of the façade platform.
import {read,H} from './geometry.mjs'
import {Frame} from './architecture.mjs'
const {round,min,max,hypot,cos,sin,PI}=Math
const white=0xe4e1cb,track=0xa1584b,grass=0x648256
export function schoolGrounds({frame,batch,quad,square,path,arc,infield,oval}){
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
  if(four||west){
   infield(m,f,w,d,track,Y)
   infield(m,f,w-6.91,d-6.91,0x547559,Y+.035)
   oval(m,f,w-7.08,d-7.08,3,track)
   for(let side of [-1,1])for(let j=0;j<3;j++){
    const start=w*.5-12.8-j*1.8
    path(m,f,[[start*side,-d/2],[start*side,-d/2+3.495]],.054,.193,white)
   }
  }
  {
   const L=four?27.7:west?23.84:25.1,W=four?14.2:13.47
   patch(f,0,0,four?48.52:west?41.512:w,four?30.55:west?25.87:d,four?0x477f72:west?0x507e6a:0x628577,.201)
   for(let k=0;k<n;k++){
    const offset=(k-(n-1)*.5)*(four?16.124:west?24.2:15.466)
    const h=(a,b)=>f(offset+b,-a)
    const zone=four?0x436691:west?0x638774:0xb66350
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
     post.box(0,3.136,2.068,.641,.302,.059,0x466860)
     post.pole(0,2.391,3.026,3.089,.245,0xc25130,8)
    }
    square(m,h,0,0,L,W,.052,.27,white)
    path(m,h,[[0,-W/2],[0,W/2]],.057,.272,white)
    path(m,h,arc(0,0,1.824,1.824,24),.049,.273,white)
   }
  }
  if(four){
   patch(F,.71,58.347,53.355,33.48,0xc9bca1,.113)
   const t=frame(...F(39.878,45.72),A+.22)
   patch(t,0,0,13.5,10.185,0xbdbbb2,.137)
   for(let j=-5;j<=5;j++)path(m,t,[[-5.67,.818*j],[5.63,.818*j]],.042,.173,0x96938a)
   const [a,b]=t(2.813,0),s=new Frame({mesh:m,lod:0},a,H(a,b),b,A+.22)
   s.box(0,.351,0,.538,.568,10.68,0x858781)
   for(let i=-7;i<=7;i++){
    s.box(0,1.288,i*.691,.06,1.657,.04,0x8f9693)
    for(let k of [-1,1])s.bar([.03,.65,i*.692],[.03,1.957,i*.692+k*.671],.046,.045,0xb0b6b3)
   }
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
