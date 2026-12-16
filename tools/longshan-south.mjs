// The river end of Longshan Road. Reference view is the western entrance
// under the drum, not the other business in the department store.
import {PI,sin,cos,abs,min,max,rand,tint,iron,ink,jamb,plinth,silver,granite,sides,faces,ordinary,windows,fascia,coping,vent,pent,rails,sash,ac,shops,curves} from './street-walls.mjs'
const stone=0xd8c6a6,edge=0xe6dac1,frieze=0xb1a082,al=0x9ba8aa,deep=0x395262
export function northStar(q,x,y,z,r=1.72){
 // Fluted medallion with alternating rays and relief folds on each point.
 const star=q.at(x,y,z),ring=[]
 for(let i=0;i<20;i++){
  const a=i*PI/10,R=r*(i%2?.591:i%4?.86:1)
  ring.push([sin(a)*R,cos(a)*R,.004])
 }
 for(let i=0;i<20;i++){
  const a=ring[i],b=ring[(i+1)%20]
  star.face([[0,0,.26],b,a],i%2?0xd69a2e:0xffd554,11)
  star.beam(a,b,.019,0xfce78c,4,11)
 }
 star.beam([0,0,.191],[0,0,.281],r*.228,0xf8c74c,16,11,r*.209,true)
 star.beam([0,0,.279],[0,0,.301],r*.148,0xe3a842,12,11,r*.163,true)
}
function entrance(q){
 const w=2.89,g=2.34,L=5.26
 q.block(0,.027,6.64,.18,-.36,6.87,stone)
 q.panel(0,2.99,.136,4.93,5.94,0x453d35)
 for(let k of sides){
  q.block(k*2.776,.329,.786,.822,-.281,L+.098,stone)
  for(const [y,d,r] of [[.33,.62,.18],[.742,.21,.13],[4.57,.213,.14],[4.82,.122,.28]])q.box(k*2.77,y,.389,.806+r,d,.89+r,edge)
  q.box(k*2.749,2.8,.838,.144,.87,.138,0x796445)
  q.panel(k*2.734,2.824,.922,.104,.552,0xffdf96,11)
  q.panel(k*1.859,1.707,.166,1.04,3.12,0xb7a782)
  q.panel(k*.624,1.711,.178,1.21,3.094,0x373938,5)
  q.box(k*.17,1.608,.238,.044,.926,.068,0xc69e5d)
 }
 // Shallow arched stone surround over a segmental, ribbed metal canopy.
 const arc=t=>[2.406*Math.sin(t),4.86+1.139*Math.cos(t)]
 for(let i=0;i<12;i++){
  const [a,ya]=arc((i/12-.5)*PI),[b,yb]=arc(((i+1)/12-.5)*PI)
  q.face([[a,ya,.629],[b,yb,.629],[b,6.93,.629],[a,6.93,.629]],i%2?stone:0xcebea2)
  q.face([[a,ya,.136],[b,yb,.136],[b,yb,.63],[a,ya,.63]],frieze)
  q.bar([a,ya,.673],[b,yb,.673],.174,.163,edge)
 }
 for(let [y,h,d,w] of [[6.59,.113,.766,6.51],[6.97,.273,.922,6.84],[7.16,.131,1.037,7.14]])q.box(0,y,d/2,w,h,d,edge)
 const P=(t,b)=>[2.18*cos(b)*sin(t),3.224+1.514*sin(b),.262+2.102*cos(t)*cos(b)]
 for(let j=0;j<18;j++){
  let t=(j/18-.5)*PI,T=t+PI/18
  q.face([[0,3.224,.262],P(t,0),P(T,0)],0x635843)
  q.bar(P(t,0),P(T,0),.087,.106,iron)
  for(let i=0;i<5;i++){
   let lo=1.49*i/5,hi=1.49*(i+1)/5
   q.face([P(t,lo),P(T,lo),P(T,hi),P(t,hi)],0x8b9da4,5)
   q.bar(P(t,lo),P(t,hi),.034,.045,0xc4ccc9)
  }
 }
 q.lathe(0,.365,[[4.723,.26],[4.91,.32],[5.199,.202],[5.57,.42],[5.67,.42]],0x7c725f,12)
 q.box(0,.032,.55,5.18,.327,1.28,granite)
 q.text('北极星夜总会',0,7.811,1.296,6.26,1.039,0xe1322f,0,{modern:true,edge:true,neon:true})
 q.text('POLARIS CLUB',0,7.312,1.271,4.33,.287,0xde3e35,0,{modern:true})
 for(const k of sides)q.box(k*1.06,9.51,1.173,.058,4.73,.072,iron)
 northStar(q,0,10.213,1.243,1.836)
}
export function star({f,h,w,d,base,wall,roof,lv}){
 const top=h-.637,curtain=0x406073,dark=0x62787f,skin=0x859397
 f.block(0,-.193,w,d-.386,base,top,skin,roof)
 const [front,left,back,right]=faces(f,w,d),q=front.at(2.126,0,-.381)
 for(let a of [left,right,back]){
  ordinary(a,0,.364,h-.816,.021,a.width-.951,a===back?9:4,lv,wall)
  a.box(0,h-.73,.075,a.width+.141,.329,.317,al)
  if(a===right)shops(a,-d*.489,d*.469,3,3.98,[0x505559,0x784839,0x625043])
 }
 for(let s of sides){
  const u=s>0?w*.5-2.126:w*.5+2.126,W=u-4.253
  q.block(s*3.822,.024,1.401,.953,-.13,h-.333,skin)
  q.block(s*(u-.647),.144,1.332,.83,.0,h-.409,al)
  windows(q,s*(4.33+W*.5),.255,h-1.054,.13,W-.13,Math.round(W/1.28),12,curtain)
  for(let j=0;j<4;j++){
   const y=3.63+j*3.576
   q.box(s*(4.239+W*.5),y,.241,W,.941,.39,skin)
   q.box(s*(4.239+W*.5),y-.448,.402,W,.073,.206,al)
  }
  for(let j=0;j<4;j++)q.box(s*3.771,h-.314+j*.102,.438,1.663,.055,.243,iron)
  if(s===-1)shops(q,-u+.181,-4.523,3,3.8,[0x713730,0x5d6160,0x4a5561])
 }
 curves(q,0,-4.07,5.224,-.728,.728,14,(b,v)=>{
  windows(b,0,6.85,h-.294,0,v+.008,1,6,deep)
  for(const y of [8.39,10.835,13.21,14.901])b.box(0,y,.037,v+.017,.477,.166,al)
  b.box(0,h-.296,.052,v+.009,.251,.215,iron)
 })
 entrance(q)
 coping(f,w,d,top,.582,dark)
 pent(f,-w*.223,-d*.13,7.67,4.14,top,2.981,0xb8b8ae)
 vent(f,6.1,-1.72,4.33,2.98,top,1.508)
 vent(f,10.742,-1.65,3.62,2.02,top,.95)
}
export function lodge({f,w,d,h,wall,roof,base}){
 const [a,b,c,e]=faces(f,w,d)
 f.block(0,0,w,d,base,h-.29,wall,roof)
 shops(a,-w*.5+.132,w*.5-.132,6,3.972,[0x886350,0x4e5358,0x72473b,0x5a645d])
 for(let u of [b,c,e])ordinary(u,0,.22,h-.34,.026,u.width-.507,Math.round(u.width/3.36),5,wall)
 const r=w/8
 for(let i=0;i<8;i++){
  const x=(i-3.5)*r
  for(let j=0;j<4;j++){
   const y=5.47+j*2.918
   sash(a,x,y,.024,r*.709,1.583,3,0xd1cfbd,0x607685)
   if(i%4===1&&j!==2)ac(a,x+1.14,y-1.09,.07)
  }
 }
 for(let y of [4.032,h-.279])a.box(0,y,.216,w+.33,.318,.766,jamb)
 coping(f,w,d,h-.291,.396,wall)
 pent(f,w*.272,-1.774,5.58,4.041,h-.302,2.644,wall)
}
