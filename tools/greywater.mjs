// The old riverside intake, western and eastern elevations.
// Dimensions from the private multi-view fit are rounded here. No photos enter the runtime.
import {PI,TAU,D,cos,sin,abs,sqrt,atan2,hypot,tint,circle,rect,quadUV,step,clamp,mix} from './architecture.mjs'
import {oldLanding} from './old-landing.mjs'
import {profile} from './bank-shape.mjs'
const anchor=[-2439.18,0,2982.77],angle=.247
const concrete=0xb0a695,aged=0x948672,wet=0x72675a,iron=0x47433f,patina=0x575551,black=0x272828,steel=0x656a6d,sill=0x889088,alum=0xcac8bd,blue=0x375682,shadow=0x343b40
const R=3.18,deck=19.73,roof=26.062,lower=16.502,collar=11.444
function chamber(f){
 // Projecting bay. The west side is on the right as seen from the high walk.
 const u0=-.683,u1=1.91,v0=-5.572,v1=-3.25
 const w=u1-u0,d=v1-v0,g=f.at((u1+u0)/2,0,(v1+v0)/2)
 const floor=deck+2.899,ledge=deck+3.926,head=deck+5.406,cap=deck+6.278
 g.set(14,1)
 g.block(0,0,w+.033,d+.031,floor-.049,floor+.084,0x504b45,0x5b5955,0,1,true)
 g.block(0,0,w,d,floor+.031,ledge,0x847b6f)
 g.set()
 g.block(0,0,w-.058,d-.055,ledge,head,0x283241)
 g.block(0,0,w+.381,d+.376,head-.087,head+.053,0x383b3e,0x575552,0,1,true)
 g.block(0,0,w+.421,d+.424,head,cap-.01,0xa8a59c)
 g.box(0,cap-.014,0,w+.51,.037,d+.51,0x717069)
 for(let i=0;i<4;i++){
  const W=i%2?d:w,H=i%2?w:d
  const p=g.at(0,0,0,i*PI/2).at(0,0,H*.5)
  const count=[3,3,4,2][i]
  const glass=i===2?0x3061a4:i===1?0x47659c:0x48667c
  p.panel(0,(ledge+head)*.5,.004,W-.048,head-ledge,glass,5)
  p.box(0,ledge+.034,.027,W+.042,.076,.12,alum)
  p.box(0,head-.092,.044,W+.025,.071,.109,steel)
  p.box(0,head-.53,.057,W-.008,.055,.082,alum)
  for(let k=0;k<=count;k++){
   let x=(k/count-.5)*(W-.044)
   p.box(x,(ledge+head-.09)*.5,.041,k&&k<count?.049:.075,head-ledge-.02,.079,k&&k<count?0xb8b9ae:alum)
   if(k===count||!f.hi)continue
   const pane=(W-.044)/count
   p.panel(x+pane*.5,head-.29,.012,pane-.073,.36,0x3d5874,5)
   p.box(x+.039,(ledge+head-.452)/2,.039,.014,.873,.052,0x4a595d)
  }
  const a=W+.498
  p.panel(0,(head+cap)*.5,.243,a,cap-head,0xb9b9ad,14,quadUV(a/.104,.95))
  p.box(0,cap-.023,.235,a+.011,.042,.063,0xb0ab9e)
  if(f.hi){
   for(let k=0;k<25;k++)p.box((k/25-.48)*a,head+.005,.246,.018,.034,.027,0x8a8782)
   if(i===1){
    for(let x of [.089,.694]){
     p.box(x,floor+.378,.096,.052,.498,.091,0x473931)
     p.beam([x,floor+.278,.08],[x,floor+.262,.368],.029,black)
     p.beam([x,floor+.422,.12],[x,floor+.257,.321],.017,black)
    }
    p.box(.657,deck+3.311,.004,.043,.756,.014,0x5c4f41)
   }
   p.box(-W*.46,floor+.501,.019,.046,.908,.031,0x625748)
  }
 }
 g.set()
 // Cabinet, enclosed landing, the dark line behind the mesh and the open access door.
 const cage=0x385357,width=w-.108,depth=d-.077
 g.box(.49,deck+1.427,.3,.273,2.79,1.37,0x303436)
 g.box(-.129,deck+1.536,-.469,1.37,2.434,.47,0x999c94)
 for(const s of [-1,1]){
  const side=g.at(.467*s,deck+.015,.035,s*PI/2)
  side.box(.084,1.266,.075,1.063,2.5,.16,0x424849)
  side.box(.084,1.295,.184,.96,2.377,.062,0xb2b5ac)
  side.panel(.084,1.773,.225,.676,.398,0x323e45,5)
  if(f.med)side.box(.464,1.055,.243,.039,.373,.045,0x374346)
 }
 for(let i=0;i<4;i++){
  const W=i%2?depth:width,H=i%2?width:depth
  const p=g.at(0,deck,0,i*PI/2).at(0,0,H/2)
  for(let x of [-W/2,W/2])p.box(x,1.427,.018,.061,2.879,.074,cage)
  for(let y of [.093,2.777])p.box(0,y,0,W+.014,.062,.059,cage)
  p.box(0,2.822,-.077,W+.022,.113,.173,black)
  if(!g.hi||i===3)continue
  if(i===2){
   for(let j=0;j<16;j++)p.box((j/16-.47)*W,1.429,.017,.021,2.696,.028,cage)
   for(let x of [-.641,.641])p.box(x,1.442,.027,.069,2.723,.06,cage)
   p.box(0,1.013,.031,1.266,.281,.089,cage)
   p.box(0,2.41,.029,1.276,.081,.042,cage)
  }else{
   for(let j=1;j<24;j++)p.box(0,j*.113,.007,W,.013,.013,iron)
   for(let j=1;j<7;j++)p.box((j/7-.5)*W,1.443,.009,.013,2.636,.014,iron)
  }
 }
 if(!g.hi)return
 g.beam([-.657,deck+.11,-1.15],[-1.14,floor,-1.17],.028,black)
 g.beam([-1.184,floor,-.137],[-1.169,deck+.057,.331],.022,black)
 // Two sheltered short brackets beside the inlet.
 for(let y of [20.241,20.551])g.beam([1.279,y,.974],[1.78,y+.019,.831],.052,iron)
 g.beam([1.572,deck-.359,-.284],[1.572,deck+.877,-.284],.058,alum,6)
 g.beam([1.572,deck+.877,-.284],[1.16,deck+.877,-.284],.059,alum)
}
function service(f){
 const inner=-14.319,near=-2.134,turn=-10.29,landing=-11.536,hi=profile(-2435.68).crest+.053
 const span=near-inner
 f.set(14,1)
 f.box(.28,deck-.346,(inner+near)/2,2.516,.692,span,0x776e60)
 f.box(.28,deck-.701,(inner+near)/2,2.533,.087,span,0x4b4941)
 f.box(.621,deck-.33,-4.173,2.687,.663,3.29,0x938476)
 f.box(.6,deck-.051,-4.792,2.72,.106,1.903,0x998573)
 f.set()
 // The east side has a visible broad, oxidised service pipe just below the platform.
 for(let s of [1,-1]){
  let x=s>0?1.438:-.444
  f.beam([x,18.859,near],[x,18.859,-10.28],.323,iron,f.hi?16:8,1,.323,true)
  f.beam([x,18.86,-10.23],[x,19.341,-14.042],.323,iron,12)
  if(f.med)for(let j=0;j<4;j++){
   let z=near-1.607-1.841*j
   f.beam([x,18.859,z],[x,18.859,z-.097],.349,0x484239,10,1,.349,true)
  }
 }
 // Two levels, with a short flight next to the raised edge of the public walk.
 const rail=0x939990
 f.box(0,hi-.135,(inner+landing)/2,2.134,.251,landing-inner,0x736d64)
 f.box(0,hi-.44,(inner+landing)/2,1.846,.555,landing-inner,0x625b55)
 const n=5
 for(let j=0;j<n;j++){
  let t=(j+.5)/n
  f.box(0,mix(deck,hi,t)-.012,mix(turn,landing,t),1.837,.154,(turn-landing)/n+.019,0x605d55)
 }
 for(let s of [-1,1]){
  let x=s*.932
  const path=[[-5.683,deck],[turn,deck],[landing,hi],[inner,hi]]
  for(let i=1;i<path.length;i++){
   const [z0,y0]=path[i-1],[z1,y1]=path[i]
   const P=(t,h)=>[x,mix(y0,y1,t)+h,mix(z0,z1,t)]
   for(let h of i===1?[.048,.398,.878]:[.15,1.027])f.bar(P(0,h),P(1,h),.041,.036,i===1?rail:iron)
   const count=i===1?3:i===2?1:11
   for(let j=0;j<=count;j++)f.box(...P(j/count,i===1?.438:.495),.039,i===1?.879:1.026,.039,i===1?steel:iron)
  }
  f.bar([x,deck-.122,turn],[x,hi-.132,landing],.126,.22,0x484540)
 }
 f.set(14)
 f.box(.21,18.539,-13.36,1.426,3.92,.792,0xab9f90)
 f.box(.21,17.031,-13.36,1.661,.923,1.29,0x7a7060)
 f.set()
 for(let j=0;j<3;j++)f.box(-1.003,deck-.604,-6.306-1.769*j,.05,1.299,.06,0x655e51)
}
function concreteWork(f){
 const n=f.hi?72:f.med?48:28
 function skin(lo,hi,rad,col,phase=2){
  // Smooth horizontal normals. Keep the sills and end discs sharp.
  const base=f.m.data.length
  f.set(14,phase)
  f.pole(0,0,lo,hi,rad,col,n,1,rad,false)
  const a=f.m.data
  for(let i=base;i<a.length;i+=11){a[i+3]=(a[i]-f.x)/rad;a[i+5]=(a[i+2]-f.z)/rad}
 }
 const rim=(lo,hi,rad,c)=>f.pole(0,0,lo,hi,rad,c,n)
 f.set(14,2)
 rim(5.912,11.117,R+.09,0x877c67)
 rim(11.088,collar,R+.259,0xb4a68f)
 skin(collar-.003,lower-.157,R,0xa2937e)
 skin(lower-.241,lower+.127,R+.011,0x685d4e)
 skin(lower+.084,deck+.437,R,0x9c9180)
 skin(deck+.433,roof-.151,R,concrete)
 rim(roof-.328,roof-.181,R+.05,0x8a8172)
 rim(roof-.217,roof-.058,R+.496,0x716858)
 rim(roof-.087,roof-.021,R+.523,0x534d41)
 rim(roof-.049,roof+.022,R+.235,0x706754)
 rim(lower-.228,lower-.124,R+.078,0x766651)
 rim(lower-.149,lower-.033,R+1.207,0x776652)
 rim(lower-.057,lower,R+1.111,0x756654)
 // The broad ring is interrupted by the pair of shore beams, seen from both bankside views.
 for(const k of [-1,1]){
  const x=k*(R+.103)
  f.box(x,lower-.317,-5.755,.442,.636,11.328,0x8a7b68)
  f.box(x,lower-.048,-5.75,.478,.096,11.354,0x776955)
  f.box(x,lower-.676,-5.808,.414,.136,10.724,0x5f5142)
  f.box(x,lower-.705,-.349,.538,.257,.61,0x8d7f6d)
 }
 // Pier below the circular skirt, a slanted distal beam and a narrower counterface.
 // Both feet are embedded in the same revetment as the main cylinder.
 const E=[4.564,13.292,8.393]
 f.bar([.933,14.357,2.849],E,.53,.507,0x9f8e73)
 f.bar([1.008,14.623,2.866],[E[0],E[1]+.277,E[2]],.674,.239,0xb19f84)
 f.bar([1.86,14.31,2.28],[4.798,13.347,8.155],.312,.474,0x776a56)
 f.pole(E[0],E[2],6.078,E[1]+.217,.529,0x928169,f.hi?24:10)
 f.pole(E[0],E[2],E[1]+.177,E[1]+.319,.515,0x70614f,12)
 f.set()
}
function shaftWindows(f){
 function unit(a,y,w,h,open=false,colour=0x28343c){
  const g=f.radial(-a*D,R-.048),metal=0x587077
  g.box(0,y,.018,w+.075,h+.104,.116,0x635d51)
  g.panel(0,y,.083,w,h,colour,5)
  for(let k of [-1,1]){
   g.box(k*(w-.056)/2,y,.126,.055,h+.055,.081,metal)
   g.box(0,y+k*h/2,.121,w+.027,.052,.074,metal)
  }
  g.box(0,y-h/2-.081,.107,w+.156,.125,.303,0x615c50)
  if(!f.hi)return
  g.box(0,y,.107,.042,h-.024,.079,0x828982)
  if(!open){
   for(let i=0;i<11;i++)g.box(w*((i+1)/12-.5),y,.159,.014,h-.049,.012,steel)
   for(let s of [-1,1])g.beam([-w*.465,y+s*.279,.16],[w*.465,y-s*.229,.16],.008,iron,4)
  }else{
   const pane=g.at(-w/2,y,.113,-1.166)
   for(let s of [-1,1])pane.box(s<0?0:w*.904,0,0,.048,h+.04,.051,0xbab3a1)
   for(let j=0;j<=3;j++)pane.box(w*.456,h*(j/3-.5),0,w*.916,.049,.054,0xaca592)
   pane.box(w*.432,0,0,.041,h,.046,0xb5ae9b)
  }
 }
 unit(-149.609,21.474,.976,1.291)
 unit(-39.12,21.48,.884,1.354)
 unit(-40.08,24.751,.83,1.906,true,0x534f43)
 unit(149.664,21.491,1.031,1.328)
 const g=f.radial(81.5*D,R+.004)
 g.box(.033,19.862,.03,.15,.106,.198,0x443c32)
 g.beam([0,19.853,.041],[.713,19.818,.527],.027,0x332f28)
 g.beam([0,19.864,.072],[.914,19.222,.641],.019,iron)
 g.box(-.37,20.052,.015,.089,.074,.041,0x524333)
 if(f.hi){
  for(let a of [-114,-95,-66,-29,2,38,65,82,103,129]){
   const k=f.radial(-a*D,R+.012)
   for(let s of [-1,1])k.beam([-.075,17.935+s*.042,-.015],[.063,17.935+s*.042,.126],.015,patina,4)
   k.box(.059,17.935,.114,.017,.106,.023,iron)
  }
  f.radial(93.825*D,R+.018).text('中国共产党万岁',0,22.994,.003,1.61,5.243,0xeee8cb,0,{faded:.669,vertical:true,modern:true,outline:true,curvature:R+.021})
  const k=f.radial(-85*D,R+.017)
  k.text('毛  万岁',0,22.833,.004,1.464,5.218,0xdaceb5,0,{faded:.926,vertical:true,modern:true,outline:true,curvature:R+.021})
  for(let j=0;j<2;j++)for(let i=0;i<13;i++)k.panel(.302*sin(i*3.43+j),24.016-j*.951+.35*cos(4.8*i),.007,.104+.063*sin(2.34*i),.022,0xb4aa91)
 }
}
function guard(f){
 const N=17,r=R+.298
 for(let i=0;i<N;i++){
  const g=f.at(.083,roof,-.063).radial((i+.119)*TAU/N,r)
  const w=2*r*Math.tan(PI/N)
  g.box(-w/2,.546,0,.029,1.171,.035,iron)
  g.box(0,1.132,0,w+.012,.036,.038,iron)
  if(!f.med)continue
  g.box(0,.53,0,w+.015,.031,.033,patina)
  if(!f.hi)continue
  let bottom=[0,.535,.006],top=[0,1.121,.006]
  for(let b of [-1,1]){
   let corner=[b*w*.328,.829,.006]
   g.beam(top,corner,.012,patina,4);g.beam(bottom,corner,.012,patina,4)
   g.beam([b*w*.168,.678,.01],[-b*w*.168,.983,.01],.01,patina,4)
  }
 }
 const k=f.at(.908,roof,2.757,-.227)
 for(let s of [-1,1])k.box(s*.531,1.592,0,.062,3.211,.077,iron)
 k.box(0,3.164,0,1.173,.095,.073,black)
 k.box(0,1.612,0,1.08,3.023,.042,0x494744)
 if(f.hi){
  for(let j=0;j<23;j++)k.box(0,.167+j*.129,-.05,1.068,.031,.071,0x383531)
  k.box(0,1.611,.032,.026,3.065,.074,0x827866)
  for(let s of [-1,1])f.beam([-.911+s*.728,roof+.092,-2.7],[.913+s*.497,roof+1.955,2.665],.026,iron)
 }
 f.pole(.648,-.365,roof+.015,32.891,.031,iron,6,1,.017)
 if(f.hi)for(let s of [-1,1])f.beam([.648,32.324,-.365],[.648+.309*s,32.692,-.25*s-.365],.011,iron,4)
}
function build(f){
 concreteWork(f)
 if(f.med)shaftWindows(f)
 guard(f)
 chamber(f)
 service(f)
 oldLanding(f)
}
export const greywater={id:'greywater',title:'大南门老水塔',category:'江岸',area:'大南门',keywords:'文明渡口 灰塔 废弃水站 取水塔 旧水塔 海门之眼 沿江中路',origin:anchor,a:angle,focus:[-2439.18,21.73,2982.77],pose:[-2470,22.4,2970.5,-2439.15,20.2,2983,49],range:23,priority:5,near:165,medium:650,
 story:'蓝色凸窗和褪色字迹是老水塔的标志。枯水时台座和石滩露出，丰水时江水接近下层环台。',dimensions:'圆筒直径约 6.4 米',detail:'按 2020 至 2022 年前后的外观复原，未采用后期加装的设施。用多期俯视影像和不同水位的近照核对位置，塔身、凸窗和挑台尺寸由照片估算。水下基础、背面字迹、石坡和水线都有简化。',build}
