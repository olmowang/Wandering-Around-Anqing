// Six completed street elevations plus the second row seen up the side
// streets. The storefronts and balcony types are observed. Roof levels,
// opening counts, tenant labels and exact positions remain estimates.
import {min,max,round,PI,cos,sin,rand,tint} from './architecture.mjs'
import {ac,sash,rails} from './street-walls.mjs'
import {retailBay} from './renmin-shops.mjs'
import {facesInClear} from './frontage-space.mjs'
const trim=0xb7ab9b,stone=0xb69e86,baseboard=0x827869,grey=0x686766,white=0xd2d1c9
const dark=0x464a49,glass=0x3c5059,steel=0x888d88,brick=0xc2a47e
const names=['茶 行','超 市','鲜 食','乐 器','理 发','生 鲜','美 容','水 果','图 文','面 馆','烘 焙','衣 饰']
const tones=[0x315340,0xba903f,0x90472c,0x403d39,0x303536,0x90443d,0xab6a6d,0x597841,0x355f72,0xa95430,0x786250,0x596364]
function emptyShop(t,w,low,top,rail=false){
 const height=top-low,r=w*.5
 t.box(0,(low+top)*.5,.181,w-.094,height,.214,0x373937)
 const columns=w>4?4:3,pitch=(w-.419)/columns
 for(let j=0;j<columns;j++){
  const u=(j-(columns-1)*.5)*pitch
  t.panel(u,low+height*.494,.317,pitch-.057,height-.202,tint(glass,.624+.057*(j%3)),5)
  t.box(u-pitch*.498,low+.502*height,.371,.066,height-.092,.084,steel)
 }
 t.box(r-.196,low+.498*height,.379,.072,height-.162,.102,white)
 t.box(0,low+.073,.341,w-.355,.153,.116,steel)
 t.box(0,low+.744*height,.376,w-.263,.119,.11,white)
 for(let k of [-1,1])t.box(k*.078,low+1.312,.474,.057,.778,.093,0xbab9af)
 if(rail)rails(t,0,.51,low+.146,w-.264,1.096,.157,0x505252)
 t.box(0,low-.048,.419,w-.107,.149,.842,0x89847c)
}
function pier(t,low,high,w=.473){
 t.block(0,.243,w,.629,low-.297,high,stone)
 t.box(0,low+.149,.256,w+.064,.431,.68,baseboard)
 const count=round((high-low)/.761)
 for(let i=1;i<count;i++)t.box(0,low+i*(high-low)/count,.566,w-.01,.02,.016,0x71665b)
}
function storefront(q,pod,seed,isMain){
 const L=q.width,n=max(1,round(L/4.33)),step=L/n
 const split=pod*.542,top=pod-.621
 for(let i=0;i<n;i++){
  const v=seed+13*i,u=(i+.5-n*.5)*step,t=q.at(u,0,0)
  const y=t.hill(0,.614)+.238
  const vacancy=!isMain||rand(v+93)<.239
  const k=(i*5+seed)%names.length
  if(vacancy)emptyShop(t,step-.27,y,split-.088,!isMain&&i%4===3)
  else retailBay(t,step-.106,y,split-.116,v,{color:tones[k],sign:names[k],stock:i%2===1,jamb:trim,blade:false})
  pier(t.at(-step/2+.138,0,0),y,pod-.183,.315)
  const width=step-.426,H=top-split-.242
  const main=t.at(0,split+.121,0)
  main.box(0,H*.472,.138,width,.937*H,.195,0x474d4d)
  for(let j=-1;j<=1;j++)main.panel(j*width/3,H*.474,.251,width/3-.069,H*.941,tint(glass,.714+.332*rand(v+j)),5)
  main.box(0,H*.549,.284,width,.072,.056,steel)
  main.box(0,.136,.295,width,.409,.097,grey)
  if(v%9===2)ac(main,width*.3,.515,.287)
  if(v%6===2&&H>1.753)rails(main,0,.384,.303,width-.161,.617,.182,0x62625e)
  t.box(0,split-.011,.283,step-.055,.271,.485,tint(0x84776d,.863+rand(v*17)*.197))
  // The cap is built in stone modules, separate from the shop fascias.
  for(let k=-1;k<=1;k++)t.box(k*step/3,pod-.417,.23,step/3-.016,.862,.518,tint(stone,.961+rand(v+k)*.092))
 }
 pier(q.at(L*.5-.103,0,0),q.hill(L*.5)+.195,pod-.195,.241)
 q.box(0,pod+.009,.221,L+.021,.109,.638,0xc0b198)
}
function soffit(q,w,y){
 q.box(0,y,.167,w,.242,.584,0xb6ad9c)
 q.box(0,y-.162,.25,w,.074,.464,0x817769)
}
function curvedBay(q,w,rise,n,seed){
 // Three joined planes for each shallow bow. The windows follow the
 // turn and the spandrels project past both of their frame returns.
 const l=w*.5,b=w*.303
 const poly=[[-l,-.016],[-l,.574],[-b,1.161],[b,1.161],[l,.574],[l,-.016]]
 const h=rise*n
 q.prism(poly,.021,h-.135,0x756a57,0x9b9284)
 for(let k=1;k<4;k++){
  const e=q.edge(poly[k],poly[k+1]),W=e.width
  for(let i=0;i<n;i++){
   const y=i*rise,t=e.at(0,y,0),ncol=k===2?3:1
   for(let j=0;j<ncol;j++){
    const span=W/ncol,x=(j+.5-ncol*.5)*span
    t.panel(x,rise*.535,.027,span-.057,rise*.669,tint(0x566167,.568+.467*rand(i*43+j*88+seed)),5)
    t.box(x-span*.478,rise*.535,.081,.051,rise*.692,.062,steel)
   }
   t.box(0,rise*.674,.063,W,.049,.078,steel)
   t.box(0,rise*.895,.073,W+.036,rise*.251,.182,tint(trim,.814+.064*rand(seed+i)))
   t.box(0,rise*.117,.073,W+.024,rise*.237,.184,tint(0x959287,.961+rand(seed+i*47)*.083))
   t.box(0,rise*.232,.143,W+.066,.079,.254,white)
  }
  e.box(0,h+.032,.011,W+.127,.226,.504,trim)
 }
}
function windows(q,width,rise,n,seed,street,bay){
 const reveal=tint(0xb99a72,.93+rand(seed)*.156)
 if(bay){
  curvedBay(q,width,rise,n,seed)
  return
 }
 const strip=street&&seed%4===1,stair=!street&&seed%4===3
 const w=strip?width*.816:stair?1.341:width*.621
 if(strip)q.box(0,n*rise/2,.119,width*.939,n*rise-.096,.303,0x75797a)
 for(let i=0;i<n;i++){
  const y=rise*(i+.537)
  if(strip){
   sash(q,0,y,.271,w,rise*.717,3,steel,0x515c60,{flat:true,sill:.186})
   q.box(0,y-.384*rise,.354,width*.98,.174,.357,0xc2bea9)
  }else{
   const t=seed+19*i
   const height=rise*(stair?.431:.563)
   q.box(0,y,.052,w+.233,height+.187,.189,reveal)
   q.panel(0,y,.178,w,height,tint(0x47575c,.699+.354*rand(seed+91*i)),5)
   q.panel(-.036,y,.202,.073,height,0x9d9e94)
   q.panel(0,y+.242*height,.209,w,.061,0x96998d)
   q.box(0,y-height*.5-.013,.207,w+.24,.146,.292,trim)
   if(!stair&&t%8===3)ac(q,w*.272,y-.933,.179)
  }
 }
 if(stair){
  q.box(0,n*rise*.529,-.007,width*.638,n*rise*1.052,.083,0xbc986c)
  q.box(0,n*rise+.734,-.074,width*.689,.166,.57,trim)
 }
}
function facade(q,w,n,rise,k,front,inner){
 const cols=max(4,round(w/3.963)),pitch=w/cols
 for(let j=0;j<cols;j++){
  const u=(j+.5-cols*.5)*pitch,seed=k*89+j
  const balcony=front?!inner&&(j+1)%4===2:(j+1)%5===2
  windows(q.at(u,0,0),pitch-.166,rise,n,seed,front,balcony)
  if(j%4===0){
   q.box(u-pitch*.487,n*rise*.5,.072,.29,n*rise,.261,0xb28c5f)
   if(!front)q.pole(u-pitch*.41,.23,.013,rise*n,.063,0x877c68,7)
  }
 }
 soffit(q,w+.064,n*rise-.054)
 if(front&&!inner){
  const textWidth=min(3.346,w*.119)
  q.box(w*.468,1.534,.188,textWidth*.251,.653,.198,0x696052)
 }
}
function endFace(q,w,rise,n,m){
 const band=w*.226
 // The tall end walls have a cool pale riser alongside a single stack
 // of punched windows, as seen looking down the street between blocks.
 q.box(-w*.209,n*rise*.5,.144,band,n*rise,.293,0x92a69e)
 for(let j=0;j<n;j++){
  const y=(j+.564)*rise
  q.box(-w*.209,y-rise*.527,.276,band+.05,.063,.102,0x646d68)
  sash(q,w*.092,y,.026,1.412,1.484,2,trim,0x3a494f,{flat:true})
  if(m%2===1)sash(q,w*.354,y,.053,1.08,1.303,2,steel,0x4c5552,{flat:true})
 }
 q.box(0,n*rise-.036,.093,w+.083,.201,.477,trim)
}
export function yingjiangFu({f,base,h,lv,opts,rings,seed}){
 const k=opts.segment,inner=k>5
 const height=inner?3.545:7.716,p=rings[0],hue=tint(brick,1.037-.022*(k%3))
 const [x,z,w,d]=opts.tower,n=lv-(inner?1:2),rise=(h-.526-height)/n
 f.m.prism(rings,f.y+base,f.y+height,inner?0x817f77:0x9c9182,0x948e80)
 for(let i=0;i<p.length;i++){
  const entire=f.edge(f.inv(...p[i]),f.inv(...p[(i+1)%p.length]))
  const front=entire.c<-.69
  if(entire.width<1.31)continue
  for(const q of facesInClear(entire,1.063)){
   const W=q.width
   if(!inner&&W>2.391&&(front||Math.abs(q.s)>.77)){
    storefront(q,height,seed+17*i,front)
    continue
   }
   const cols=max(1,round(W/3.167))
   for(let j=0;j<cols;j++){
    const x=(j+.5-cols*.5)*W/cols
    if(front&&inner&&j%6===2){
     emptyShop(q.at(x,0,0),W/cols-.183,q.hill(x)+.184,height-.36,true)
     q.box(x,height-.464,.561,W/cols+.16,.243,1.199,grey)
    }else sash(q,x,1.782,.09,min(W/cols*.713,2.561),1.542,3,steel,glass,{flat:true})
    if(!inner)sash(q,x,5.827,.09,min(W/cols*.713,2.143),1.659,3,steel,glass,{flat:true})
   }
   soffit(q,W,height-.164)
  }
 }
 const tower=f.at(x,height,z),cap=n*rise
 tower.block(0,0,w,d,-.02,cap,hue,0x979489)
 for(let k1 of [-1,1]){
  facade(tower.at(0,0,k1*d*.5,k1===-1?PI:0),w,n,rise,k,k1===-1,inner)
  endFace(tower.at(k1*w*.5,0,0,-k1*PI*.5),d,rise,n,k)
 }
 tower.block(0,0,w+.102,d+.136,cap-.117,cap+.193,0x8e816f,0x969184)
 for(let k1 of [-1,1])tower.box(0,cap+.241,k1*d*.489,w+.179,.371,.139,trim)
 const units=max(2,round(w/19.42))
 for(let j=0;j<units;j++){
  const x=((j+.5)/units-.5)*w
  tower.block(x,.883,4.139,4.613,cap+.159,cap+1.677,0x997c59,0x958b76)
  tower.box(x,cap+1.737,.883,4.484,.169,4.982,trim)
  for(let s of [-1,1])tower.panel(x+s*.745,cap+.928,3.211,.815,.327,dark)
  // Small solar-collector rows face the river as in the overhead view.
  for(let i=-2;i<=2;i++){
   const u=x+1.946*i
   tower.box(u,cap+.57,4.372,1.733,.652,1.774,0x3f5057)
   tower.box(u,cap+.914,4.372,1.751,.055,1.789,0x455668)
   tower.beam([u-.82,cap+.975,3.596],[u+.82,cap+.975,3.596],.146,trim,7,1,.146,true)
  }
 }
}

// Separate the stone-clad side bays from the actual vehicle opening. The
// grille has daylight between the cross beams and a clear exit at the rear.
export function yingjiangPortal({f,w,d,h,base}){
 const q=f.at(0,0,d*.5),top=h-.748,clear=7.323,wing=(w-clear)*.5
 const lintel=top-1.426
 for(const k of [-1,1]){
  const x=k*(clear+wing)*.5,t=q.at(x,0,0)
  t.block(0,-d*.5,wing,d,base,top,stone,0x8f897c)
  t.width=wing
  storefront(t,top,k===1?51:76,false)
  const side=q.at(k*clear*.5,0,-d*.5,k*PI/2)
  for(let i=0;i<7;i++)for(let j=0;j<9;j++){
   const X=((i+.5)/7-.5)*d,y=top*(j+.5)/9
   side.box(X,y,.012,d/7-.019,top/9-.023,.048,tint(stone,.96+.082*rand(i*61+j*23)))
  }
  side.box(0,.171,.026,d,.364,.174,baseboard)
  side.box(0,.744,.043,d,.128,.108,0x807367)
  for(let j=-2;j<=2;j++){
   const t=side.at(j*.936,1.857,.064)
   t.box(0,0,0,.892,.677,.059,steel)
   t.panel(0,0,.042,.823,.617,j%3===1?0x86634e:0x566d79)
   for(let i=0;i<5;i++)t.panel(0,.192-i*.09,.065,i===0?.428:.659,.021,0xb3c1ba)
  }
  // Short folding gate retracted against the splayed wall.
  const curb=q.at(k*(clear*.5-.431),0,-d*.657)
  for(let j=0;j<=9;j++){
   const z=-j*.296
   curb.box(0,.588,z,.057,.963,.084,0x54504d)
   curb.beam([-.137,.14,z],[.137,.14,z],.114,0x353735,7,1,.114,true)
   if(!j)continue
   for(const s of [-1,1])curb.bar([s*.055,.255,z],[s*.055,1.046,z+.294],.036,.082,steel)
  }
 }
 for(let i=0;i<=10;i++){
  const z=-d*.941+(i/10)*d*.911
  q.box(0,top-.089,z,clear+.233,.27,.249,0x827f79)
  q.box(0,top+.061,z,clear+.317,.082,.284,white)
 }
 for(const k of [-1,1])q.box(k*(clear*.5-.084),top-.286,-d*.493,.191,.181,.936*d,0x5e584e)
 const sign=q.at(0,lintel+.124,.033)
 sign.box(0,0,0,clear+.234,2.145,.538,0x76332f)
 sign.box(0,0,.278,clear-.374,1.612,.106,0x342f2b)
 sign.panel(0,0,.343,clear-.482,1.467,0x695f53)
 for(let k=-16;k<=16;k++){
  const x=k*.185
  sign.bar([x-.314,-.673,.368],[x+.314,.673,.368],.032,.039,0x998d77)
  sign.bar([x+.314,-.673,.389],[x-.314,.673,.389],.032,.039,0x928877)
 }
 for(let k of [-1,1])sign.box(0,k*.758,.363,clear-.446,.073,.076,0xc3b99e)
 sign.text('迎江府',.036,-.077,.452,4.327,1.163,0x3d3228,0,{edge:true})
 sign.text('迎江府',0,-.015,.532,4.327,1.163,0xffedc5,0,{edge:true})
 const y=q.hill(0,-2.14)+.156
 q.box(0,y+.037,-2.14,clear-.207,.112,.247,0x433e32)
 for(let i=-5;i<=5;i++)q.box(i*.627,y+.092,-2.14,.291,.029,.261,0xc79a3e)
 for(const k of [-1,1])for(let j=0;j<2;j++){
  const x=k*3.013,z=-1.452-j*2.663
  q.pole(x,z,y,y+.525,.145,0xd4a247,8,1,.059)
  q.pole(x,z,y+.25,y+.341,.118,0x343734,8,1,.085)
  q.box(x,y+.041,z,.337,.083,.331,dark)
 }
}
export function yingjiangHall({f,w,d,h,base,rings}){
 const top=h-.303
 f.m.prism(rings,f.y+base,f.y+top,0x928983,0x91877c)
 const q=f.at(0,0,d*.5)
 const n=15,W=(w-.78)/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*W,v=rand(i+1844)
  q.panel(x,(top-.987)*.5,.032,W-.047,top-1.076,tint(0x405251,.836+.226*v),5)
  q.box(x-W*.5,(top-.988)*.5,.064,.077,top-1.027,.146,0x586662)
  q.box(x,top-.536,.184,W-.02,1.094,.434,trim)
 }
 for(const k of [-1,1]){
  q.box(k*w*.484,top*.5,.103,.704,top,.496,stone)
  q.block(k*3.938,.381,.371,1.033,base,3.921,0xaea69a)
  q.box(k*3.914,.364,.439,.397,.79,1.167,grey)
 }
 q.panel(0,2.145,.213,7.711,3.794,0x303b38)
 for(let j=-3;j<=3;j++)q.box(j*1.174,1.925,.287,.084,3.514,.086,0x777d75)
 for(let k of [-1,1])q.box(.197*k,1.449,.417,.062,.864,.126,trim)
 q.box(0,3.968,.423,8.241,.314,1.17,0xbeb9a8)
 q.box(0,5.017,.141,7.645,1.762,.264,0x3c342d)
 q.text('迎江府',0,5.036,.321,4.461,1.127,0xebe4ce,0,{edge:true})
 q.box(0,top-.106,.177,w,.254,.526,white)
 for(let j=0;j<3;j++)q.box(0,-.11+.093*j,1.181-j*.302,8.03,.267,2.473-j*.554,0xa79f91)
}
