// The 2025 long-lens view of the southern elevation resolves the low,
// nearly level ridge, a dark openwork inset, a gourd and rolled tile ends.
import {PI,sin,cos,min,max,abs,rand,tint} from './architecture.mjs'
const signs=[-1,1],red=0x8d422d,cap=0xb85b34,warm=0xca6c41,rim=0x874729
export function crown(b){
 b.box(0,12.477,0,25.458,.914,.354,red)
 for(let [y,w,h,c]of [[12.178,.579,.126,0x733720],[12.244,.526,.068,0xd2784d],[12.899,.464,.137,cap],[12.977,.543,.124,rim]]){
  b.box(0,y,0,25.55,h,w,c)
 }
 b.beam([-12.72,13.081,0],[12.72,13.081,0],.12,warm,8,1,.121,true)
 for(let k of signs){
  const t=b.at(12.727*k,0,0)
  t.lathe(0,0,[[11.997,.183],[12.189,.279],[12.284,.193],[12.394,.252],[12.866,.183],[12.992,.246],[13.117,.165],[13.262,.196],[13.511,.02]],red,8,1,true)
  const e=b.at(0,0,.181*k,k<0?PI:0)
  e.panel(0,12.558,.01,25.134,.477,0x673c2a)
  if(!b.med)continue
  const a=25.04/53
  for(let i=-26;i<=26;i++){
   let x=i*a,C=abs(i)<11?0x967349:tint(0x9b5338,.821+rand(49+i)*.306)
   if(!b.hi){e.panel(x,12.561,.038,.151,.25,C);continue}
   {
    e.bar([x-a*.5,12.5,.034],[x,12.75,.034],.049,.044,C)
    e.bar([x,12.737,.034],[x+.229,12.514,.034],.043,.044,C)
    for(let d of signs)e.panel(x+d*.116,12.396,.063,.065,.151,C)
   }
   e.panel(x,12.574,.064,.084,.074,tint(C,1.308))
   e.box(x,13.08,.014,.043,.104,.169,rim)
  }
 }
 // Raised gable edges lie above the horizontal drip tiles rather than
 // forming the pronounced hip of the rear buildings.
 const span=12.762,run=9.597
 const Y=v=>6.731+(12.031-6.731)*v*(.473+.527*v)+.112*(.92-v*.24)
 for(const k of signs){
  const side=b.at(k*span,0,0,-k*PI/2)
  for(const s of signs){
   let prev
   for(let j=0;j<=12;j++){
    let v=j/12,y=Y(v),z=(1-v)*s*run
    const q=[z,y+.136,.085]
    if(prev){
     side.bar(prev,q,.373,.246,red)
     side.beam([prev[0],prev[1]+.124,.102],[q[0],q[1]+.124,.102],.075,warm,7)
     side.face([[prev[0],6.531,.096],[z,6.531,.096],[z,q[1],.096],[prev[0],prev[1],.096]],0xedeadd,12)
    }
    prev=q
   }
   side.box(s*(run-.192),3.511,-.081,.441,6.943,.469,0xf5f2e8,0,12)
   side.box(s*(run-.192),.941,-.113,.674,1.353,.573,0x514e44)
   side.beam([s*(run-.616),7.112,.148],[s*(run+.13),7.083,.148],.111,warm,7,1,.077,true)
  }
  // The old rendering joined the gable to a body one overhang narrower,
  // leaving a slit at eye level. Fill the return, then model the water table.
  side.box(0,3.409,-.363,18.631,6.293,.917,k>0?0xedb54b:0xf0ece0,0,12)
  side.box(0,.682,-.285,18.819,.851,.873,0x69675f)
  side.box(0,1.071,-.248,18.813,.134,.968,k>0?0xe4b256:0xd8c7ab)
  // Fine dark bands just beneath the weatherboard carry the return edge.
  side.box(0,6.471,.048,18.817,.086,.413,0x785548)
  side.box(0,6.357,.064,18.816,.08,.329,0xf8f5e7)
  side.box(0,1.013,.006,18.82,.135,.21,0x999083)
 }
 if(!b.hi)return
 // Distinct ceramic drop ends. Keep the semi-cylinders on the first row
 // only. The fragment shader filters the remaining courses by pixel density.
 for(let s of signs)for(let i=1;i<84;i++){
  const x=(i/84-.5)*25.473
  let y=6.731+.112*abs(x/12.736)**5*.92
  const face=9.597*s
  b.beam([x,y+.021,face-.411*s],[x,y-.048,face+.162*s],.071,tint(cap,.94+.148*rand(i)),6,1,.078,true)
  b.beam([x,y-.052,face+.149*s],[x,y-.053,face+.197*s],.059,0xab5531,6,1,.047,true)
  if(i%2===0)b.box(x,y-.221,face-.143*s,.145,.182,.254,0x4c3024)
 }
}
