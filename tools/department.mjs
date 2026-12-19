// Renmin / Jianshe corner. The shell is a quarter-circle traced across
// the roof footprint. A shallower metal fascia hangs beyond the glazing.
import {PI,cos,sin,round,min,max,abs,rand,tint,quadUV,iron,granite,jamb,silver,ink,sides,faces,fascia,windows,ordinary,vent,pent,shops,coping,curves,sash,ac} from './street-walls.mjs'
import {northStar} from './longshan-south.mjs'
const ivory=0xe4dbcd,porcelain=0xe3ddd3,rose=0xb49989,bronze=0xb79764,alloy=0xcab287,marble=0xd5c7b3,dark=0x555359
// A periodic reveal following the photographed edge. The gold skin turns
// from the entrance side to the Jianshe face without restarting its rhythm.
function ribbons(q,w,x0,x1,rise,bar=0){
 const low=x=>15.022+1.328*sin(.1466*(x-2.782))+.432*sin(.288*x)
 const A=low(x0),B=low(x1),Z=.65
 const L=-w/2-.017,R=w/2+.017
 q.face([[L,A,Z],[R,B,Z],[R,rise,Z],[L,rise,Z]],alloy,12,quadUV((x1-x0)*5.6,rise*.53,x0*5.6))
 q.face([[L,A,.074],[R,B,.074],[R,B,Z],[L,A,Z]],rose)
 q.bar([L,A,Z+.05],[R,B,Z+.05],.217,.264,ivory)
 q.bar([L,A-.283,Z-.213],[R,B-.283,Z-.213],.125,.184,bronze)
 q.box(0,rise-.091,.395,w+.095,.25,.888,ivory)
 q.box(0,rise-1.42,.157,w,.237,.327,rose)
 if(bar===1){
  q.panel(0,10.011,.211,w+.029,7.151,0x6b443e)
  q.box(0,13.611,.259,w+.087,.242,.417,jamb)
  q.box(0,6.347,.337,w+.156,.396,.623,silver)
 }
}
function waveEntry(e){
 // Glazed moving-stair hood and yellow fascia at the base of the east return.
 const f=e.at(-2.323,0,.322),H=x=>2.08+1.332*Math.sin(.242*x+.292)
 for(let i=0;i<22;i++){
  const x=-8.411+i*.73,X=x+.73,y=H(x),Y=H(X)
  f.face([[x,.235,1.909],[X,.235,1.909],[X,Y,1.909],[x,y,1.909]],0x567079,5)
  f.face([[x,y,1.909],[X,Y,1.909],[X,Y,.193],[x,y,.193]],0x7b98a3,5)
  f.bar([x,y,1.913],[X,Y,1.913],.189,.241,0xdec75b)
  if(i%2===0){
   f.box(x,y*.501,1.973,.083,y,.068,silver)
   f.box(x,y,1.07,.094,.117,1.77,silver)
  }
 }
 f.block(-.376,1.868,16.35,.449,-.346,.586,0x7a7974)
}
export function xinbai({f,h,w,d,base,opts,roof,wall}){
 const W=w/2,D=d/2,R=opts.radius,U=W-R,V=D-R,lid=29.53
 const p=[[-W,-D],[-W,D-5.34],[-W+4.1,D]]
 for(let j=0;j<=16;j++)p.push([U+R*sin(j*PI/32),V+R*cos(j*PI/32)])
 p.push([W,-D])
 f.prism(p,base,lid,marble,roof)
 const q=f.at(0,0,D),u=f.at(W,0,V,-PI/2)
 const a=-W+4.1,L=U-a
 // Main front, entry fan, glass doors and shallow covered sidewalk.
 for(let i=0;i<19;i++){
  const step=L/19,x0=a+i*step,x1=x0+step
  const s=q.at(x0+step*.5,0,0)
  ribbons(s,step,x0,x1,lid+.74)
  if(i%3===0)s.block(0,.15,.334,.527,.1,14.094,ivory)
 }
 windows(q,(U+a)/2,.22,5.184,.077,L-.038,32,3,0x57626a)
 windows(q,-4.865,7.458,14.173,.112,29.156,17,4,0x868278)
 q.box(-4.567,5.435,.833,32.27,.369,2.426,0xaa8667)
 q.box(-4.567,5.685,1.188,32.411,.158,2.023,0xcdb680)
 q.box(-4.616,6.318,.396,31.96,1.254,.638,0xad4133)
 for(let i=-3;i<=3;i++){
  q.block(-4.892+i*4.293,.445,.506,1.027,-.251,5.439,0xb4a391)
  q.box(-4.892+i*4.293,3.271,.984,3.412,.201,.347,bronze)
 }
 // Glazed vestibule and the folding shade facing the pedestrian street.
 for(let j=-3;j<=3;j++){
  const x=-4.892+4.293*j
  const a=q.at(x,0,1.037)
  a.box(0,3.812,.086,.158,.829,.254,0xbab4a6)
  if(j<3){
   const b=a.at(2.144,0,-.769)
   b.panel(0,1.756,0,3.69,3.01,0x44565a,5)
   b.box(0,2.785,.069,3.691,.128,.161,bronze)
   for(let k=-2;k<=2;k++)b.box(.887*k,1.785,.05,.078,3.173,.164,0x8b806c)
   for(const k of [-1,1]){
    b.box(.152*k,1.327,.237,.057,.812,.119,0xe2c994)
    b.box(.924*k,1.144,.132,1.664,.116,.033,0x95382c)
   }
   b.box(0,4.548,.24,3.61,.719,.197,0x394c4e)
   b.box(0,5.173,1.193,.784,.088,.191,0xf8e7b9,0,7)
  }
 }
 q.text('百货大楼',-4.752,8.456,.616,14.322,2.538,0xffedc9,0,{edge:true,modern:true,neon:true})
 for(let j=0;j<3;j++)q.box(-4.587,.02-.115*j,.791+j*.394,32.94,.544,1.838,granite)
 const panel=(s,v,i,t)=>{
  windows(s,0,.01,5.314,.058,v+.012,1,3,0x526976)
  s.box(0,5.691,.273,v+.064,.522,.721,rose)
  s.box(-v*.496,2.765,.133,.049,5.391,.082,0x817868)
  for(const y of [.351,1.29,3.427,4.819])s.box(0,y,.165,v+.042,.066,.107,0x827d6e)
  if(i%4===2)s.box(0,3.583,.221,v-.13,1.946,.142,0x81604b)
  if(i>3&&i<16){
   for(const z of [6.472,13.462])s.box(0,z,.349,v+.047,.042,.072,0xcfaa68,0,7)
   for(let j=0;j<3;j++)s.box(0,7.21+.267*j,.228,v+.051,.029,.031,0x885c46)
   const p=k=>[k*v*.51,9.239+.896*Math.sin(.626*(i+k*.5)),.297]
   s.bar(p(-1),p(1),.131,.126,0xb18c60)
  }
  ribbons(s,v,U+t,U+t+v,lid+.752,i>3&&i<16?1:0)
 }
 curves(f,U,V,R,0,PI/2,16,panel)
 waveEntry(f.at(U+R*sin(1.269),0,V+R*cos(1.269),-1.269))
 // A recessed service wing and a taller, articulated eastern stair bay.
 const e=f.at(W,0,V,-PI/2),wEast=D+V
 const b=f.at(-W,0,-3.051,PI/2),c=f.at(.037,0,-D,PI)
 for(let t of [b,c]){
  const w=t===b?d-6.11:W*2
  t.panel(0,(lid+.2)*.5,.037,w-.118,lid-.3,0xb2ada6,10)
  ordinary(t,0,4.705,lid-.665,.064,w-.765,round(w/4.76),6,wall)
  shops(t,-w*.48,w*.48,t===b?11:9,4.48,[0x763c3b,0x4a5a5b,0x918473,0x6e5755])
  t.box(0,lid+.127,.09,w,.326,.468,jamb)
 }
 // Side elevation. Along Jianshe Road the gold cladding stops abruptly
 // at a pale riser and blue reveals, then a glazed circulation tower.
 const T=f.at(W-12.213,0,-10.415)
 T.block(0,0,24.412,44.36,lid-.31,h-.47,porcelain,0xa8a299)
 for(let k of [-1,1]){
  const P=T.at(0,0,k*22.19,k>0?0:PI)
  for(let i=0;i<3;i++)windows(P,-1.366,30.212+3.233*i,32.341+3.233*i,.031,17.822,12,2,0x718998)
 }
 const back=T.at(-12.246,0,0,PI/2)
 ordinary(back,0,lid+.07,h-.451,.061,43.36,12,3,wall,1)
 coping(T,24.55,44.46,h-.489,.52,ivory)
 const t=e.at(17.845,0,.239)
 t.block(0,0,24.819,.558,-.208,h-.509,0xdedacf)
 for(let v of [-10.412,-6.75])windows(t,v,7.223,h-.447,.339,1.842,1,23,0x507392)
 t.block(-8.436,.442,1.76,.619,.06,h+.67,porcelain)
 t.block(-8.436,.261,3.471,.736,h-.555,h+1.038,porcelain)
 for(let j=0;j<4;j++){
  const x=-2.741+j*3.347
  t.block(x,.264,.251,.408,13.77,h-.933,0xbbb7a8)
  if(j===3)continue
  for(let i=0;i<5;i++){
   const y=14.728+i*4.227
   windows(t,x+1.49,y,y+2.724,.339,1.051,1,2,0x63777f)
   if((i+j*3)%5===2)ac(t,x+1.183,y-.495,.369)
  }
 }
 t.box(0,37.661,.342,10.602,1.421,.244,0x384e61)
 t.box(0,34.719,.359,10.73,1.473,.241,0x55727d)
 t.box(-.72,9.227,.564,11.845,11.332,.64,0x817b74)
 t.box(-9.472,9.124,.511,6.355,11.107,.528,0x9d574e)
 t.box(-.72,14.565,.769,11.969,.391,.735,silver)
 t.text('HUAWEI',-.662,9.026,.935,7.625,1.337,0xe8e2d8,0,{modern:true,edge:true,numerals:true})
 for(let x of [23.96,26.42]){
  e.block(x,.274,2.334,.973,4.933,h+.722,0x385263)
  windows(e,x,5.046,h+.56,.807,2.081,2,18,0x455d69)
 }
 for(let i=0;i<9;i++){
  const y=4.675+i*4.01
  e.block(33.812,.086,11.4,.721,y,y+1.499,porcelain)
  windows(e,33.871,y+1.49,y+3.949,.317,11.343,6,2,0x68849b)
  e.box(33.843,y+1.53,.481,11.938,.143,.589,ivory)
 }
 e.box(33.18,38.61,-4.827,12.66,5.582,10.27,0xc7c6c0)
 e.box(33.196,41.339,-4.971,13.068,.336,10.899,ivory)
 shops(e,5.374,wEast-.39,8,4.427,[0x394e61,0x6e624c,0x886747,0x696964])
 e.box(23.761,4.456,.774,7.066,.949,1.624,0xae8550)
 e.text('北极星',23.791,5.213,1.617,4.902,.993,0xef5341,0,{modern:true,edge:true,neon:true})
 northStar(e,24.391,8.074,1.336,2.23)
 for(let i=0;i<3;i++)vent(f,-23.2+i*8,-24.333,6.752,4.711,lid,1.464,0xbbbbb1)
 pent(f,-17.211,-8.034,14.351,8.951,lid,3.727,wall)
 vent(f,-18.21,19.882,8.51,4.271,lid,1.45)
 pent(T,-4.46,5.261,7.533,7.542,h-.51,3.494,wall)
 vent(T,-6.13,-13.413,7.461,3.433,h-.46,1.398)
}


// 422: Evidence fixes the block, the alley and a multi-level shop in it.
// The shop rows have no tenant lettering: occupancy and façade age vary.
export function oldstore({f,h,w,d,base,form,wall,roof}){
 const turn=form==='oldturn',[a,b,c,e]=faces(f,w,d)
 f.block(0,0,w,d,base,h-.443,wall,roof)
 for(const q of [a,b,c,e]){
  if(q!==a&&(!turn||q!==e)){
   ordinary(q,0,.449,h-.761,.027,q.width-.192,round(q.width/3.643),5,wall)
   continue
  }
  const W=q.width
  shops(q,-W*.479,W*.48,round(W/4.054),4.046,[0x773932,0x715547,0x5e6361,0x814132])
  for(let j=0;j<3;j++){
   const y=8.203+j*3.965
   windows(q,0,y,y+2.722,.111,W-.977,round(W/1.259),2,0x5e737c)
   q.box(0,y-.266,.171,W+.202,.689,.384,ivory)
  }
  q.box(0,6.04,.123,W-.166,3.562,.527,turn?0x964c3b:0x907566)
  q.box(0,4.453,.514,W+.149,.183,1.245,bronze)
  for(let j=-2;j<=2;j++)q.box(j*(W-.435)/4,h*.652,.231,.241,h*.671,.536,ivory)
 }
 coping(f,w,d,h-.422,.452,ivory)
 if(turn){
  const [x,z]=[w/2-2.421,d/2-2.38]
  curves(f,x,z,3.342,0,PI/2,12,(q,v,i)=>{
   q.box(0,10.623,.062,v+.032,20.93,.31,0x905448)
   windows(q,0,8.163,20.935,.232,v+.019,1,9,0x677c83)
   for(let y of [4.677,7.79,11.775,15.741,20.561])q.box(0,y,.277,v+.037,.386,.314,0xd5c2a2)
  })
 }else vent(f,-4.218,-2.571,5.47,2.918,h-.434,1.32)
}
