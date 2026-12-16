// Projecting galleries on the long apartment façade opposite the church. 01,
// 03 and the gate video establish the visible front, not its rear or apartments.
// u increases eastwards in the church frame. The exact count is an estimate.
import {Frame,rand,tint,hypot,abs} from './architecture.mjs'
const cream=0xbda47e,stain=0x857662,rust=0x6b5240,blue=0x5f8480
const colours=[0x656a67,0x4b5a65,0x5d646a,0x545754,0x616769,0x756b65,0x586869,0x486260]
const put=(g,x,y,z,w,h,c)=>g.panel(x,y,z,w,h,c,5)
function mounted(f,x,y,clr){
 const g=f.at(x,y,0)
 g.box(0,0,.32,.85,.573,.337,clr)
 g.box(.249,0,.497,.268,.441,.035,0xb8afa1)
 g.box(.249,.129,.538,.139,.047,.027,blue)
 g.beam([-.118,0,.483],[-.118,0,.51],.231,0x616765,12,1,.218,true)
 g.beam([-.118,0,.51],[-.118,0,.523],.061,0x9d9b8c,6)
 g.box(0,-.301,.354,.923,.05,.518,stain)
 for(let k of [-1,1])g.bar([k*.314,-.544,.064],[k*.314,-.315,.493],.039,.044,0x7a6951)
}
function gallery(g,w,h,row,seed){
 const d=1.286,deck=.131,n=2,size=w/n
 const tile=tint(cream,.889+.209*rand(seed))
 g.box(0,.041,.638,w+.052,.191,d+.052,tint(tile,.786))
 g.box(0,.567,d-.121,w,.981,.233,tile)
 g.box(0,1.039,d,w+.038,.077,.29,0xa4957f)
 g.box(0,.181,d+.018,w+.03,.075,.094,stain)
 g.box(0,h-.082,.646,w+.125,.169,d+.192,tint(tile,1.176))
 const lip=h-.195,clear=lip-1.1
 for(let s of [-1,1]){
  const x=s*(w*.5-.097)
  g.box(x,.531,.649,.194,.988,d,tile)
  g.box(x,1.092,.634,.206,.147,d+.16,cream)
  g.box(x,1.079+clear*.5,1.242,.092,clear+.112,.122,0xb9b5a7)
  g.box(x,h-.22,.641,.197,.274,d,tile)
  g.box(x,.5*clear+1.083,.61,.06,clear,1.174,0x63686b,0,5)
  g.box(x+s*.048,.552*clear+1.076,.627,.051,.052,1.212,0xb8afa1)
  for(let j=0;j<3;j++)g.box(x+s*.072,1.08+clear*.5,.103+j*.535,.052,clear,.047,0xbbbab3)
 }
 for(let t=0;t<n;t++){
  const u=(t+.5)*size-w/2,a=g.at(u,0,0)
  const idx=seed*8+t*172+21
  const frame=rand(idx)<.772?0xcccac3:0x998e80
  const open=rand(idx+5)<.123&&row!==6
  const glass=rand(idx+8)<.078?0x43897e:colours[Math.floor(rand(idx+17)*colours.length)]
  if(open){
   a.box(0,clear*.5+1.077,.38,size-.207,clear,.551,0x373b38)
   put(a,0,clear*.5+1.084,.674,size-.632,clear-.152,0x363938)
   a.box(0,clear*.5+1.074,.709,.075,clear,.076,stain)
   a.box(0,h-.386,d+.279,size-.612,.043,.041,rust)
   for(const s of [-1,1])a.bar([s*(size*.5-.33),h-.251,d],[s*(size*.5-.33),h-.384,d+.356],.029,.03,rust)
  }else{
   for(let j=0;j<5;j++){
    const x=(j-2)*size*.196
    const c=rand(idx+j*37)<.077?0x35413e:tint(glass,.806+.333*rand(idx+j*19+5))
    put(a,x,clear*.5+1.073,d-.101,size*.197,clear,c)
    a.box(x-size*.097,clear*.5+1.081,d-.065,.046,clear+.089,.069,frame)
   }
   for(let v of [1.081,lip-.384,lip])a.box(0,v,d-.066,size,.056,.067,frame)
   if(rand(idx+55)<.678){
    const y=h-.136
    a.box(0,y,d+.226,size+.032,.077,.528,tint(stain,.76+.503*rand(idx+16)))
    a.box(0,y-.058,d+.483,size+.013,.088,.037,0xb1a18d)
    for(let x of [-.362*size,.362*size])a.bar([x,y-.381,d],[x,y-.071,d+.446],.025,.036,0x836850)
   }
  }
  const rack=rand(idx+45)<.663
  if(rack){
   const v=1.01+rand(idx+47)*.38
   for(let k of [-1,1])a.bar([k*size*.432,v,d+.048],[k*size*.432,v+.068,d+.757],.026,.026,0x6b6865)
   for(let n=0;n<3;n++)a.box(0,v+.049,d+.27+n*.238,size*.923,.025,.029,0x8b8881)
  }
  a.box(size*.498,1.088+clear*.5,.644,.114,clear+.176,d-.121,0xb1997a)
  a.box(size*.499,.559,d+.002,.062,1.033,.049,tint(tile,.831))
 }
}
export function parishApartment(m,id,p,q,datum,top,levels){
 const f=new Frame({mesh:m,lod:2},0,datum,0).edge(p,q)
 const w=f.width,H=top-datum,h=H/levels,step=w/5,span=step-2.226
 f.set(7,178,id)
 // Plaster and squared ceramic tiles remain flush between the projecting bays.
 f.panel(0,H*.5,.002,w,H,0xa89576,1)
 for(let j=0;j<5;j++){
  const u=w*((j+.5)/5-.5),g=f.at(u,0,0)
  for(let k=1;k<levels;k++){
   const T=g.at(0,k*h,0)
   put(T,0,1.766,.069,1.335,1.589,0x555b5c)
   for(let x of [-.67,0,.67])T.box(x,1.762,.081,.048,1.661,.053,0xc5bfb1)
   for(let y of [.934,2.169,2.597])T.box(0,y,.131,1.438,.051,.116,0xcdc3ad)
   if(rand(j*318+k*9)>.162)mounted(T,rand(k*19+j)>.51?.419:-.416,.54,0xbab6ad)
   T.box(0,.033,.163,2.227,.125,.486,0x90795f)
  }
  g.box(0,1.411,.073,1.76,2.816,.122,0x414447)
  g.box(0,2.85,.536,2.348,.143,1.082,0x998b76)
  g.box(.864,H*.5,.143,.098,H,.113,0xb7b0a5)
 }
 for(let j=0;j<=5;j++){
  const size=j===0||j===5?span*.5:span
  const x=-w*.5+j*step+(j===0?.25:j===5?-.25:0)*span
  const g=f.at(x,0,.003)
  for(let k=1;k<levels;k++)gallery(g.at(0,k*h,0),size,h,k,37*k+83*j)
  const n=size<5?1:2
  for(let i=0;i<n;i++){
   const u=size*((i+.5)/n-.5)
   g.box(u,1.428,.092,size/n-.272,2.127,.117,0x45423c)
   put(g,u,1.647,.168,size/n-.37,1.692,0x515358)
   for(let v of [-.21,0,.21])g.box(u+v*size/n,1.659,.219,.045,1.697,.047,0x999282)
  }
  g.box(0,H-.109,.819,size+.276,.198,1.962,0xc0b59d)
  g.box(0,H-.219,1.768,size+.254,.126,.093,0x856e57)
 }
}
// Midrise immediately north of the Zhao garden. Visible in the 2021
// pavilion picture, oblique roof view and frame 042 from the west corridor.
// Ground-floor openings and the number of internal flats are inferred.
export function gardenApartment(m,id,p,q,datum,top,levels){
 const f=new Frame({mesh:m,lod:2},0,datum,0).edge(p,q)
 const w=f.width,H=top-datum,h=H/levels
 f.set(7,178,id)
 f.panel(0,H*.5,.009,w,H,0xb8a388,1)
 for(let side of [-1,1]){
  const bay=f.at(side*w*.249,0,0),d=w*.5,b=3.264
  for(let k=0;k<levels;k++){
   let t=bay.at(0,k*h,0),g=t.at(-1.71*side,0,0),j=side<0?k:k+4
   gallery(g,5.729,h,k,594+j*47)
   if(k===0)t.box(1.867*side,1.31,.07,1.422,2.634,.156,0x514a3c)
   else{
    put(t,1.853*side,1.642,.061,1.604,1.514,0x536168)
    for(let u of [-.822,0,.822])t.box(1.853*side+u,1.645,.09,.048,1.537,.069,0xb9b4a6)
    for(let y of [.861,2.004,2.407])t.box(1.853*side,y,.089,1.752,.057,.121,0xc2bba6)
    if(rand(k*349+side*433)>.271)mounted(t,1.881*side,.549,0xadaea5)
   }
   let end=t.at(3.674*side,0,.194)
   end.box(0,h*.5,.131,1.789,h,.646,0xb1a08b)
   put(end,0,1.755,.458,1.311,1.412,0x52585c)
   end.box(.126,1.795,.471,.047,1.438,.064,0xaaa694)
   end.box(0,2.473,.505,1.628,.107,.248,0x978d7e)
   end.box(0,h-.11,.531,1.92,.137,.322,0x7e7366)
  }
  for(const x of [-4.864,1.133,2.732,4.74]){
   bay.box(x*side,H/2,.183,.188,H,.346,0x969084)
   bay.pole((x+.111)*side,.384,.046,H-.22,.048,0x7e7a71,5)
  }
  f.box(side*w*.249,H-.049,.322,d,.17,1.588,0x988e7f)
  for(let i=0;i<2;i++){
   let x=side*(2.29+5.719*i),shade=i===0?0x6c7786:0x92836d
   f.box(x,H+.584,.68,4.869,.081,i===0?1.926:1.377,shade)
   for(let k of [-1,1])f.box(x+k*2.327,H+.298,.975,.051,.775,.056,0x775f4c)
  }
 }
}
