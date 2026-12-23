// Shared details for the handful of revised, still pickable ordinary buildings.
// Dimensions in metres in each entrance frame. +Z faces the street.
import {Frame,TAU,PI,abs,sin,cos,H,min,max,round,tint,rand,quadUV} from './architecture.mjs'
export {Frame,TAU,PI,abs,sin,cos,H,min,max,round,tint,rand,quadUV}
export const iron=0x485056,jamb=0xd0cec5,plinth=0x888a87,ink=0x363b40,granite=0xa39b8c,silver=0xb0b6b4,sides=[-1,1]
export const faces=(f,w,d)=>{
 const r=[f.at(0,0,d/2),f.at(-w/2,0,0,PI/2),f.at(0,0,-d/2,PI),f.at(w/2,0,0,-PI/2)]
 r.forEach((q,k)=>q.width=k%2?d:w)
 return r
}
export function windows(f,x,lo,hi,z,w,cols,rows,c=0x748f9e,u=0,v=0){
 // A photocell grid with fading glass mullions, not a photographic texture.
 f.panel(x,(lo+hi)/2,z,w,hi-lo,c,15,quadUV(cols,rows,u,v))
}
// Use the glass material for a selected bay in a residential or mixed
// block. Keep its picking ID and seed, then return to the masonry finish.
export function curtain(f,...bay){
 const style=f.m.s
 f.m.s=(style&~15)|5
 windows(f,...bay)
 f.m.s=style
}
export function ordinary(f,x,lo,hi,z,w,n,j,c,base=1){
 f.panel(x,(lo+hi)*.5,z,w,hi-lo,c,0,quadUV(n,j,0,base))
}
export function fascia(f,x,z,y,w,h,c,lip=.23){
 f.box(x,y,z+lip/2,w,h,lip,c)
 f.box(x,y+h*.5+.055,z+lip*.5+.051,w+.115,.11,lip+.24,tint(c,1.141))
}
export function coping(f,w,d,y,depth=.61,c=0xb1ada5,rim=.18){
 for(let q of faces(f,w,d)){
  q.block(0,-rim*.5,q.width,rim,y-.017,y+depth,tint(c,.89),c)
  q.box(0,y+depth+.045,-rim*.5,q.width+.082,.096,rim+.114,c)
 }
}
export function vent(f,x,z,w,d,y,h=1.05,colour=0xb2b0a7){
 f.block(x,z,w,d,y-.076,y+h,colour,tint(colour,1.084))
 const n=max(1,round(w/1.72))
 for(let k=0;k<n;k++){
  const u=x+(k-(n-1)/2)*w/n
  f.pole(u,z,y+h+.002,y+h+.082,min(w/n,d)*.396,0x525b5c,9)
  f.pole(u,z,y+h+.084,y+h+.137,min(w/n,d)*.118,0x90938d,6)
 }
 for(let k of sides){
  f.panel(x,y+h*.53,z+k*(d*.5+.017),w*.919*k,h*.61,0x636967)
 }
}
export function pent(f,x,z,w,d,y,h=2.84,wall=0xc4c4bb,a=0){
 const q=f.at(x,y,z,a)
 q.block(0,0,w,d,-.107,h,wall)
 q.box(0,h+.1,0,w+.52,.241,d+.43,tint(wall,.886),0,1,true,tint(wall,.948))
 q.panel(-w*.21,h*.38,d*.5+.029,min(w*.24,1.27),min(h*.76,2.12),0x686964)
 q.panel(w*.213,h*.613,d*.5+.031,min(w*.31,1.95),.612,0x556169,5)
}
export function rails(f,x,z,lo,w,h=.87,span=.47,c=0x777777){
 const n=max(1,round(w/span))
 f.box(x,lo+h,z,w+.052,.057,.079,c)
 f.box(x,lo+.148,z,w,.039,.059,c)
 for(let j=0;j<=n;j++){
  const U=x+(j/n-.5)*w
  if(j%5===0||j===n)f.block(U,z,.082,.082,lo-.025,lo+h,c)
  else f.panel(U,lo+h*.526,z,.043,h*.903,c)
 }
}
export function sash(f,x,y,z,w,h,cols=3,c=0xc8c6bf,lite=0x657b83,opt={}){
 const a=f.at(x,y,z)
 const sill=opt.sill??.224
 a.panel(0,0,.01,w+.19,h+.18,opt.reveal??0x535350)
 // Recess and sill are geometry. The top rail casts a shadow on the sash.
 a.panel(.032,-.04,.037,w,h,lite,5)
 a.box(.01,-h/2-.064,sill/2,w+.232,.13,sill+.04,tint(c,.91))
 if(!opt.flat)a.box(.01,h/2+.04,sill*.26,w+.186,.092,sill*.652,c)
 for(let j=0;j<=cols;j++)a.panel((j/cols-.5)*w,0,.073,cols>4?.052:.068,h+.03,c)
 a.panel(0,h*.25,.078,w,.058,tint(c,.917))
 if(opt.shade)a.box(0,h*.5+.235,.276,w+.34,.097,.836,opt.shade)
}
export function ac(f,x,y,z,c=0xccc8bd){
 const q=f.at(x,y,z)
 q.box(0,0,.253,.97,.648,.488,c)
 q.box(0,-.367,.268,1.071,.093,.602,iron)
 q.panel(.296,0,.501,.182,.481,0x727876)
 q.beam([-.117,0,.493],[-.117,0,.525],.247,0x555d5d,9,1,.247,true)
 for(let i=-1;i<=1;i++)q.panel(-.116,.105*i,.54,.399,.023,c)
}
export function shops(f,left,right,n,h,pal,seed=5,wall=0xb8b2a3,depth=.06){
 const w=(right-left)/n
 for(let j=0;j<n;j++){
  const u=left+w*(j+.5),t=seed+19*j,r=rand(t+19)
  const s=f.at(u,0,depth),col=pal[(seed+j)%pal.length]
  const top=h-.88-r*.39,z=.148
  s.panel(0,top*.5,z-.109,w-.085,top,0x373d3e)
  const slots=max(2,round((w-.22)/1.15))
  for(let a=0;a<slots;a++){
   const X=(a-(slots-1)/2)*(w-.34)/slots,W=(w-.35)/slots
   s.panel(X,top*.505,z-.068,W-.036,top-.23,tint(0x607077,.678+.296*rand(t+a)),5)
   s.panel(X-W/2,top*.514,z-.017,.072,top-.126,tint(wall,.57))
   if(r>.4)s.panel(X,.902,z-.008,W,.064,tint(col,1.48))
  }
  s.block(-w/2,z,.224,.448,-.44,h-.148,tint(wall,.917))
  s.box(0,top-.278,z,w-.168,.104,.128,iron)
  s.box(0,.055,z+.083,w-.112,.179,.516,granite)
  s.box(0,top-.022,z+.22,w-.056,.108,.944,tint(col,.65))
  s.box(0,(top+h)/2,z+.088,w-.037,h-top,.396,col,0,rand(t+1)>.72?11:1)
  s.box(0,h+.012,z+.114,w-.032,.072,.507,tint(wall,.91))
 }
}
export function service({f,h,w,d,base,lv,opts,wall,roof}){
 f.block(0,0,w,d,base,h-.45,wall,roof)
 for(let q of faces(f,w,d)){
  ordinary(q,0,.05,h-.63,.025,q.width-.18,max(1,round(q.width/3.42)),lv,wall,opts.kind==='bank'?1:0)
  if(q.width>18)q.box(0,h-.566,.051,q.width+.29,.163,.317,tint(wall,1.021))
 }
 coping(f,w,d,h-.45,.41,wall)
 if(w>11&&d>7)pent(f,-w*.21,-d*.21,4.35,3.2,h-.45,2.33,tint(wall,.932))
}
export function drum(f,x,z,r,lo,hi,c,n=24,fl=1){
 f.pole(x,z,lo,hi,r,c,n,fl)
}
export function curves(f,cx,cz,r,start,end,n,fn){
 let p=0
 for(let j=0;j<n;j++){
  const a=start+(end-start)*(j+.5)/n
  const d=r*cos(.5*(end-start)/n),w=2*r*sin(.5*(end-start)/n)
  const q=f.at(cx+d*sin(a),0,cz+d*cos(a),-a)
  fn(q,w,j,p);p+=w
 }
}
