// South street wall and the two-storey gallery, measured in the temple frame.
// Different heights and roof forms on either side of the stone steps.
// Only the six permanent wall medallions carry text.
import {TAU,sin,cos,railing} from './architecture.mjs'
import {roof} from './traditional.mjs'
const wall=0xf0be42,cap=0x4b504e,rim=0xf0ebe1,ink=0x22262a,seat=0x716a61
export function chant(f,w){
 const top=2.877
 f.box(0,.869,0,w,4.076,9.96,wall,0,1,false,0x807e74)
 f.box(0,.881,5.172,w,4.149,.51,wall)
 if(f.med)f.box(0,-1.273,5.362,w,1.683,.6,0x6e6456,0,10)
 f.box(0,-.716,5.461,w,1.167,.291,seat,0,10)
 f.box(0,-.208,5.483,w,.154,.364,0xb9b4a6)
 for(let [y,h,c] of [[2.477,.116,rim],[2.573,.105,ink],[2.703,.152,rim],[2.815,.082,ink],[2.921,.134,rim]]){
  f.box(0,y,5.457,w,h,.26,c)
 }
 roof(f.at(0,top,0),w+.062,10.195,1.926,{tile:0x4f514c,turn:.071,crest:.128,end:wall,ornament:.179,rib:.203})
 roof(f.at(0,3.073,5.342),w+.106,.871,.246,{tile:cap,thick:.112,turn:.031,ornament:0,end:rim,rib:.162,crest:.083})
 if(f.med){
  for(let i=0;i<6;i++){
   const x=w*((i+.66)/6.32-.5),y=1.215,r=.837
   const pt=(a,R,d)=>[x+cos(a)*R,y+sin(a)*R,d]
   const n=f.hi?32:15
   for(let j=0;j<n;j++){
    let a=j*TAU/n,b=(j+1)*TAU/n
    f.face([pt(a,r,5.487),pt(b,r,5.487),[x,y,5.487]],0xfffefb)
    if(f.hi)f.face([pt(a,r,5.49),pt(a,r+.037,5.444),pt(b,r+.037,5.444),pt(b,r,5.49)],0xbcad87)
   }
   f.text('佛陀彌阿無南'[i],x,y+.031,5.501,1.41,1.5,ink)
  }
 }
}
export function upperGallery(f,w){
 const beam=0x503c2d,frame=0x774130,top=5.929
 f.block(0,-.823,w,8.86,-1.44,top-.045,0xe6dfc8,0x585149)
 f.block(0,4.51,w,2.89,-1.38,2.037,0xb2aa97,0xc3b79f)
 f.block(0,4.514,w+.235,3.45,2.009,2.269,seat,0xafa392)
 f.box(0,1.814,6.042,w+.144,.284,.433,0x847969)
 f.box(0,1.498,6.178,w+.089,.142,.517,0xc3b99d)
 f.box(0,top-.334,5.894,w,.353,.445,beam)
 f.box(0,top-.141,4.64,w,.322,3.23,0x6b513d)
 roof(f.at(0,top,.56),w+.363,12.082,2.397,{tile:0x555952,turn:.183,crest:.147,ornament:.327,end:rim,rib:.198,thick:.159})
 const n=5,step=w/n
 for(let s of [-1,1]){
  f.box(s*(w/2-.179),3.412,4.731,.366,2.33,2.351,0xe5d9bd)
  f.box(s*(w/2-.177),1.041,6.048,.433,4.784,.179,0xddceb0)
 }
 for(let j=0;j<=n;j++){
  const X=w*(j/n-.5)
  f.box(X,3.942,5.714,.213,3.365,.224,frame)
  f.box(X,.028,5.951,.32,2.928,.296,0x968f7f)
  if(j===n)break
  const x=X+.5*step
  f.box(x,3.785,3.644,step-.198,2.789,.188,beam)
  f.panel(x,3.695,3.754,step-.5,2.192,0x3f3833,5)
  f.box(x,.136,5.958,step-.294,2.534,.137,0x494438)
  f.panel(x,.074,6.044,step-.471,2.254,j===4?0x796e5a:0x344445,5)
  if(f.hi)for(let k of [-1,0,1])f.box(x+k*step*.218,.056,6.083,.062,2.264,.107,0x89826c)
 }
 railing(f.at(0,2.22,5.747),w,.014,{h:.928,c:0x68372b,cap:0x834331,dense:true,pillar:.085,span:1.397})
}
