// 黄梅戏会馆（原新光电影院）。近人民路的横向厅、实拍高屏和后部红瓦正脊分别建模。
import {tint,lantern} from './architecture.mjs'
import {faces,windows} from './street-walls.mjs'
const headStone=0xbdb5a7,sillStone=0xa49d93,beam=0x392e2a,red=0x9d4538,glass=0x526168
const steel=0x4b4744,neutral=0x8a8b86,tread=0x9f968a
function curtainWall(q,w,l,r){
 const c=12,rows=5,unit=w/c,pitch=(r-l)/rows
 // A dark backing with broad stone panel faces above, and separate folded base/cap flashings.
 q.block(0,.057,w,.115,l,r,0x9a9387)
 for(let y=0;y<rows;y++)for(let j=0;j<c;j++){
  const x=unit*(j+.5-c*.5),v=l+y*pitch
  const color=tint(headStone,.979+.011*((j*17+y*7)%5))
  q.block(x,.167,unit-.042,.121,v+.023,v+pitch-.020,color)
 }
 q.block(0,.178,w+.025,.25,l-.054,l+.067,sillStone)
 q.block(0,.164,w+.04,.236,r-.095,r+.02,headStone)
 for(const k of [-1,1])q.block(k*(w*.5-.047),.180,.113,.257,l,r,tint(headStone,.92))
}
function windowBay(q,x,w,lo,hi,depth,options={}){
 const frame=options.frame??steel, n=options.n??3, lower=options.lower??false
 const z=-depth
 // Low-reflection opaque backing near the actual glazing plane. No invented interior.
 for(let i=0;i<n;i++){
  const b=w/n,mid=x+(i+.5-n*.5)*b
  const c=tint(glass,(options.tint??.90)+.034*((i*3+(options.seed??0))%5))
  q.block(mid,z,b-.053,.038,lo,hi,c)
  if(i>0)q.block(mid-b*.5,z+.049,.067,.094,lo,hi,frame)
 }
 for(const k of [-1,1]){
  const x1=x+k*(w*.5+.042)
  q.block(x1,z*.50,.097,depth+.047,lo,hi,frame)
  q.block(x1,z+.067,.035,.071,lo+.025,hi-.03,neutral)
 }
 q.block(x,z*.48,w+.16,depth+.120,lo-.079,lo+.018,lower?sillStone:frame)
 q.block(x,z*.48,w+.16,depth+.120,hi-.018,hi+.095,frame)
 if(lower){
  q.block(x,z+.044,w-.028,.088,hi-.42,hi-.356,tint(frame,1.27))
  for(const j of [-1,1])q.box(x+j*.096,lo+.98,z+.108,.044,.19,.08,neutral)
 }
}
function doubleFascia(g,w,lobby){
 // Separate the dark flat cap, red folded drip rim and thin warm inboard strip.
 g.box(0,lobby-.060,.234,w+.073,.296,.68,beam)
 g.box(0,lobby-.205,.562,w+.048,.055,.061,0x746158)
 g.box(0,lobby+.105,.557,w+.080,.081,.068,red)
 g.box(0,lobby+.174,.529,w+.063,.051,.069,tint(red,.8))
 for(let j=1;j<13;j++){
  const x=w*((j-.5)/12-.5)
  g.box(x,lobby-.232,.302,.072,.065,.405,steel)
 }
 // Roof-shaped fascias are shallow canopy assemblies. Their tall sections are solid sheets,
 // formed by front/back cladding and an exposed fascia return, not a second auditorium roof.
 for(const [L,R,H,Z] of [[.024,.307,.91,.527],[.239,.493,1.59,.594]]){
  const N=16,x=i=>w*(L+(R-L)*i/N)
  const y=i=>lobby+.006+H*Math.pow(1-Math.abs(2*i/N-1),1.41)
  const front=Z+.035,back=Z-.34
  for(let j=0;j<N;j++){
   const a=x(j),b=x(j+1),p=y(j),q=y(j+1)
   const c=tint(beam,.92+(j%5)*.019)
   g.face([[a,lobby-.017,front],[b,lobby-.017,front],[b,q,front],[a,p,front]],c)
   g.face([[b,lobby-.017,back],[a,lobby-.017,back],[a,p,back],[b,q,back]],tint(c,.77))
   g.face([[a,p,front],[b,q,front],[b,q,back],[a,p,back]],tint(c,1.15))
   g.bar([a,p,front+.018],[b,q,front+.018],.071,.069,0xc34434,6)
   g.bar([a,p-.065,front+.020],[b,q-.065,front+.020],.028,.028,tint(red,.65))
  }
 }
}
function stoneStair(f,w,h,depth,main){
 const n=Math.max(3,Math.round(h/.155)),run=depth/n,rise=h/n
 for(let j=0;j<n;j++){
  const z=-(j+.5)*run,y=(j+1)*rise,c=tint(tread,.955+.022*(j%4))
  f.block(0,z,w,run+.002,-.26,y-.062,tint(c,.80),c)
  // Distinct recessed joints stagger along the wide stair's actual stone treads.
  const slots=main?3:2,points=[-w*.5]
  for(let i=1;i<slots;i++)points.push(w*(i/slots-.5)+(j%2?.076:-.083))
  points.push(w*.5)
  for(let i=0;i<slots;i++){
   const a=points[i],b=points[i+1]
   f.block((a+b)*.50,z+.018,b-a-.018,run+.021,y-.054,y,tint(c,1.0+.025*((i+j)%3)),c)
  }
  f.block(0,z+run*.5+.016,w-.02,.054,y-.059,y-.019,tint(c,.72))
 }
 for(const k of [-1,1]){
  const x=k*(w*.50+.108),P=i=>[x,h*i,-depth*i]
  f.bar([x,.073,.0],[x,h+.073,-depth],.218,.157,tint(tread,.93))
  const count=Math.max(3,Math.ceil(depth/1.38))
  for(let i=0;i<=count;i++){
   const j=i/count,[x,y,z]=P(j)
   f.block(x,z,.15,.137,y+.062,y+.121,sillStone)
   f.block(x,z,.071,.073,y+.113,y+.97,steel)
   f.box(x,y+.935,z,.102,.102,.106,neutral)
  }
  for(const level of [.54,.92]){
   const z0=.024,z1=-depth-.026
   f.bar([x,level,z0],[x,h+level,z1],level>.8?.108:.066,level>.8?.074:.053,level>.8?neutral:steel)
  }
  // Low, narrow slab pieces alongside the exterior run, like the photo's stepped edge.
  if(main&&k===1)for(let j=0;j<n;j++){
   const z=-(j+.5)*run,y=(j+1)*rise
   f.block(x+.123,z,.25,run+.006,y-.060,y+.105,tint(tread,.83))
  }
 }
}

const gable=(t,x0,x1,z0,z1,base,eaves,ridge,clad,roof)=>{
 const c=(x0+x1)*.5,m=t.at(c,0,(z0+z1)*.5),w=x1-x0,d=z1-z0
 m.block(0,0,w,d,base,eaves,clad,roof)
 const e=w*.5
 t.face([[x0,eaves,z0],[x0,eaves,z1],[c,ridge,z1],[c,ridge,z0]],tint(roof,.88))
 t.face([[c,ridge,z0],[c,ridge,z1],[x1,eaves,z1],[x1,eaves,z0]],roof)
 t.face([[x1,eaves,z0],[x0,eaves,z0],[c,ridge,z0]],clad)
 t.face([[x0,eaves,z1],[x1,eaves,z1],[c,ridge,z1]],clad)
 t.bar([c,ridge+.05,z0],[c,ridge+.05,z1],.12,.13,tint(roof,.85))
 for(let z of [z0,z1]){
  t.bar([c,ridge,z],[x0,eaves,z],.14,.14,tint(clad,.78))
  t.bar([c,ridge,z],[x1,eaves,z],.14,.14,tint(clad,.78))
 }
 for(const side of [faces(m,w,d)[1],faces(m,w,d)[3]]){
  const n=Math.max(2,Math.floor(d/4.3))
  for(let i=0;i<n;i++)windows(side,(i/(n-1)-.5)*d*.82,base+2.4,base+3.8,.037,Math.min(.89,d/n*.48),2,1,0x596267)
 }
}
export function opera633({f,base,h,opts}){
 const [x,z,a]=opts.anchor,[u,v]=f.inv(x,z),t=f.at(u,0,v,a-f.a),w=27.4
 const y0=Math.max(base,0),shop=y0+2.65,lobby=y0+4.9,screen=h
 if(!(h>=12&&base<shop))throw Error('opera633: unexpected height')
 // Concealed rear auditorium under a long dual-pitched roof; lower eastern service shoulder from aerial.
 gable(t,-10.3,10.65,8.25,45.65,base,8.15,11.3,0xa7a096,0x9a685b)
 gable(t,10.65,13.7,9.75,17.8,base,6.15,7.1,0xb3a49c,0x9e6760)
 // Side wings stay in the existing envelope; the central lower facade is recessed.
 t.block(0,4.535,w,8.33,base,lobby,headStone,0xc3bbae)
 t.block(0,4.835,w,7.73,lobby,7.0,headStone,0xc3bbae)
 t.block(0,4.75,w*.94,7.5,7.0,screen,headStone,0xaaa294)
 const sw=w*.94,q=t.at(0,0,.95,Math.PI)
 curtainWall(q,sw,lobby+.21,screen)
 // The high screen is mostly unprinted. The illuminated name sits at
 // the top left, separated from the pair of dark eaves below.
 const sign=q.at(-sw*.293,screen-1.725,.329)
 sign.box(-3.613,0,0,1.062,1.047,.151,0xb33443)
 sign.text('黄',-3.61,0,.108,.839,.876,0xffefcf,0,{neon:true})
 sign.text('黄梅戏会馆',.315,.011,.099,6.313,1.136,0xffedb5,0,{bold:true,edge:true,neon:true})
 for(let i=-3;i<=3;i++){
  q.box(i*2.698,lobby+.392,.361,.41,.092,.216,0x403c36)
  q.box(i*2.698,lobby+.44,.347,.354,.039,.179,0xf9dfae,0,7)
 }
 const g=t.at(0,0,0,Math.PI)
 const shops=[[-.331,.317,4,.285],[-.032,.216,3,.23]]
 // Rectangular plinth between independently framed shop openings.
 g.block(0,-.13,w,.26,base,base+.122,tint(beam,1.21))
 const intervals=shops.map(([x,span])=>[w*(x-span*.5),w*(x+span*.5)])
 const cuts=[[-w*.498,intervals[0][0]-.042],[intervals[0][1]+.051,intervals[1][0]-.051],[intervals[1][1]+.053,w*.499]]
 for(const [i,[a,b]] of cuts.entries())g.block((a+b)/2,-.132,b-a,.428,base,shop-.248,i===2?0x686058:headStone)
 for(const [j,[x,span,n,depth]] of shops.entries()){
  const a=w*x,sz=w*span
  windowBay(g,a,sz,base+.18,shop-.399,depth,{lower:true,n,seed:j+3,tint:j?.98:.82})
  // Two contrasting fascia panels beneath the upper foyer.
  const top=shop-.244
  g.box(a,top-.184,.247,sz+.036,.738,.431,j?0x3d5261:0x323747)
  g.box(a,top+.201,.293,sz+.071,.046,.489,0xd1c8b0)
  g.text(j?'造 型':'咖 啡',a,top-.181,.486,sz*.544,.517,0xf5f0de,0,{modern:true,neon:true})
  for(const k of [-1,1]){
   g.box(a+k*.168,1.147,.111,.049,.713,.119,0xd1b48a)
   g.box(a+k*sz*.277,1.25,.095,sz*.35,.052,.091,0x9c8359)
  }
  g.box(a,top-.616,.268,sz-.146,.049,.124,j?0xa7e5ed:0x91baef,0,7)
  for(let k=0;k<n;k++){
   const s=a+sz*((k+.5)/n-.5)
   g.box(s,top-.769,-depth+.086,.567,.041,.067,0xe4eedb,0,7)
   if(k===0||k===n-1){
    g.panel(s,1.192,-depth+.072,.712,.91,j?0x355886:0x617487)
    for(let l=-1;l<=1;l++)g.panel(s,1.276+l*.119,-depth+.106,.411-.071*l,.024,0xf0e6cd,7)
   }
  }
  g.block(a,.102,sz+.107,.385,shop-.413,shop-.101,beam)
  g.block(a,.302,sz+.053,.08,shop-.391,shop-.353,neutral)
 }
 g.block(0,.063,w+.047,.418,shop-.108,shop+.082,steel)
 for(let j=0;j<11;j++){
  const x=w*((j+.5)/11-.5),sz=w*.080
  windowBay(g,x,sz,shop+.179,lobby-.262,j%3===0?.215:.262,{n:2,seed:j,tint:.97,frame:beam})
 }
 for(let j=0;j<=11;j++){
  const x=w*(j/11-.5)
  g.block(x,-.055,.157,.43,shop+.057,lobby-.119,beam)
 }
 // A stacked guard rail along the raised glazed frontage, separate from ground shop frames.
 for(let j=0;j<=15;j++){
  const x=w*(-.43+.657*j/15)
  g.block(x,.294,.066,.068,shop+.096,shop+.545,steel)
 }
 for(const [y,d] of [[.215,.051],[.492,.062]])g.box(-w*.1015,shop+y,.292,w*.659,.047,d,neutral)
 // Layered gold curves behind the pale lobby rail. The graphic is a
 // geometric interpretation, independent of any displayed poster.
 for(let j=0;j<51;j++){
  const P=i=>[-10.4+i*.341,shop+.979+.546*Math.sin(i*.154)*Math.cos(i*.215),.154]
  const A=P(j),B=P(j+1)
  g.bar(A,B,.042,.082,0xcb9c59,6)
  if(j%2===0)g.box(A[0],A[1]-.279,.14,.154,.159,.049,0xd8a86a,0,6)
 }
 // Shallow scrolls in the crossed wave motif above the two shops.
 for(const [x,y,scale] of [[-9.34,1.19,.76],[-6.38,1.16,.97],[-3.05,1.284,1.12],[-.041,1.11,.81],[3.09,1.38,.96]]){
  const a=g.at(x,shop+y,.194)
  for(const side of [-1,1]){
   const pt=j=>{
    const t=j*.237,r=.155+(16-j)*.0377
    return [side*(.592+r*Math.cos(t)),r*.716*Math.sin(t)*scale,.08]
   }
   for(let k=0;k<16;k++)a.bar(pt(k),pt(k+1),.035,.041,0xe6c886,6)
  }
 }
 for(const x of [-6.716,.571]){
  const a=g.at(x,shop+.816,.12)
  for(let i=0;i<24;i++){
   const pt=j=>[3.673*(j/12-1),.77*(1-Math.abs(j/12-1))**2,.107]
   a.bar(pt(i),pt(i+1),.065,.069,0xc9a25f,6)
  }
 }
 doubleFascia(g,w,lobby)
 const stair=(x,depth,span)=>{
  const low=g.hill(x,depth),rise=shop-low
  if(rise<.4||rise>depth*.85)throw Error('opera633: stairs cannot fit observed top and bottom')
  stoneStair(g.at(x,low,depth),span,rise,depth,span>4)
 }
 stair(w*.345,9.3,5.65)
 for(let j=0;j<8;j++){
  const d=1.07+j*1.044,y=shop-(shop-g.hill(w*.345,9.3))*d/9.3
  const a=g.at(w*.345+3.286,y,d)
  a.pole(0,0,-.021,1.683,.046,0x5b4135,6)
  lantern(a,0,1.254,0,.25)
  if(j<7)a.bar([0,.211,0],[0,-.094,1.04],.063,.057,0xe2ae68,7)
 }
 // Photo left has a smaller run; set deeper in and avoid the pedestrian lane.
 stair(-w*.391,4.65,2.55)
}
