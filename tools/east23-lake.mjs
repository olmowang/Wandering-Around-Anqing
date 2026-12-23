// Huxin South. The corner bank, the green curtain wall and the bowed
// silver bands are based on the May 2022 views, without photographic maps.
import {arch,round,max,min,tint,rand} from './architecture.mjs'
import {glazing,shops} from './east23-fronts.mjs'
const stone=0xc9c6bc,metal=0x858988,ink=0x445357
function bank(q,cap,main){
 const w=q.width,low=q.hill()+.224,datum=10.654
 const count=max(3,round(w/3.26)),step=w/count
 for(let j=0;j<count;j++){
  const u=(j+.5-count/2)*step
  glazing(q,u,low+2.256,.102,step-.121,4.341,3,0x507078)
  q.box(u-step*.5,low+2.166,.227,.104,4.481,.222,metal)
 }
 q.box(0,4.769,.381,w,.636,.797,0xd2cec2)
 q.box(0,8.318,.535,w,3.09,1.119,0x99998f)
 q.box(0,9.946,.688,w-.054,1.481,1.393,0xd6d4c8)
 q.box(0,9.267,.757,w,.178,1.573,0x264884)
 if(main){
  for(const k of [-1,1]){
   q.pole(k*w*.334,1.216,low-.312,6.841,.453,0xa69b84,12)
   q.pole(k*w*.334,1.216,low-.103,low+.447,.528,0x665e51,12)
  }
  q.box(0,6.735,.776,w,.772,1.684,0xa9a99e)
  q.box(0,3.732,.281,w*.628,.579,.454,0x413a37)
  q.text('中国建设银行',0,10.066,1.417,8.755,.964,0x283a4a,0,{modern:true,edge:true})
  const h=(cap-datum-.735)/5,p=min(w*.154,2.39)
  for(let i=-2;i<2;i++){
   const x=(i+.5)*p
   for(let j=0;j<5;j++){
    const y=datum+h*(j+.524)
    q.panel(x,y,.168,p-.163,h,0x958e81)
    glazing(q,x,y,.211,p-.436,h-.421,2,0x53616a,0xd4d0c6)
   }
   q.box(x-p*.498,(cap+datum)*.5,.334,.266,cap-datum,.465,0xc5bfae)
   q.box(x,cap-.496,.41,p-.194,.305,.863,0xb6b2a6)
  }
  for(const k of [-1,1]){
   q.box(k*p*2.048,(cap+datum)*.5,.43,.368,cap-datum,.791,stone)
   q.box(k*p*2.415,(cap+datum)*.5,.233,.174,cap-datum,.49,0xb3b09e)
  }
  // A shallow attic above the four tall bays, with a pair of arched openings.
  q.box(0,cap+1.174,-2.311,w*.718,3.292,5.091,0xb9b7a9)
  for(const k of [-1,1])arch(q,k*1.624,cap+.422,.288,1.349,1.582,0x505554,stone,.143,5,.656,.138,8)
  q.box(0,cap+2.908,-2.29,w*.75,.263,5.782,0x817968)
  q.box(0,cap+.221,.136,w,.462,1.257,0x998f7d)
 }else{
  const n=max(4,round(w/2.862)),p=w/n,dy=(cap-datum-.667)/5
  for(let j=0;j<n;j++){
   const x=(j+.5-n*.5)*p
   for(let i=0;i<5;i++){
    const h=datum+(i+.575)*dy
    glazing(q,x,h,.068,1.041,1.949,2,ink)
    q.box(x,h-1.03,.128,1.255,.164,.336,0x9f9b8c)
   }
   if(j%2===0)q.box(x-p*.491,(cap+datum)*.5,.094,.137,cap-datum,.237,0xb8b5ab)
  }
  q.box(0,cap-.137,.311,w,.354,.693,0x958f82)
  q.box(0,cap-.482,.174,w,.159,.421,0xb1ab9f)
  q.box(0,6.092,.189,w,2.058,.423,0xb0ad9d)
  for(let i=0;i<count;i++)arch(q,(i+.5-count*.5)*step,5.212,.423,step*.644,1.642,0x4d5050,0xc4c2b6,.131,5,.844,.086,7)
 }
}
// Each bent curtain-wall panel is a true planar return. The bow fades at
// either end of the building to stay inside the existing pavement setback.
function office(q,cap,levels,kind,opts,seed){
 const w=q.width,n=max(2,round(w/4.255)),p=w/n,green=kind==='jade',side=kind==='silverEnd'
 const height=cap/(levels||1),colour=green?0x7fa997:side?0x768588:0xadb4b2
 const at=i=>[p*(i-n/2),.129+(side?.088:.91)*(1-(2*i/n-1)**2)]
 for(let i=0;i<n;i++){
  const f=q.edge(at(i),at(i+1)),v=f.width
  f.box(0,cap*.5,-.427,v,cap,.886,colour)
  for(let j=0;j<levels;j++){
   const h=(j+.589)*height
   glazing(f,0,h,.059,v+.009,(j===0?.744:.557)*height,3,tint(green?0x3b6359:0x3c5262,.87+.197*rand(seed+i+j*8)),0x788889)
   f.panel(0,j*height+.099,.076,v,.058,0x68757b)
   if(j>0)f.panel(-v*.474,j*height+.121,.086,.049,height*.443,0x77827e)
  }
  f.box(0,cap-.182,.05,v+.029,.313,.272,0xa7afac)
 }
 for(const k of [-1,1])q.box(k*(w*.5-.408),cap*.5,.254,.829,cap+.716,.567,tint(colour,1.03))
 if(w>22&&!side){
  q.box(0,4.089,1.082,w*.379,.567,1.376,0x535756)
  q.box(0,4.338,1.133,w*.384,.148,1.477,0x82817c)
  for(let k of [-1,1])q.box(k*w*.169,2.04,1.413,.193,4.131,.195,0x8c8984)
  q.box(-w*.301,cap*.536,1.177,2.386,cap*.931,.453,tint(colour,.712))
  for(let i=0;i<25;i++)q.panel(-w*.301,cap*(.124+i*.033),1.424,2.372,.093,metal)
 }
}
function stoneFrame(q,cap,levels,opts,seed){
 const w=q.width,base=4.169,n=max(1,round(w/4.361)),p=w/n,step=(cap-base)/(levels-1)
 shops(q,true,base,opts,seed,'cool',5.713)
 for(let j=0;j<levels-1;j++){
  const y=base+j*step
  q.box(0,y+.321,.231,w,.546,.541,0x817f76)
  for(let i=0;i<n;i++){
   const x=p*(i+.5-n/2)
   glazing(q,x,y+.557*step,.092,p-.441,step*.54,3,0x555e62)
   q.panel(x,y+.241*step,.145,p-.441,.186,0x585751)
  }
 }
 for(let i=0;i<=n;i++)q.box(p*(i-n/2),(cap+base)*.5,.242,.368,cap-base,.613,0xbcbab2)
 q.box(0,cap-.135,.321,w,.269,1.038,metal)
 for(let i=0;i<n;i++)q.box((i+.5-n/2)*p,cap+.426,.246,.132,1.285,.347,metal)
 q.box(0,cap+1.086,.348,w,.132,.238,0x60635f)
}
export function lakeFront(q,kind,top,cap,levels,opts,seed){
 switch(kind){
 case 'stoneBank':case 'bankWing':bank(q,cap,kind==='stoneBank');break
 case 'silver':case 'silverEnd':case 'jade':office(q,cap,levels,kind,opts,seed);break
 case 'concrete':stoneFrame(q,cap,levels,opts,seed);break
 case 'cutWindow':{
  shops(q,true,top,opts,seed,'red',4.739)
  const w=q.width,h=cap-top
  q.box(0,top+h*.541,.221,w-.086,h*.894,.512,0xa08a79)
  q.box(0,top+h*.524,.512,w*.664,h*.776,.233,0x67544a)
  glazing(q,0,top+h*.537,.652,w*.572,h*.696,6,0x445462)
  for(let j=1;j<6;j++)q.panel(0,top+h*(.188+j*.114),.701,w*.575,.069,metal)
  q.box(0,cap+.023,.161,w,.277,.907,0x86786b)
  break
 }
 case 'greyEnd':case 'greyHotel':{
  const w=q.width,end=kind==='greyEnd'
  if(w>6)shops(q,false,top,opts,seed,'charcoal',7.271)
  else glazing(q,0,2.133,.052,w-.378,3.752,3,0x435056)
  const dy=(cap-top)/(levels-1)
  for(let j=0;j<levels-1;j++){
   const y=top+(j+.519)*dy
   q.box(0,y,.099,w,dy-.052,.214,end?0x666263:0x8a8989)
   glazing(q,0,y,.254,w-.113,dy*.582,round(w/1.826),end?0x484548:0x4a585e,metal)
   q.box(0,y+dy*.451,.173,w,.166,.4,0x9c9a98)
  }
  if(!end){
   const x=w*.5-6.532
   q.box(x,(top+cap)*.5,.296,11.086,cap-top,.314,0x554740)
   for(let j=0;j<15;j++)q.panel(x,top+(j+.5)*(cap-top)/15,.481,11.01,.093,0x6f5c57)
   for(let j=-3;j<=3;j++)q.box(x+1.512*j,cap+1.021,-.117,.082,2.108,.097,metal)
   for(let y of [.219,1.954])q.box(x,cap+y,-.117,10.442,.092,.105,metal)
  }
  break
 }
 case 'smallArch':{
  const n=max(1,round(q.width/3.03)),p=q.width/n
  shops(q,true,top,opts,seed)
  for(let i=0;i<n;i++)arch(q,p*(i+.5-n*.5),top+.518,.062,p*.638,2.631,0x4b5251,0xddc891,.135,5,.92,.115,8)
  q.box(0,cap-.132,.144,q.width,.328,.641,0x80503d)
  break
 }
 default:return false
 }
 return true
}
