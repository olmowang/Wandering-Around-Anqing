// Renmin Road 563: source-aligned podium and approximate upper hotel massing.
import {faces,windows,curves} from './street-walls.mjs'
const {cos,sin,PI,min,max}=Math
const glass=0x728386,stone=0xc6bfaf,pier=0x9d998e,steel=0x474e53
function inside(r,x,z){
 let v=false
 for(let j=0,k=r.length-1;j<r.length;k=j++){
  const [a,b]=r[k],[c,d]=r[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)v=!v
 }
 return v
}
export function hotel563({f,rings,base,h,wall,roof,opts}){
 const ring=rings[0],podium=opts.podium
 f.m.prism(rings,f.y+base,f.y+podium,wall,roof)
 const [a,b]=opts.streetEdge
 if(!ring[a]||!ring[b]||![1,ring.length-1].includes(Math.abs(a-b)))throw Error('hotel563 needs a boundary edge')
 const q=f.edge(f.inv(...ring[a]),f.inv(...ring[b])), span=q.width
 for(const [j,lo,hi] of [[0,.04,.26],[1,.30,.49],[2,.52,.70],[3,.73,.91]]){
  const y=podium*hi
  q.box(0,y,.08,span,.13,.23,j===0?steel:pier)
  for(const [x,s,c] of [[-.365,.22,0x656d70],[-.055,.355,0x797978],[.31,.25,0x56626a]])windows(q,x*span,max(base,podium*lo),podium*hi-.13,.045,s*span,max(2,Math.round(s*span/1.8)),j===0?2:1,c)
 }
 for(const x of [-.49,-.215,.138,.46])q.box(x*span,podium*.45,.119,.15,podium*.87,.16,pier)
 const [u,v,w,d]=opts.tower
 if(![u,v,w,d,h,podium].every(Number.isFinite)||min(w,d)<=3||h<=podium+8)throw Error('hotel563 needs estimated tower dimensions')
 const W=w/2,D=d/2,R=min(w*.17,d*.28),s=opts.roundSide===-1?-1:1
 const X=s*(W-R),Z=D-R,t=f.at(u,0,v)
 const arc=Array.from({length:9},(_,i)=>[X+s*R*sin(i*PI/16),Z+R*cos(i*PI/16)])
 const outline=[[-s*W,D],...arc,[s*W,-D],[-s*W,-D]]
 if(!outline.every(([x,z])=>inside(ring,...t.xz(x,z))))throw Error('hotel563 tower outside surveyed podium')
 const rise=h-podium,row=rise/8
 t.prism(outline,podium-.02,h-.12,stone,roof)
 t.prism(outline,h-.12,h,stone,roof)
 const [front,left,back,right]=faces(t,w,d),side=s===1?right:left
 for(let j=0;j<8;j++){
  const Y=podium+(j+.10)*row,H=Y+row*.64
  // Alternating openings and inset blank bays in the light facade grid.
  const step=(w-R-.45)/6
  for(let k=0;k<6;k++){
   const x=-s*R*.5+(k-2.5)*step
   front.block(x,.046,step*.69,.10,Y,H,k%2===0?0x68777d:0xa6a091)
   if(k%2===0)front.box(x,Y-.02,.12,step*.72,.1,.14,pier)
  }
  windows(side,s*R*.5,Y,H,.031,d-R-.26,3,1,0x68777d)
  windows(back,0,Y,H,.024,w-.34,5,1,0x5f686c)
  curves(t,X,Z,R,s===1?0:-PI/2,s===1?PI/2:0,9,(p,g)=>{
   p.panel(0,(Y+H)/2,.043,g,H-Y,glass,15)
   p.box(0,H+.10,.035,g+.017,.16,.12,stone)
  })
 }
}
