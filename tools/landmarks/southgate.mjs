// 城楼紧靠大南门街的南口。
import {PI,sin,cos,abs,min,max,ceil,tint,lattice,rect,rand} from '../architecture.mjs'
import {vault,archivolt} from '../brickwork.mjs'
import {xieshan} from '../xieshan.mjs'
import {canopy} from '../verandas.mjs'
const ox=-2395.8,oy=16.701,oz=2934.32,a=.16659
const pos=(u,h,v)=>[ox+u*cos(a)-v*sin(a),oy+h,oz+u*sin(a)+v*cos(a)].map(n=>+n.toFixed(3))
const light=0xd5b977,wood=0x413332,red=0x61423a,gate=0x52403b,slate=0x484b51,tile=0x47494d,rail=0x484038
const brick=0xaba698,quoin=0xb9b6ad,stone=0xa29f92,plinth=0x918c82,pale=0xc3bbab,glass=0x374441
// Short faceted lamps with rounded shoulders. The two street cross-arms
// have different lengths. A pair of staggered vertical drops hangs from
// each side of the lower rail.
function paper(f,u,y,z,r,evening=true){
 const g=f.at(u,y,z),flag=evening?6:1
 const N=f.hi?8:6
 const red=0xb12d23,edge=0x8c221a,gold=0xd59a41
 if(!f.hi){
  g.pole(0,0,-r*1.15,r*1.15,r,red,N,flag)
  return
 }
 g.lathe(0,0,[[-1.29,.478,0x8a4620],[-1.165,.55,edge],[-1.066,.914,0xb8482b],[-.882,1],[.894,1],[1.082,.896,0xba562b],[1.172,.554,0xaf6530],[1.287,.46]].map(([h,a,b])=>[h*r,a*r,b]),red,N,flag,true)
 for(let a of [0,PI*.5,PI,PI*1.5]){
  const t=g.at(0,0,0,a+PI/8)
  t.panel(0,-.021*r,.934*r,.552*r,.279*r,gold,flag)
  t.panel(0,.156*r,.943*r,.331*r,.117*r,gold,flag)
 }
 g.pole(0,0,-r*1.786,-r*1.258,r*.061,0xb04024,4,1,r*.136)
}
function standards(f,x,z,front){
 const y=f.hill(x,z)+.146,g=f.at(x,y,z)
 const red=0x83261f,base=0xc09451,cap=0xe3bd74
 const H=5.557
 g.pole(0,0,-.226,H-.208,.098,red,10,1,.076)
 g.pole(0,0,-.14,1.457,.12,base,8)
 g.pole(0,0,1.456,1.549,.123,cap,8)
 if(f.hi)g.lathe(0,0,[[H-.296,.104],[H-.254,.138],[H-.176,.093],[H-.174,.127],[H-.13,.133],[H-.061,.071],[H+.087,.015]],cap,10)
 for(const t of [-1,1]){
  for(let k of [0,1]){
   const zMax=k?1.324:1.56,ht=k?4.091:4.896
   g.box(0,ht,zMax*.491*t,.067,.092,zMax,red)
   if(f.hi){
    g.box(0,ht+.042,zMax*.491*t,.074,.019,zMax,base)
    g.box(0,ht-.05,zMax*.491*t,.072,.018,zMax,0x684839)
    g.pole(0,zMax*t,ht-.121,ht+.096,.048,base,6,1,.081)
    g.pole(0,zMax*t,ht+.097,ht+.139,.085,cap,6,1,.041)
   }
  }
  for(let k=0;k<3;k++){
   const d=(.391+k*.445)*t
   paper(g,0,4.506,d,.208)
   if(f.hi)g.pole(0,d,4.739,4.852,.014,0x44231c,4)
  }
  for(let k=0;k<2;k++){
   const d=(.432+.498*k)*t
   if(f.hi)g.pole(0,d,2.143,4.076,.014,0x44190d,4)
   for(let j=0;j<3;j++)paper(g,0,3.648-j*.636,d,.209)
  }
 }
}
function walk(f){
 // Stone copings, staggered piers and edge lights above the two side passages.
 const base=4.538
 f.box(0,base-.33,0,10.693,.661,3.063,0x595149,0,1,true,0x938a7f)
 if(!f.med)return
 for(let s of [-1,1]){
  let g=f.at(0,base,s*1.472,s===1?0:PI)
  g.box(0,1.107,0,10.71,.073,.085,0x5a4333)
  if(f.hi){
   g.box(0,1.139,0,10.71,.015,.081,0x866443)
   for(let k=0;k<63;k++)g.box((k-31)*.169,-.382,.082,.061,.474,.102,0x89705a)
   g.box(0,-.147,.069,10.7,.05,.105,light,0,7)
  }
  g.box(0,.127,0,10.766,.127,.123,0x534d46)
  g.box(0,-.653,.053,10.711,.058,.065,light,0,7)
  for(let k=0;k<9;k++){
   let u=1.189*(k-4)
   g.pane(u,.614,.006,1.167,.948)
   if(f.hi)g.box(u+.573,.584,0,.045,1.004,.056,0x534739)
  }
 }
}
// In dn-2025-01 the connected gallery meets a small round-headed entry
// and a separate timber bay. Its reveal is plumb within the battered wall.
// Only this side is clearly visible. Do not mirror the extra shop opening.
function innerLanding(f,side,cap,d){
 const g=f.at(0,0,0,-PI/2),walk=4.538
 const A=-5.291,B=-1.625,head=8.128
 const centre=.016,R=.979,top=6.904,U=centre-R,V=centre+R
 const P=(u,h,n=0)=>[u,h,side(h)+n]
 const face=(u,v,l,h,c=brick)=>g.face([P(u,l),P(v,l),P(v,h),P(u,h)],c,10)
 face(-d,d,-.911,walk)
 face(-d,A,walk,cap)
 face(B,U,walk,cap)
 face(A,B,head,cap);face(V,d,walk,cap)
 const reveal=(u,v,c=0x948a79)=>{
  const p0=P(...u),p1=P(...v)
  g.face([p0,p1,[...v,11.095],[...u,11.095]],c,10)
 }
 reveal([A,walk],[A,head]);reveal([B,walk],[B,head])
 reveal([A,head],[B,head],0x867b6e)
 reveal([A,walk],[B,walk])
 const frame=g.at((A+B)*.5,walk,11.103),w=B-A,h=head-walk
 frame.box(0,h*.5,-.09,w+.051,h+.063,.213,0x332e29)
 for(let t=0;t<3;t++){
  const x=w*(t-1)/3
  frame.panel(x,h*.5,.038,w/3-.087,h-.084,t===1?0x30413c:0x262e34,5)
  frame.box(x,h*.718,.084,w/3,.051,.075,0x7c5940)
 }
 for(let t=-1.5;t<=1.51;t+=1)frame.box(t*w/3,h*.5,.09,.093,h,.106,0x704a31)
 for(let t of [0,h])frame.box(0,t,.091,w+.071,.095,.097,0x664330)
 frame.box(0,-.036,.612,w+.16,.127,1.251,0xcbbfa3)
 const n=f.hi?28:f.med?16:8
 const arc=(j,b=0)=>[centre-cos(PI*j/n)*(R+b),top+sin(PI*j/n)*(R+b)]
 for(let j=0;j<n;j++){
  const a=arc(j),b=arc(j+1),c=arc(j,.235),e=arc(j+1,.235)
  const out=([u,h])=>P(u,h,.027)
  g.face([P(...a),P(...b),P(b[0],cap),P(a[0],cap)],brick,10)
  g.face([out(a),out(b),out(e),out(c)],tint(0xb8b2a5,.917+rand(j+10)*.14),1)
  if(f.hi)g.bar(out(c),out(a),.009,.015,0xc8c2ad)
  g.face([out(a),out(b),[...b,9.78],[...a,9.78]],0x797467,10)
 }
 for(let t of [U,V]){
  g.face([P(t,walk),[t,walk,9.78],[t,top,9.78],P(t,top)],0xaca799,10)
  if(g.med)g.box(t,top,10.791,.154,.119,1.861,0xa39a86)
 }
 g.box(0,walk-.075,10.944,2.252,.17,2.876,0x999082,0,9)
 g.box(0,6.248,9.719,2.636,3.78,.202,0x65594b,0,10)
 g.box(.378,6.051,9.842,1.287,3.126,.134,0x3a322a)
 g.box(.368,6.051,9.917,1.125,3.008,.036,0x353e3e,0,5)
 if(f.med){
  g.box(0,8.543,11.543,13.834,.304,.604,0x8a8176)
  g.box(0,8.36,11.762,13.795,.061,.238,0xd1a267,0,7)
  for(let j=-2;j<=2;j++){
   const T=g.at(.146+2.182*j,10.112,11.48)
   T.box(0,0,-.019,.39,.427,.282,0x525052)
   T.box(0,.171,.211,.251,.301,.313,0x393731)
   T.panel(0,.202,.374,.184,.148,0x999f93,7)
  }
 }
}
function flank(f,flip){
 // At +X. The flank leans inward from the plaza to the top of the city wall.
 const side=H=>12.956-(H/8.9)*1.674
 const cap=8.944,d=6.831
 const face=(a,b,c,h0=0,h1=cap)=>f.face([[side(h0),h0,a],[side(h0),h0,b],[side(h1),h1,b],[side(h1),h1,a]],c,10)
 if(flip<0)innerLanding(f,side,cap,d)
 else{
 face(-d,-1.61,brick,-.913);face(1.61,d,brick,-.913)
 face(-1.61,1.61,brick,-1,4.52)
 for(let z of [-1.61,1.61])f.face([[11.021,4.52,z],[side(4.52),4.52,z],[side(cap),cap,z],[11.021,cap,z]],plinth,10)
 f.box(11.11,6.714,0,.161,4.519,3.27,0x443932)
 }
 const core=flip<0?9.668:11.024
 f.box((core+3.012)/2,4.012,0,core-3.012,9.915,2*d-.57,brick,0,10)
 for(let s of [-1,1]){
  const v=d*s
  // Leave the inner retail bays as physical recesses.
  const panel=(xa,xb,lo,hi,c=brick)=>{
   let X=xa??side(lo),Y=xb??side(lo)
   f.face([[X,lo,v],[Y,lo,v],[xb??side(hi),hi,v],[xa??side(hi),hi,v]],c,10)
  }
  if(s===flip){
   panel(3.012,null,-.863,cap)
  }else{
   panel(3.012,6.66,-.863,cap)
   panel(10.947,null,-.863,cap)
   panel(6.66,10.947,4.488,cap)
   if(f.med){
    const shop=f.at(8.803,0,v-.251*s,s<0?PI:0)
    for(let t of [-1,1])shop.box(t*2.112,1.981,.076,.084,5.008,.283,plinth,0,10)
    shop.box(0,4.47,.078,4.311,.098,.398,plinth)
    shop.box(0,2.201,0,4.222,4.49,.079,0x3e332d)
    shop.box(0,1.736,.075,4.127,3.414,.08,0x554031)
    for(let k=0;k<4;k++){
     let u=(k-1.5)*1.017
     shop.panel(u,1.786,.12,.943,3.161,0x384346,5)
     if(f.hi)shop.box(u,2.894,.151,.956,.069,.063,0x634429)
    }
    // Inner face, dated photographic record (gate-2026-22/23). The
    // recessed doorway is kept distinct from the adjacent low sill.
    shop.box(0,3.891,.126,4.058,.906,.063,0x332624)
    if(f.hi){
     const culture=flip>0,door=culture?1:-1,X=1.015*door
     for(let t of [-1,1]){
      shop.box(t*.039+X,1.32,.237,.044,.628,.045,0xab916b)
      shop.box(X+t*.128,1.32,.222,.034,.533,.065,0x52433b)
      shop.box(X+t*.988,1.578,.205,.069,2.74,.144,0x624128)
     }
     shop.box(X,.175,.203,2.054,.187,.354,0xaea392)
     shop.box(-X,.632,.201,2.043,.965,.094,brick,0,10)
     shop.box(-X,1.12,.229,2.067,.062,.119,0x46342b)
     if(culture){
      shop.box(0,3.904,.184,3.146,.762,.087,0x352923)
      for(let s of [-1,1]){
       shop.box(0,3.904+.342*s,.241,3.057,.023,.028,0xa17b55)
       shop.box(1.513*s,3.904,.241,.025,.696,.026,0xa17b55)
      }
      shop.text('城下小居',0,3.927,.258,2.765,.523,0xd7aa68)
      shop.text('城下小居',-1.515,2.194,.161,.435,1.736,0xca8073,0,{vertical:true})
      shop.text('安庆文创',-.506,2.194,.161,.423,1.733,0xca8073,0,{vertical:true})
      for(let x of [-1.13,0,1.13])shop.box(x,4.369,.302,.154,.152,.23,0x373331)
     }else{
      shop.box(0,3.89,.187,4.176,.949,.173,0x302e30)
      shop.box(-.04,3.917,.296,2.937,.622,.109,0x8d2621)
      shop.text('便利店',-.04,3.923,.366,2.336,.489,0xeae3d9,0,{modern:true,neon:true})
      for(let t of [-1,1])shop.box(t*1.664,3.928,.334,.074,.624,.062,0xc1936b)
     }
    }
   }
  }
  if(f.med)f.box(7.139,8.795,v,7.771,.169,.146,plinth)
 }
 f.box(7.081,8.991,0,8.754,.206,2*d+.171,stone,0,10)
 f.box(7.182,9.134,0,8.296,.085,2*d+.21,quoin)
 if(flip>0){
 const g=f.at(11.225,0,0,-PI/2)
 g.box(0,6.96,-.118,3.48,4.274,.237,glass,0,5)
 if(f.med){
  for(let x of [-1.498,0,1.498])g.box(x,6.715,.037,.172,4.51,.173,wood)
  g.box(0,7.426,.043,3.213,.166,.181,wood)
  g.box(0,8.86,.013,13.816,.064,.524,0xceaa71,0,7)
  g.box(0,8.996,.057,13.81,.19,.412,0x968d7d)
 }
 }
 walk(f.at(16.575,0,0))
}
function battlements(f,w,n){
 const count=n-1,bay=(w-1.324)/count
 f.box(0,.455,0,w,.967,.492,brick,0,10)
 f.box(0,.927,0,w,.104,.541,stone)
 for(let j=0;j<=count;j++){
  const x=bay*(j-count*.5)
  let g=f.at(x,.862,0)
  if(!f.hi){
   g.box(0,.364,0,1.346,.73,.492,brick,0,10)
   g.box(0,.738,0,1.397,.087,.535,stone)
  }else{
   for(let s of [-1,1])g.box(.422*s,.361,0,.518,.716,.501,tint(brick,j%2?1.057:.958),0,10)
   g.box(0,.519,0,1.352,.47,.487,brick,0,10)
   g.box(0,.742,0,1.418,.071,.538,stone)
   g.box(0,.131,-.204,.399,.28,.087,0x403c36)
   if(j%2===0)g.box(0,.258,.122,.122,.097,.204,0x49413c)
  }
 }
}
function eavelet(f){
 const p=f.at(0,8.857,.057)
 p.box(0,-.329,.089,7.179,.569,.286,0x514941)
 p.box(0,-.567,.116,7.191,.148,.388,0x514b47)
 if(f.med){
  p.box(0,-.466,.148,7.262,.084,.391,0x363536)
  p.box(0,-.198,.239,7.208,.124,.397,0x373433)
  for(let j=-5;j<=5;j++){
   p.box(.64*j,-.365,.259,.246,.233,.267,0x73706b)
   p.box(.64*j,-.296,.34,.358,.083,.243,0x8a8375)
  }
 }
 canopy(p,7.412,.544,.27,{turn:.072,drip:.183,timber:0x34302b})
}
function base(f){
 f.set(6,21)
 vault(f,6.028,13.664,9.186,2.992,2.953,brick,{base:-.394,shade:0xb2afa6,voussoir:quoin,t:.341,lip:.018,lining:.14})
 for(let s of [-1,1]){
  const g=f.at(0,0,0,s===1?0:PI)
  flank(g,s)
  const h=g.at(0,0,6.839)
  for(let t of [-1,1]){
   h.box(3.37*t,7.737,.033,.557,2.82,.099,brick,0,10)
   h.box(t*7.496,9.165,.034,7.552,.112,.195,plinth)
   h.box(t*3.616,4.592,.061,.11,9.186,.181,0x90897b,0,10)
   h.box(6.557*t,8.809,.098,5.752,.043,.041,0xc18b55,0,7)
  }
  eavelet(h)
  h.box(0,7.133,.07,3.771,1.131,.19,0x686664)
  h.box(0,7.133,.17,3.582,.966,.121,0xafaead)
  h.text('大南门',0,7.151,.25,3.017,.757,0x373739,0,{neon:true})
  if(f.hi)for(let t of [-1,1]){
   h.box(t*1.731,7.133,.24,.054,.988,.054,0xbab9b3)
   h.box(0,7.133+t*.452,.243,3.506,.058,.057,0xc2c1bd)
  }
  battlements(g.at(0,9.138,6.393),22.612,12)
  battlements(g.at(10.96,9.138,0,-PI/2),12.253,7)
 }
 f.box(0,9.174,0,22.34,.16,13.451,0x8e8a81,0,9)
 if(f.med){
  for(let s of [-1,1]){
   const g=f.at(s*2.997,0,0,-PI/2*s)
   for(let y of [2.822,2.966]){
    g.box(0,y,0,13.618,.138,.17,0x868071)
   }
   for(let j=-3;j<=3;j++){
    g.box(j*1.771,2.929,.006,.199,.168,.201,rail)
    g.box(j*1.771,3.04,-.057,.168,.088,.15,0xc2bfa2,0,7)
   }
   g.box(0,.304,0,13.711,.616,.128,0x777166,0,10)
   g.box(0,5.101,-1.078,13.237,.064,.064,0xaaa598,0,7)
  }
 }
}

function consoleSet(g,u,y,colour){
 if(!g.med)return
 const k=g.at(u,y,0)
 k.box(0,-.322,.18,.226,.514,.496,colour)
 k.box(0,-.291,.241,.471,.117,.536,tint(colour,1.127))
 k.box(0,-.163,.304,.229,.148,.741,colour)
 if(!g.hi)return
 k.box(0,-.168,.479,.753,.09,.133,tint(colour,1.216))
 k.box(0,-.381,.356,.186,.186,.131,tint(colour,1.326))
 k.box(0,-.514,.236,.262,.103,.182,gate)
 for(let s of [-1,1])k.box(.203*s,-.202,.304,.144,.156,.437,gate)
}
function facade(g,width,n,front){
 const bay=width/n
 g.box(0,12.187,0,width+.061,.37,.277,wood)
 g.box(0,12.322,.068,width+.288,.107,.352,gate)
 g.box(0,12.443,.069,width+.382,.081,.331,red)
 for(let i=0;i<=n;i++){
  let u=(i-n*.5)*bay
  if(front||i>0&&i<n){
   g.pole(u,0,9.11,12.334,.159,wood,g.hi?10:6)
   g.pole(u,0,9.16,9.506,.21,plinth,8)
   if(g.med){
    g.box(u,11.955,0,.356,.102,.36,red)
    g.box(u,12.317,0,.441,.14,.48,gate)
   }
  }
  if(!g.med)continue
  if(i<n){
   g.box(u+bay*.5,11.987,.036,bay,.12,.243,red)
   for(let k=0;k<3;k++)consoleSet(g,u+bay*k/3,12.942,wood)
  }
  if(i===n)consoleSet(g,u,12.942,wood)
 }
 const s=front?9.625:5.783
 const h=g.at(0,0,-(front?.986:1.238)),bays=front?3:2
 h.box(0,13.791,0,s,1.533,.293,red)
 h.box(0,14.36,.184,s+.16,.134,.291,gate)
 for(let i=0;i<=bays;i++){
  const l=(i/bays-.5)*s,k=(i+1)/bays*s-.5*s
  h.box(l,13.928,.143,.221,1.637,.271,wood)
  if(i===bays)continue
  const X=(k+l)*.5,L=k-l
  h.box(X,13.842,.191,L-.177,.843,.177,0x805441)
  if(!g.med)continue
  const cells=front?7:6
  for(let j=0;j<cells;j++){
   let u=X+(j+.5-cells*.5)*(L-.322)/cells
   h.panel(u,13.84,.287,(L-.362)/cells-.064,.608,0x342629)
   if(g.hi)for(let k=-1;k<=1;k++)h.box(u+k*.089,13.839,.311,.022,.605,.034,0x6f412f)
  }
  for(let j=0;j<4;j++)consoleSet(h,l+L*j/4,14.959,wood)
 }
 if(!g.med)return
 h.box(0,14.773,.379,s+.588,.054,.086,0xe4b36f,0,7)
 g.box(0,12.513,.421,width+.134,.044,.068,0xc79351,0,7)
 if(front)for(let j=-3.5;j<=3.51;j+=1){
  const u=j*2.013,r=abs(j)>3?.31:.177,Y=abs(j)>3?11.989:11.827
  g.pole(u,.74,Y,12.992,.018,rail,4)
  paper(g,u,Y,.74,r)
 }
}
function tower(f){
 f.set(9,183)
 // A dark, open outer colonnade surrounds the enclosed stair head.
 f.block(0,0,7.236,4.295,9.254,13.381,0x59362a)
 f.box(0,12.775,0,12.34,.245,8.012,wood)
 f.box(0,14.729,0,9.743,.697,5.825,wood)
 for(let s of [-1,1]){
  facade(f.at(0,0,3.873*s,s===1?0:PI),12.13,5,true)
  facade(f.at(6.065*s,0,0,-s*PI/2),7.746,3,false)
  if(f.med){
   let g=f.at(0,0,2.161*s,s===1?0:PI)
   for(let j=-1;j<=1;j++)lattice(g,2.18*j,10.821,.023,2.064,2.801,red,0x483935,4)
  }
 }
 xieshan(f.at(0,12.948,0),16.154,10.58,1.073,{endRun:2.237,turn:.656,scale:.855,crest:.131,join:.523,tile,wood,wall:gate,top:false,rib:.174})
 xieshan(f.at(0,15.044,0),12.918,8.723,1.638,{endRun:2.375,turn:.738,scale:.902,crest:.155,join:.392,tile:slate,wood,wall:red,rib:.172})
}
function interior(f){
 if(!f.med)return
 f.set(9,18)
 for(let s of [-1,1]){
  for(let j=0;j<=19;j++){
   let v=-16.089+1.697*j
   if(abs(v)>6.812&&(!f.hi||v>0)){
    let u=s*(2.791+max(0,abs(v)-12)*.19),h=f.hill(u,v)+.148
    f.pole(u,v,h,h+.497,.08,0x393836,6)
    if(f.hi){
     f.pole(u,v,h+.117,h+.192,.082,0xf2c23d,6)
     f.pole(u,v,h+.357,h+.414,.082,0xf8bf2f,6)
     f.pole(u,v,h+.493,h+.514,.09,0x949084,6)
    }
   }
  }
  // Close-set reflective bollards flank the sloping lane inside the gate.
  // Only the inner court shows the silver rows in gate-2026-22.
  if(f.hi){
   for(let j=0;j<20;j++){
    const v=-7.187-.629*j,u=s*(2.651+.063*max(0,-v-11.03)),y=f.hill(u,v)+.118
    const g=f.at(u,y,v)
    g.pole(0,0,-.065,.057,.117,0x666562,8,1,.096)
    g.pole(0,0,.036,.594,.065,0x87898a,8)
    g.pole(0,0,.383,.452,.068,0xe2ce53,8)
    g.pole(0,0,.497,.543,.067,0xdab73e,8)
    g.pole(0,0,.593,.612,.072,0xbabaac,8,1,.049)
   }
   const terrace=f.at(0,0,-6.89)
   terrace.box(s*4.824,.266,.002,3.51,.341,.133,0x393639)
   terrace.box(s*11.533,.263,.002,1.158,.334,.133,0x393639)
  }
  standards(f,3.682*s,-10.53,false)
  standards(f,3.813*s,-18.665,true)
 }
}
function square(f){
 for(let s of [-1,1]){
  const row=[[4.478*s,-25.43,s===1?6.569:7.12,.562],[5.356*s,-31.67,s===1?8.43:7.87,.553],[18.46*s,12.71,s>0?6.12:7.295,.787]]
  // Angle gate-2026-22 shows one tree outside the western shop. The
  // larger, pruned pair in 23 stand farther up the pavement, out of the
  // elevated photograph. Heights and the planters are approximations.
  if(s<0)row.push([-9.51,-13.145,7.785,.656])
  for(const [u,v,h,w] of row){
   const y=f.hill(u,v)+.161
   f.tree(u,v,y,h,v<0?4:2,w,.937)
   if(f.med){
    const g=f.at(u,y,v)
    g.box(0,-.027,0,1.557,.148,1.562,0x646057)
    g.box(0,.045,0,1.386,.042,1.389,0x3d3832)
    if(f.hi)for(let j=0;j<15;j++)g.box(0,.074,(j-7)*.087,1.306,.026,.032,0x5a5852)
   }
  }
 }
 if(!f.med)return
 const pole=f.at(-15.369,f.hill(-15.369,16.71)+.184,16.71)
 pole.pole(0,0,-.227,1.06,.144,0x979da1,8,1,.099)
 pole.pole(0,0,1.05,8.74,.095,0xb6babc,7,1,.042)
 pole.beam([0,8.735,0],[0,9.201,.421],.052,0xc1c6c4)
 pole.beam([0,9.2,.421],[0,9.318,1.717],.049,0xc1c6c4)
 pole.box(0,9.325,1.812,.248,.12,.827,0xbec2be)
 pole.box(0,9.259,1.809,.217,.036,.716,0xf7dfbd,0,7)
}
function build(f){base(f);tower(f);interior(f);square(f)}
export default [{id:'dananmen',title:'大南门',area:'沿江中路',category:'老建筑',keywords:'镇海门 大南门街 老城 城门 文化街 观江',origin:[ox,oy,oz],a,focus:pos(0,8.79,0),pose:[...pos(.513,5.98,40.36),...pos(0,8.271,2.88),35.9],range:30.1,priority:2,near:160,medium:565,maxDistance:1800,
 story:'镇海门俗称大南门。2025 年，大南门特色文化街开街，新建的城楼跨在大南门街上，左右有连廊通向二层。',dimensions:'估计城台面宽约 26 米，门洞宽约 6 米，连脊饰高约 17 米',detail:'城楼形制取自开街照片、游客近照和高位分镜。位置由路口、街巷和现场导览图确定，未取得竣工测绘。',build}]
