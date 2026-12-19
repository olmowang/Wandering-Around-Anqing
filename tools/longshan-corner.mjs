// The west wall, upper parapet, and
// both corners in the eastward view are controlled separately.
import {facesInClear} from './frontage-space.mjs'
import {Frame,H,rand,tint,PI,sin,cos,abs,min,max,iron,ink,jamb,plinth,silver,granite,sides,faces,ordinary,windows,fascia,coping,vent,pent,rails,sash,ac,shops,curves} from './street-walls.mjs'
const edge=0xe5e1d7,blue=0x617e93,sand=0xd4c9b3,trim=0xa1998c
export function bank({f,w,d,h,base,wall,roof,lv}){
 const podium=22.44,cap=66.61
 const body=0xcfcfc8,fine=0xb5b6b5,frame=0x929ba0,glass=0x54748e
 f.block(0,0,w,d,base,podium,body,roof)
 const ff=faces(f,w,d),front=ff[0]
 for(let k=1;k<4;k++){
  const q=ff[k],n=k===2?9:6
  ordinary(q,0,1.76,podium-.63,.024,q.width-1.25,n,5,body)
  q.block(0,.02,q.width,.33,0,1.16,fine)
  for(let j=0;j<n;j+=2)q.block((j/n-.5)*(q.width-1.21),.07,.25,.26,1.16,podium+.18,edge)
 }
 coping(f,w,d,podium,.49,body)
 // Upper block about 3 m behind the chord of the circular front. Four
 // central bays, fine ribs, and dark blue vertical returns on the flanks.
 const W=26.93,D=16.53,F=f.at(.017,0,-1.27)
 F.block(0,0,W,D,podium-.39,cap,body,0xb7b4ac)
 const [a,b,c,e]=faces(F,W,D)
 for(let k of sides){
  a.panel(k*11.735,(cap+podium)*.5,.04,3.4,cap-podium,0xc7c9c6,10)
  windows(a,k*8.285,podium,cap-.88,.071,3.49,3,35,glass)
  a.block(k*6.02,.153,1.029,.418,podium-.06,cap-.51,edge)
  a.block(k*5.251,.236,.38,.53,podium+.06,cap-.97,fine)
  for(let j=0;j<4;j++){
   const y=podium+(j*3+(k>0?3.35:1.63))*3.47
   a.panel(k*8.11,y,.107,.73,.593,0x384450)
   a.box(k*8.11,y+.277,.202,.828,.078,.32,iron)
  }
 }
 for(let j=0;j<12;j++){
  const y=22.82+j*3.499
  for(let i=-1.5;i<1.8;i++){
   const X=i*2.478
   windows(a,X,y+.052,y+2.55,.058,2.437,3,2,tint(blue,.86+.219*rand(j*11+i*2+12)))
   if((j*7+i+.5)%4===0)a.panel(X+.029,y+1.68,.094,.662,.721,0x465462)
  }
  a.box(0,y+2.994,.029,10.56,1.005,.205,body)
  a.box(0,y+3.362,.196,10.627,.196,.451,edge)
 }
 for(let i=-2;i<=2;i++){
  a.block(i*2.476,.228,.283,.543,podium-.07,cap-1.3,body)
  a.block(i*2.476,.515,.121,.073,podium-.1,cap-1.09,edge)
 }
 a.panel(0,65.76,.057,17.34,1.506,body,10)
 // The street photo establishes the sign layout, not exact dimensions.
 const crownInk=0x445773,mark=a.at(-4.78,65.77,.08)
 mark.beam([0,0,0],[0,0,.056],.59,crownInk,22,1,.59,true)
 mark.beam([0,-.1,.056],[0,-.1,.067],.393,body,22,1,.393,true)
 mark.panel(.036,-.291,.074,.228,.61,crownInk)
 a.text('交通银行',.94,65.95,.096,9.18,1.01,crownInk,0,{modern:true,edge:true})
 a.text('BANK OF COMMUNICATIONS',.94,65.255,.096,9.18,.275,crownInk,0,{modern:true,numerals:true})
 for(let q of [b,c,e]){
  const n=q===c?8:5
  for(let j=0;j<n;j++){
   const step=(q.width-1.064)/n,x=(j-(n-1)*.5)*step
   q.block(x,.04,step-.118,.21,podium-.28,cap-.61,j===1?0x9aa6ac:body)
   if(q!==c&&(j===0||j===3)){
    windows(q,x,podium-.04,cap-.766,.174,step-.25,3,35,0x607d92)
   }else{
    ordinary(q,x,podium+.44,cap-1.352,.177,step-.215,1,12,body)
   }
  }
  q.box(0,cap-.718,.11,q.width+.418,.247,.51,edge)
 }
 coping(F,W,D,cap,.573,body)
 // The high box at the north end of the street elevation, not a dome.
 const core=F.at(9.72,0,4.347)
 core.block(0,0,7.44,8.04,cap-.312,70.07,body,0xbbbcb6)
 windows(core,-1.21,cap-.055,69.146,4.053,3.49,3,3,glass)
 coping(core,7.44,8.04,70.07,.336,edge)
 pent(F,-3.9,-3.53,12.01,5.013,cap,2.859,0xc5c3b8)
 vent(F,-5.91,1.51,6.773,2.184,cap,1.083,0x899da0)
 vent(F,-10.876,4.626,2.033,1.997,cap,.966)
 F.pole(8.1,2.93,70,73.769,.062,iron,5)
 // The lobby has a shallower curve at grade than at the signband. Ground,
 // spandrels, rail and overhead canopy remain real surfaces up close.
 const panels=[[-11.43,2.73],[-8.13,2.777],[-4.998,2.469],[-1.659,2.868],[1.659,2.868],[4.998,2.469],[8.13,2.777],[11.43,2.73]]
 for(let s of sides){
  front.block(s*14.594,.228,3.436,.751,base,podium+.055,body,body,0,10)
  front.block(s*14.594,.275,3.464,.799,base,.625,0x898b87)
  for(let x of [13.024,9.77,6.565]){
   front.block(s*x,.423,.513,.944,-.155,podium+.575,body,edge)
   front.block(s*x,.929,.126,.086,1.235,podium+.473,0xc1c2c0)
  }
 }
 for(let [x,ww]of panels){
  if(abs(x)>3.17){
   front.panel(x,3.27,.06,ww+.12,5.91,0x343638)
   windows(front,x,.845,5.665,.073,ww,3,3,0x48565c)
   front.box(x,.577,.24,ww+.085,.666,.652,fine)
  }
  if(abs(x)>6.5){
   for(const [j,y]of [6.595,10.658,14.613,18.295].entries()){
    windows(front,x,y,y+3.421,.067,ww+.13,3,3,blue)
    front.box(x,y+.155,.152,ww+.22,.525,.367,body)
    if(j>1)for(let k=0;k<4;k++)front.box(x,y+3.105-.133*k,.174,ww+.1,.063,.19,iron)
   }
  }
 }
 for(let j=-1;j<=1;j++)front.block(j*3.336,.329,.493,.754,-.31,11.33,body,edge)
 // Revolving door, inset black surround, matching entrance lights.
 front.box(0,3.36,.273,6.01,6.28,.52,0x2f3235)
 for(let k=-2;k<=2;k++){
  front.panel(k*1.046,2.847,.547,.977,4.279,0x3f5155,5)
  front.box(k*1.046-.511,2.875,.638,.068,4.201,.116,jamb)
 }
 front.box(0,4.984,.622,5.327,.122,.118,jamb)
 front.box(0,5.532,.633,5.522,.493,.121,0x312327)
 front.box(0,6.379,.814,7.33,.462,2.03,0x888986)
 front.box(0,6.622,1.72,7.34,.178,.316,jamb)
 for(let j=0;j<4;j++)front.block(0,1.171+j*.195,8.336,1.85-j*.377,-.818,.144*(4-j),0x858179,0xbbafa1)
 for(let s of sides)rails(front.at(3.945*s,0,1.127,PI/2),0,0,.435,2.07,.715,.43,0x64686a)
 const r=13.14,z=.629-Math.sqrt(r*r-6.445**2)
 curves(front,0,z,r,-.511,.511,4,(q,W,j)=>{
  for(let [l,h]of [[6.855,10.618],[10.72,14.575],[14.743,18.269],[18.377,21.963]]){
   windows(q,0,l,h,.039,W+.037,3,3,0x58778f)
   for(let k=0;k<4;k++)q.box(0,h-.159-k*.149,.127,W+.016,.077,.232,iron)
   q.box(0,l+.082,.089,W+.037,.232,.493,fine)
  }
  q.box(-W*.5,14.946,.051,.444,16.664,.756,edge)
  q.box(0,22.332,.105,W+.22,.816,.653,body)
  q.box(0,22.725,-.904,W+.041,.266,2.56,body)
 })
 const band=front.at(0,0,0)
 for(let s of sides)band.box(s*9.937,12.733,1.083,7.312,2.986,.36,0x1c3048)
 curves(band,0,.877-Math.sqrt(r*r-6.445**2),r+.223,-.511,.511,12,(q,W)=>q.box(0,12.733,.041,W+.053,2.986,.221,0x1e354e))
 band.at(.802,0,2.986,-.059).text('交通银行',0,13.099,0,8.678,1.736,0xe6ede7,0,{modern:true,edge:true,neon:true,curvature:13.19})
 band.at(.639,0,2.993,-.048).text('BANK OF COMMUNICATIONS',0,11.931,0,9.108,.397,0xd4d8d3,0,{modern:true,numerals:true,neon:true,curvature:13.19})
 const logo=band.at(-4.879,12.863,2.087,.376)
 logo.beam([0,0,0],[0,0,.098],.867,0xe3e8df,22,1,.867,true)
 logo.beam([0,-.161,.098],[0,-.161,.121],.586,0x1e354e,22,1,.586,true)
 logo.panel(.051,-.436,.145,.346,.923,0xe5e9ea)
}
export function atm({f,w,d,h,base,wall,roof}){
 f.block(0,0,w,d,base,h-.42,wall,roof)
 const q=f.at(0,0,d/2),l=f.at(w/2-6.27,0,d*.5)
 q.panel(0,3.76,.024,w,7.62,0xbbb7a8,10)
 coping(f,w,d,h-.42,.37,wall)
 for(let x of [-11.78,-6.81,-1.84,3.13,8.1,13.07]){
  q.panel(x,3.018,.076,3.98,3.231,0x787979)
  q.panel(x,3.064,.116,3.61,2.586,0x989082,5)
  q.box(x,1.493,.163,4.012,.194,.494,0x9e9689)
 }
 q.box(0,6.41,.091,w+.17,1.193,.647,jamb)
 q.box(0,7.236,.058,w+.171,.108,.753,0x868889)
 l.block(0,.311,9.13,.588,base,5.366,0x676865)
 windows(l,0,.252,4.281,.642,7.93,6,3,0x43494a)
 fascia(l,0,.473,4.992,9.588,1.246,0x1e344a,.52)
 l.text('交通银行',-.703,5.047,1.033,5.971,.916,0xf0efed,0,{modern:true,neon:true})
 l.text('24',3.31,4.944,1.046,1.036,.7,0xe0dbb5,0,{modern:true})
 pent(f,-6.071,-3.125,5.64,3.439,h-.4,2.384)
}

// The pale mosaic building has a square cut-out and four diagonal balcony
// fronts. Its position is constrained by the side lane and the two returns.
export function green({f,w,d,h,base,wall,roof}){
 const L=-w/2,R=w/2,F=d/2,B=-d/2,top=h-.49
 const x=L+8.294,z=F-7.527
 const p=[[L,B],[L,z],[x,z],[x,F],[R,F],[R,B]]
 const fill=0x9eac89,deep=0x76876f,tile=0xb0ba97,soft=0xc4cbb1
 f.block(0,0,w,d,base,11.8,wall)
 f.prism(p,11.79,top,wall,roof)
 const sides=faces(f,w,d),corner=f.at(L,0,F)
 for(let i=0;i<4;i++){
  const q=sides[i],front=i<=1
  const n=i%2===0?6:5
  if(i===3){
   // Bank-side return. The long aluminium ribbons and a faded green
   // spandrel are visible behind the hedge from Longshan Road.
   q.panel(0,top/2,.021,q.width,top,0x9b9f84)
   const open=facesInClear(q,1.74)
   // The first five storeys abut the lower wing. Its roof is clear of
   // the upper ribbon windows but the shared wall has no glazing or AC.
   for(let j=0;j<8;j++)for(const part of (j<5?open:[q])){
    const y=1.91+j*3.543,m=Math.max(1,Math.round(part.width/2.97)),cell=part.width/m
    part.box(0,y+1.48,.137,part.width,.153,.39,0xb8bca4)
    for(let n=0;n<m;n++){
     const x=(n+.5-m/2)*cell
     sash(part,x,y,.12,cell-.176,1.81,3,0xd7d8cf,0x687678,{flat:true})
     if((j+n*13)%9===1)ac(part,x+.366,y-1.177,.232)
    }
   }
   q.box(0,top-.08,.143,q.width+.204,.24,.439,soft)
   continue
  }
  if(!front){
   ordinary(q,0,.62,top-.17,.029,q.width-.24,n,8,wall,1)
   q.box(0,top-.055,.118,q.width+.38,.318,.426,fill)
   continue
  }
  shops(q,-q.width/2,q.width/2,n,4.51,[0x292c32,0x262e34,0x393939,0x496a72,0x554940,0x7a4330],0,0xb4b2a6)
  q.box(0,5.725,.202,q.width+.107,1.978,.381,0xd5d9d1)
  q.box(0,8.844,.197,q.width+.112,2.043,.379,0xc8cfc4)
  q.box(0,10.589,.216,q.width+.194,.127,.61,fill)
  q.box(0,11.97,.079,q.width+.314,.387,.294,deep)
  let l=i===0?x:B,r=i===0?R:z,span=r-l,cols=Math.round(span/2.736)
  for(let k=0;k<n;k++){
   const u=q.width*((k+.5)/n-.5),sw=q.width/n
   sash(q,u,7.309,.183,sw-.239,1.233,5,0xd3d2c9,0x515c55,{flat:true})
   if(i===1)for(let j=0;j<13;j++)q.box(u+sw*(j/13-.456),7.309,.397,.024,1.467,.04,iron)
   if(i===0&&k>=2)for(let j=0;j<19;j++)q.panel(u,.29+j*.143,.242,sw-.204,.033,0x464745)
  }
  const face0=q
  for(let j=0;j<5;j++){
   const Y=13.579+j*3.519
   for(let k=0;k<cols;k++){
    const X=l+span*(k+.5)/cols
    sash(face0,X,Y,.03,1.425,1.927,2,0xd4d6c9,tint(0x4d5d5a,.892+.358*rand(j*11+k)),{flat:true,sill:.151})
    if((k*5+j*7+i)%11===0)ac(face0,X+.52,Y-1.453,0)
   }
   if(j===0)face0.box((l+r)/2,Y-1.673,.051,span,.216,.268,soft)
  }
  face0.box((l+r)/2,top-.041,.115,span+.049,.482,.418,tile)
 }
 const diagonal=f.edge([L,z],[x,F])
 const sl=diagonal.width
 // The diagonal runs from the left return to the southern edge.
 for(let j=0;j<=4;j++){
  const lo=11.767+j*3.52
  if(j===0){
   diagonal.box(0,lo+1.084,.018,sl,2.062,.198,0x818979)
   for(let k=-4;k<=4;k++)sash(diagonal,k*1.248,lo+1.342,.124,1.144,1.846,1,0xc4c2b5,0x495859,{flat:true})
  }else{
   for(let k of [-1,1])sash(f.at(x,0,z,PI/2),k*1.542+3.73,lo+1.492,.026,2.059,2.34,2,0xb7bfaf,0x374348,{flat:true})
   for(let k of [-1,1])sash(f.at(x,0,z),k*1.725-4.29,lo+1.476,.026,2.364,2.366,2,0x9da78f,0x3a4e4e,{flat:true})
  }
  f.prism([[L,z-.116],[x+.073,F],[x+.082,z-.116]],lo-.228,lo+.075,deep,0x979988,1,true)
  diagonal.box(0,lo+.542,.095,sl+.272,1.057,.411,fill)
  diagonal.box(0,lo+1.091,.124,sl+.29,.079,.491,tile)
 }
 f.box(0,top+.274,B+.11,w,.61,.222,wall)
 f.box(R-.111,top+.274,0,.222,.61,d,wall)
 f.box((L+x)/2,top+.253,z-.136,x-L,.55,.25,wall)
 f.box(x+.133,top+.258,(z+F)/2,.26,.57,F-z,wall)
 pent(f,5.941,-5.333,7.4,6.2,top,3.092,0xc3bdab)
 vent(f,-5.838,-3.664,5.74,1.749,top,.922)
 f.pole(7.432,-4.97,top+3.12,top+7.266,.051,iron,5)
 const shade=f.at(0,0,d/2)
 shade.box(-w*.323,3.872,.536,w*.327,1.605,.56,0x272b2d)
 shade.text('HUAWEI',-w*.316,3.908,.837,6.19,.987,0xece8da,0,{modern:true,numerals:true,neon:true})
}
// The white concrete west end stands one bay proud of the long row. Sills
// are stepped, balcony infills are all slightly different but never jitter.
export function flats({f,w,d,h,lv,base,wall,roof,form}){
 const tower=form==='corner',side=form==='southwest',ledge=0xbdb8a9
 const end=h-.451,ground=side?3.671:3.994
 f.block(0,0,w,d,base,end,wall,roof)
 const [q,l,r,u]=faces(f,w,d)
 const langs=side?5:tower?4:14
 for(let k of [l,r,u])ordinary(k,0,.185,end-.124,.017,k.width-.136,Math.round(k.width/3.573),lv,tint(wall,.925),side?0:1)
 shops(q,-w/2,w/2,langs,ground,side?[0x9c4f32,0x357080,0x69685c,0x743b35,0xb49758]:tower?[0x884131,0x583932,0xbb6031,0xb64b25]:[0xa86d53,0x603f34,0x455a5d,0x525852,0x812f23,0x898274,0xb78b68,0x334f61],tower?0:3)
 q.box(0,ground+.126,.436,w+.153,.262,1.157,ledge)
 if(!side){
  const labels=tower?['小 吃','百 货','鲜饮','零 食']:['鞋 帽','眼 镜','服 装','小 吃','日 用','糕 点','茶 饮']
  for(let j=0;j<langs;j++){
   const x=w*((j+.5)/langs-.5),cell=w/langs
   const a=q.at(x,0,0)
   if(j%4!==2)a.text(labels[j%labels.length],0,3.457,.55,cell*.638,.594,0xffedd5,0,{modern:true})
   for(const k of [-1,1])a.box(k*.119,1.314,.318,.041,.671,.065,0xb2a088)
   a.box(0,2.876,.234,cell-.34,.044,.084,0xffe7bd,0,7)
   if(!tower&&j%3===0){
    a.box(0,2.774,.563,cell-.129,.151,1.225,0x6c6053)
    a.box(0,2.632,1.147,cell-.114,.194,.061,0x594739)
   }
  }
 }
 const n=tower?4:side?6:16,s=(w-.325)/n
 const floor=(end-ground)/(lv-1)
 for(let j=1;j<lv;j++){
  const y=ground+(j-1)*floor,cy=y+floor*.54
  const col=tint(wall,.86+.108*rand(j*17))
  for(let i=0;i<n;i++){
   const x=(i+.5-n/2)*s,k=(i+j*11+(tower?33:15))*7
   let balcony=tower?i===0||i===n-1:side?i%3!==1:i%4<=1
   let enclosed=balcony&&(tower||side||rand(k+.171)<.62)
   const ext=tower?.644:side?.858:1.165
   const glass=tint(0x647477,.693+.51*rand(k*.173))
   if(balcony){
    q.box(x,y+.118,ext/2,s+.013,.235,ext+.321,col)
    q.box(x,y+.605,ext,s+.016,.922,.21,rand(k+5)>.7?0xbdb8b0:col)
    q.box(x,y+1.074,ext,s+.064,.129,.311,ledge)
    for(let t of [-1,1]){
     q.block(x+t*(s*.5-.077),ext*.47,.139,ext,y+.127,y+1.056,col)
     q.block(x+t*(s*.5-.092),ext,.171,.193,y+.291,y+floor,ledge)
    }
    if(enclosed){
     const m=rand(k+3)>.45?0x565351:0xbbbfb9
     sash(q,x,y+floor*.66,ext-.156,s-.28,floor-.984,5,m,glass,{flat:true,sill:.167})
     for(let t of [-1,1])q.at(x+t*(s*.5-.033),0,ext*.42,t*-.5*PI).panel(0,y+floor*.659,0,ext*.764,floor-1.043,glass,5)
    }else{
     sash(q,x,cy,.057,s-.667,2.322,3,0xa69d8f,glass,{flat:true})
     rails(q,x,ext,y+1.092,s-.095,.376,.353,0x68615a)
     if(rand(k+16)>.37)q.box(x,y+1.563,ext-.483,.736,1.164,.525,0xb1aca5)
    }
   }else{
    sash(q,x,cy,.046,s*.63,floor*.6,3,rand(k+6)>.38?0xc5bfb5:0xa3a197,glass,{shade:rand(k)>.815?0x778f91:0})
    if(rand(k+2)>.402)ac(q,x-s*.27,y+.493,.036)
   }
  }
  if(!side)q.box(0,y+.041,.072,w+.043,.101,.153,col)
 }
 if(tower){
  u.box(0,ground-.532,.21,d,1.351,.391,0xb9572c)
  q.box(w*.29,ground-.552,.39,w*.4,1.382,.69,0xc46034)
  q.text('CoCo',w*.306,ground-.567,.759,4.244,.986,0xfff4db,0,{modern:true,numerals:true,neon:true})
  q.box(-3.187,h*.502,.21,.349,h,.33,iron)
  q.block(2.546,.063,.263,.396,ground,h-.23,0xb09f89)
 }
 coping(f,w,d,end,.444,wall)
 q.box(0,end-.112,.337,w+(side?.374:.685),.345,side?1.738:2.174,ledge,0,1,true,tint(roof,1.06))
 if(tower||side)q.box(0,end-.391,.237,w+.119,.141,1.291,0x877e75)
 const nStair=tower||side?1:4
 for(let j=0;j<nStair;j++){
  const x=(j+.391-nStair/2)*w/nStair
  pent(f,x,-d*.187,4.8,3.822,end,2.378,tint(wall,.937))
  if(j%2===0)f.pole(x+3.317,-d*.246,end,end+1.416,.825,0xb2b6ae,12)
 }
}

// The lower return to the bank has a continuous band of metal windows.
// The raised corner with the recessed balconies has its own separate plan.
export function mintWing({f,w,d,h,base,roof}){
 const wall=0x99a682,cap=0xb5bfa0
 f.block(0,0,w,d,base,h-.34,wall,roof)
 for(const [j,q]of faces(f,w,d).entries()){
  if(j===1)continue
  const L=q.width,n=Math.max(3,Math.round(L/2.87))
  if(j===0){
   shops(q,-L/2+.185,L/2-.109,4,4.21,[0x424242,0x64594f,0x474a47,0x76736c])
   q.box(0,3.918,.331,L,.927,.649,0xd4d3c7)
   for(let i=0;i<4;i++){
    const x=L*((i+.5)/4-.5)
    q.box(x,1.647,.293,L*.224,3.087,.041,0x4e4d49)
    for(let k=1;k<22;k++)q.panel(x,.115+k*.139,.326,L*.225,.022,0x393935)
   }
  }else ordinary(q,0,.01,4.11,.042,L-.153,n,1,wall)
  for(let k=0;k<4;k++){
   const y=5.644+k*3.028
   for(let i=0;i<n;i++){
    const x=L*((i+.5)/n-.5)
    sash(q,x,y,.072,L/n-.105,1.379,3,0xd5d7cd,tint(0x4e5958,.85+.32*rand(i*17+k)),{flat:true})
    if(!k)for(let t=-7;t<=7;t++)q.box(x+t*L/(n*15),y,.313,.029,1.57,.031,iron)
    if(i%3===2&&k===2)ac(q,x,y-.993,.24)
   }
   q.box(0,y-.869,.112,L,.115,.348,cap)
  }
  q.box(0,h-.313,.123,L+.098,.312,.389,cap)
 }
 coping(f,w,d,h-.343,.412,cap)
 vent(f,0,-.55,4.46,2.81,h-.321,.877)
}
