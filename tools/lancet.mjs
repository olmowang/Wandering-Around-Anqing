// East and north windows of the church. Recessed reveals built from two circular arcs.
// 'spring' and 'apex' use absolute heights in the supplied frame.
import {step,tint,PI,min,max,sqrt,abs,sin} from './architecture.mjs'
import {stroke} from './ornaments.mjs'
export function ribs(width,spring,apex,n=11){
 const half=width*.5,rise=apex-spring,C=(rise*rise-half*half)/(2*half),R=half+C
 const a=Math.asin(min(1,rise/R)),angle=C<0?PI-a:a
 const halfArc=step(n,i=>{
  const v=i*angle/n
  return [R*Math.cos(v)-C,spring+R*Math.sin(v)]
 })
 return [...halfArc,[0,apex],...halfArc.map(([x,y])=>[-x,y]).reverse()]
}
export function lancet(f,w,b,sp,h,z,c,flag=1,n=f.hi?11:5){
 const pts=[[w*.5,b],...ribs(w,sp,h,n),[-w*.5,b]]
 f.face(pts.map(([x,y])=>[x,y,z]),c,flag)
}
// A stepped band with an actual soffit, extending to the spring only, or all the way down.
export function pointed(f,w,b,sp,h,z,t,d,c,ed=tint(c,.74),extra=t,n=f.hi?12:5){
 const arc=(w,H)=>[...(b<sp?[[w*.5,b]]:[]),...ribs(w,sp,H,n),...(b<sp?[[-w*.5,b]]:[])]
 const a=arc(w,h),k=arc(w+2*t,h+extra)
 for(let i=1;i<a.length;i++){
  const u=a[i-1],v=a[i],p=k[i-1],q=k[i]
  f.face([[...u,z+d],[...p,z+d],[...q,z+d],[...v,z+d]],c)
  if(d>.001){
   f.face([[...u,z],[...u,z+d],[...v,z+d],[...v,z]],ed)
   f.face([[...q,z],[...q,z+d],[...p,z+d],[...p,z]],tint(c,.934))
  }
 }
}
export function glass(f,w,base,sp,h,major=false){
 const r=w*.5,c=major?0x622427:0x752326,edge=major?.087:.074
 const trim=0xa39b8e,lead=0x534144
 f.set(7,46)
 lancet(f,w+.13,base-.044,sp,h+.105,.019,0x332c2d)
 if(!f.med){
  lancet(f,w*.956,base,sp,h,.031,0x773532)
  return
 }
 lancet(f,w,base,sp,h,.052,major?0x463a38:0x48413b,5)
 f.set()
 pointed(f,w-2*edge,base,sp,h-edge*1.36,.036,edge,.107,c,0x461d1a,edge*1.36)
 f.box(0,base+.5*edge,.11,w,edge,.093,c)
 f.box(0,sp,.13,w,edge*1.21,.113,c)
 f.box(0,base+.496*(h-base),.134,edge*1.051,h-base-.024,.123,c)
 for(let s of [-1,1]){
  const x=w*(major?.248:.183)*s
  const C=((h-sp)**2-r*r)/(2*r),R=C+r,Y=sp+sqrt(R*R-(C+abs(x))**2)
  f.box(x,.5*(base+Y),.119,edge*.785,Y-base-.046,.087,c)
  if(major)f.box(s*.388*w,.5*(base+sp),.111,.061,sp-base,.086,c)
 }
 f.box(0,base-.075,.147,w+.368,.135,.408,0xcfc8bc)
 if(f.hi){
  f.box(0,base-.164,.103,w+.16,.066,.267,trim)
  f.box(0,base-.007,.19,w+.254,.023,.251,0xe3dac9)
  const curve=[[-r,base],[r,base],...ribs(w,sp,h,19)]
  // Two diagonals, clipped against the actual ogive, with no decal or oversized fan.
  for(let s of [-1,1]){
   const slope=s*1.732,step=major?.439:.476
   for(let b=base-r*1.74+.026;b<h+r*1.74;b+=step){
    const pts=[]
    let p=curve.at(-1)
    for(const q of curve){
     let u=p[1]-slope*p[0]-b,v=q[1]-slope*q[0]-b
     if((u>0)!=(v>0)){
      const x=p[0]+u/(u-v)*(q[0]-p[0])
      pts.push([x,b+slope*x,.085+.009*s])
     }
     p=q
    }
    if(pts.length===2&&abs(pts[0][0]-pts[1][0])>.013){
     f.beam(pts[0],pts[1],major?.019:.018,0x6d2926,4,1,major?.019:.018)
    }
   }
  }
  for(let u of [-1,1])f.box(u*.056,base+(sp-base)*.612,.197,.032,.194,.042,lead)
 }
 if(!major){
  pointed(f,w+.041,base-.019,sp,h+.046,.001,.069,.086,0x807c72,0x453d36,.108)
  const a=ribs(w+.092,sp,h+.084,f.hi?18:6),b=ribs(w+.449,sp,h+.319,f.hi?18:6)
  for(let i=1;i<a.length;i++){
   const clr=tint(0x77726c,.961+.124*sin(i*31.644))
   f.face([[...a[i-1],.1],[...a[i],.1],[...b[i],.1],[...b[i-1],.1]],clr)
   if(f.hi){
    f.beam([...a[i],.101],[...b[i],.101],.006,0xb4b1a6,4)
    f.beam([...b[i-1],.097],[...b[i],.097],.012,0xa9a69b,4)
   }
  }
  return
 }
 pointed(f,w+.011,base,sp,h+.019,.002,.133,.221,0x998e84,0x4e4540,.153)
 pointed(f,w+.264,sp,sp,h+.168,.003,.112,.288,0x776b60,0x463d35,.169)
 pointed(f,w+.473,sp-.105,sp,h+.332,.004,.079,.382,0x574e45,0x37302d,.114)
 pointed(f,w+.627,sp-.075,sp,h+.444,.003,.086,.404,0x948574,0x5c5046,.135)
 if(f.hi){
  let a=ribs(w+.298,sp,h+.21,22),k=ribs(w+.771,sp,h+.562,22)
  for(let i=1;i<a.length-1;i++)f.beam([...a[i],.279],[...k[i],.406],.01,0x5a5149,4)
  for(let s of [-1,1]){
   f.box(s*(r+.241),sp-.116,.211,.473,.113,.465,0x584c44)
   f.box(s*(r+.233),sp-.204,.164,.261,.127,.353,0x837666)
  }
 }
}
export function belfry(f){
 // Slightly flared head, paired openings, three tracery ribs and inclined louvres.
 let b=13.176,sp=17.056,h=18.538,w=2.137
 f.set()
 lancet(f,w,b,sp,h,.026,0x363335)
 if(f.med){
  pointed(f,w+.045,b,sp,h+.027,.003,.182,.207,0xc3bbaf,0x746d61,.223)
  pointed(f,w+.396,sp-.071,sp,h+.249,.004,.12,.276,0x999389,0x746d61,.166)
  f.box(0,b-.068,.133,w+.574,.164,.367,0xe6e0d5)
  f.box(0,(b+sp)*.5,.164,.182,sp-b+.047,.214,0xd7cfc4)
  for(let s of [-1,1]){
   let p=f.at(s*.554,0,0)
   pointed(p,.917,sp-.047,sp,17.982,.031,.103,.191,0xc9c2b7,0x827969,.138)
   if(f.hi){
    for(let j=0;j<9;j++){
     let y=b+.224+j*.422
     p.bar([0,y-.113,.225],[0,y+.095,.041],.916,.102,0xbab3a8)
     p.box(0,y-.129,.218,.908,.029,.037,0xe0d9c8)
    }
   }else{
    for(let j=0;j<8;j++)p.box(0,b+.27+j*.467,.097,.901,.142,.115,0xa49f95)
   }
  }
  if(f.hi)for(let s of [-1,1])stroke(f,[[0,17.12,.196],[s*.154,17.62,.196],[s*.317,17.981,.196],[s*.546,18.202,.196]],0xe0dace,.072)
 }
}
