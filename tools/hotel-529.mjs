// 人民路529号；保留原有测绘轮廓，裙房外观和塔楼比例是实拍后估算。
import {faces,windows,fascia,coping} from './street-walls.mjs'
import {arch} from './architecture.mjs'
const pearl=0xdcd3c1,trim=0xe7dfce,glass=0x59716f,dark=0x45484a
function inside(r,x,z){
 let v=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [a,b]=r[j],[c,d]=r[i]
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))v=!v
 }
 return v
}
export function hotel529({f,rings,base,h,opts}){
 const [x,z,w,d]=opts.tower,P=opts.podium,r=rings[0],t=f.at(x,0,z)
 const fits=(frame,W,D)=>[-1,1].every(a=>[-1,1].every(b=>inside(r,...frame.xz(a*W/2,b*D/2))))
 if(r.length!==17||P<10||h<P+21||!fits(t,w,d))throw Error('hotel529: check surveyed footprint and tower')
 f.m.prism(rings,f.y+base,f.y+P-.22,pearl,dark)
 f.m.prism(rings,f.y+P-.22,f.y+P,trim,dark)
 for(const i of [1,3,4,7,9,10]){
  const q=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length])), W=q.width,N=Math.max(1,Math.round(W/4.3)),s=W/N
  if(W<1.8)continue
  fascia(q,0,.015,P-.39,W,.24,trim,.35)
  for(let k=0;k<N;k++){
   const X=(k+.5-N/2)*s
   arch(q,X,base+.25,.061,s*.80,4.5,glass,trim,.15,1,Math.min(1.14,s*.3))
   for(const Y of [5.7,8.92])windows(q,X,Y,Y+1.77,.046,s*.66,3,1,glass)
   q.box(X-s*.495,6.12,.117,.25,11.5,.32,trim)
  }
 }
 // Projecting metal screen sits on the street-facing side of the low podium.
 const c=t.at(-6,0,12)
 if(!fits(c,26,4.8))throw Error('hotel529: podium screen outside original footprint')
 c.block(0,0,26,4.8,P,P+2.9,0xc5c7c3,dark)
 const face=faces(c,26,4.8)[0]
 for(let i=0;i<42;i++)face.box((i-20.5)*.60,P+1.45,.035,.048,2.73,.073,0xd8d7cf)
 const wing=(X,Z,W,D,Y,main)=>{
  const a=t.at(X,0,Z),rows=main?7:6,archH=main?3:2.14,top=Y-1.10,start=P+.72,step=(top-archH-start)/rows
  a.block(0,0,W,D,P-.05,Y,pearl,dark)
  for(const [i,q] of faces(a,W,D).entries()){
   const n=i%2?Math.max(2,Math.round(D/4.8)):main?4:2,wq=q.width/n
   fascia(q,0,-.08,Y-.37,q.width,.25,trim,.43)
   for(let k=0;k<n;k++){
    const xx=(k+.5-n/2)*wq
    for(let j=0;j<rows;j++){
     const b=start+(j+.16)*step
     windows(q,xx,b,b+step*.67,.055,wq*.64,main&&i%2===0?3:2,1,glass)
    }
    arch(q,xx,top-archH,.061,wq*.64,archH,glass,trim,.13,1,Math.min(1.12,wq*.3))
    q.box(xx+wq*.49,(start+top)/2,.13,main?.32:.23,top-start,.29,trim)
   }
  }
  coping(a,W,D,Y-.16,.16,trim)
 }
 const hh=h-1.95
 wing(-w*.36,-d*.095,w*.28,d*.73,hh-3.7,false)
 wing(w*.36,-d*.075,w*.28,d*.78,hh-2.6,false)
 wing(0,0,w*.44,d*.96,hh,true)
 t.block(0,-d*.09,w*.31,d*.56,hh,h,0xd6d0c1,dark)
}
