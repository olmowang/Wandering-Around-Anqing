import {PI,TAU,step,tint,rand,mix,cos,sin,rect,stairs,lattice,lantern} from './architecture.mjs'
import {plinth,oval,stroke,scroll,panelSculpt} from './ornaments.mjs'
import {roof} from './traditional.mjs'
import {silk,stand} from './zhao-hall.mjs'
import {boxLamp,tiledWall,lime,stoneDrum} from './compound.mjs'
const gray=0x827d76,tile=0x515454,wood=0x482724,relief=0x928577,stone=0xc6bdac,plaster=0xded7c9,gold=0xb19356
function cord(f,x,X,y,z,c,r=.028){f.beam([x,y,z],[X,y,z],r,c,5)}
function shou(f,c){
 // Each disc is a relief of four paired curved strokes around a central seal.
 const disk=(r,z,d,col)=>f.beam([0,0,z],[0,0,z+d],r,col,f.hi?36:16,1,r,true)
 disk(.674,0,.028,c);disk(.632,.028,.023,tint(c,.88));disk(.602,.051,.032,tint(c,1.171))
 disk(.564,.081,.012,0x716759);disk(.443,.088,.028,c);disk(.398,.116,.013,0x766a5b)
 if(!f.hi)return
 for(let i=0;i<5;i++){
  const polar=(a,r,z)=>[sin(a)*r,cos(a)*r,z]
  const a=i*TAU/5
  let pts=[[0,.51],[.107,.526],[.226,.488],[.356,.516],[.52,.475],[.726,.503],[.911,.474],[1.139,.514],[TAU/5,.51]]
  stroke(f,pts.map(([d,r])=>polar(a+d,r,.107)),tint(c,1.297),.034,.032,4)
 }
 const C=tint(c,1.3)
 for(let [y,w]of [[.302,.204],[.217,.268],[.133,.228],[.053,.313],[-.046,.33],[-.226,.278]])cord(f,-w,w,y,.153,C,.024)
 for(let [x,y,Y] of [[0,.357,.196],[-.229,.23,.13],[.129,.221,.099],[.224,.154,.036],[-.223,.033,-.058],[-.042,.13,.031],[-.079,-.047,-.227],[-.233,-.06,-.226],[.142,-.06,-.31]]){
  f.pole(x,.153,Y,y,.024,C,6)
 }
 f.beam([.021,-.103,.154],[.091,-.156,.154],.024,C,5)
}
function returnStrip(f,s){
 // Buttress in front of the eaves, with a dark tiled saddle, two caps and an ornamented corbel.
 f.set(7,35)
 f.block(0,-.70,.452,2.162,-.46,6.779,gray,gray,0,10)
 f.set()
 for(let [y,w,h,z,d,c]of [[.123,.562,.238,-.491,1.896,stone],[.299,.554,.094,.344,.222,0x817260],[4.438,.55,1.056,.427,.412,relief],[5.007,.547,.157,.341,.568,0x937d5f],[5.188,.658,.128,.393,.493,0x73685c],[5.437,.492,.422,.211,.554,0xafa18e],[6.082,.437,.897,.326,.339,0x9b8d7a],[6.546,.596,.218,-.689,2.653,0x9c8b72],[6.681,.726,.111,-.691,2.76,0x625446]])f.box(0,y,z,w,h,d,c)
 if(f.hi){
  for(let i=0;i<5;i++)f.box(0,3.922+i*.091,.592+i*.023,.471,.092,.099,tint(0x938775,rand(i)*.24+.781))
  for(let x of [-1,1]){
   f.box(x*.236,4.628,.64,.05,.64,.061,0x7b705f)
   scroll(f,.118*x,4.722,.668,.117,0xa29989,.021,PI,x,1.52,13,1.288)
   f.box(x*.177,6.011,.52,.035,.794,.057,0x877966)
  }
  f.box(0,6.05,.511,.258,.613,.062,0xb0a087)
  f.box(0,6.055,.548,.234,.59,.021,0xa38f71)
 }
 roof(f.at(0,6.948,-.711,PI*.5),3.183,1.154,.275,{tile,turn:.031,edge:0x595351,under:wood,end:0x7a6b58,ornament:.032,rib:.207,crest:.067,thick:.139})
}
export function firedWall(f,width,top,c=plaster){
 f.set(7,34);f.block(0,-.227,width,.437,-.336,top,c,c,0,10)
 f.set()
 f.box(0,.193,.029,width,.352,.194,0x59534b)
 f.box(0,.101,.084,width,.224,.214,0xb1a795)
 for(let [h,d,col] of [[.428,.036,0xab9d8f],[top-.26,.091,0x928576],[top-.19,.122,0xaea291],[top-.106,.153,0x7a7067],[top,.227,0x524e47]]){
  f.box(0,h,d*.5-.008,width,.091,d+.056,col)
 }
 if(f.hi){
  for(let k of [-1,1])for(let m of [-1,1]){
   const x=k*width*.5,y=m===1?top-.402:.543
   let pts=[[x,y],[x-k*.958,y],[x-k*.503,y-m*.214],[x-k*.203,y-m*.602],[x,y-m*.97]]
   panelSculpt(f,pts,0,.059,0x9c9180,0x736953)
   scroll(f,x-.204*k,y-.197*m,.069,.142,0x6a6152,.023,1,k*m,1.245,13)
   stroke(f,pts.slice(1).map(([a,h])=>[a,h,.071]),0x756554,.023,.026,4)
  }
 }
}
function portal(f){
 // Hollow opening in staggered dressed-stone surrounds, six clipped quoins at the head.
 const a=.871,h=2.988,w=2.34
 f.set(7,35)
 for(let k of [-1,1]){
  f.block((w+a)*.5*k,-2.133,w-a,.401,-.187,5.277,0x817b71,gray,0,10)
  f.block(2.268*k,-.952,.231,2.2,-.324,5.147,0x7c766f,gray,0,10)
 }
 f.block(0,-2.133,a*2,.401,h,5.414,0x817b71,gray,0,10)
 f.set()
 for(let k of [-1,1]){
  f.block(k*(a+.139),-1.931,.278,.131,.118,h+.379,0xb1a18c)
  for(let i=0;i<4;i++){
   const d=.236-i*.054
   f.block(k*(a-d*.5),-2.084,d,.536,h-(i+1)*.081,h-i*.081,0xae9d86)
  }
  f.box(.889*k,1.527,-2.376,.147,2.822,.197,0x352624)
  let u=f.at(k*.861,0,-2.995,-k*PI*.492)
  u.box(0,1.528,.024,1.087,2.867,.128,0x602624)
  f.box(k*1.79,2.08,-1.908,.387,1.301,.057,0x46413e)
  f.text(k===1?'江山如畫':'物我同春',k*1.79,2.08,-1.873,.319,1.217,0xb59a66,0,{vertical:true})
  for(let side of [-1,1]){
   f.box(k*1.79+.19*side,2.082,-1.869,.015,1.296,.02,0xb8b9ae)
   f.box(k*1.79,2.082+.643*side,-1.87,.399,.015,.024,0xb8b9ae)
  }
  if(f.hi){
   let n=f.at(k*1.79,2.082,-1.923)
   n.set(7,35)
   n.block(0,.009,.923,.026,-.695,.694,0x77716b,0x756e6c,0,10)
   n.set()
   for(let j of [-1,1]){
    n.box(j*.454,0,.042,.009,1.378,.023,0xb7b6a9)
    n.box(0,.672*j,.041,.917,.009,.025,0xbdb8af)
    for(let m=-1;m<=1;m++){
     let z=.356*m
     n.bar([j*.195,z-.279,.043],[j*.45,z-.051,.043],.009,.009,0xcac3b0)
     n.bar([j*.45,z-.051,.043],[j*.207,z+.153,.043],.011,.011,0xc7c1b8)
    }
   }
   n.box(0,-.733,.032,.927,.068,.057,0x716a61)
  }
  let g=f.at(k*1.05,.141,-1.572)
  stoneDrum(g,0xa89d91,.881,k)
  const lamp=f.at(k*1.356,4.083,-.489)
  lamp.pole(0,0,.245,1.142,.013,wood,5)
  lantern(lamp,0,0,0,.327)
  if(f.hi){
   lamp.text('福',0,-.018,.443,.32,.341,0xe7ba54)
   lamp.pole(0,0,-.989,-.495,.045,0xc72c21,7,6,.035)
   lamp.pole(0,0,-.592,-.51,.084,0xe57629,8,6,.052)
  }
  f.box(k*1.21,4.946,-.948,.182,.168,2.582,wood)
 }
 f.box(0,3.151,-1.952,a*2,.322,.182,0xac9b82)
 f.box(0,3.913,-1.936,2.958,1.173,.143,0x948773)
 f.box(0,3.929,-1.851,2.491,.737,.052,0x44403e)
 f.text('世太史第',0,3.926,-1.811,2.333,.505,0xb89150,0,{rtl:true})
 if(f.hi){
  for(let k of [-1,1]){
   f.box(0,3.932+k*.389,-1.837,2.561,.024,.041,gold)
   f.box(1.263*k,3.932,-1.821,.027,.81,.041,gold)
  }
  f.box(0,4.528,-1.822,3.284,.123,.201,0x6c5541)
  // Incised angular fretwork surrounds the tablet on three sides in #05.
  for(let h of [3.439,4.413]){
   for(let t of [-1,1])f.panel(0,h+.086*t,-1.825,2.921,.013,0xa88f64)
   for(let i=-10;i<=10;i++){
    let x=i*.1337,s=i%2?1:-1
    for(let k of [-1,1]){
     f.panel(x+.063*k,h,-1.82,.009,.148,0xba955b)
     f.panel(x,h+.069*k,-1.818,.129,.009,0xb99556)
    }
    f.panel(x+.018*s,h+.033,-1.81,.092,.011,0xb89559)
    f.panel(x-.027*s,h-.005,-1.811,.012,.081,0xbfa26c)
    f.panel(x-.046*s,h-.043,-1.812,.052,.011,0xcaab6d)
   }
  }
  for(let k of [-1,1]){
   f.box(1.366*k,3.929,-1.835,.203,1.142,.017,0x857353)
   for(let j=-3;j<=3;j++){
    let n=f.at(k*1.366,3.919+j*.155,-1.822)
    for(let s of [-1,1]){
     n.box(.074*s,0,0,.013,.157,.013,0xa48a4f)
     n.box(0,.073*s,0,.147,.012,.013,0xb79856)
    }
    n.box(.013,-.038,0,.115,.011,.013,0xaf9059)
    n.box(-.038,.011,0,.013,.085,.011,0xb29766)
   }
  }
  let g=f.at(-2.089,2.067,-.886,-PI*.5)
  g.box(0,0,0,1.406,.583,.061,0x826643)
  for(let i=0;i<3;i++)g.box(.011,-.137+.144*i,.043,1.069,.022,.014,0xcfb77c)
 }
 f.box(0,.239,-2.154,1.744,.212,.182,0x66442e)
 f.box(0,5.055,-.936,4.527,.207,2.673,wood)
 f.box(0,4.873,.162,4.581,.203,.227,wood)
}
function marker(g){
 // In the 2023 and 2026 views the dark plaque stands on the right of a viewer facing the entrance.
 let c=0x413c37
 g.set(15,63)
 plinth(g,1.416,.984,-.383,.455,c)
 plinth(g,.997,.694,.444,.799,0x544e47)
 plinth(g,1.328,.857,.799,.914,0x4a423b)
 g.box(0,1.223,0,1.134,.724,.205,0x383632)
 g.set()
 g.text('全国重点文物保护单位',0,1.409,.114,.985,.102,0xc4a36b)
 g.text('世太史第',0,1.175,.114,.741,.169,0xd5b37b)
 g.text('赵朴初故居',0,1.03,.115,.675,.1,0xcfba7e)
 if(g.hi)for(let i=0;i<4;i++)g.box(-.006,.523+i*.056,.359,.716,.019,.019,0x907e6c)
}
export function gate(f){
 const W=20.18
 f.block(0,-4.799,W,10.055,-.859,.158,0x7c6f65,0xab947c,0,9)
 f.box(0,.057,.442,4.481,.143,.453,0x94816d)
 portal(f)
 for(let k of [-1,1]){
  const g=f.at(k*6.291,0,-.201)
  firedWall(g,7.475,5.157,0xe7e3e0)
  shou(g.at(0,2.763,.019),0xb9b3ae)
  returnStrip(f.at(k*2.527,0,0),k)
  lime(f);f.block(k*6.12,-5.281,7.667,8.964,-.623,5.01,plaster)
  f.set()
  f.box(k*2.172,2.531,-5.986,.305,5.03,7.672,plaster)
  const h=f.at(k*5.49,.074,-9.882,PI)
  h.box(0,1.813,.008,8.76,3.76,.254,0x4f342a)
  for(let i=-1;i<=1;i++)lattice(h,i*2.578,1.834,.146,2.49,2.653,wood,0x312b29,3)
  for(let n of [-1,1])stand(h.at(n*3.401,0,.734),4.828,wood,.152)
  if(f.med)boxLamp(f,k*1.588,3.149,-7.976,1.336)
 }
 f.box(0,4.371,-6.011,4.706,1.533,7.215,wood)
 for(let j=0;j<7;j++)f.box(0,4.111,-2.579-j*1.138,4.458,.26,.281,0x3a241f)
 const p=f.at(0,.133,-5.929)
 p.box(0,1.617,0,2.96,3.234,.149,0x241b1f)
 if(f.med){
  p.panel(0,1.703,.082,2.701,2.859,0x311f22)
  for(let k of [-1,1]){
   p.panel(.301*k,1.794,.104,.183,2.637,0xc7301b)
   p.panel(1.022*k,1.793,.103,.263,2.674,0xc4aea4)
   p.box(1.221*k,1.76,.124,.124,2.917,.262,0x382522)
  }
  p.box(0,3.41,.137,2.061,.466,.089,0x393432)
 }
 f.box(0,5.234,-.138,W,.121,.55,tile)
 roof(f.at(0,5.335,-5.078),W+.142,10.799,1.966,{tile,under:wood,edge:0x423e38,rib:.221,ornament:.071,turn:.043,straight:true,crest:.122})
 marker(f.at(4.199,0,1.042))
}
