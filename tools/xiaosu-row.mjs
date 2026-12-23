// 孝肃路建设路口至宜城路。底层按照片区分短门头、卷闸、长雨篷及
// 台阶式门面。字样只提示业态，不能推断现场的商家和营业情况。
import {rand,tint} from './architecture.mjs'
import {ordinary,curtain as windows,sash,ac} from './street-walls.mjs'
import {facesInClear} from './frontage-space.mjs'
import {homes,shopWindow} from './market-fronts.mjs'
import {retailBay} from './renmin-shops.mjs'
const {round,min,max}=Math
const silver=0xb5b3a9,screen=0x434843,stone=0xb3a794,cream=0xd1cec0,blue=0x50677c
const labels=['百货','文具','眼镜','面馆','文印','小吃','早点','修理','药房','副食','商店','粮油','超市']
const shopColours=[0x88352c,0xa52229,0x55504a,0x6a342c,0x315344,0x294a66,0x625143,0x926342]
function fascia(q,h,style,seed){
 const w=q.width,n=max(1,round(w/(style==='awning'?4.31:5.137))),b=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*b,t=q.at(x,0,0),v=seed%1239+j*53
  const raised=style==='steps'||style==='yellow',low=t.hill(0,.34)+(raised?.753:.294)
  if(style==='jTurn'||style==='jStreet'){
   // Looking back from Jianshe Road, a row of low metal fascias folds
   // round the corner. Use the green and cream signs to mark the turn.
   const short=style==='jTurn',corner=short&&w<7.5
   const k=corner?0:short?1+j%4:5+j%3
   const sign=['水果','副食','商行','商店','文印','商店','茶叶','饮品'][k]
   const c=[0xddd6af,0x343b39,0x874954,0xb7b3a6,0x4a5357,0x34517c,0x504334,0x314876][k]
   const open=corner||k===2||k===5||k===7
   const band=h-1.329
   if(open)shopWindow(t.at(0,low,0),b-.092,band-low,v)
   else{
    t.block(0,.086,b-.13,.173,low-.172,band,0xbeb490)
    for(let r=0;r<21;r++)t.panel(0,low+(band-low)*r/21,.186,b-.146,.026,0x827c65)
   }
   t.block(0,.281,b-.084,.783,low-.363,low,0x7a7268,0xb8ab95)
   t.box(-b/2+.081,band*.493,.185,.18,band+.286,.42,corner?0x456d32:0x796852)
   t.box(0,band+.559,.231,b-.04,1.123,.634,c)
   t.box(0,h-.145,.233,b+.052,.121,.877,0x74736b)
   t.text(sign,0,band+.583,.584,min(2.665,b*.71),.627,corner?0x365936:k===3?0x863c36:0xe7d2a1,0,{edge:true})
   if(corner){
    t.box(0,.641,.674,b-.586,.735,.644,0x688140)
    for(let m=-2;m<=2;m++)t.box(m*(b-.557)/5,1.077,.67,(b-.736)/5,.217,.526,m%2?0xa86a34:0x738443)
   }
   continue
  }
  if(style==='yellowSigns'||style==='board'){
   // The shops either side of the sliding gate are a single storey.
   // Repeated fascia colours span neighbouring shutter and window bays.
   const gold=style==='yellowSigns',i=gold?[0,0,1,0][j%4]:(j+seed)%5
   const color=[0xdfbb5c,0x2c6165,0x35425c,0xd3c39e,0x6f3430][i]
   const label=gold?['商行','粮油','面馆','百货'][j%4]:['商店','水果','眼镜','早点','文具'][i]
   retailBay(t,b-.023,low,h-.168,v,{sign:label,color,ink:i===0||i===3?0x743220:0xe5dbbf,
    shut:gold?i===0:i===4||i===0,jamb:gold?0xab3426:0x565651,stock:true})
   t.box(0,h-.131,.201,b+.016,.147,1.091,0x606568)
   t.box(0,h-.258,.654,b+.011,.11,.171,0xc5c2aa)
   continue
  }
  if(raised){
   for(let i=0;i<3;i++)t.block(0,1.573-.412*i,b+.013,.416,low-1.246,low-.486+.167*i,0x837c72,0xb6ad9d)
  }
  if(style==='awning'||style==='hut'||style==='annex'){
   const shade=style==='awning',y=h-1.262,level=y-low
   if(v%4===1&&shade){
    t.panel(0,(low+y)/2,.102,b-.026,level,0x807e70)
    for(let k=1;k<17;k++)t.panel(0,low+level*k/17,.121,b-.071,.028,screen)
   }else shopWindow(t.at(0,low,0),b,level,v)
   t.block(-b*.5+.085,.171,.177,.293,low-.398,h-.665,stone)
   t.box(0,h-.828,.157,b,.884,.464,shade?0x686363:0x395766)
   t.box(0,h-.478,.16,b+.012,.163,.58,silver)
   if(shade){
    t.box(0,y+.017,.743,b+.016,.116,1.701,0x45657f)
    t.box(0,y-.078,1.599,b,.248,.076,0x335886)
    if(j%2===1)t.text(labels[v%labels.length],0,h-.913,.402,min(2.183,b*.71),.381,cream,0,{modern:true})
   }
   continue
  }
  const c=style==='wheat'?0xb88b31:style==='clinic'?(j>=2&&j<n-1?0xe6dcc5:0x437438):style==='yellow'?0xc79039:shopColours[v%8]
  const label=style==='clinic'?['药房','配镜','','','门诊','','','商店','药房','超市'][j]||'':style==='wheat'?['小吃','面馆','餐饮','早点','饭店'][j%5]:labels[v%labels.length]
  retailBay(t,b-.029,low,h-.219,v,{shut:v%6===1&&style!=='clinic',color:c,
   stock:v%4===1,sign:label,ink:style==='wheat'||style==='yellow'?0x692922:style==='clinic'&&j>=2&&j<n-1?0x8d3041:0xe6dfc8})
  if(style==='clinic'&&j===3){
   t.box(0,h-.668,.59,.19,.688,.099,0x983c49)
   t.box(0,h-.668,.596,.689,.196,.099,0x983c49)
  }
 }
 if(style==='awning'||style==='annex'){
  q.box(0,h-.087,.177,w+.086,.143,.569,cream)
  if(w>12)for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*b
   q.box(x,h+.143,-.06,b-.027,.478,.214,0x9a9b94)
   q.box(x-b*.488,h+.216,-.023,.223,.661,.295,cream)
  }
 }else q.box(0,h-.091,.126,w+.064,.183,.654,cream)
}
function whiteBlock(q,h,levels,style,seed){
 const w=q.width,reach=style==='westWing'
 if(!reach)fascia(q,3.971,style,seed)
 const lo=reach?0:4.102,n=max(1,round(w/3.476)),b=w/n,m=reach?levels:levels-1,p=(h-lo-.582)/m
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*b
  for(let k=0;k<m;k++){
   const y=lo+p*(k+.542)
   if(style==='metal'){
    windows(q,x,y-p*.319,y+p*.299,.074,b-.311,3,2,k===0?0x626359:blue)
    q.box(x-b*.497,y,.223,.232,p,.452,cream)
    q.box(x,y-p*.368,.171,b+.01,.141,.461,0x8c958f)
   }else{
    sash(q,x,y,.04,b*.64,p*.51,3,cream,blue,{flat:true})
    if(rand(182*i+k*7+seed)>.664)ac(q,x+b*.263,y-p*.366,.077)
    q.box(x,y-p*.397,.14,b+.034,.097,.328,0xadafa9)
   }
  }
 }
 if(style==='white'&&w>12){
  const t=q.at(w*.326,0,0)
  t.block(0,.371,3.241,1.013,4.203,h+.57,0xc9cbc5)
  windows(t,0,4.62,h-.776,.898,2.661,3,m*2,0x637787)
  for(let i=0;i<=m;i++)t.box(0,4.447+i*p,.924,2.881,.177,.206,cream)
  t.box(0,h+.629,.424,4.242,.335,2.042,cream)
 }
 q.box(0,h-.364,.191,w+.169,.249,1.036,silver)
}
// Across from the fruit shop the much taller grey corner carries two
// distinct elevations. Horizontal balcony aprons turn above the blue shop.
function jiansheCorner(q,h,lv,seed,west){
 const w=q.width,n=max(1,round(w/4.697)),b=w/n,lo=4.294
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*b,t=q.at(x,0,0),low=t.hill(0,.614)+.328
  const blue=west?i===0:i===n-1
  const name=blue?'商行':(west?['','美妆','电脑','药房','商店']:['百货','糕点','茶叶','杂货'])[i%4]
  const color=blue?0x245181:(west?[0x384534,0x6a5447,0x224667,0x286754]:[0x974334,0x713c46,0xc6b083,0x91322c])[i%4]
  retailBay(t,b-.015,low,lo-.083,seed+i,{color,sign:name,ink:color===0xc6b083?0x5b3227:0xe7d6ad,
   jamb:0x928875,shut:west&&i%4===1||!west&&i%3===0&&!blue,stock:i%2===0})
 }
 const cols=max(2,round(w/(west?3.569:4.433))),step=w/cols,dy=(h-lo-.58)/(lv-1)
 for(let i=0;i<cols;i++){
  const x=step*(i+.5-cols/2),balcony=!west||i%3===1,depth=balcony?.707:.091
  const pitch=step-.142
  q.box(x,lo+(h-lo)*.5,depth*.5,pitch,h-lo-.028,depth,balcony?0x98958b:0xaaa49a)
  for(let k=0;k<lv-1;k++){
   const t=q.at(x,lo+(k+.52)*dy,depth),v=rand(seed+31*i+241*k),pane=pitch*(balcony?.91:.642)
   const glass=balcony&&v>.48?0x434e52:0x52626d
   sash(t,0,.037,.036,pane,dy*.579,balcony?5:3,0xbcbab0,glass,{flat:true})
   if(balcony||v>.53){
    const cage=pane+.19,d=balcony?.461:.293,count=round(cage/.216)
    for(const s of [-1,1]){
     t.box(0,s*.917,d*.5,cage,.077,d+.059,s<0?0x8d887f:0xbdb6a7)
     t.box(s*cage/2,0,d*.5,.051,1.853,d+.047,steel)
    }
    for(let j=0;j<=count;j++)t.panel(cage*(j/count-.5),0,d+.041,.032,1.829,0xa8aba7)
    for(const y of [-.516,.493])t.panel(0,y,d+.047,cage,.036,0xb7b6a9)
   }
   if(!balcony&&v>.37)ac(t,pitch*.308,-1.087,.049)
   if(balcony)t.box(0,-dy*.438,.221,pitch+.072,.129,.618,0x78756f)
  }
  if(!i||i===cols-1)q.block(x+(i?1:-1)*(pitch/2-.048),.272,.245,.563,lo-.034,h+.124,0x85827a)
 }
 q.box(0,lo-.056,.418,w+.074,.218,1.012,0x77766d)
 q.box(0,h-.448,.414,w+.147,.694,.925,0xb2aba0)
 q.box(0,h-.074,.453,w+.189,.121,1.213,0x797770)
}
const steel=0x898e88
export function xsRow({f,base,rings,h,lv,wall,opts,seed}){
 const {style,front}=opts,p=rings[0].map(t=>f.inv(...t)),low=lv===1
 f.prism(p,base,h-.145,wall,style==='awning'?0x7b8181:0x807669)
 for(let i=0;i<p.length;i++){
  const q=f.edge(p[i],p[(i+1)%p.length]),w=q.width
  if(w<.79)continue
  q.box(0,h-.061,-.089,w,.181,.184,tint(wall,1.047))
  if(!front.includes(i)||style==='flat'){
   if(low||w<1.853)continue
   for(let t of facesInClear(q,.168,1.714))ordinary(t,0,.311,h-.384,.021,t.width-.137,max(1,round(t.width/3.41)),lv,wall)
   continue
  }
  const setback=style==='wheat'||style==='steps'||style==='clinic'||style==='oldshops'&&w>30
  for(const t of facesInClear(q,low||!setback?1.889:1.188,1.922)){
   if(low){fascia(t,h-.132,style,seed+i);continue}
   if(style==='jCorner'){jiansheCorner(t,h,lv,seed+i,i===1);continue}
   if(['westWing','white','metal'].includes(style)){whiteBlock(t,h,lv,style,seed+i);continue}
   const y=style==='corner'?4.397:3.991
   if(!setback)fascia(t,y,style,seed+i)
   else windows(t,0,.47,y-.42,.034,t.width-.281,max(2,round(t.width/1.693)),2,screen)
   homes(t,t.width,y,h-.302,lv-1,seed+i,style==='flats'||style==='corner'?'flats':'old')
   t.box(0,h-.317,.149,t.width+.137,.14,.568,0xc3b59e)
   if(style==='corner'&&t.width>12){
    for(let j=-1;j<=1;j++)t.box(j*t.width*.335,h*.512,.292,.133,h-.273,.671,0x807465)
   }
  }
 }
}
