// The relief glazing of the garden tower and the blocky waterfront housing
// have different structural grids. Neither façade uses a photograph.
import {ordinary,curtain as windows,sash,ac} from './street-walls.mjs'
import {facesInClear} from './frontage-space.mjs'
import {PI,rand,tint} from './architecture.mjs'
const {min,max,round,abs,sin,cos}=Math
const stone=0xc7bfb0,bronze=0x806951,steel=0x9a9c96,white=0xd7d5c9,dark=0x484748
function porthole(q,x,y,z,r,c){
 q.beam([x,y,z],[x,y,z+.149],r+.088,c,24,1,r+.088,true)
 q.beam([x,y,z+.151],[x,y,z+.192],r,0x4b5050,24,1,r,true)
}
function publicHall(q,h){
 const n=5,b=q.width/n
 for(let j=0;j<n;j++){
  const x=(j-2)*b,a=q.at(x,0,0)
  const w=b-.147
  windows(a,0,.46,4.074,.067,w,5,2,0x49727d)
  windows(a,0,5.07,7.123,.087,w-.238,6,2,0x527e8a)
  windows(a,0,9.14,11.182,.085,w-.241,6,2,0x537c8b)
  for(let k=0;k<2;k++)windows(a,0,12.195+k*3.557,14.77+k*3.557,.081,b*.73,5,2,0x5d8793)
  for(let s of [-1,1]){
   a.block(s*(b*.5-.158),.162,.309,.521,.09,11.526,0x874437)
   a.block(s*(b*.5-.391),.179,.771,.498,11.523,h-.059,white)
   for(let k=0;k<3;k++)a.box(s*(b*.5-.203),11.191-k*.339,.437,.432,.113,.264,steel)
  }
  if(j===2){
   a.block(0,.203,w-.771,.273,.038,3.92,0x29393b)
   a.box(0,3.951,.964,b+3.217,.326,2.489,0xaeb2ab)
   for(let s of [-1,1])a.bar([s*3.288,5.448,.24],[s*3.288,4.077,2.074],.086,.079,steel)
   a.beam([0,8.077,.112],[0,8.077,.291],.691,0x9b553d,12,1,.691,true)
  }else{
   a.beam([0,8.041,.11],[0,8.041,.215],.794,0xc1b9a7,16,1,.794,true)
   a.text('长江公安'[j>2?j-1:j],0,8.04,.269,1.131,1.161,0x4a403a)
  }
 }
 for(let j=0;j<4;j++){
  const x=(j-1.5)*q.width*.233
  for(let s of [-1,1])q.box(x+s*.773,h+.891,-.277,.069,2.206,.072,steel)
  q.text('长江公安'[j],x,h+1.184,-.142,2.166,2.093,0xb33024,0,{edge:true,modern:true})
  q.bar([x,h+1.91,-.288],[x,h+.022,-1.634],.084,.086,steel)
 }
 q.box(0,h-.084,.187,q.width+.057,.277,.62,white)
 q.box(0,4.024,.584,q.width-.019,.167,1.042,steel)
}
function rings(q,h){
 const w=q.width
 for(let i=0;i<4;i++){
  const x=(i-1.5)*w/4,a=q.at(x,0,0)
  windows(a,0,.337,3.294,.072,w*.25-.221,5,2,0x4c5251)
  a.box(0,3.859,.257,w*.25-.036,1.126,.591,[0x28558c,0x754b33,0x273e62,0x852d2f][i])
  a.text(['名酒','双龙烟酒','烟酒批发','商店'][i],0,3.858,.587,3.412,.667,0xf2d4a1,0,{modern:true})
  a.block(-w*.123,.155,.286,.571,-.38,4.484,stone)
  porthole(q,x*.895,9.66,.685,1.043,0xe3dac1)
 }
 q.block(0,.237,w-.075,.839,5.326,h-.11,0xd1be8d)
 q.box(0,5.25,.477,w+.172,.286,.942,0xe2d7b1)
 windows(q,0,4.496,5.062,.089,w-.37,23,1,0x56584d)
 for(let j=-1.5;j<=1.5;j++){
  q.box(j*3.416,h+.837,-.386,.072,1.817,.092,steel)
  q.text('娱乐会所'[j+1.5],j*3.416,h+.891,-.212,1.653,1.693,0x913d34,0,{edge:true})
 }
}
function roundedOffice(q,h,lv,style){
 const n=max(1,round(q.width/4.247)),b=q.width/n
 const roof=h-.299
 const bank=style==='bank',ledge=bank?4.917:3.966
 windows(q,0,.349,ledge-1.071,.081,q.width-.145,round(q.width/1.087),2,0x485052)
 q.box(0,ledge-.537,.389,q.width+.044,1.072,.851,bank?0xdcd7c8:0x55493e)
 const step=(roof-ledge)/(lv-1)
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*b
  for(let j=0;j<lv-1;j++){
   const y=ledge+j*step
   windows(q,x,y+.637,y+step-.394,.053,b*.831,max(2,round(b*.835)),2,0x657681)
   q.box(x,y+.61,.135,b-.26,.146,.318,stone)
  }
  q.block(x-b*.5+.116,.231,.23,.526,ledge,h+.235,0xd6cdb7)
 }
 q.box(0,h-.25,.191,q.width+.071,.347,.544,stone)
 if(bank&&q.width>13)q.text('银行',0,4.362,.862,3.1,.834,0x853830,0,{modern:true})
}
export function portFacade(q,h,lv,style,seed,wall){
 const w=q.width
 if(style==='navy'&&w>25)publicHall(q,h)
 else if(style==='rings'&&w>17)rings(q,h)
 else if(style==='bank'||style==='roundOffice'||style==='plaster'||style==='ribbon')roundedOffice(q,h,lv,style)
 else if(style==='lobby'){
  const n=round(w/5.55),b=w/n
  for(let i=0;i<n;i++){
   const x=(i+.5-n/2)*b
   windows(q,x,.426,h-1.41,.097,b-.52,3,6,i%2?0x627a78:0x476273)
   q.block(x-b*.5+.24,.214,.469,.622,-.344,h-.089,0xbfac8e)
  }
  q.box(-w*.173,4.154,.848,9.536,.579,1.93,0x78573e)
  q.box(w*.246,4.062,.848,8.742,.463,1.98,stone)
  q.box(0,h-.117,.397,w+.142,.241,1.005,white)
 }else if(style==='antenna'){
  if(w<=15){
   ordinary(q,0,1.297,h-.715,.049,w-.315,4,lv,wall)
  }else{
   for(let j=0;j<lv;j++){
    windows(q,1.57,1.48+j*3.412,3.378+j*3.412,.042,w-4.04,9,1,dark)
    q.box(1.57,1.307+j*3.412,.272,w-3.5,.257,.663,stone)
    porthole(q,-w*.404,2.158+j*3.445,.044,.472,stone)
   }
   q.box(0,h-.356,.371,w+.212,.467,.916,white)
  }
 }else if(style==='waveRear'){
  ordinary(q,0,.415,h-.769,.025,w-.111,max(1,round(w/3.4)),lv,wall)
  for(let j=0;j<lv;j++)q.box(0,1.11+j*(h-1.37)/lv,.047,w-.024,.132,.156,0xa39284)
 }else return false
 return true
}
export function roofAerial(f,h){
 const r=1.209
 for(let j=0;j<3;j++){
  const angle=j*2*PI/3,a=f.at(0,h,0,angle)
  a.beam([0,0,r],[0,7.781,.506],.069,steel,6)
  for(let k=0;k<5;k++){
   const d=r-.141*k,e=d-.141
   a.bar([0,k*1.551,d],[sin(2*PI/3)*e,(k+1)*1.551,-e/2],.063,.062,steel)
  }
  a.box(0,5.918,.748,.308,1.86,.166,0xbbbab1)
 }
 f.pole(0,0,h,h+10.714,.083,iron,6,1,.027)
}
const iron=0x53595a
export function bundWave({f,rings,base,h,lv,wall,roof}){
 const p=rings[0].map(t=>f.inv(...t))
 f.prism(p,base,h-2.558,wall,roof)
 for(let i=0;i<p.length;i++){
  const t=f.edge(p[i],p[(i+1)%p.length])
  if(i!==2){
   for(const q of facesInClear(t,.216,1.35))
    ordinary(q,0,.488,h-2.729,.031,q.width-.12,max(1,round(q.width/3.421)),lv,wall)
   continue
  }
  // Two outward bows separated by recessed balconies; the roof beams
  // follow exactly the same segments, with sky visible between uprights.
  const w=t.width,v=(h-2.667)/lv
  const points=[[-.499,.101],[-.465,.416],[-.382,.457],[-.341,.602],[-.312,1.649],[-.277,2.207],[-.241,2.216],[-.207,1.641],[-.176,.631],[-.058,.329],[.058,.329],[.175,.63],[.209,1.611],[.247,2.225],[.285,2.208],[.317,1.608],[.346,.689],[.38,.492],[.462,.469],[.499,.087]].map(([x,z])=>[x*w,z])
  for(let k=1;k<points.length;k++){
   const q=t.edge(points[k-1],points[k]),b=q.width
   const curved=(k>=4&&k<=8)||(k>=12&&k<=16),spine=k===10
   q.block(0,-.139,b+.009,.278,base,h-2.51,spine?0xa38876:0x465764)
   if(spine){
    ordinary(q,0,.626,h-2.826,.04,b-.134,2,lv,wall)
   }else for(let j=0;j<lv;j++){
    const y=j*v
    windows(q,0,y+.313,y+v-.184,.043,b-.055,max(1,round(b/1.033)),2,tint(0x4a6275,.786+.314*rand(j+37*k)))
    q.box(0,y+.159,.14,b+.061,.211,.319,curved?0xc4b8a7:0x92897d)
    if(!curved&&b>3.6){
     q.box(0,y+.939,.389,b,.068,.071,steel)
     for(let s=0;s<5;s++)q.panel((s-2)*b*.201,y+.544,.391,.033,.784,steel)
    }
   }
   q.box(0,h-.443,.096,b+.102,.469,.382,stone)
   if(k%2||k===18){
    q.box(-b*.5,h-1.448,.089,.211,2.417,.234,stone)
    q.box(-b*.5,h-.406,-2.691,.187,.252,5.418,stone)
   }
   if(k===6||k===14){
    q.box(-b*.5,h*.502,.231,.247,h+.835,.207,white)
    q.pole(-b*.5,.217,h+.13,h+1.718,.165,white,6,1,.025)
   }
  }
  t.box(0,h-.439,-3.128,w-.572,.379,.338,stone)
  for(let j=-3;j<=3;j++)t.box(j*w*.137,h-1.456,-3.128,.153,2.354,.194,stone)
 }
}
export function bundRed({f,rings,base,h,lv,wall,roof,w,d}){
 const p=rings[0].map(t=>f.inv(...t)),pitch=(h-.716)/lv
 f.prism(p,base,h-.49,wall,roof)
 for(let i=0;i<p.length;i++){
  const q=f.edge(p[i],p[(i+1)%p.length]),b=q.width,dir=cos(q.a-f.a)
  if(b<1.59)continue
  if(dir<-.74){
   ordinary(q,0,.37,h-.836,.034,b-.097,max(1,round(b/2.916)),lv,wall)
   continue
  }
  if(dir<.66){
   q.box(0,h*.496,.05,.217,h-.575,.145,0x884130)
   q.box(0,h-.413,.03,b+.029,.197,.207,stone)
   continue
  }
  const z=q.inv(...f.xz(0,d*.5))[1]
  const bay=z<.67
  for(let j=0;j<lv;j++){
   const y=.061+pitch*j
   windows(q,0,y+(bay?.489:.914),y+pitch-.273,.042,b*(bay?.946:.773),max(2,round(b/1.165)),2,tint(0x455563,.776+.358*rand(j+24*i)))
   q.box(0,y+.276,.104,b-.036,.163,.241,bay?0x795044:0x934e40)
   if(bay){
    q.panel(0,y+.442,.117,b-.072,.186,0x554238)
    q.box(0,y+1.063,.174,b-.074,.048,.057,0xb5afa3)
    if(b>2.29&&rand(i*303+j*71)>.43){
     for(const s of [-1,1])q.panel(s*b*.277,y+.819,.179,.042,.567,0x44484a)
     q.box(0,y+.556,.172,b-.11,.057,.071,0x5b5350)
    }
   }else if(b>2.54&&j>0&&rand(102*i+j*11)>.693){
    ac(q,(i%2?1:-1)*(b*.5-.769),y+.488,.217,0xbeb5a4)
   }
  }
  q.block(-b*.5+.117,.108,.226,.286,.069,h-.265,bay?0xbca395:0x803c32)
  q.box(0,h-.531,.128,b+.076,.269,.411,0xb58a76)
 }
 // Paired lofts and open red rooftop frames are visible from the river.
 const n=w>60?3:2
 for(let j=0;j<n;j++){
  const a=f.at((j+.5-n/2)*w/n,h-.508,-d*.181)
  a.block(0,0,6.08,4.553,0,2.471,0x9b5342,0xb39484)
  a.box(0,2.484,0,6.824,.226,4.912,0xae8c7a)
  for(const x of [-4.781,0,4.781])a.box(x,1.343,d*.472,.432,3.119,.415,0x984b39)
  a.box(0,2.841,d*.472,10.484,.543,.511,0x9a5140)
 }
}

// A single POI thumbnail shows a tiled entrance. The two views across
// the road instead agree on a glazed span with a dark vertical pier,
// plus a separate, shorter portal with globe lights farther east.
export function sunshinePortal({f,base,wall,roof,opts,w,d,h}){
 const D=d/2,front=f.at(0,0,D)
 if(opts.east){
  const W=4.179,B=(w-2*W)*.5
  for(const s of [-1,1]){
   const x=s*(W+B/2)
   f.block(x,0,B,d,base,h-.391,wall,roof)
   const p=front.at(x,0,0)
   const Y=p.hill(0,.418)+.209
   p.box(0,3.72,.347,B-.327,1.261,.727,s>0?0xe1d7c5:0x953633)
   windows(p,0,4.523,7.626,.078,B-.442,7,2,0x38464d)
   if(s===-1){
    p.panel(0,(3.04+Y)/2,.078,B-.193,3.04-Y,0x95968a)
    for(let j=0;j<18;j++)p.panel(0,Y+j*(3.04-Y)/18,.097,B-.391,.034,0x6f6c64)
   }else{
    windows(p,0,Y,3.057,.114,B-.38,6,2,0x415256)
    p.text('商店',0,3.723,.742,2.847,.64,0x7d463b,0,{modern:true})
   }
   for(const x of [W+.473,w*.5-.549]){
    const p=front.at(s*x,0,.354)
    p.block(0,0,.871,.751,base,7.751,0x46403b)
    p.box(0,7.83,0,.977,.196,.95,0x635953)
    p.lathe(0,0,[[7.903,.123],[8.037,.297],[8.278,.374],[8.533,.266],[8.644,.099]],0xdad9cc,10,7)
   }
  }
  f.block(0,0,w,d,4.125,h-.23,wall,roof,0,1,true)
  front.box(0,5.876,.126,2*W+.23,3.273,.516,0x494347)
  front.text('阳光花园',0,5.855,.413,6.166,.884,0xad483d,0,{edge:true})
  // Raked glass above the short entrance and joints in the dark cladding.
  for(let j=-3;j<=3;j++)front.panel(j*1.102,5.88,.395,.031,3.184,0x383537)
  for(let j=0;j<4;j++)front.panel(0,4.369+j*.986,.394,2*W,.028,0x332f2d)
  const v=(u,k)=>[u,4.427-.284*k,.396+1.482*k]
  for(let j=-3;j<3;j++){
   const a=j*1.392,b=a+1.392
   const p=[v(a,1),v(b,1),v(b,0),v(a,0)]
   front.face(p,0x627b7e,5)
   front.face(p.slice().reverse(),0x4d6569,5)
   front.bar(v(a,0),v(a,1),.077,.099,iron)
  }
  front.bar(v(W,0),v(W,1),.077,.099,iron)
  front.bar(v(-W,1),v(W,1),.119,.138,steel)
  for(const s of [-1,1])front.bar([s*3.834,4.926,.39],v(s*3.834,1),.067,.072,steel)
  windows(front,0,7.827,9.194,.112,2*W+.817,6,1,0x42464a)
  front.box(0,h-.139,.039,w+.136,.167,.475,stone)
  f.block(W-1.731,.624,2.427,2.941,base,3.169,0x6e7068)
  windows(front,W-1.741,.837,2.66,-D+2.169,2.327,3,1,0x46544f)
  f.box(W-1.731,3.171,.624,2.751,.186,3.112,grey)
  return
 }
 const span=w-3.316,x=1.567
 f.block(-w*.5+1.527,0,3.055,d,base,h,wall,roof)
 f.block(x,0,span,d,4.592,9.436,0x514e49,0x615d54,0,1,true)
 for(const s of [-1,1]){
  const q=front.at(-w*.5+1.523,0,0)
  q.box(s*1.472,h*.526,.105,.156,h-.031,.454,0x37383a)
  for(let j=0;j<3;j++)q.panel(s*.643,2.236+j*3.149,.024,.236,2.626,0x292b2b)
 }
 for(const u of [-3.951,6.789]){
  for(let z of [-D+.68,D-.667])f.block(u,z,.607,.671,base,4.893,0x454341)
  f.block(u,0,.115,d-1.014,4.133,4.651,0x554d44)
 }
 front.box(x,4.671,.081,span+.166,.386,.671,0x403f3c)
 windows(front,x,4.82,8.326,.104,span-.085,13,3,0x63757e)
 for(let i=-6;i<=6;i++)front.box(x+i*span/13,6.511,.214,.071,3.691,.22,0x514c45)
 front.box(x,8.73,.139,span,.896,.437,0xbbbab1)
 front.box(x+.614,8.942,.456,6.841,1.847,.356,0xd4d1c5)
 front.text('艺 术',x+1.216,8.943,.656,2.504,.86,0x964772,0,{modern:true})
 front.box(x,6.211,.269,span-.115,.093,.232,steel)
 for(let j=-1;j<=1;j++)front.box(x+j*2.132,6.767,.377,.138,4.287,.141,0xb1afa4)
 f.block(-.734,1.926,1.68,2.47,base,.424,0x635e55)
 f.block(-.734,1.926,.439,.47,.355,1.873,0x405774)
 f.box(-.734,1.543,2.186,.367,.273,.103,0x272e35)
 for(const s of [-1,1])f.box(2.128,4.518,s*1.451,.918,.078,.231,0xe1dbbf,0,7)
}
const grey=0x807e74
