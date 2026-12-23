// Yulin, Yuhong and Sifangcheng. Front numbers follow the original outline,
// so the short returns have their own bays instead of wrapping the whole box.
import {facesInClear} from './frontage-space.mjs'
import {ordinary,ac,sash} from './street-walls.mjs'
import {rand,tint,triangles,split,polyArea} from './geometry.mjs'
const {max,min,abs,round}=Math
const trim=0xd2cbba,iron=0x55514a,bronze=0x76563d
const colors=[0x804037,0x374653,0x743c37,0x98643c,0x405b4a,0x48443d,0x435362,0x973f32]
const grille=0xaba99d

// Clip the four roof pitches to the actual ring. On an oblique return the
// vertical triangular fill has to follow the same hip line as the roof.
function tileRoof({f,w,d,h,rings,roof,wall},rise){
 const top=h-rise,depth=min(w,d)*.5
 const cuts=[p=>w/2-p[0],p=>w/2+p[0],p=>d/2-p[1],p=>d/2+p[1]]
 const edge=p=>min(...cuts.map(a=>a(p)))
 const height=p=>top+rise*max(0,edge(p)/depth)
 for(const tri of triangles(rings)){
  const raw=tri.map(p=>f.inv(...p))
  for(const a of cuts){
   let t=raw
   for(const b of cuts)if(a!==b&&t.length>2)t=split(t,p=>b(p)-a(p))
   if(t.length<3||abs(polyArea(t))<.0006)continue
   f.face(t.map(p=>[p[0],height(p),p[1]]),roof,3,t.map(([x,z])=>[max(0,x+w/2),max(0,z+d/2)]))
  }
 }
 for(const r of rings)for(let i=0;i<r.length;i++){
  const p=f.inv(...r[i]),q=f.inv(...r[(i+1)%r.length])
  const at=t=>[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]
  const ts=[0,1]
  for(let k=0;k<4;k++)for(let j=0;j<k;j++){
   const a=cuts[k](p)-cuts[j](p),b=cuts[k](q)-cuts[j](q)
   if(a*b<0)ts.push(a/(a-b))
  }
  ts.sort((a,b)=>a-b)
  for(let j=1;j<ts.length;j++){
   const a=at(ts[j-1]),b=at(ts[j])
   if(max(height(a),height(b))-top<.022)continue
   f.m.panel(f.xz(...a),f.xz(...b),f.y+top-.012,f.y+height(a),f.y+top-.012,f.y+height(b),wall)
  }
 }
}

// Fine steel cages, mostly seen from below. Dark backing and a projecting
// sill remain legible even when the individual bars are below pixel size.
function cage(q,width,height,offset=.17){
 const n=max(5,round(width/.224))
 q.box(0,-height/2,offset/2,width+.04,.083,offset+.042,iron)
 q.box(0,height/2,offset/2,width+.06,.076,offset+.18,grille)
 for(let i=0;i<=n;i++)
  q.panel((i/n-.5)*width,0,offset+.03,i===0||i===n?.062:.033,height,grille)
 q.panel(0,-height*.193,offset+.036,width,.043,grille)
}

function balconies(q,low,top,levels,wall,seed,opts){
 if(!levels||top-low<2)return
 const w=q.width,n=max(1,round(w/3.63)),bay=w/n,h=(top-low)/levels
 const old=opts.tone==='old',honey=opts.tone==='honey'
 ordinary(q,0,low,top-.089,.026,w-.088,n,levels,wall)
 if(old||opts.tone==='low'){
  const width=w/n
  for(let j=0;j<n;j++){
   const a=q.at((j+.5)*width-w/2,low+h*.518,.07)
   const span=width*.849,high=min(1.89,h*.647)
   a.panel(0,0,0,span,high,tint(0x525b5b,.794+.35*rand(j+seed)),5)
   cage(a,span,high,opts.shallow?.173:.321)
   if(!opts.shallow&&width>2.8&&j%3===0)ac(a,width*.197,-high*.52-.28,.114,0xc8c6b7)
  }
  q.box(0,low+h*.926,.104,w-.055,.166,.284,trim)
  return
 }
 for(let j=0;j<n;j++){
  const x=(j+.5)*bay-w/2,style=(j+seed)%5
  if(n>2&&style!==1&&style!==3&&(!honey||style!==0)){
   if(j%4===0&&levels>2&&bay>2.79){
    const y=low+h*(1.14+(j%2))
    ac(q,x+.192*bay,y,.056,0xbbb7a7)
   }
   continue
  }
  const depth=style===1?.743:.583
  const b=bay*(style===1?.89:.81)
  for(let k=0;k<levels;k++){
   const v=seed+31*k+j*195
   const a=q.at(x,low+h*k,.052)
   const pane=tint(0x526267,.721+.462*rand(v+5))
   const w1=style===1?b:b*.92
   const rail=min(.964,h*.321)
   const body=h*.782-rail,mid=rail+body/2
   a.box(0,.105,depth*.5,b+.131,.212,depth+.141,iron)
   a.box(0,rail*.47+.089,depth*.46,b,rail-.09,depth,tint(wall,.895+.106*rand(v+4)))
   a.box(0,rail,depth*.58,b+.062,.133,depth+.094,trim)
   a.box(0,mid,depth*.435,w1,body,depth*.88,pane,0,5)
   for(let side of [-1,1]){
    a.box(side*(w1*.5-.049),mid,depth*.463,.088,body,depth*.976,grille)
    a.panel(side*w1/6,mid,depth*.902,.065,body,grille)
   }
   if(k===levels-1||rand(v+32)>.74)
    a.box(0,h*.816,depth*.591,w1+.129,.098,depth+.16,rand(v+12)>.66?0x69777b:grille)
   if(k<2&&(k+j)%2===1&&w1>1.66)cage(a.at(0,mid,depth*.909),w1,body,.137)
  }
 }
 if(w>7.45){
  const x=w*.5-.251
  q.box(x,(low+top)/2,.102,.103,top-low,.133,0x7b776c)
  for(let k=0;k<levels;k++)q.box(x,low+(k+.55)*h,.138,.195,.072,.147,iron)
 }
}

function store(q,width,low,high,label,v,opts){
 const {tone,shallow}=opts
 const d=shallow?.231:.394,w=width-.063,h=high-low
 const a=q.at(0,low,.02),shut=label==='!',rose=tone==='rose'&&label==='美妆'
 const col=tone==='market'?0x36644d:tone==='bank'?0x455976:tone==='red'?0x8c3b30:tone==='silver'?0x434341:rose?0x963558:
  tone==='honey'?0x9d683e:tone==='old'?0x55423a:label==='药房'?0x3a7058:
  label==='眼镜'?0x96322b:label==='寄递'?0x30537e:colors[v%colors.length]
 const banner=min(tone==='market'?1.41:.861+.417*rand(v),h*.309),y=h-banner
 const ink=0xf3e8c8
 a.block(0,d*.62,w,d*1.609,min(-.125,a.hill(0,d)-.103),.058,0x786e61,0xb9ab96)
 a.box(0,y*.493,.048,w-.121,y-.097,.098,0x363a37)
 if(shut){
  a.panel(0,y*.5,.119,w-.213,y-.154,v%2?0x8a877f:0xae8552)
  for(let i=1;i<15;i++)a.panel(0,y*i/15,.147,w-.254,.026,0x625949)
 }else{
  const n=max(3,round((w-.13)/1.114)),b=(w-.159)/n
  for(let i=0;i<n;i++){
   const x=b*(i-(n-1)*.5)
   const door=i===Math.floor(n*.5)
   a.panel(x,y*.514,.126,b-.048,y-.17,tint(0x405358,.78+.45*rand(37*i+v)),5)
   a.panel(x-b*.465,y*.506,.154,.052,y-.11,grille)
   if(door){
    a.box(x-b*.337,y*.404,.213,.054,.646,.073,0xc5a77a)
    a.panel(x,y*.111,.169,b-.059,.128,0x9e947c)
   }
   else if(i%2===0&&v%4===1){
    // A few open shelves remain visible beneath the transom.
    for(let j=0;j<3;j++){
     const row=y*(.187+j*.192)
     a.panel(x,row,.161,b-.073,.056,0xb4966a)
     for(let k=-1;k<=1;k++)a.panel(x+k*b*.252,row+.158,.183,b*.169,.214,colors[(v+5+k+3*j)%8])
    }
   }else if(i%3===0&&v%4!==2){
    a.panel(x,y*.408,.166,b*.61,y*.399,tint(col,1.084))
    for(let k=0;k<3;k++)a.panel(x,y*(.456-.061*k),.193,b*(k?.32:.45),.046,ink)
   }
  }
  a.panel(0,y*.786,.179,w-.13,.079,grille)
  a.panel(0,y*.359,.189,w-.16,.062,col)
 }
 for(const k of [-1,1])a.box(k*(w*.5-.056),h*.509,d*.32,.116,h-.11,d*.868,0xb3a896)
 a.box(0,y+banner*.5,d*.601,w,banner,d*1.127,col)
 a.box(0,h-.027,d*.648,w,.073,d*1.268,tint(col,1.41))
 a.box(0,y+.043,d*.613,w,.091,d*1.321,tone==='market'?0xe1b957:iron)
 if(label&&!shut){
  const span=min(w*.731,label.length*(tone==='market'?1.47:.794))
  a.text([...label].join(' '),0,y+banner*.532,d*1.208+.018,span,banner*.638,ink,0,
   {modern:v%2===1,edge:true,neon:v%7===0||tone==='market'})
 }
 if(label==='药房'){
  const x=-w*.347
  a.panel(x,y+banner*.5,d*1.228+.05,.437,.147,0xf8ead5)
  a.panel(x,y+banner*.5,d*1.228+.052,.147,.437,0xf8ead5)
 }
 if(tone==='honey'&&w>3.09){
  for(const k of [-1,1])for(let j=0;j<5;j++)
   a.panel(k*(w*.5-.129-j*.121),y+banner*.5,d*1.224,.044,banner*.741,0xe0ba77)
 }else if(tone==='market'){
  a.box(0,y-.089,.361,w,.117,.751,0xd8c5a0)
  a.panel(0,y-.213,.417,w-.19,.052,ink,7)
 }else if(!shallow&&v%4===1){
  a.box(0,y-.105,.301,w-.09,.13,.69,0x6e6557)
  a.panel(0,y-.132,.671,w-.22,.036,0xf0ddb4,7)
 }
}

function cornice(q,top,tone,wall,roof){
 const w=q.width-.076
 q.box(0,top-.084,.013,w,.173,.159,tint(wall,.826))
 q.box(0,top-.026,.046,w,.093,.266,trim)
 if(tone==='market'){
  q.box(0,top-.192,.292,w+.025,.199,.756,wall)
  q.box(0,top-.061,.361,w+.039,.141,.888,roof)
 }
}

// Gold-edged red screen south of the book and stationery shops.
function screen(q,low,top){
 const h=top-low,w=q.width
 q.box(0,low+h*.5,.081,w-.16,h,.15,0x723635)
 const n=max(3,round(w/1.789)),s=w/n
 for(let i=0;i<n;i++){
  const x=(i+.5)*s-w*.5
  q.panel(x,low+h*.5,.176,s-.194,h-.346,tint(0x9e4335,.819+.294*rand(i*51)))
  q.box(x-s*.467,low+h*.5,.209,.121,h,.179,0xb89859)
 }
 for(const y of [low+.044,low+.344*h,top-.077])q.box(0,y,.229,w-.085,.094,.335,0xc3a16d)
 const a=q.at(0,low+h*.5,.302)
 a.box(0,0,0,w*.379,h*.742,.11,0x4f3a2c)
 for(let k=-4;k<5;k++){
  const x=k*.667,span=.695
  for(const side of [-1,1])a.bar([x-span,0,.115],[x,side*span*1.42,.115],.057,.057,0xd4b577)
 }
 a.text('浴 室',0,.036,.208,2.949,1.106,0xf1d69a,0,{edge:true,neon:true})
}

// Red semicircles on the old shop lofts, and the empty light-box frames
// that still stand in front of them. Do not put a guessed tenant in every bay.
function shopLoft(q,low,top){
 const w=q.width,n=max(1,round(w/13.6)),span=w/n
 for(let j=0;j<n;j++){
  const a=q.at((j+.5)*span-w*.5,low,0)
  const rise=min(top-low-.316,2.418)
  a.box(0,rise*.51,.121,4.065,rise,.315,0xc2b59d)
  a.box(0,rise+.031,.193,4.273,.132,.419,0x8d7761)
  const p=(i,z)=>[1.419*Math.cos(i*Math.PI/14),.314+1.346*Math.sin(i*Math.PI/14),z]
  for(let i=0;i<14;i++){
   a.face([[0,.313,.291],p(i,.291),p(i+1,.291)],0x974339)
   a.bar(p(i,.337),p(i+1,.337),.103,.111,0x62584b)
  }
  a.panel(0,rise-.263,.319,1.081,.134,iron)
 }
 for(const y of [.144,.799,1.281])q.box(0,low+y,.716,w-.13,.061,.069,grille)
 const m=max(1,round(w/1.356))
 for(let j=0;j<=m;j++){
  const x=(j/m-.5)*(w-.191)
  q.box(x,low+.717,.717,.052,1.216,.067,grille)
  if(j%3===0)q.bar([x,low+.275,.01],[x,low+1.278,.714],.052,.051,iron)
 }
}

function marketHall(q,low,high){
 const span=min(10.317,q.width*.563)
 const a=q.at(0,low,.022),h=high-low
 a.box(0,h*.453,.09,span,h*.825,.175,0x352f29)
 a.panel(0,h*.298,.192,span*.837,h*.532,0x272a29)
 // The street photograph shows a recessed, dark entrance with two rows
 // of produce at the jambs. Leave the middle aisle unadvertised.
 for(let j=-2;j<=2;j++)a.panel(j*.898,1.32,.209,.054,1.93,0x44453d)
 for(const k of [-1,1]){
  a.box(k*1.697,.452,.521,.105,.913,.104,0xb7ab85)
  a.box(k*1.697,.994,.52,.152,.216,.133,0x9a4c34)
  for(let j=0;j<3;j++){
   const q=a.at(k*(2.661+.379*j),.322+j*.422,.553-j*.091)
   q.box(0,0,0,1.16,.172,.461,0x77553c)
   for(let i=0;i<5;i++){
    q.pole(-.439+i*.218,.027,.072,.249,.126,[0x778a4b,0x9a5341,0xb09449][j],5)
   }
  }
 }
 a.box(0,2.134,.471,span*.796,.073,.553,0x514738)
 for(let j=-2;j<=2;j++){
  a.panel(j*span*.184,h*.597,.21,span*.167,.053,0xebce86,7)
  ac(a,j*span*.188,h+.563,.287)
 }
 for(const k of [-1,1]){
  a.box(k*span*.47,h*.5,.383,.481,h,.644,0x8d8878)
  a.box(k*span*.366,.335,.334,1.01,.63,.619,0x615345)
  for(let i=0;i<4;i++)a.pole(k*span*.366-.379+i*.242,.414,.631,.807,.142,i%2?0x8f9866:0xbf8754,5)
 }
 a.box(0,h-.664,.413,span+.24,1.56,.478,0xc1a461)
 for(let j=0;j<5;j++)a.panel(0,h-1.32+j*.303,.677,span+.192,.038,0x976c36)
 a.box(0,h-1.644,.301,span,.385,.423,0x793637)
 a.text('四方城农贸市场',0,h-.657,.724,span*.876,1.129,0x8e2d23,0,{bold:true,edge:true})
 for(const k of [-1,1]){
  const w=(q.width-span)/2-.156
  if(w>1.3)store(q.at(k*(span+w)*.5,0,0),w,low,high,k===1?'果蔬':'副食',k+217,{tone:'old'})
 }
}

// Two gabled lattice screens above the white-render restaurant, with an
// off-centre tiled entrance and its small black and gold plaque.
function restaurant(q,low,top){
 const w=q.width,h=top-low,span=min(w*.689,10.673)
 const a=q.at(-w*.5+span/2+.082,low,.023)
 const rest=w-span-.13
 if(rest>2.68){
  const b=q.at((w-rest)/2,0,0)
  b.width=rest
  store(b,rest,low,low+3.708,'教育',223,{tone:'old'})
  balconies(b,low+3.708,top,2,0xb9b19e,45,{tone:'old'})
 }
 a.box(0,h*.5,.068,span,h,.141,0xe0d4bd)
 const upper=h*.526,roofY=min(h-.386,upper+3.11)
 const x0=-span*.194
 for(const k of [-1,1]){
  a.box(k*span*.485,h*.45,.243,.153,h*.879,.198,bronze)
  a.box(k*span*.264,upper*.419,.207,span*.411,upper*.742,.237,0x56392d)
  a.panel(k*span*.264,upper*.427,.337,span*.378,upper*.684,0x454e49,5)
  a.box(k*span*.264,.396,.261,span*.389,.517,.296,0x5a4335)
 }
 for(const y of [upper-.477,upper+.17])a.box(0,y,.235,span-.088,.173,.194,bronze)
 const tile=min(span*.562,5.234)
 const e=a.at(x0,upper,0)
 e.box(0,-1.221,.453,tile-.437,2.538,.506,0x342a23)
 for(const k of [-1,1]){
  e.box(k*tile*.443,-upper*.41,.719,.184,upper+.496,.184,bronze)
  e.panel(k*tile*.184,-1.732,.763,tile*.316,2.592,0x3e4b46,5)
  e.box(k*.122,-1.927,.843,.052,.686,.073,0xd1ac6a)
 }
 e.box(0,-.437,.739,tile*.86,.913,.245,0x302820)
 e.text('诚友土菜馆',0,-.432,.889,tile*.736,.578,0xe0bc71,0,{bold:true,edge:true})
 const face=[[-tile/2,.823,.212],[-tile/2,.191,1.189],[tile/2,.191,1.189],[tile/2,.823,.212]]
 e.face(face,0x44494b,3,[[0,0],[0,1],[tile,1],[tile,0]])
 e.box(0,.151,1.185,tile+.123,.13,.167,0x443e37)
 for(let j=0;j<=15;j++){
  const x=tile*(j/15-.5)
  e.bar([x,.864,.212],[x,.239,1.218],.071,.065,0x525258)
 }
 for(let i=0;i<3;i++){
  const x=span*(i===0?-.214:i===1?.173:.386)
  const b=a.at(x,upper+.413,.225),width=span*(i===0?.414:i===1?.267:.114)
  const high=i===1?1.313:2.024
  b.panel(0,high/2,.024,width,high,0x493a34)
  for(let j=0;j<9;j++)b.panel(width*(j/8-.5),high*.5,.041,.047,high,0x9a7454)
  for(let k=0;k<5;k++)b.panel(0,high*k/4,.063,width,.043,0x946946)
  if(i!==1)for(let j of [-1,1])
   a.bar([x,j===1?roofY:roofY-.028,.339],[x+j*width*.589,roofY-.618,.339],.119,.097,bronze)
 }
}

function upperMarket(q,low,top,levels,wall){
 const n=max(1,round(q.width/4.226)),s=q.width/n,h=(top-low)/levels
 for(let i=0;i<n;i++){
  const a=q.at((i+.5)*s-q.width*.5,low,0)
  a.box(-s*.5+.101,h*levels*.5,.163,.25,h*levels,.384,0x76604e)
  for(let j=0;j<levels;j++){
   const panel=a.at(0,h*(j+.5),0)
   panel.box(0,0,.233,s-.638,h*.833,.57,wall)
   sash(panel,0,.097,.542,s-.852,h*.585,3,iron,j?0x606361:0x403b39,{flat:true})
  }
 }
}

// Dekuan Road 338: narrow vertical glazing interrupts the dark tiled
// restaurant front. The housing above is a separate, quieter field.
function ximen(q,low,top,edge,wall){
 const w=q.width,n=max(3,round(w/4.215)),s=w/n,h=min(8.14,top-low-.46)
 const gray=0x565b62
 ordinary(q,0,low+h,top-.243,.022,w-.109,max(1,round(w/3.836)),6,wall)
 q.box(0,low+h*.492,.107,w-.128,h,.213,gray)
 for(let i=0;i<n;i++){
  const x=(i+.5)*s-w/2
  q.panel(x,low+h*.5,.231,s*.784,h-.28,tint(gray,.84+.217*rand(i*33)),10)
  q.panel(x+s*.434,low+h*.5,.247,s*.162,h-.23,0x44565f,5)
  for(const k of [-1,1])q.box(x+s*(.426+.088*k),low+h*.5,.264,.088,h,.087,trim)
  for(let j=1;j<5;j++)q.panel(x+s*.429,low+h*j/5,.289,s*.18,.053,grille)
 }
 q.box(0,low+h+.176,.097,w,.221,.458,trim)
 if(edge===10){
  const a=q.at(-s*1.01,low,.313)
  a.box(0,h/2,0,3.198,h,.132,0x4d515a,0,10)
  for(const k of [-1,1])a.box(k*1.594,h/2,.086,.093,h,.112,trim)
  a.text('老西门',0,h*.549,.142,1.643,h*.697,0xe6b863,0,{vertical:true,bold:true,edge:true})
  a.text('酒楼',.952,h*.133,.151,.411,.982,0xe6b863,0,{vertical:true})
 }
}

function silverFront(q,low,top){
 const w=q.width,h=top-low
 const a=q.at(0,low,.076)
 a.box(0,h*.5,.021,w-.067,h,.173,0xb9b4a8)
 for(let j=0;j<13;j++)a.panel((j/13-.5)*w,h*.5,.131,.041,h-.09,0x888a85)
 a.box(-w*.254,h*.5,.187,2.166,h,.212,0x38434c,0,5)
 for(let j=0;j<3;j++){
  const y=(j+.5)*h/3
  a.panel(0,y+h/6,.134,w,.052,0x8a877e)
  for(const [x,b] of [[-w*.387,w*.147],[w*.127,w*.634]]){
   const v=a.at(x,y,.171)
   v.box(0,0,.039,b,1.39,.147,0x66655e)
   v.panel(0,0,.144,b-.205,1.246,0x393a38)
   for(let k=-4;k<=4;k++)v.panel(0,k*.127,.191,b-.258,.034,0x726d66)
  }
 }
 a.box(-w*.254,h+.84,.204,2.458,1.742,.295,0x444847)
}

export function westHouse(context){
 const {f,h,lv,base,wall,roof,opts,seed,rings}=context
 const {tone,front={},galleries=[],pitch=0,shallow}=opts
 const top=h-(pitch||.27)
 const plate=opts.towerOverview?opts.podium:top
 f.m.prism(rings,f.y+base,f.y+plate,wall,roof)
 if(pitch)tileRoof(context,pitch)
 const spans=(ring,settings)=>{
  const {cap,at,levels,upper}=settings
  for(let j=0;j<ring.length;j++){
   const A=ring[j],B=ring[(j+1)%ring.length]
   const side=f.edge(f.inv(...A),f.inv(...B))
   if(side.width<.813)continue
   const retail=!upper&&front[j],focus=galleries.includes(j)||upper
   const depth=retail||focus?shallow?.65:1.64:.227
   for(const q of facesInClear(side,depth,.955)){
    const w=q.width,r=seed+133*j
    const foot=upper?at:q.hill(0,.193)+.203
    const shop=Boolean(retail)&&w>1.898
    const ground=shop?min(cap-.051,max(3.631,foot+3.745)):foot
    cornice(q,cap,tone,wall,roof)
    if(shop&&tone==='lattice'&&j===4){
     restaurant(q,foot+.074,cap-.177)
     continue
    }
    if(shop&&tone==='marketHall'&&j===8){
     marketHall(q,foot+.103,ground)
    }else if(shop){
     const cells=retail.split('|')
     const n=min(cells.length,max(1,Math.floor(w/2.41))),sz=w/n
     for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*sz
      const low=min(q.hill(x,.22)+.281+(opts.raised||0),ground-2.472)
      store(q.at(x,0,0),sz,low,ground-.092,cells[i],r+19*i,opts)
      if(opts.raised)for(let k=0;k<3;k++){
       const y=low-k*opts.raised/3
       q.block(x,.719+k*.277,sz-.016,.292,y-.199-opts.raised/3,y,0x8f7869,0xb7a08c)
      }
     }
     q.box(0,ground-.071,.083,w-.078,.129,shallow?.417:.642,tint(wall,.937))
    }else if(!upper)q.block(0,.024,w-.113,.098,base,foot+.353,tint(wall,.685))
    const upperLv=levels-Number(shop)
    if(!upperLv||cap-ground<1.394)continue
    if(shop&&tone==='westGate')ximen(q,ground,cap-.189,j,wall)
    else if(shop&&tone==='silver')silverFront(q,ground,cap-.189)
    else if(shop&&tone==='screen')screen(q,ground,cap-.189)
    else if(shop&&tone==='market')upperMarket(q,ground,cap-.179,upperLv,wall)
    else if(shop&&tone==='arc'){
     ordinary(q,0,ground,cap-.24,.023,w-.152,max(1,round(w/3.531)),upperLv,wall)
     if(w>8.1)shopLoft(q,ground,cap)
    }
    else if(focus||shop)balconies(q,ground,cap-.119,upperLv,wall,r,opts)
    else ordinary(q,0,ground+.074,cap-.198,.025,w-.158,max(1,round(w/3.65)),upperLv,wall,upper?1:0)
   }
  }
 }
 spans(rings[0],{cap:plate,levels:opts.towerOverview?2:lv})
 if(opts.towerOverview){
  const part=split(rings[0],p=>opts.cutX-p[0])
  f.m.prism([part],plate+f.y,top+f.y,wall,roof)
  spans(part,{cap:top,at:plate,levels:lv-2,upper:true})
 }
}
