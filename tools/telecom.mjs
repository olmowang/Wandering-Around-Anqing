// The exchange is seen end-on while walking east. A separate rooftop
// structure behind it is lower and of a different profile. Measurements
// are approximate, fitted to two calibrated aerial views and the apparent
// wall/return ratio in the view across Jianshe Road.
import {H,PI,abs,min,max,round,cos,sin,rand,tint,jamb,plinth,ink,granite,silver,iron,sides,faces,ordinary,windows,fascia,coping,vent,pent,rails,sash,ac,shops,curves} from './street-walls.mjs'
const pearl=0xddd6c5,seam=0xa29f96,blue=0x55718c,glaze=0x6a8191,warm=0xcdbb94,steel=0x675e59,dark=0x35434d
function band(f,y,r,depth,col,n=24){
 f.pole(0,0,y-depth*.5,y+depth*.5,r,col,n,1,r,true)
}
function communicationSphere(f){
 const y=61.238,r=7.187,pearl=0xddd9cc
 f.pole(0,0,51.49,57.14,4.363,0xc2b493,18,1,4.621)
 // The openwork equator is an actual alternating triangular web. The
 // southern photograph shows a slightly darker, recessed inner band.
 let point=(i,t,R=r)=>[sin(i*PI/10)*R*cos(t),y+r*sin(t),cos(i*PI/10)*R*cos(t)]
 for(let k of sides){
  const start=k>0?.227:.193,end=k>0?1.475:.963
  for(let j=0;j<6;j++){
   const t=k*(start+(end-start)*j/6),b=k*(start+(end-start)*(j+1)/6)
   for(let i=0;i<20;i++){
    const p=[point(i,t),point(i+1,t),point(i+1,b),point(i,b)]
    f.face(k===1?p:p.reverse(),tint(k===1?pearl:0xc8bfae,.952+.051*rand(i*754+21)),1)
    if(k===1||!(i%2))f.bar(point(i,t,r+.009),point(i,b,r+.009),.053,.037,seam)
   }
  }
 }
 f.pole(0,0,y-1.63,y+1.81,r*.911,0x555e63,20,5)
 for(let i=0;i<20;i++){
  const a=point(i,-.194),b=point(i+.5,.23),u=point(i+1,-.194)
  f.beam(a,b,.115,pearl,6)
  f.beam(b,u,.115,pearl,6)
  f.beam(a,u,.126,pearl,6)
  f.beam(b,point(i+1.5,.23),.112,pearl,6)
 }
 for(let t of [-.194,.227])band(f,y+r*sin(t),r*cos(t)+.007,.234,0xd8d4c7,24)
 f.pole(0,0,67.97,68.619,1.082,0xb8b8ad,16,1,.72)
 f.pole(0,0,68.35,79.631,.247,steel,8,1,.053)
 for(let [h,v] of [[70.647,1.514],[74.36,1.129]]){
  band(f,h,v,.318,steel,12)
  band(f,h-.172,v+.031,.069,0xabb1b0,12)
  for(let i=0;i<6;i++){
   const b=i*PI/3
   f.beam([0,h-1.663,0],[sin(b)*v*.843,h-.081,cos(b)*v*.843],.051,steel,5)
  }
 }
 f.pole(0,0,79.631,79.88,.113,0xdc4336,7,11)
}
function sign(q,x,y,z,w=5.984,vert=false){
 if(vert){
  q.text('中国电信',x,y-4.611,z,1.172,6.375,0xe6e5db,0,{vertical:true,modern:true,edge:true,neon:true})
 }else q.text('中国电信',x+w*.569,y,z,w,1.22,0xe6e5dc,0,{modern:true,edge:true,neon:true})
 for(let j=0;j<14;j++){
  const t=j/14*PI*1.7+.23,b=t+PI*1.7/14
  q.bar([x+.69*sin(t),y+.524*cos(t),z],[x+.69*sin(b),y+.524*cos(b),z],.147,.149,pearl,11)
 }
 q.box(x,y+.094,z,.202,1.76,.138,pearl,0,11)
}
export function exchange({f,w,d,base,h,roof}){
 const [a,b,c,e]=faces(f,w,d),top=h-.465
 f.block(0,0,w,d,base,top,glaze,roof)
 // Distant panes go through the same derivative-aware glass shader.
 const size=w-3.696,px=-1.848
 for(let t of [a,c]){
  const X=t===a?px:-px
  windows(t,X,1.07,top-.218,.046,size,29,44,t===a?0x6c839b:0x708190)
  t.block((t===a?1:-1)*(w/2-1.827),.062,3.659,.307,.065,top+.63,warm)
  t.box(X,top-.118,.048,size+.085,.28,.361,dark)
  const k=t===a?1:-1
  t.block(-(w/2-4.281)*k,.081,.723,.163,.381,top,0x405363)
  t.block(-(w/2-4.281)*k,.192,.181,.146,.482,top,silver)
  for(let j=0;j<11;j++){
   for(let i=0;i<7;i++){
    const U=X+(-10+i*3.053)*size/29,Y=top-3.753-j*3.683
    if(rand(j*487+i*61+3)>.423||Y<14)continue
    t.panel(U,Y,.083,1.321,.601,0x3f505d)
    t.bar([U-.672,Y+.26,.214],[U+.672,Y+.26,.214],.063,.32,0x4b606c)
   }
  }
 }
 windows(b,0,.55,top,.053,d-.028,11,45,0x8ba1af)
 // Two vertical strips of dark ventilation windows on the east return.
 for(let j=0;j<13;j++)for(let s of [-1,1]){
  let x=(s===1?2.288:.779*-1)*d/10.337,y=top-3.833-3.676*j+(s===1&&j%3===0?.027:0)
  b.panel(x,y,.09,1.83,.651,0x344651)
  b.box(x,y+.346,.169,1.974,.089,.341,0x506572)
 }
 b.box(0,top-.055,.083,d+.076,.293,.294,iron)
 e.block(0,.119,d,.334,.049,h+1.155,warm)
 for(let u of [-1,1]){
  e.block(u*4.636,.199,.746,.421,.03,h+.063,pearl)
  e.block(u*3.036,.351,.381,.442,.01,h+.093,0xbba677)
  e.block(u*2.636,.296,.285,.246,.312,h+1.511,0xe8d6ac)
 }
 windows(e,0,.61,h+1.864,.444,5.1,4,49,0x385976)
 e.box(0,28.7,.538,.184,56.207,.094,silver)
 sign(a,-18.773,top-1.484,.31,6.29);sign(b,-5.828,top-1.647,.333,4.3,true)
 coping(f,w+.027,d+.064,top,.443,silver)
 for(let [x,z,k] of [[-15,3,4],[-7,-3.26,3],[1.441,-3.477,1]])vent(f,x,z,4.9,k+.692,top,1.573,0xb3b9b6)
 pent(f,-2.662,3.492,6.527,5.21,top,2.623,0xb7afa0)
 communicationSphere(f.at(w/2-4.663,3.949,3.07))
 for(let i=0;i<6;i++){
  const x=-w/2+.872+i*2.247
  f.pole(x,-d/2+.57,top,h+.9+rand(i+114)*1.87,.072,iron,6)
 }
}
// The exchange itself is seen above a separate, shallower shopfront.
// Doors, display cabinets and the stone threshold are schematic.
function hallBays(u){
 for(let j=0;j<9;j++){
  const x=-19+j*4.703,y=u.hill(x,.652)+.179
  const a=u.at(x,y,0),H=2.887-y
  if(H<1.667)continue
  a.block(0,.257,.281,.464,-.194,H+.234,0x9a9b95)
  a.box(0,.337,.244,.385,.728,.596,0x6e7170)
  a.box(0,H-.056,.316,.417,.134,.627,silver)
  a.box(0,H-.319,.407,.147,.31,.176,0xe6dfca,0,7)
  if(j===8)continue
  const q=a.at(2.354,0,.164),W=4.384
  q.box(0,.054,.21,W+.055,.168,.659,0x93938c)
  q.box(0,H-.101,.207,W+.161,.235,.315,dark)
  q.box(0,H-.151,.477,W-.294,.047,.063,0xe6e3d3,0,7)
  const entry=j===2||j===3||j===7
  if(entry){
   q.box(0,H-.185,.716,W+.147,.167,1.621,0x7e817f)
   q.box(0,H-.219,1.527,W+.085,.196,.101,0x2e5374)
   q.box(0,H-.283,1.183,W-.673,.067,.116,0xffe2ae,0,7)
   q.box(0,.065,.94,W+.127,.163,1.271,granite)
   q.box(0,.089,1.663,W+.08,.105,.043,0xadaea1)
  }
  for(let k=0;k<4;k++){
   const x=W*(k-1.5)/4
   q.panel(x,H*.491,.13,W/4-.066,H*.894,k===0||k===3?0x445663:0x395268,5)
   q.box(x-W/8,H*.5,.183,.056,H-.137,.047,0x9e9d98)
   if(entry){
    q.box(x,1.018,.205,W/4,.101,.035,0x306a9e)
    q.box(x,1.042,.227,.481,.028,.022,pearl)
   }
  }
  if(entry){
   for(const v of [-1,1]){
    q.box(v*.113,1.248,.342,.053,.733,.054,pearl)
    for(const y of [.916,1.589])q.box(v*.113,y,.281,.061,.053,.174,silver)
   }
  }else{
   q.box(0,.449,.282,W-.325,.517,.226,0x556571)
   for(let k=0;k<3;k++){
    const x=1.357*(k-1)
    q.box(x,.894,.303,1.174,.328,.223,0x969c99)
    q.box(x,1.081,.295,1.248,.052,.327,pearl)
    for(let l=0;l<3;l++){
     const t=q.at(x+(l-1)*.333,1.232,.317)
     t.box(0,0,0,.171,.242,.073,0x383d41)
     t.panel(0,0,.056,.136,.187,0x6595ae,7)
    }
   }
  }
  for(let n=0;n<3;n++)q.box(-1.374+1.364*n,4.085,.827,.773,.055,.146,0xdedfcf,0,7)
  if(j===0||j===5){
   q.panel(-1.533,1.564,.257,.803,1.362,0x326493)
   for(let i=0;i<4;i++)q.panel(-1.511,1.992-i*.154,.269,i?.517:.674,.047,0xc5d7d8)
  }
 }
}
export function telebase({f,w,d,base,h,wall,roof}){
 const [a,b,c,e]=faces(f,w,d)
 f.block(0,0,w,d,base,h-.39,wall,roof)
 for(let u of [a,b,e]){
  const W=u.width,front=u===a
  windows(u,0,.216,h-.336,.032,W,round(W/1.432),11,0x657e8c)
  for(let y of [4.604,8.781,12.493])u.box(0,y,.135,W+.133,.382,.384,0xa6abac)
  if(front){
   u.box(0,4.297,.535,W+.291,.185,1.449,silver)
   u.box(-6.651,3.65,.481,25.427,1.451,.517,0x285681)
   u.text('中国电信',-7.872,3.629,.772,5.77,1.017,0xf6f5eb,0,{modern:true,neon:true})
   u.text('营业厅',-2.451,3.618,.782,2.478,.787,0xe8ecf1,0,{modern:true})
   hallBays(u)
   for(const k of [-1,1])u.box(-6.641,3.647+k*.683,.784,25.39,.083,.068,0x7392aa)
   for(let i=0;i<29;i++){
    const x=(i-14)*1.443
    u.box(x,8.383,.124,.059,8.017,.139,0x72858e)
    if(i%6===3){
     for(let j=0;j<2;j++){
      const y=6.456+j*3.944
      u.panel(x+.672,y,.136,1.226,.799,dark)
      u.bar([x+.071,y+.334,.317],[x+1.267,y+.334,.317],.237,.144,0x81949c)
     }
    }
   }
  }
 }
 coping(f,w,d,h-.331,.36,silver)
}
export function gridmast({f,w,d,h,base,wall,roof}){
 const top=h-.419
 f.block(0,0,w,d,base,top,wall,roof)
 for(let q of faces(f,w,d)){
  const n=round(q.width/4.537)
  for(let j=0;j<6;j++)for(let i=0;i<n;i++){
   const x=(i+.5-n*.5)*(q.width-.859)/n
   windows(q,x,j*3.833+1.035,j*3.833+3.14,.03,q.width/n-.731,3,2,0x667680)
   if((i*31+j*7)%5===0)ac(q,x+.33,j*3.833+.62,.072)
  }
 }
 coping(f,w,d,top,.581,wall)
 const t=f.at(8.755,top,2.114)
 const r=v=>max(.285,2.826-v*.1016),point=(i,y)=>[cos(i*PI/2+.79)*r(y),y,sin(i*PI/2+.79)*r(y)]
 for(let j=0;j<8;j++)for(let i=0;i<4;i++){
  const p=point(i,j*3),q=point(i+1,j*3),u=point(i,j*3+3),v=point(i+1,j*3+3)
  t.beam(p,u,.099,steel,5)
  t.beam(p,v,.052,steel,4)
  t.beam(q,u,.052,steel,4)
  t.beam(u,v,.06,iron,4)
 }
 for(let [y,d] of [[14.12,4.75],[19.701,3.79]]){
  t.box(0,y,0,d,.379,d,iron)
  for(let q of faces(t,d,d))rails(q,0,0,y,d,.716,.651,iron)
 }
 t.pole(0,0,23.981,29.16,.132,steel,6,1,.048)
 t.pole(0,0,29.14,29.44,.081,0xd9664a,5,11)
}
