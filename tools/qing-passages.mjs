// Visible paving between the rows, not new roads in the geographic archive.
// Local axes start at the north mouth. The first cross passage stops at a
// rear court and the middle one ends on the existing Qianpailou junction.
import {Frame,H,rand,tint} from './architecture.mjs'
export function qingPassages(m){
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
