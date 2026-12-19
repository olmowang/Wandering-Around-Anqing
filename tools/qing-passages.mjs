import {moziOrigin,courtBays,courtTrees} from './mozi-layout.mjs'
// Visible paving between the rows, not new roads in the geographic archive.
// Local axes start at the north mouth. The first cross passage stops at a
// rear court and the middle one ends on the existing Qianpailou junction.
import {Frame,H,rand,tint} from './architecture.mjs'
export function qingPassages(m){
 westCourt(m)
 const f=new Frame({mesh:m,lod:2},-2271.1,0,2415.7,Math.atan2(36.6,59.2))
 const point=(u,s,h)=>[u,H(...f.xz(u,s))+h,s]
 const strip=(l,r,t,b,dy,c)=>{
  const n=Math.ceil((r-l)/2.4)
  for(let i=0;i<n;i++){
   const a=l+(r-l)*i/n,d=l+(r-l)*(i+1)/n
   f.face([point(a,t,dy),point(a,b,dy),point(d,b,dy),point(d,t,dy)],c,9)
  }
 }
 for(const [l,r,s,width]of [[-19.72,-1.8,29.03,3.2],[-18.61,-1.97,43.67,3.87],[-20.13,-1.71,70.58,4.12],[-14,-2.12,89.86,3.38],[2.21,15.91,91.77,2.93]]){
  const a=s-width/2,b=s+width/2
  strip(l,r,a,b,.124,0x989289)
  for(const z of [a+.16,b-.37]){
   strip(l,r,z,z+.23,.143,0x746f68)
   strip(l,r,z+.093,z+.136,.153,0x393b3a)
  }
  for(let x=l+.8;x<r-.62;x+=2.42)strip(x,x+.107,a+.42,b-.42,.14,0xb7ad99)
 }
 // Portable planters and a few low shopfront display tables; these are
 // illustrative and leave the clear width of the three walking routes intact.
 for(const [x,z] of [[-1.73,21.62],[2.47,36.6],[-2.04,39.7],[2.5,51.5],[-1.87,64.25],[2.03,77.63],[-2.7,82.1],[1.54,89.7],[-5,106.62]]){
  const a=f.at(...point(x,z,.12))
  a.lathe(0,0,[[0,.175],[.36,.252],[.39,.28],[.451,.274]],0x935e45,9,1,true)
  for(let k=0;k<12;k++){
   const t=k*2.4,r=.27*rand(k+63)+.12,y=.53+.49*rand(k+82),u=r*Math.sin(t),v=r*Math.cos(t)
   a.face([[0,.422,0],[u-.083*Math.cos(t),y-.145,v+.083*Math.sin(t)],[u*1.13,y,v*1.13],[u+.083*Math.cos(t),y-.145,v-.083*Math.sin(t)]],tint(0x4d673e,.83+rand(k+19)*.57))
   if(k%3===1)a.pole(u,v,y-.05,y+.02,.062,0xbd6b68,6)
  }
 }
 for(const [x,s] of [[2.35,41.8],[2.11,62.14],[1.14,102.11]]){
  const a=f.at(...point(x,s,.117))
  for(const k of [-1,1])for(const j of [-1,1])a.box(.283*k,.364,.667*j,.042,.77,.042,0x4c4940)
  a.box(0,.736,0,.631,.087,1.467,0xa5815d)
  for(let j=-2;j<=2;j++)a.box(.026,.85,j*.271,.52,.14,.244,j%2?0xb3966a:0x777f61)
 }
}
function westCourt(m){
 const [X,Z,a]=moziOrigin,q=new Frame({mesh:m,lod:2},X,0,Z,a)
 const v=(x,z,dy)=>[x,q.hill(x,z)+dy,z]
 const band=(x0,x1,z0,z1,h,c)=>{
  const count=Math.ceil((x1-x0)/2)
  for(let i=0;i<count;i++){
   const a=x0+(x1-x0)*i/count,b=x0+(x1-x0)*(i+1)/count
   q.face([v(a,z0,h),v(a,z1,h),v(b,z1,h),v(b,z0,h)],c,9)
  }
 }
 for(let j=0;j<5;j++)band(20.61,46.72,.294+1.978*j,2.272+1.978*j,.124,0x99948b)
 for(const u of courtBays){
  for(const s of [-1,1]){
   const x=u+1.343*s
   band(x-.042,x+.042,3.86,9.15,.151,0xd6ceba)
   const b=q.at(...v(u+.654*s,8.844,.129))
   b.box(0,.074,0,.733,.158,.207,0x484944)
   for(const d of [-1,1])b.box(d*.204,.088,0,.114,.161,.218,0xc3933e)
  }
  band(u-1.342,u+1.342,9.064,9.157,.151,0xddd8c9)
 }
 band(18.35,50.33,.12,.328,.141,0x797875)
 for(let k=0;k<5;k++){
  const x=22.6+k*5.46
  band(x-.434,x+.434,.12,.333,.153,0x383e3f)
  for(let j=-5;j<=5;j++)band(x+j*.071-.018,x+j*.071+.018,.13,.321,.161,0x80817d)
 }
 for(const [x,z] of courtTrees){
  const local=q.at(...v(x,z,.118))
  local.box(0,.034,0,1.039,.073,1.033,0x655847)
  for(const k of [-1,1]){
   local.box(k*.531,.096,0,.104,.173,1.176,0xa9a39b)
   local.box(0,.088,k*.534,.957,.158,.104,0xb1aba2)
  }
 }
}
