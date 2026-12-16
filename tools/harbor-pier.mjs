// 九号码头. Street face photograph 01, posts, pontoon and ramp photo 02, public video frames 03–07.
// Coloured bands break at the four projecting sash bays. The arch & ramp are open geometry.
import {PI,cos,sin,abs,tint,step,quadUV,clamp} from './architecture.mjs'
import {segmental,fanlight,sash,bollard,pitch} from './masonry.mjs'
import {ramp,pontoon,gangway,dockMotion} from './harbor-structures.mjs'
const chalk=0xe4dfd4,pink=0xe0cfc3,band=0x924f45,tracer=0xb17b67,brown=0x947a6f,gray=0x897a68,block=0xb89f8e,roof=0x9f4234,glass=0x577e96,alum=0xdbd8c9,iron=0x494741
const x=-1647.5,z=3020.6,y=16.63,a=.0247,origin=[x,y,z]
const gap=5.916,w=21.713,d=7.91,eaves=10.941,archTop=5.322
const levels=[[1.132,.093],[1.841,.084],[2.682,.116],[3.532,.277],[6.427,.284],[9.568,.283]]
function portSide(g,reverse){
 const p=g.at(0,0,d*.5)
 p.set(13,116)
 for(let s of [-1,1]){
  // Principal rust-red course, projecting ashlar bays and recessed lintels.
  for(let [Y,H] of levels){
   const half=Y>6.31?0:gap/2
   const n=w*.5-half
   p.box((half+n*.5)*s,Y,.018,n,H,.046,Y<3?0x996257:0x975e58,0,10)
  }
  for(let c of [5.194,8.643]){
   const t=p.at(c*s,0,.085)
   const shadow=c===8.643?0xdad1c8:0xdad0c7
   t.box(0,4.574,0,1.647,8.902,.202,shadow,0,10)
   if(g.med){
    for(let b of [-1,1]){
     t.box(b*.811,4.42,.122,.071,8.862,.124,tint(shadow,.92),0,10)
     t.box(b*.764,4.448,.183,.037,8.841,.052,tint(shadow,1.047))
    }
    t.box(0,.187,.145,1.697,.238,.167,brown)
   }
   for(let l=0;l<3;l++){
    const H=[2.02,5.15,8.401][l],rise=l===2?.608:0
    const win=l===2?2.111:l===1?1.747:1.852
    sash(t,0,H,.152,1.132,win,{rise,frame:l===2?0xe2d9ca:0xd7d2c8,wood:alum,head:l!==2,glass:l===2?(s===1?0x7fa8be:0x638298):0x434f51,grille:l!==2&&!reverse,recess:.088,sill:.051,trim:l===2?.149:.077,rows:l===1?2:1})
    if(l===2){
     if(t.hi&&!reverse&&s>0&&c>7.61){
      // Pale sloping blinds behind the glass in the eastern half of the photograph.
      for(let k=0;k<12;k++){
       const y=H-.942+k*.079
       t.bar([-.487,y,.159],[-.038,y+.263,.159],.018,.027,0x91b8c2,5)
      }
     }
     // Narrow arched surround above the raised bay, extending to the upper course.
     for(let k=-1;k<=1;k++){
      let dx=k*.48
      t.box(dx,H+.464,.079,.482,1.272-Math.abs(k)*.404,.056,shadow,0,10)
     }
    }
   }
  }
 }
 if(g.med){
  sash(p,0,8.351,.071,2.313,1.293,{wood:alum,frame:chalk,trim:.095,divs:3,recess:.08,glass:0x7191a8})
  for(let s of [-1,1]){
   p.box(s*(w*.5-.05),5.411,.039,.091,10.815,.092,0xb2a296)
   if(g.hi){
    p.pole(s*(w*.5-.065),.128,.47,10.97,.051,0x9c8d81,6)
    p.box(s*(w*.5-.065),.789,.134,.134,.314,.139,gray)
   }
  }
 }
 if(!reverse){
  const t=p.at(0,0,.583)
  for(let s of [-1,1]){
   t.box(s*3.301,3.782,0,.699,7.668,1.004,0xc7b7a9,0,10)
   t.box(s*3.308,.253,.017,.764,.576,1.048,0x887c75)
   if(g.med){
    t.box(s*3.497,5.093,.518,.063,4.987,.043,0xad9789)
    t.box(s*3.609,4.491,.527,.021,6.238,.054,0xcfc4b9)
    if(t.hi)t.box(s*3.632,.572,.541,.068,.053,.081,0x6c655c)
   }
  }
  segmental(t,gap,1.004,4.848,archTop,7.615,0xc7b7a9,0xb5a290,0xbda897,.037,undefined,10)
  t.box(0,7.656,.016,7.471,.132,1.132,0xd3cabd)
  t.text('九号码头',0,6.59,.581,3.348,.633,0xf1eee6,0,{modern:true})
  t.text('安庆—大渡口轮渡',0,5.781,.591,5.036,.543,0xf1ece5,0,{modern:true})
  if(g.hi){
   const over=p.at(6.423,0,.22)
   over.box(0,3.185,.622,6.309,.134,1.36,0x807e76)
   over.box(0,3.233,.632,6.384,.051,1.438,0xc8c9b7)
   for(let k=-1;k<=1;k++){
    let b=over.at(2.353*k,0,0)
    b.beam([0,3.615,-.038],[0,3.212,1.173],.033,0x625d51)
    b.box(0,3.678,0,.11,.141,.114,0x5c544d)
   }
   const banner=p.at(5.231,2.39,.455)
   banner.box(0,0,0,1.078,.763,.105,0x431e1e)
   banner.text('安庆轮渡',0,.088,.071,.921,.28,0xe66348,0,{modern:true})
   banner.box(0,-.638,0,1.011,.323,.089,0xd5b447)
   p.box(8.761,2.236,.477,1.122,.388,.073,0x24648a)
   p.box(8.775,2.3,.523,.691,.053,.025,0xfaeee1)
  }
 }
 portalCoping(p,reverse)
}
// 01-gate-front: the turned-up front reads as a heavy series of parallel
// stone courses, carried past the side wall and folded over the fanlight.
// A separate coping keeps the roof behind the street elevation.
function portalCoping(p,reverse){
 const half=11.567,rise=1.959,heel=4.203
 const rim=reverse?10.995:11.172,peak=rim+rise
 p.face([[-5.352,10.538,.015],[5.352,10.538,.015],[0,peak+.018,.015]],pink,10)
 fanlight(p,0,10.646,.084,1.391,.682,0x365873,0xc8bcb5,0xb6b8b8,4)
 if(p.hi){
  p.box(0,10.621,.221,1.701,.053,.136,0x847d76)
  for(let j=1;j<4;j++){
   p.beam([0,10.677,.168],[.692*cos(j*PI/4),10.677+.639*sin(j*PI/4),.169],.014,alum,5)
  }
 }
 const segment=(a,b,k)=>{
  const h=k[0],z=k[1],depth=k[2],thickness=k[3]
  p.bar([a[0],a[1]+h,z],[b[0],b[1]+h,z],depth,thickness,k[4],k[5]||1)
 }
 for(let s of [-1,1]){
  const A=[0,peak],B=[s*heel,rim],C=[s*half,rim],layers=[
    [-.327,.302,.629,.491,0xbcafa4,10],[-.031,.412,.551,.139,0xc8c4be],
    [-.455,.543,.283,.081,0x958b7d],[-.572,.451,.36,.113,0xafa69b]]
  if(p.med)layers.push([-.174,.558,.288,.069,0xaaa298],[-.246,.643,.185,.087,0xc5bcb2])
  if(p.hi)layers.push([-.645,.557,.206,.062,0x706a65],[-.296,.665,.162,.038,0x877f77])
  for(const [a,b]of [[A,B],[B,C]]){
   for(const feature of layers)segment(a,b,feature)
   if(p.hi){
    const fix=[0x827b70,0xae9f90,0x968c81]
    const n=a===A?7:13
    for(let k=0;k<n;k++){
     const t=k/n,x=a[0]+(b[0]-a[0])*t,h=a[1]+(b[1]-a[1])*t
     p.box(x,h-.271,.748,.044,.52,.057,fix[k%3])
     if(k%3===1)p.pole(x,.543,h,h+.142,.013,0x635c58,4)
    }
    p.beam([a[0],a[1]+.114,.543],[b[0],b[1]+.114,.543],.012,0x676665,4)
   }
  }
  p.box(s*10.977,rim-.49,-.168,1.198,.217,1.356,0x8a8079)
  p.box(s*7.789,rim-.148,.027,7.313,.247,.486,0x9e958c)
  if(p.hi)for(let j=1;j<=4;j++)p.box(s*11.176,rim-.36,-.309*(j-1),.811,.19,.116,0x8f8379)
 }
 p.box(0,peak-.137,.626,.103,.344,.201,0xada8a4)
 if(!reverse&&p.hi)p.pole(0,.491,peak,peak+.199,.041,steelBlue,7,1,.022)
}
const steelBlue=0x565350
function hall(f){
 const g=f.set(13,116)
 for(let s of [-1,1]){
  const width=(w-gap)/2
  g.box(s*(gap+width)*.5,eaves*.5-.084,0,width,eaves+.168,d,pink,0,10,false)
  const side=g.at(s*w*.5,0,0,-s*PI/2)
  for(let [Y,H] of levels)side.box(0,Y,.018,d,H,.066,band)
  for(let j=0;j<3;j++)sash(side,0,[2.08,5.18,8.476][j],.051,1.273,1.96,{rise:j===2?.636:0,rows:2,wood:alum,frame:chalk,cap:true,glass,grille:j===0,head:true})
  if(f.med)for(let b of [-1,1]){
   side.box(b*(d*.5-.266),5.377,.079,.278,10.792,.199,0xcfbbae,0,10)
   side.box(b*(d*.5-.244),3.19,.11,.375,.132,.234,brown)
  }
  side.box(0,eaves-.128,.086,d+.748,.281,.612,0xc3b5a7)
  const p=g.at(s*gap*.5,0,0,s*PI/2)
  for(let [Y,H] of levels)if(Y<5)p.box(0,Y,.024,d,H,.058,band)
  p.box(0,.272,.013,d,.446,.064,gray,0,10)
  if(f.med){
   p.panel(s*.417,1.417,.028,1.643,2.857,0x53443a)
   for(let b of [-1,1]){
    p.box(s*.417+b*.815,1.433,.051,.134,2.893,.092,0x937860)
    p.panel(s*.417+b*.367,1.441,.074,.708,2.46,0x6d5e4b)
    p.panel(s*.417+b*.367,1.822,.081,.608,1.445,0x4a6265,5)
   }
   p.box(s*.417,2.875,.064,1.782,.188,.158,brown)
   p.box(s*2.34,1.737,.077,1.417,1.587,.123,0x4b80a3)
   p.panel(s*2.34,1.683,.148,1.283,1.194,0xb8cacb)
   if(f.hi)for(let j=0;j<9;j++)p.panel(s*2.34,1.182+j*.123,.157,1.055-(j%3)*.073,.028,0x476282)
   p.box(-s*1.614,1.59,.057,.236,2.062,.09,0xc0a26b)
   p.box(-s*2.611,1.88,.074,1.338,.75,.088,0x852f25)
  }
 }
 segmental(g,gap,d,4.778,5.239,5.547,pink,0xb2a28e,0xa49183,.124,undefined,10)
 g.box(0,(eaves+5.539)/2,0,gap+.001,eaves-5.538,d,pink,0,10)
 if(f.med)for(let j of [-1,0,1]){
  let t=g.at(0,0,j*2.521)
  segmental(t,gap,.239,4.687,5.093,5.213,0xab9784,0x8f7e6d,0x9b8d7b,.116)
  t.box(0,5.075,0,.541,.084,.16,0xf4eacc,0,7)
 }
 portSide(g.at(0,0,0,PI),false)
 portSide(g,true)
 pitch(g.at(0,eaves+.024,0),w+.745,d-.213,1.731,roof,0,false,4.201)
 pitch(g.at(0,eaves-.029,0),8.727,d-.098,2.083,roof,0,true,0,0xd6c4b3)
 g.set()
}
function bowl(g){
 const stone=0x918c81
 g.lathe(0,0,[[0,.594],[.07,.636],[.114,.556],[.166,.508],[.211,.366],[.312,.317],[.407,.324],[.466,.251],[.581,.235],[.651,.362],[.741,.552],[.913,.706],[.981,.718],[1.052,.743],[1.107,.776],[1.174,.759]],stone,g.hi?20:10,1,true)
 g.pole(0,0,1.154,1.206,.67,0x586128,14)
 if(g.hi){
  for(let j=0;j<18;j++){
   const t=j*PI/9
   g.beam([.434*cos(t),.711,.434*sin(t)],[.718*cos(t),1.036,.718*sin(t)],.043,0x999486,4,1,.069)
  }
  for(let j=0;j<41;j++){
   const t=j*2.3984,r=.678*Math.sqrt(j/41)
   const x=r*cos(t),z=r*sin(t),Y=1.42+.064*sin(t*2.221)-r*.26
   g.beam([x*.79,1.173,z*.79],[x,Y,z],.108,j%2?0x657437:0x7c8a47,4,1,.118)
   g.pole(x,z,Y-.057,Y+.039,.062,j%4?0xf2c438:0xe2b83e,5,1,.113)
  }
 }
}
function placard(f){
 const iron=0x413933
 f.pole(0,0,-.184,.092,.196,iron,9,1,.107)
 f.pole(0,0,.058,2.011,.083,iron,8,1,.048)
 f.pole(0,0,1.981,2.052,.104,0x927758,8)
 f.box(0,2.005,0,1.278,.064,.107,iron)
 for(let s of [-1,1]){
  const x=s*.31
  f.box(x,2.062,-.027,.591,.075,.478,iron)
  const D=[x-.293,2.209,-.289],A=[x+.293,2.209,-.289]
  const U=[x-.293,1.991,.255],V=[x+.293,1.991,.255]
  f.face([U,V,A,D],0xbec4c1)
  f.bar(U,V,.05,.047,iron);f.bar(U,D,.048,.053,iron)
  f.bar(A,D,.063,.061,iron);f.bar(A,V,.05,.049,iron)
  for(let j=0;j<6;j++){
   const y=j===5?0x537986:0x9b9681
   const h=2.054+.023*j,z=.21-.059*j
   f.bar([x-.23,h,z],[x+.219,h,z],.021,.006,y)
  }
 }
}
function build(f){
 const slab=f.at(0,0,0,a)
 hall(slab)
 const g=slab.at(0,0,0,PI)
 if(f.hi){
  placard(g.at(-6.394,.062,8.471))
  placard(g.at(7.841,.046,8.398))
  g.tree(-10.686,8.019,.091,6.135,2,.947,.947)
  g.box(-10.477,.074,8.023,.699,.169,.767,0x67635a)
 }
 g.box(0,-.127,6.322,21.66,.311,4.841,0xaaa499,0,9)
 for(let s of [-1,1]){
  const p=g.at(s*7.122,.041,5.862)
  p.box(0,.01,0,7.903,.118,3.916,0xaca99a,0,9)
  if(g.med){
   bowl(g.at(s<0?-6.707:6.803,.096,7.172))
   const bin=g.at(s<0?-9.719:8.871,.068,7.417)
   for(let j=0;j<2;j++){
    let u=j*.597
    bin.box(u,.424,0,.569,.829,.499,j?0x31765a:0x384e75)
    bin.box(u,.789,.241,.425,.153,.083,0x202a32)
    bin.box(u,.908,0,.636,.083,.556,0x3c4445)
    bin.box(u,.526,.263,.164,.087,.019,0xc9dccd)
    bin.box(u,.601,.263,.066,.069,.016,0xc1c9bb,PI/4)
    if(g.hi){
     bin.box(u,.863,.032,.643,.049,.498,0x53564e)
     bin.box(u,.054,.032,.594,.088,.524,0x333c44)
    }
   }
   if(s===-1)for(let k of [-3.576,.453,4.462])bollard(g,k,8.256,.316,0xc5c3b9)
  }
  if(g.hi){
   for(let j=0;j<=4;j++){
    const q=g.at(s*(3.8+j*1.508),.105,7.817)
    q.box(0,0,0,1.387,.036,.079,0xe2dec9)
    q.box(.702,.019,-1.179,.057,.031,2.321,0xded9bc)
   }
  }
 }
 // Keep the OSM slipway and floating deck in their own orientation, independent of the gate bearing.
 const world=f.at(-x,-y,-z)
 // Vertically hanging branches on the west bank, a break by the landing,
 // and shorter crowns against the east row in two dates of the imagery.
 for(let [xx,zz,yy,ht,k,width,tone]of [
  [-1653.49,3035.66,16.248,8.024,1,1.066,.917],
  [-1650.93,3034.8,16.251,7.014,1,.894,1.082],
  [-1657.792,3033.886,16.301,7.067,1,.94,.989],
  [-1639.019,3035.302,16.191,6.013,1,1.074,.963],
  [-1636.867,3035.991,16.16,7.139,2,.842,.878]
 ])world.tree(xx,zz,yy,ht,k,width,tone)
 const start=ramp(world,true),end=[-1641.76,8.243,3089.816]
 world.set(13,119)
 gangway(world,start,end,4.721,true,9)
 world.set(13,118)
 pontoon(world,-1642.164,8.243,3094.549,46.971,9.613,-.04331,9)
 const vtx=f.m.total
 world.set(13,119)
 const front=world.at(...start,PI-.045)
 front.box(0,4.292,.27,4.681,.752,.192,0xb22930)
 front.text('安东公司欢迎您',0,4.315,.405,3.904,.425,0xf2ce60,0,{modern:true,landing:9})
 if(f.med)for(let s of [-1,1]){
  front.box(s*1.883,2.138,.189,.128,4.29,.153,0x427495)
  front.box(s*2.267,1.982,.185,.976,.698,.156,0x365e92)
  for(let j=0;j<3;j++)front.box(s*2.267,2.17-j*.179,.279,[.842,.693,.866][j],.041,.019,0xd9eaf1)
  const t=front.at(s*2.261,.081,.127)
  t.box(0,.012,0,.898,.091,.618,0x6b8a8c)
  t.box(0,.362,.417,.312,.609,.325,0x515452)
  t.box(0,.673,.428,.433,.089,.432,0x69848d)
  for(let h of [.08,.429,1.537])t.box(0,h,0,.943,.069,.076,0x3d728f)
  for(let i=-1;i<=1;i++)t.box(i*.43,.859,0,.061,1.702,.069,0x3481ac)
  if(f.hi)for(let i=-6;i<=6;i++)t.box(.066*i,.838,.021,.019,1.481,.023,0x497791)
  front.box(s*2.169,-.182,-.759,.759,.332,2.386,0x4b7e96)
  front.beam([s*1.884,-.145,.054],[s*2.521,-.145,.054],.157,0x3c4346,9,1,.157,true)
 }
 dockMotion(world,vtx,9,'abut')
 world.set(13,118)
 const floater=f.m.total
 // The two smaller floats flank the bridge midspan in OSM 880881035.
 for(let [X,Z,W,D] of [[-1637.41,3078.023,4.591,4.401],[-1647.72,3078.81,5.864,5.133]]){
  const v=world.at(X,8.243,Z,-.04331)
  v.box(0,-.803,0,W,1.565,D,0x508cb3)
  v.box(0,-1.688,0,W-.118,.379,D-.11,0x393f43)
  v.box(0,-.038,0,W+.081,.128,D+.112,0x768e9c)
  if(f.med)for(let k of [-1,1]){
   v.box(0,-.369,k*D/2,W+.084,.087,.121,0x9eb3bd)
   for(let i=0;i<6;i++)v.box((i/5-.5)*(W-.223),.318,k*(D/2-.112),.044,.654,.046,0x507c92)
   v.box(0,.658,k*(D/2-.112),W-.201,.045,.047,0xa8c1c5)
  }
 }
 dockMotion(world,floater,9,'stage')
}
export const pierNine={id:'pier9',title:'九号码头',category:'江岸',area:'沿江中路',keywords:'安庆 大渡口 轮渡 安东 渡口 九号',origin,focus:[x,22.155,z],pose:[-1651,21.7,2991,-1647.5,22.5,3016.53,43],priority:4,range:79,near:164,medium:802,
 story:'临街门楼的拱洞通向下江坡道，穿过浮桥便是横渡长江的轮渡码头。隔江相望的是大渡口。',dimensions:'门楼约宽 22 米，江上浮台长约 47 米',detail:'门楼尺寸按实拍与俯视影像估算。坡道和浮桥参考开放地图和渡江实录，渡船参考安庆至东至航线的照片，停靠状态与水位均为示意。',build}
