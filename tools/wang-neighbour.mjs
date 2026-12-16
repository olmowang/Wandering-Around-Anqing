// Stepped residential court seen behind the Renjiapo walls. Ground outline
// and total height come from oc-yw-1069. Window positions and intermediate
// terrace heights are approximate. See ying-street.py and the two gate views.
import {Frame,tint,mix,rand,PI} from './architecture.mjs'
const stone=0xb4b3ac,tile=0xb3b2b0,steel=0x969896
const glass=[0x4a5562,0x49505d,0x454e56,0x434246,0x526574,0x545868]
function ac(f,x,y,z){
 const b=f.at(x,y,z)
 b.box(0,0,0,.816,.578,.364,0xb5b2a8)
 b.beam([-.087,0,.178],[-.087,0,.211],.222,0x494b52,11,1,.198,true)
 b.beam([-.087,0,.215],[-.087,0,.227],.064,0xa1a29d,9,1,.066,true)
 b.box(.264,.013,.195,.156,.34,.048,0xbeafa0)
 b.box(0,-.306,-.002,.887,.043,.392,0x72706b)
}
function windows(g,w,h,z,seed,barred){
 const f=g.at(0,0,z)
 const n=Math.max(1,Math.round(w/.822)),joint=w/n
 f.box(0,1.779,-.053,w,1.651,.136,0x302f32)
 for(let i=0;i<n;i++){
  let x=(i-(n-1)/2)*joint
  const b=rand(seed*13+i*53)
  f.panel(x,1.769,.023,joint-.047,1.539,glass[Math.floor(b*6)],5)
  f.box(x-joint*.5,1.774,.053,.045,1.648,.058,0xc0bfb8)
 }
 f.box(0,.929,.076,w+.138,.092,.251,tint(stone,.881))
 f.box(0,2.601,.039,w+.123,.102,.198,0xc4c1b9)
 if(barred){
  const d=.436
  f.box(0,1.152,d*.451,w+.163,.074,d+.083,0x727271)
  f.box(0,2.67,d*.485,w+.174,.049,d+.151,0x6d6d6d)
  for(let y of [1.197,1.539,2.36,2.621])f.panel(0,y,d,w+.151,.034,0xa6a9a2)
  for(let i=0,N=Math.round(w/.167);i<=N;i++){
   let u=(i/N-.5)*(w+.135)
   f.panel(u,1.901,d+.007,.026,1.476,i%2?0x73777b:0xb2b4b3)
   if(i===0||i===N)f.box(u,1.901,d*.5,.041,1.48,d,steel)
  }
 }
}
function bay(g,w,h,k,s){
 const rim=0xa6a4a0
 const p=g.at(0,k*h,0)
 let d=.995
 p.box(0,.063,d*.52,w+.201,.163,d+.175,rim)
 p.box(0,.539,d-.07,w,.942,.186,tint(stone,.868+rand(151*k+13)*.197))
 for(let t of [-1,1]){
  p.box(t*(w*.5-.085),1.594,d*.464,.169,3.188,d,tile)
  p.box(0,t*.073+.273,d+.037,w,.058,.069,tint(stone,.714))
 }
 p.box(0,2.956,d-.026,w,.612,.092,tile)
 p.box(0,h-.049,d*.526,w+.167,.139,d+.21,rim)
 windows(p,w-.183,h,d+.035,139*k+37+s*3,k<5)
 if(k===4||k===2)ac(p,.822*s,.623,d+.326)
 if(k===5&&s<0){
  p.box(0,1.456,1.402,w*.768,.102,.763,0x9e9f9b)
  for(let i=0;i<5;i++)p.box((i-2)*.466,1.039,1.658,.046,.876,.043,0x8a898e)
 }
}
export function renjiapo(m,id,seed,rings,y,floorY,h,levels){
 const g=new Frame({mesh:m,lod:2},-2480.44,y,2638.1,.426336)
 const r=rings[0].map(p=>g.inv(...p))
 const H=h/levels
 g.set(7,178,id)
 // Keep the registered polygon at street level. The lower roof separates
 // the nearer, narrow vertical return from the farther enclosed balconies.
 g.prism(r,floorY-y,H*2,0xa9a297,0x737475)
 const lower=[[-23.175,14.926],[-19.592,14.323],[-19.874,4.094],[-24.697,4.054]]
 g.prism(lower,H*2,H*5-.122,0x989799,0x918f89)
 const north=[[-24.82,4.232],[-17.886,5.792],[-20.104,-17.42],[-28.264,-16.14]]
 const south=[[-21.87,22.584],[-18.045,21.974],[-21.281,16.483],[-22.77,16.324]]
 g.prism(north,H*2,h,0xb0afaa,0x969390)
 g.prism(south,H*2,h-.293,stone,0x807f7c)
 const facade=(a,b)=>g.edge(a,b)
 const A=facade(north[0],north[1])
 const B=facade(lower[0],lower[1]),R=facade(lower[1],lower[2])
 for(let k=2;k<5;k++){
  bay(B,B.width-.287,H,k,-1)
  for(let j=0;j<3;j++){
   const f=R.at(R.width*(j-1)/3,k*H,.007)
   windows(f,1.981,H,.059,595*j+87*k,k<4)
   if(j==0||k==2)ac(f,j==1?.651:-.494,.555,.25)
  }
 }
 B.box(0,H*5,.482,B.width+.18,.104,1.372,0xa1a29e)
 for(let j=-5;j<=5;j++)B.box(j*.31,H*5+.233,1.082,.026,.452,.031,0x74756e)
 B.box(0,H*5+.487,1.082,B.width,.053,.047,0x5f5f60)
 const w=A.width
 for(let k=2;k<levels;k++){
  for(let s of [-1,1])bay(A.at(s*(w/2-1.667),0,.015),3.212,H,k,s)
  let b=A.at(0,k*H,0)
  windows(b,1.417,H,.043,k+33,k<5)
  ac(b,k%2?.247:-.209,.553,.416)
 }
 for(let x of [-.891,.879]){
  A.pole(x,.196,H*2,h+.144,.057,0xb8b9b6,6)
  A.box(x-.064,h*.662,.112,.039,h*.659,.083,0x75685d)
 }
 A.box(0,h,.403,w+.24,.153,1.682,0xc9c5ba)
 for(let i=0;i<42;i++)A.panel(w*((i+.5)/42-.5),h+.291,1.114,.035,.522,0x747475)
 A.box(0,h+.528,1.114,w+.073,.069,.094,0x717173)
 A.box(-2.34,h+.698,-.822,3.362,1.221,2.717,0x77726d)
 A.box(-2.34,h+1.411,-.718,3.763,.151,3.216,0x99978f)
 const E=facade(north[1],north[2])
 for(let j=0;j<6;j++)for(let i=2;i<levels;i++)windows(E.at(E.width*((j+.5)/6-.5),i*H,0),1.841,H,.031,i+213*j,j===0||i===2&&j===2)
 const S=facade(south[1],south[2])
 for(let i=2;i<levels;i++){
  windows(S.at(0,i*H,.018),S.width-.92,H,.055,655+i,i<5)
  S.box(0,i*H+.115,.157,S.width,.169,.452,0xc2c2bc)
 }
 const Y=facade(south[0],south[1])
 for(let k=2;k<levels;k++){
  let j=Y.at(0,k*H,0)
  windows(j,Y.width-.52,H,.054,k+1254,k<levels-1)
  if(k<levels-1)ac(j,.34,.467,.336)
 }
 const T=facade(r[0],r[1])
 for(let j of [-1,1]){
  T.box(j*1.521,1.213,.04,2.719,2.444,.117,j<0?0x514c42:0x44484a)
  windows(T.at(1.501*j,H,0),2.328,H,.047,655+j,true)
 }
 T.box(0,2.944,.571,T.width+.129,.164,1.221,0xa4a29f)
 for(let [a,b,y]of [[r[1],r[2],H*2],[r[2],r[3],H*2],[r[3],r[4],H*2],[r[4],r[0],H*2],[north[2],north[3],h],[north[3],north[0],h]]){
  const f=facade(a,b),n=Math.round(f.width/3.3)
  for(let j=0;j<n;j++)for(let k=y===h?2:0;k<Math.round(y/H);k++){
   let u=f.width*((j+.5)/n-.5)
   f.panel(u,H*k+1.741,.023,1.568,1.362,0x455059,5)
   f.panel(u,H*k+1.741,.033,.062,1.362,steel)
  }
 }
}
