// River-port buildings and Western-influenced shopfronts. Positions and sizes in local metres.
// Everything faces +Z. Profiles are also useful for bleached masonry, timber and painted sash.
import {cos,sin,PI,tint,arch,mix,step,hypot,clamp,quadUV} from './architecture.mjs'
const {max,min,ceil}=Math
export function fanlight(f,x,y,z,w,r,c=0x61788c,stucco=0xcbbdab,joinery=0xe1dac8,n=5,sill=.073){
 const h=2*r
 arch(f,x,y-.01,z,w,r+.012,c,stucco,.092,5,r,.085)
 if(!f.med)return
 f.box(x,y,z+.053,w+.155,sill,.09,joinery)
 if(f.hi)for(let i=1;i<n;i++){
  const a=PI*i/n
  f.beam([x,y,z+.034],[x+w*.5*cos(a),y+r*sin(a),z+.037],.0185,joinery,4)
 }
}
export function sash(f,x,y,z,w,h,opts={}){
 const {rise=0,frame=0xe6dcc6,wood=0xd8d8c8,glass=0x6e889a,divs=2,rows=1,grille=false,sill=.076,recess=.081,rail=.043,head=false,cap=false,trim=.112}=opts
 const l=f.at(x,y,z),H=h-rise
 const n=rise?(f.hi?12:7):0
 if(rise)arch(l,0,-h/2,0,w,h,glass,frame,trim,5,rise,recess,n)
 else{
  l.panel(0,0,0,w+.027,h+.019,glass,5)
  for(let k of [-1,1]){
   l.box(k*(w/2+trim*.5),0,recess/2,trim,h+trim,recess,frame)
   l.box(0,k*(h+trim)/2,recess*.5,w+trim,trim,recess,frame)
  }
 }
 if(!f.med)return
 l.box(0,-h*.5-.019,recess-.009,w+trim*2+.056,sill,recess+.127,frame)
 const off=-rise*.5
 if(rise)l.box(0,h/2-rise,.042,w+.046,rail+.014,.069,wood)
 for(let j=1;j<divs;j++)l.box(w*(j/divs-.5),off,.034,rail,H,.064,wood)
 if(f.hi){
  for(let k of [-1,1]){
   l.box(k*(w*.5-.019),off,.021,rail,H,.068,wood)
   l.box(0,off+k*(H*.5-.018),.026,w,rail,.061,wood)
  }
  for(let j=1;j<rows;j++)l.box(0,-h*.5+H*(j/rows),.035,w,.031,.061,wood)
  if(head)l.box(0,-h*.5+H*.736,.038,w,.073,.063,wood)
  if(rise&&cap)for(let j=1;j<6;j++){
   const a=PI*j/6,base=h*.5-rise
   l.beam([0,base,.028],[cos(a)*w*.5,base+sin(a)*rise,.028],.018,wood,4)
  }
  if(grille){
   let count=ceil(w/.115),iron=0x9e9d91
   for(let j=1;j<count;j++)l.box((j/count-.5)*w,off,.115,.018,H,.018,iron)
   for(let j=0;j<=3;j++)l.box(0,-h*.5+H*(.05+.3*j),.115,w,.024,.023,iron)
  }
 }
}
export function segmental(f,width,depth,lo,hi,top,c,shade,band,t=.17,n=f.hi?18:8,flag=1){
 // Clear underpass: arched soffit with two visible reveals and a stone lintel.
 for(let j=0;j<n;j++){
  const P=(u,d,a=0)=>[width*(u-.5),lo+(hi-lo)*4*u*(1-u)+a,d]
  const a=j/n,b=(j+1)/n,W=depth/2
  f.face([P(a,W),P(a,-W),P(b,-W),P(b,W)],shade)
  for(let s of [-1,1]){
   const v=W*s
   const pts=[P(a,v),P(b,v),[width*(b-.5),top,v],[width*(a-.5),top,v]]
   f.face(s<0?pts.reverse():pts,c,flag)
   if(band){
    const z=v+s*.054
    f.face([P(a,z),P(b,z),P(b,z,t),P(a,z,t)],band)
    f.face([P(a,v),P(b,v),P(b,z),P(a,z)],tint(band,.83))
    f.face([P(a,v,t),P(b,v,t),P(b,z,t),P(a,z,t)],band)
   }
  }
 }
}
export function pitch(f,w,d,h,c,side=0,axis=false,hips=0,cap=0){
 // A short ridge, or a true pitched gable. The tiles follow the slope in metres.
 const g=axis?f.at(0,0,0,PI/2):f
 const l=axis?d:w,s=axis?w:d,W=l*.5,D=s*.5,R=max(.02,W-hips)
 const left=[-R,h,0],right=[R,h,0]
 for(let k of [-1,1]){
  const bottom=[[-W,0,D*k],[W,0,D*k]]
  const uv=[[0,0],[l,0],[l-W+R,hypot(D,h)],[W-R,hypot(D,h)]]
  const pts=[...bottom,right,left]
  g.face(k>0?pts:pts.reverse(),c,3,k>0?uv:uv.reverse())
  const p=[[-W*k,0,D],[-W*k,0,-D],[-R*k,h,0]]
  if(hips)g.face(p,c,3,[[0,0],[s,0],[D,hypot(h,hips)]])
  else if(side)g.face(p,side,10)
  if(g.med){
   g.box(0,-.056,D*k,l+.043,.143,.152,tint(c,.76))
   for(let j of [-1,1])g.beam([W*k,0,D*j],[R*k,h,0],.083,cap||tint(c,1.03),6)
  }
 }
 g.beam(left,right,.107,cap||tint(c,1.065),6)
}
export function bollard(f,x,z,r=.347,c=0xb0aa9b){
 const p=step(9,i=>{const a=PI*i/8;return [r*.95-r*cos(a)*.955,r*sin(a)+.011]})
 f.lathe(x,z,p,c,f.hi?13:8,1)
 f.pole(x,z,-.05,.102,r*.53,tint(c,.84))
}
