// Courtyard and gable elevations, photographs 040 and 041. Outer wall openings
// cannot be reliably identified. Keep those faces plain apart from the feet,
// wall seams and roof-level copings. Three flights of photos control the plan.
import {Frame,PI,cos,sin,abs,min,max,ceil,round,rand,tint,arch,stairs} from './architecture.mjs'
import {hall,roof} from './traditional.mjs'
const dark=0x492822,wood=0x642e26,red=0x873e2d,edge=0x494b43,cap=0x5b5c51,
      wheat=0xe8a941,white=0xf3eee1,rim=0x998677,grey=0x8e8170,wallBase=0x67564e
const sides=[-1,1]
function screens(b,x,y,z,w,h,n=2){
 b.panel(x,y,z,w+.066,h+.062,dark)
 for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5)
  b.panel(u,y,z+.023,w/n-.082,h-.118,0x4b352a,5)
  if(b.hi){
   b.panel(u,y,z+.048,.027,h,wood)
   for(const k of sides)b.panel(u,y+k*h*.197,z+.05,w/n,.037,wood)
  }
 }
 b.box(x,y-h/2,z,w+.15,.089,.147,wood)
}
function capTiles(b,x,y,w){
 if(w<.06)return
 b.box(x,y-.096,0,w+.109,.139,.553,0x846344)
 b.box(x,y+.047,0,w+.207,.164,.695,edge)
 if(!b.hi)return
 b.box(x,y+.143,0,w+.233,.06,.733,cap)
 b.box(x,y+.199,0,w+.143,.091,.19,0x46473d)
 for(let k of sides){
  const u=x+w*.5*k
  b.beam([u-k*.149,y+.076,0],[u+k*.096,y+.344,0],.149,edge,5,1,.046,true)
  b.box(u-k*.084,y-.21,0,.158,.227,.443,0xcd923a)
 }
 const n=Math.ceil(w/.228)
 for(let j=0;j<n;j++)b.beam([x+w*((j+.5)/n-.5),y+.107,.322],[x+w*((j+.5)/n-.5),y+.094,.406],.071,j%4?0x59584c:0x736e5b,5,1,.072,true)
}
function screenWall(b,s,d,top,F,variant){
 const half=d/2,wall=variant?0xedaf47:wheat
 // Screen projects beyond the end of the pitched roof and returns
 // along the balcony. The arch is open at the gallery end.
 const inward=-s,topstep=top+3.06
 const widths=variant?[[0,d+.158],[.024*d,d*.635],[.088*d,.36*d]]:[[-.005*d,d+.158],[-.142*d,.738*d],[-.292*d,d*.445]]
 const hd=[top+.536,top+1.68,topstep],pl=.289,t=.358
 let y=top
 for(let j=0;j<3;j++){
  const H=hd[j],[X,w]=widths[j]
  b.block(X,0,w,t,y-.044,H,wall)
  if(j===2)capTiles(b,X,H,w)
  else{
   const [N,W]=widths[j+1]
   const L=X-w*.5,R=X+w*.5
   capTiles(b,(L+N-W*.5)*.5,H,N-W*.5-L)
   capTiles(b,(R+N+W*.5)*.5,H,R-N-W*.5)
  }
  y=H
 }
 const a=half-F,A=(a-half)*inward*.5
 b.block(A,0,d-F+.016,t,pl,top+.025,wall)
 b.box(A,.52,.031,d-F+.029,.454,t+.091,wallBase)
 const end=b.at(inward*(half-F*.5),0,0)
 for(let k of sides){
  end.block(k*(F*.5-.128),0,.279,.403,pl,top+.152,wall)
 }
 end.block(0,0,F,.348,F*.019+top-.538,top+.03,wall)
 const radius=F*.5-.252,arc=t=>top-1.189+.725*Math.sqrt(max(0,1-t*t))
 end.box(0,pl+(top-pl)*.5,.012,F,.259,.423,wood)
 const span=b.hi?18:9
 for(let i=0;i<span;i++){
  let l=i*2/span-1,r=l+2/span,L=l*radius,R=r*radius
  let a=arc(l),c=arc(r)
  for(let side of sides)end.face([[L,a,side*.202],[R,c,side*.202],[R,top-.447,side*.202],[L,top-.447,side*.202]],wall)
  end.face([[L,a,-.202],[R,c,-.202],[R,c,.202],[L,a,.202]],white)
 }
 end.box(0,(pl+top)*.5+.8,.019,F-.28,.079,.159,wood)
 if(b.med){
  for(let i=-4;i<=4;i++)end.box(i*(F-.553)/8,(pl+top)*.5+.421,.033,.068,.732,.081,wood)
  screens(b,widths[2][0],top+1.836,.207,.511,.718,1)
  if(variant){
   screens(b,-.311*inward,top-.652,.22,1.412,1.471,2)
   screens(b,1.462*inward,1.881,.21,.737,1.394)
  }
  end.box(0,.48,-.096,F-.046,.33,.673,grey)
 }
}
// The upper storey is an exterior gallery. Posts and first-floor windows are
// independent of the façade infill to keep the reveal visible along the axis.
export function wing(f,w,d,h,variant=false){
 const b=f,top=h-3.064,pl=.264,F=2.285,n=max(4,round(w/3.833)),wall=variant?0xf0b044:wheat
 b.block(0,-F*.5,w,d-F,-.451,top+.098,wall)
 b.box(0,.082,0,w+.349,.363,d+.26,grey)
 b.box(0,-.018,-d*.5,w+.17,.802,.319,wallBase)
 b.box(0,.463,-d*.5,w+.11,.223,.348,rim)
 b.box(0,top-.122,-d*.5,w+.133,.224,.353,dark)
 roof(b.at(0,top,0),w+.17,d+.97,h-top-.62,{turn:.087,tile:0x67675d,crest:.166,ornament:0,end:wall,rib:.231})
 for(const s of sides)screenWall(b.at(s*(w/2+.217),0,0,-s*PI/2),s,d,top,F,variant)
 const W=w/n,Y=(top-pl)*.5,U=d/2-F+.032
 for(let j=0;j<2;j++){
  const y=pl+j*Y
  b.panel(0,y+.5*Y,U,w,Y+.006,j===0&&variant?0xe7dfc9:white,12)
  b.box(0,y+.016,d*.5-F*.5,w,.179,F+.014,wood)
  b.box(0,y+Y-.204,d/2-.097,w,.399,.249,dark)
  b.box(0,y+.29,U,w,.443,.139,0x514644)
  if(!b.med)continue
  for(let i=0;i<=n;i++){
   const x=i*W-w*.5
   b.box(x,y+Y*.49,d*.5-.071,.194,Y,.217,wood)
   b.box(x,y+Y-.267,d*.5-.091,.347,.323,.422,red)
   b.box(x,y+Y-.393,d*.5-.066,.553,.125,.225,dark)
   b.box(x,y+.167,d*.5-.083,.339,.346,.34,j?dark:rim)
   if(i===n)break
   let m=x+W/2
   if(j||i%3===1){
    b.panel(m,y+Y*.388,U+.051,1.337,Y*.751,dark)
    for(let k of sides)screens(b,m+k*.307,y+Y*.512,U+.073,.518,Y*.364,1)
    if(j)for(let k of sides)b.box(m+k*.315,y+Y*.187,U+.073,.521,Y*.259,.053,wood)
   }else for(let k of sides)screens(b,m+k*.77,y+Y*.46,U+.05,.957,Y*.406,2)
   if(j===1){
    for(let H of [.198,.864])b.box(m,y+H,d*.5-.102,W,.121,.154,0x532b23)
    const N=b.hi?13:6
    for(let r=1;r<N;r++)b.panel(x+r*W/N,y+.491,d*.5-.071,.058,.672,wood)
    if(i%2===0){
     const g=b.at(m,y+Y-.923,d*.5+.34)
     g.lathe(0,0,[[-.259,.087],[-.141,.231],[.096,.226],[.187,.093]],0xc73624,8,6,true)
     g.pole(0,0,.15,.936,.014,0x51342b,4)
     g.pole(0,0,-.384,-.173,.044,0xc48c3d,5,1)
    }
   }
  }
 }
 // Slight stone lip and one projecting timber drip beneath the eaves.
 b.box(0,pl,d*.5,w+.17,.099,.54,0xb6a28a)
 b.box(0,pl-.103,d*.5+.175,w+.337,.119,.653,0xa79682)
 if(!b.med)return
 for(let j=0;j<n;j++){
  const m=(j+.5)*W-w*.5
  b.box(m,top-.248,-d*.5-.142,.249,.419,.336,0x6d4430)
 }
 if(variant){
  const a=b.at(w/2+.307,0,0,-PI/2)
  a.box(-1.148,3.431,.794,5.563,.141,1.663,wood)
  roof(a.at(-1.148,3.64,.965),5.738,2.153,.573,{tile:0x59584e,turn:.061,crest:.109,ornament:0,rib:.197})
 }
}
function narrow(f,w,d,h,through=true){
 const n=max(2,round(w/2.808)),pl=.226,F=through?d-.32:min(d*.4,1.22)
 f.box(0,pl*.5,0,w+.256,pl,d+.212,grey)
 if(!through)f.block(0,-F*.5,w,d-F,0,h-.108,white)
 else f.box(0,.186,-d/2,w,.327,.321,rim)
 f.box(0,h-.172,d*.5-.119,w,.336,.239,wood)
 if(!through)f.box(0,.379,d/2-F,w,.261,.212,wallBase)
 roof(f.at(0,h,0),w+.249,d+.713,.207*d+.211,{turn:.091,crest:.125,ornament:0,tile:0x636258,rib:.184})
 if(!f.med)return
 for(let j=0;j<=n;j++){
  let x=(j/n-.5)*w,Y=h-.481
  f.box(x,h*.501,d*.5-.158,.141,h,.146,wood)
  f.box(x,.324,d*.5-.158,.206,.216,.216,rim)
  if(through)f.box(x,h*.51,-d*.5+.156,.148,h,.15,wood)
  if(j===n)continue
  let m=x+w/n*.5
  if(f.hi){
   let b=f.at(m,h-.727,d/2-.115)
   b.box(0,0,0,w/n,.085,.109,wood)
   for(let k of sides)for(let e of [0,1]){
    let p=k*(w/n*.5-.372-.291*e),y=-.116+e*.14
    b.box(p,y,0,.413,.042,.062,wood)
    b.box(p-k*.193,y+.092,0,.036,.196,.054,wood)
   }
  }
  if(!through)screens(f,m,h*.501,d*.5-F+.045,w/n*.647,1.622,4)
  for(let S of sides)f.bar([m+S*(w/n*.5-.065),Y-.29,d*.5-.121],[m+S*(w/n*.5-.612),Y+.191,d*.5-.122],.096,.093,wood)
 }
}
function westCourt(f){
 // Large square roof abutting west of the long wing. A second low pitched
 // strip follows the back of the wing. Only the south return has a clear
 // street-level photo, see public photo 040 in the evidence register.
 const a=f.at(-35.886,-.114,-9.626)
 f.block(-35.72,-9.651,20.91,20.46,-3.113,-.14,0x958675,0xa99b82,0,9)
 hall(a,16.937,16.773,10.224,{bays:5,hip:4.755,front:2.453,tile:0x4e4e44,eaves:.779,turn:.545,detail:0,rib:.225})
 narrow(f.at(-34.087,-.151,2.717),23.422,3.661,3.382)
 const b=f.at(-27.441,-.139,-38.014,-PI/2)
 b.block(0,0,37.178,5.753,-3.136,7.923,wheat)
 roof(b.at(0,7.978,0),37.39,6.91,1.769,{tile:0x666455,rib:.213,turn:.069,ornament:.036,crest:.141,end:wheat})
 for(let k of sides)b.box(k*18.613,7.518,0,.149,.194,5.892,grey)
 // South-west cloister and its smaller open court. The tall tree and grey
 // tile shadow on the aerial views obscure much of the lower storey.
 const c=f.at(-37.511,-4.537,33.414)
 f.block(-37.862,33.73,27.36,31.14,-7.118,-4.496,grey,0xa69981,0,9)
 narrow(c.at(0,0,11.823,PI),21.614,4.882,3.877,false)
 narrow(c.at(0,0,-11.393),20.89,4.23,4.135,false)
 narrow(c.at(10.376,0,0,PI/2),21.234,4.318,3.495)
 narrow(c.at(-10.919,0,.228,-PI/2),19.759,5.161,3.551,false)
 c.block(.356,.114,14.158,17.328,-.046,.129,grey,0xb6aa9c,0,9)
 c.block(5.313,1.551,6.95,9.349,.113,.291,grey,0xa59787)
 for(let s of sides){
  c.box(s*3.63,1.201,14.6,7.634,3.058,.379,wheat)
  c.box(s*3.63,.036,14.591,7.676,1.208,.57,0x686051)
  c.box(s*3.63,2.8,14.581,7.671,.288,.629,0x414442)
 }
 for(let [u,v,Y,h] of [[-22.219,10.552,-.101,12.617],[-42.97,11.37,-.16,12.01],[-27.21,8.717,-.187,14.443],[-35.723,14.56,-.27,12.232],[-37.818,4.619,-.163,11.129],[-28.807,17.18,-.452,11.2],[-29.756,26.904,-4.42,7.777],[-29.767,40.937,-4.35,6.387],[-46.071,16.006,-2.871,9.991],[-33.642,-24.741,-.074,11.476],[-35.993,-31.419,-.137,9.921],[-41.829,-34.72,-2.99,14.76]])f.tree(u,v,Y,h,2,1.144,.924)
}
export function monasteries(f){
 // From 01 and 02, the west balcony begins level with the pagoda,
 // the opposite one extends further south. The inline/offset return
 // and the covered side of 041 are quite different from 040.
 wing(f.at(-22.28,-.126,-29.039,-PI/2),56.287,9.893,11.547,false)
 wing(f.at(24.713,.364,-4.83,PI/2),29.315,14.21,10.31,true)
 wing(f.at(24.571,-.113,-50.608,PI/2),17.316,13.041,10.79)
 // Raised terrace carrying the east wing. Keep the break visible between
 // the two high roofs, with a small lower annexe facing the paving.
 f.block(25.085,-19.718,16.081,80.942,-6.855,-.11,0xa58e73,0xbcb09e,0,9)
 f.block(24.494,19.558,13.397,9.455,-6.843,-.136,0x9c886f,0xb2a189,0,9)
 narrow(f.at(26.788,-.121,17.877,PI/2),9.768,9.473,3.192,false)
 // Four rises leading from the south hall towards the east gallery (041).
 const E=f.at(17.202,-.124,13.244)
 E.block(.071,-7.922,10.31,13.217,-.324,.501,0x9c9381,0xb6a993,0,9)
 E.block(5.957,-15.763,20.193,8.276,-.32,.446,0x9c9381,0xada18e,0,9)
 stairs(E,10.929,.642,1.318,{n:4,side:0,c:0xaba08c})
 stairs(E.at(0,0,-15.805,PI),9.637,.508,1.281,{n:3,side:0,c:0xaaa08b})
 E.tree(-3.125,-10.164,.51,12.57,2,1.031,1.107)
 E.pole(-3.125,-10.164,.492,.533,.703,0x5a563b,8)
 f.tree(-10.791,-2.254,-.046,10.874,3,1.06,.744)
 const side=f.at(21.734,-.118,10.633)
 side.block(0,.191,3.12,3.294,-.44,3.216,white)
 arch(side,0,.121,1.845,1.726,2.199,0x442820,0xe6d1a4,.098,1,.446,.115)
 if(f.med)screens(side,.019,1.8,1.879,1.421,.724,3)
 roof(side.at(0,3.231,0),3.585,4.003,.787,{turn:.126,crest:.081,rib:.211,ornament:0})
 side.box(-1.276,3.285,1.093,6.323,.183,3.113,0x8a3824)
 for(let i=0;i<25;i++)side.bar([-4.38+i*.247,3.62,-.413],[-4.38+i*.247,3.397,2.692],.136,.117,i%2?0xa6553b:0x89412a)
 for(let i=0;i<4;i++)side.box(i*1.475-3.398,3.126,1.019,.104,.155,3.107,0x693823)
 narrow(f.at(26.77,-.114,-30.786,PI/2),16.717,10.248,5.41,false)
 narrow(f.at(19.278,-.104,-30.738,PI/2),21.361,4.82,3.571)
 narrow(f.at(16.948,-.121,-65.408,PI/2),12.661,4.879,3.59)
 westCourt(f)
}
