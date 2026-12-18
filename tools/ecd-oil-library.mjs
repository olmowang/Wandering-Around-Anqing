// Verified present-day exterior only. World X/Z calibration lives on the stable route.
import {TAU,cos,sin,tint,rand} from './architecture.mjs'
const trim=0x7b8281, frame=0x49565b, seal=0x353d3f, glass=0x587481
const point=(x,z,r,a,y)=>[x+r*sin(a),y,z+r*cos(a)]
function deck(f,x0,z0,x1,z1,y0,y1,c,top=c){
 if(x1-x0>.023&&z1-z0>.023)f.m.box((x0+x1)/2,f.y+(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,c,0,1,false,top)
}
function localEdge(f,x,z,X,Z){
 return f.edge(f.inv(x,z),f.inv(X,Z))
}
function glazing(q,y0,y1,n,seed){
 const w=q.width,s=w/n,h=y1-y0
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*s,k=rand(seed+i*3.47)
  q.panel(x,y0+h*.50,.043,s-.132,h-.09,tint(glass,.82+k*.28))
  q.panel(x,y0+h*.393,.079,s-.16,h*.155,tint(frame,.78+k*.21))
  q.box(x-s*.5+.033,y0+h*.5,.102,.07,h,.047,tint(frame,.91+.12*k))
 }
 q.block(0,.102,w,.11,y0+h*.37,y0+h*.37+.092,frame)
 q.block(0,.102,w,.11,y0+h*.83,y0+h*.83+.065,frame)
 q.block(0,.065,w,.16,y0-.14,y0+.023,seal)
 q.block(0,.065,w,.16,y1-.005,y1+.158,trim)
}
function connector(f,[x,z,X,Z],[cx,cz,cX,cZ],base){
 // Roof strips around the evidenced open court.
 const roof=11.90
 const parts=[[x,z,X,cz],[x,cz,cx,cZ],[cX,cz,X,cZ],[x,cZ,X,Z]]
 for(const [a,b,c,d] of parts){
  deck(f,a+.22,b+.26,c-.22,d-.26,base,3.75,0xbdb8a8)
  deck(f,a,b,c,d,3.78,11.62,0x617683)
  deck(f,a,b,c,d,11.62,roof,0x838779,0x8d9183)
 }
 const outline=[[x,z],[x,Z],[X,Z],[X,z]]
 for(let i=0;i<4;i++){
   const q=localEdge(f,...outline[i],...outline[(i+1)%4])
   glazing(q,4.16,11.62,Math.max(4,Math.round(q.width/2.12)),131+i*31)
   q.block(0,.14,q.width,.35,3.74,4.15,0x596266)
 }
 const hole=[[cx,cz],[cX,cz],[cX,cZ],[cx,cZ]]
 for(let i=0;i<4;i++){
  const q=localEdge(f,...hole[i],...hole[(i+1)%4])
  glazing(q,4.3,11.58,Math.max(4,Math.round(q.width/2.36)),53+i*7)
 }
 // Low roof screens and equipment zone visible at northern end, no invented signage.
 deck(f,x+1.4,z+2,X-2.0,z+6.4,roof,roof+.58,0xa3a391,0xacaaa0)
 deck(f,x+9.7,z+13,x+22.7,z+26,roof,roof+.38,0x9c9c8d,0x696d61)
 deck(f,x+1.5,Z-20.4,x+10.5,Z-6.0,roof,roof+.31,0x8a927c,0x78836f)
}
function tank(f,i,[x,z,r,h,mode],base){
 const m=f.m, wall= i===0 ?0xb7b5a8:i===3?0xc3b8a9:0xcac0ac
 const top=h-0.24, glassLo=i===0?6.45:5.12, glassHi=i===0?10.15:8.93
 const n=i===0?96:80
 const rounded=Array.from({length:n},(_,j)=>[x+r*sin(TAU*j/n),z+r*cos(TAU*j/n)])
 const f0=f.y
 const band=(a,b,i0,i1,r1,c)=>m.quad(point(x,z,r1,a,f0+i0),point(x,z,r1,b,f0+i0),point(x,z,r1,b,f0+i1),point(x,z,r1,a,f0+i1),c)
 for(let j=0;j<n;j++){
  const a=TAU*j/n,b=TAU*(j+1)/n,k=rand(i*191+j*3.93),plate=tint(wall,.91+.115*k)
  band(a,b,base,.33,r+.014,tint(wall,.85))
  band(a,b,.33,glassLo-.20,r,plate)
  // East quadrant backing meets the adjacent glazed connector, not an opening.
  const tangent=(a+b)/2, showing=(i<=2 ? sin(tangent)<.25 : cos(tangent)>-.15)
  band(a,b,glassLo-.20,glassHi+.14,r-.044,showing?tint(glass,.72+.23*k):plate)
  band(a,b,glassHi+.14,top,r,plate)
  if(showing){
   band(a,b,glassLo-.18,glassLo-.065,r+.030,seal)
   band(a,b,glassHi+.035,glassHi+.14,r+.030,frame)
   if(j%2===0)band(a,a+.008,glassLo-.055,glassHi+.02,r+.032,frame)
  }
  band(a,b,top-.065,top+.255,r+.039,tint(wall,.78))
  // The shallow seam relief and corrugation are physical silhouettes, not image textures.
  for(let k=0;k<2;k++){
   const t=a+(b-a)*(.21+k*.47), e=t+.004
   band(t,e,.37,glassLo-.22,r+.036,tint(plate,.86))
   band(t,e,glassHi+.17,top-.072,r+.037,tint(plate,.88))
  }
 }
 const roofCol=i===0?0xbeb5a0:0xbbbbb5, rise=mode==='rect'?1.5:1.29
 for(let j=0;j<n;j++){
  const a=TAU*j/n,b=TAU*(j+1)/n, inner=r*(mode==='rect'?.21:.44)
  const col=tint(roofCol,.94+.11*rand(901+j*2.3+i*19))
  m.quad(point(x,z,r,a,f0+top+.12),point(x,z,r,b,f0+top+.12),point(x,z,inner,b,f0+top+rise),point(x,z,inner,a,f0+top+rise),col,3)
 }
 const h2=top+rise
 if(mode==='rect'){
  m.pole(x,z,f0+top+.1,f0+h2,r*.21,roofCol,40,1,r*.21,true)
  const w=13.6,d=7.8
  deck(f,x-w/2-.18,z-d/2-.18,x+w/2+.18,z+d/2+.18,h2-.55,h2+.045,0x70777a)
  deck(f,x-w/2,z-d/2,x+w/2,z+d/2,h2+.055,h2+.142,0x5b7282)
  for(let j=1;j<7;j++)deck(f,x-w/2+j*w/7-.047,z-d/2,x-w/2+j*w/7+.047,z+d/2,h2+.152,h2+.215,trim)
  for(let j=1;j<4;j++)deck(f,x-w/2,z-d/2+j*d/4-.047,x+w/2,z-d/2+j*d/4+.047,h2-.18,h2-.1,trim)
 }else{
  const mid=r*.441
  m.pole(x,z,f0+top+.18,f0+h2,mid,roofCol,56,1,mid,true)
  if(mode==='round'){
   m.pole(x,z,f0+h2-.03,f0+h2+.18,mid*.96,trim,48,1,mid*.96,true)
   m.pole(x,z,f0+h2+.18,f0+h2+.28,mid*.91,0x627c8d,48,1,mid*.83,true)
   for(let j=0;j<16;j++){
    const a=TAU*j/16
    m.bar([x,f0+h2+.37,z],point(x,z,mid*.855,a,f0+h2+.337),.075,.082,0x929c9d)
   }
  }
 }
 // Evidence uses building exterior only; lower tank base stays inside the corrected footprint.
 m.prism([rounded],f0+base,f0+.30,tint(wall,.86),wall)
}
export function ecdOilLibrary({f,base,opts}){
 connector(f,opts.connector,opts.court,base)
 opts.tanks.forEach((t,i)=>tank(f,i,t,base))
}
