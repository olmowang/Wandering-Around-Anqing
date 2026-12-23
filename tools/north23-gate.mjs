// The three sides of the northern T-junction. The hotel stays an ordinary
// building in its existing outer tile. Its signage and the glass corner are
// tied to the surveyed frontage, independently of the distant box dimensions.
import {windows,ordinary,pent,vent,ac,faces,tint,rand} from './street-walls.mjs'
const {PI,min,max,round}=Math
const pale=0xe1dcd1,iron=0x525658,concrete=0xa19787
const gold=0xd5aa51,steel=0xadb1ab,slate=0x514c48
function at(f,x,z,a=0){
 const [u,v]=f.inv(x,z)
 return f.at(u,0,v,a-f.a)
}
function sides(f,r,fn){
 for(let i=0;i<r.length;i++){
  const q=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length]))
  fn(q,i,q.width)
 }
}
function glassEntry(q,w,top,c,doors=true){
 const y=q.hill(0,.55)+.36,n=max(2,round(w/1.301))
 q.block(0,.473,w,.957,q.hill(0,.86)-.21,y,0x87857d,0xb3ad9e)
 windows(q,0,y,top-.962,.152,w-.186,n,1,c)
 for(let j=0;j<=n;j++){
  const u=(j/n-.5)*(w-.166)
  q.box(u,(y+top-.94)*.5,.204,.073,top-.94-y,.174,steel)
 }
 q.box(0,top-1.52,.23,w-.16,.08,.189,steel)
 if(doors)for(const s of [-1,1]){
  q.panel(s*.449,y+1.074,.256,.856,2.131,0x455659,5)
  q.box(s*.073,y+1.075,.352,.038,.658,.092,pale)
 }
 q.box(0,top-.465,.317,w-.025,1.056,.694,slate)
 q.box(0,top-.987,.468,w,.083,1.003,0x726359)
}
function hotel({f,h,base,rings,wall,roof}){
 const r=rings[0],top=h-2.13,lower=5.23
 f.m.prism(rings,f.y+base,f.y+top,wall,roof)
 sides(f,r,(q,i,w)=>{
  if(i!==4){
   if(w>3)ordinary(q,0,.33,top-.51,.081,w-.29,max(1,round(w/3.646)),8,wall)
   return
  }
  // Wrapped ribbons step forward at the bay joints. The top storey
  // shows a closer pair of mullions under the red hipped cap.
  const dy=(top-lower)/7,n=5,b=w/n
  for(let k=0;k<n;k++){
   const t=q.at((k+.5-n/2)*b,0,k===1?.328:.091)
   t.block(0,.065,b,.418,lower-.27,top,wall)
   for(let j=0;j<7;j++){
    const y=lower+j*dy,s=t.at(0,y,.316)
    windows(s,0,.582,dy-.846,.086,b-.162,12,1,tint(0x52646b,.873+.17*rand(k*11+j)))
    for(let a=-2;a<=2;a++)s.panel(a*b/6,1.635,.153,.14,2.116,0x73736d)
    s.box(0,.097,.122,b,.856,.377,0x9c9a90)
    s.box(0,dy-.678,.119,b,.198,.652,0xb5b2a8)
    s.box(0,dy-.448,.043,b,.25,.341,0x837e77)
   }
   for(let j=0;j<10;j++)t.box((j-4.5)*b/10,top-.94,.612,.108,2.116,.283,0xc7c3b6)
   t.box(0,top-.002,.29,b+.067,.224,1.287,0xbbb8ad)
   if(k) t.box(-b/2,(top+lower)*.5,.376,.224,top-lower,.631,0x989283)
   const v=t.at(0,0,.142)
   for(let m=-1;m<=1;m++)glassEntry(v.at(m*b/3,0,0),b/3,lower,0x506969,m===0)
  }
  const sign=q.at(-w*.261,top-2.206,1.207)
  sign.box(0,0,0,21.73,3.415,.462,0xd6d3c7)
  sign.text('皖源国际大酒店',0,0,.302,19.472,2.542,0x942f28,0,{edge:true})
  for(const side of [-1,1]){
   const x=side*10.99
   sign.box(x,1.223,-.113,.361,5.472,.834,0xb4afa5)
   for(let j=0;j<4;j++)sign.box(x,2.302+j*.432,-.028,.574,.172,.864,0x85776a)
  }
  sign.box(0,3.682,-1.14,21.754,.842,3.178,0xa54030)
  const entry=q.at(-w*.158,0,.811)
  entry.box(0,4.156,.793,16.12,.207,1.713,0x6c8888)
  for(let j=-3;j<=3;j++)entry.box(j*2.534,2.34,.976,.097,3.892,.133,steel)
  const wing=q.at(w*.456,top,-3.85)
  wing.block(0,0,4.51,4.62,-1.104,.983,0x939489)
  wing.pole(0,0,.971,4.864,3.405,0xa54132,4,1,.157)
  wing.pole(0,0,4.514,6.037,.066,steel,6)
  // Long hipped roof, inset at both ends; the original ring supplies
  // the irregular lower body. Keep the courtyard north of it open.
  const t=q.at(0,top,-6.55),L=w*.495,D=6.138
  for(const s of [-1,1]){
   const side=[[-L,0,s*D],[L,0,s*D],[L-6.3,2.08,0],[-L+6.3,2.08,0]]
   const end=[[s*L,0,D],[s*L,0,-D],[s*(L-6.3),2.08,0]]
   t.face(s===1?side:side.reverse(),roof,3,[[0,0],[w,0],[w-6.3,6.413],[6.3,6.413]])
   t.face(s===1?end:end.reverse(),0x9d4634,3,[[0,0],[D*2,0],[D,6.24]])
  }
  t.box(0,2.115,0,w-12.18,.213,.334,0xb15842)
 })
}
function highRise(t,w,d,lo,h,lv,seed){
 const body=0xba876e,corner=0xc9977b,trim=0x8b6655,dy=(h-lo)/lv
 t.block(0,0,w,d,lo-.117,h-.45,body,0x898275)
 for(const [i,q]of faces(t,w,d).entries()){
  const W=q.width
  if(i%2){
   q.box(W*.193,(lo+h)/2,.072,W*.507,h-lo,.412,corner)
   windows(q,-W*.276,lo+.73,h-.86,.104,W*.157,1,lv,0x4f585e)
   for(const a of [-.468,.464])q.box(a*W,(lo+h)/2,.073,.455,h-lo,.377,trim)
   for(let j=0;j<lv;j++){
    const y=lo+(j+.476)*dy
    q.box(-W*.276,y+dy*.476,.114,W*.167,.902,.291,body)
    q.panel(-W*.051,y,.325,.37,.569,0x776358)
   }
   q.box(W*.238,h+.229,.074,W*.497,1.348,.511,corner)
   continue
  }
  const n=8,b=W/n
  for(let k=0;k<n;k++){
   const x=b*(k+(1-n)*.5),bay=[0,2,5,7].includes(k)
   const a=q.at(x,0,0),z=bay?.768:.193
   if(bay)a.block(0,.301,b-.058,.819,lo,h,trim,0x7c736a)
   const p=a.at(0,0,z)
   windows(p,0,lo+.314,h-.77,.019,b*.835,3,lv,0x536167)
   for(let j=0;j<lv;j++){
    const y=lo+(j+.053)*dy
    p.box(0,y,.052,b-.066,bay?.946:1.347,.237,tint(bay?trim:body,.926+.09*rand(j*19+k+seed)))
    if(j%3===1)p.box(0,y-.356,.067,b-.039,.093,.27,0x725645)
    if((j*7+k*13+seed)%11===0)p.panel(b*.186,y+1.584,.108,b*.297,1.368,0x8b8576,5)
   }
   for(const s of [-1,1])a.box(s*(.5*b-.215),(lo+h)/2,.46,.352,h-lo,.974,k===3||k===4?0xb9846e:corner)
   p.box(0,h-.512,.047,b,.977,.28,0x9b725e)
   if(k%3===1)a.box(0,h+.486,.317,b+.052,1.615,.955,corner)
  }
  q.box(0,h-.168,.264,W+.393,.246,1.488,0xa07a68)
 }
 pent(t,-w*.219,-.17,w*.281,d*.52,h-.49,2.12,0xb2876d)
 vent(t,w*.223,1.11,4.931,2.5,h-.43,.894,0xa38c76)
}
function podium(q,w,hi,long){
 const n=max(1,round(w/(long?5.73:4.405))),b=w/n,dy=(hi-4.91)/4
 for(let j=0;j<n;j++){
  const t=q.at((j+.5-n/2)*b,0,0)
  glassEntry(t,b,4.986,0x425258)
  for(let k=0;k<4;k++){
   const y=5+k*dy
   windows(t,0,y+.832,y+dy-.739,.159,b*.672,4,1,0x52616a)
   t.box(0,y+.69,.123,b*.717,.166,.384,0x373b3f)
   t.panel(0,y+dy-.624,.091,b*.718,.123,0x393c3c)
  }
  if(j%2===0){
   t.box(-b*.5,hi*.505,.338,.543,hi+.349,.815,0x403f3e)
   t.box(-b*.5,hi+.206,.314,.698,.159,.934,0x77716a)
  }
 }
 q.box(0,hi-.218,.237,w+.042,.458,.624,0x534c45)
 if(w>16){
  const count=round(w/14)
  for(let j=0;j<count;j++){
   const width=w/count,v=q.at((j+.5-count*.5)*width,4.183,.719)
   v.box(0,0,0,width-.209,1.572,.168,j%2?0x275592:0xcfcfc4)
   v.text(long?['视 光','自行车','车 行'][j%3]:['口 腔','生活用品','健 康'][j%3],0,.028,.119,min(width*.66,7.523),.965,j%2?0xf6e0b9:0x315d56,0,{modern:true})
  }
 }
}
function towers({f,h,lv,base,rings,opts}){
 const r=rings[0],arc=opts.pattern==='arc',hi=20.619
 f.m.prism(rings,f.y+base,f.y+hi,0x514c4b,0x827b70)
 sides(f,r,(q,i,w)=>{
  if(!opts.front.includes(i)){
   if(w>2)ordinary(q,0,.435,hi-.28,.051,w-.13,max(1,round(w/3.967)),5,0x847b71)
   return
  }
  if(arc&&i>0&&i<5){
   glassEntry(q,w,4.2,0x43585f,i===2||i===3)
   windows(q,0,4.029,hi-.667,.126,w+.021,4,13,tint(0x526674,1.209-.074*i))
   for(let j=0;j<=4;j++)q.box(w*(j/4-.5),12.096,.149,.042,15.784,.073,0x384347)
   for(let j=1;j<13;j++)q.panel(0,4.029+j*(hi-4.7)/13,.208,w+.014,.057,0x424e50)
   q.box(0,hi-.283,.215,w+.121,.819,.523,0x4a4844)
   q.box(0,4.318,.44,w+.216,1.367,.953,0x353330)
   if(i===1||i===4){
    const k=i===1?-1:1
    q.box(w*.478*k,hi*.528,.374,.582,hi*1.053,.873,0x393935)
    q.box(w*.478*k,hi+1.029,.37,.606,.176,1.02,0xb29b83)
   }
   if(i===2||i===3)q.text(i===2?'兰 庭':'酒 店',0,4.343,.989,3.37,.936,gold,0,{modern:true})
  }else podium(q,w,hi,i===5)
 })
 const t=arc?at(f,-1216.73,1610.94,.015):at(f,-1158.57,1609.56,.014)
 highRise(t,arc?30.677:32.64,arc?14.32:14.51,hi,h,lv-5,arc?13:82)
 if(arc){
  const west=at(f,-1236.13,1642.94,.112)
  pent(west,0,-1.542,6.183,8.551,hi,2.841,0x766e60)
  vent(west,0,6.214,5.72,2.113,hi,.96)
 }
}
function masts(t,y){
 t.block(0,0,4.32,3.846,y-.061,y+1.735,0xb4aea1,0x847e72)
 for(const [x,z,h]of [[-.686,.353,6.24],[1.783,-.871,4.59],[-2.162,-.94,3.98]]){
  const a=t.at(x,y+1.477,z)
  a.pole(0,0,-.161,h,.079,iron,6,1,.047)
  for(let j=0;j<3;j++){
   const p=a.at(0,0,0,j*PI*2/3)
   p.bar([0,h*.617,0],[0,h*.72,.657],.066,.062,steel)
   p.box(0,h*.768,.675,.277,1.467,.148,0xb8b8af)
   p.bar([0,.257,1.242],[0,h*.587,0],.045,.044,iron)
  }
 }
}
function whiteTurn({f,rings,base,wall,h}){
 const r=rings[0],top=h-.519
 // The two-storey tail stops before the adjacent flats. The taller
 // northeast corner turns through the same four chords as its glazing.
 f.m.prism(rings,f.y+base,f.y+8.15,wall,concrete)
 const upper=[[-1301.21,1698.24],...r.slice(2,9),[-1301.37,1688.97]]
 f.m.prism([upper],f.y+8.113,f.y+top,wall,0x8f8b80)
 sides(f,r,(q,i,w)=>{
  if(i===2){
   const y=q.hill(0,.886)+.389
   windows(q,0,y,3.71,.097,w-.079,10,1,0x4f5957)
   for(let k=-2;k<=2;k++)q.box(w*k/5,(y+4.091)/2,.226,.278,4.16-y,.529,steel)
   q.box(0,4.303,.442,w,1.49,1.094,0x17616b)
   q.text('眼 视 光 中 心',0,4.342,1.035,w*.83,.973,pale,0,{modern:true})
   for(let k=-1;k<=1;k++)q.box(0,y-.156-k*.12,.789+k*.332,w-.291,.201,.403,concrete)
  }
  if(i>=2&&i<=7){
   windows(q,0,5.229,7.588,.138,w+.036,max(1,round(w/.922)),1,0x41484a)
   q.box(0,7.736,.139,w+.083,.778,.416,0xb3ada1)
   if(i!==2)windows(q,0,.132,3.84,.092,w-.101,max(1,round(w/1.286)),1,0x434746)
  }else if(w>3.5)ordinary(q,0,.378,7.65,.067,w-.235,max(1,round(w/3.615)),2,0xbdb9ae)
 })
 sides(f,upper,(q,i,w)=>{
  const dy=(top-8.16)/7
  if(i>5){
   if(w>1.95)ordinary(q,0,8.358,top-.441,.082,w-.141,max(1,round(w/3.118)),7,wall)
   return
  }
  for(let j=0;j<7;j++){
   const y=8.31+j*dy
   if(i===0){
    const left=w*.206
    q.panel(-w*.357,y+.451*dy,.094,left,dy+.015,0x484843)
    windows(q,0,y+.635,y+dy-.817,.112,w*.213,2,1,0x454a4c)
    q.box(w*.288,y+.472*dy,.086,w*.239,dy,.486,0xb9b2a5)
    if(j%2===0)ac(q,.15,y+.418,.143)
   }else{
    windows(q,0,y+.422,y+dy-.86,.134,w+.048,max(2,round(w/1.198)),1,0x3c4344)
    q.box(0,y-.152,.058,w+.113,1.082,.466,0xd4cfc2)
    q.box(0,y+.383,.172,w+.078,.101,.363,0x9c998e)
    if(i===1&&j===2)ac(q,-w*.293,y+.46,.206)
   }
  }
  q.box(0,top-.369,.142,w+.143,.935,.405,0xd2cdbf)
 })
 const corner=at(f,-1293.93,1686.51)
 masts(corner,top)
 pent(corner,-3.698,6.051,4.697,3.315,top,2.746,0xd8d0bf)
}
export function northGate(ctx){
 // Flag 15 uses the curtain-wall finish on material class 5. Retain
 // the pick ID and the original urban category in the overview table.
 ctx.f.set(5,131+ctx.seed%55,ctx.f.m.id)
 if(ctx.opts.pattern==='hotel')hotel(ctx)
 else if(ctx.opts.pattern==='white')whiteTurn(ctx)
 else towers(ctx)
}
