// The full frontage is set back from the pedestrian street, alongside the bank.
// The forecourt, recessed side, skylights and two roof wings use different heights.
import {PI,cos,sin,round,min,max,abs,rand,tint,quadUV,iron,granite,jamb,silver,ink,sides,faces,fascia,windows,ordinary,vent,pent,shops,coping,curves,sash,ac} from './street-walls.mjs'
const stone=0xd2beb3,pearl=0xe4d9c8,rust=0x9a3a2e,glass=0x9dbec0,gold=0xc99a42
function cupola(f){
 const base=0x908c83
 for(let j=0;j<2;j++){
  const y=2.592*j,r=5.214-.518*j
  f.pole(0,0,y,y+2.519,r-.45,0x514b42,24)
  for(let [h,d,ext,c] of [[.042,.443,.13,stone],[.271,.079,.252,gold],[2.109,.296,.076,stone],[2.387,.214,.328,pearl],[2.522,.138,.231,base]])f.pole(0,0,y+h,y+h+d,r+ext,c,32)
  curves(f,0,0,r,0,PI*2,16,(q,w)=>{
   q.block(-w*.459,.043,.29,.361,y+.195,y+2.21,pearl)
   q.box(-w*.459,y+1.745,.049,.421,.211,.487,gold)
   for(let i=0;i<5;i++){
    const pt=a=>[w*.415*cos(a),y+1.385+.64*sin(a),.055]
    q.bar(pt(i*PI/5),pt((i+1)*PI/5),.148,.163,pearl)
   }
  })
 }
 const p=(i,j)=>[4.602*sin(i*PI/8)*cos(j),5.117+3.718*sin(j),4.602*cos(i*PI/8)*cos(j)]
 for(let i=0;i<16;i++)for(let j=0;j<5;j++){
  const u=j*.302,v=(j+1)*.302
  f.face([p(i,u),p(i+1,u),p(i+1,v),p(i,v)],tint(0xcac5ad,1-.018*(i%3)))
  f.bar(p(i,u),p(i,v),.097,.081,gold)
 }
 f.lathe(0,0,[[8.616,.51],[8.892,.396],[9.662,.106],[9.959,.225],[10.182,.076],[10.836,.024]],gold,8)
}
function coin(q,y,r=1.049){
 for(let [s,z,c]of [[1.14,.376,0x9d8965],[1.009,.445,0xf6d66f],[.849,.496,0xbc8a35],[.776,.556,0xeec54d],[.267,.614,0x836532]])q.beam([0,y,z-.142],[0,y,z],s*r,c,22,1,s*r,true)
 for(let i=0;i<8;i++){
  const a=i*PI/4
  q.bar([sin(a)*.322,y+cos(a)*.322,.63],[sin(a+.32)*.655,y+cos(a+.32)*.655,.63],.065,.078,0xffdb73)
 }
}
export function times({f,h,base,w,d,wall,roof}){
 const W=w/2,D=d/2,s=24.82,p=[[-W,D],[W,D],[W,-D+2.9],[16.85,-D],[-W+6.7,-D],[-W+6.7,D-33.5],[-W,D-33.5]]
 f.prism(p,base,8.424,stone,roof)
 const main=f.at(0,0,D-14.88),q=f.at(0,0,D)
 main.block(0,0,w,29.76,8.18,s,stone,roof)
 const depth=d-29.76,rear=f.at(3.35,0,-D+depth/2)
 rear.block(0,0,w-6.7,depth,8.18,19.61,wall,roof)
 rear.block(-3.68,.15,12.482,depth-.5,19.602,20.76,roof)
 for(let [g,W0,d0,y]of [[main,w,29.76,s],[rear,w-6.7,depth,19.61]]){
  for(let [j,a]of faces(g,W0,d0).entries()){
   if(!j)continue
   const z=.04
   ordinary(a,0,.143,y-.351,z,a.width-.49,round(a.width/3.751),g===main?6:5,wall)
   a.box(0,y-.317,z,a.width+.12,.325,.541,pearl)
  }
  coping(g,W0,d0,y,.521,stone)
 }
 const cen=2.525,rad=7.772,angle=.798,width=rad*sin(angle),drum=q.at(cen,0,-rad*cos(angle))
 // The 520 Renmin street photos show pale jade infill behind terracotta
 // lower bands, gold pilaster caps, and a dark frame around the window pairs.
 // Road-facing tiers only: the east, rear and all estimated roof depths stay as-is.
 const C=0xa7c7c8,vermillion=0xaf3042,lightStone=0xc5b2a4,H0=9.04,P=3.332
 for(let side of sides){
  const start=side<0?-W:cen+width,end=side<0?cen-width:W
  const L=end-start,B=L/5
  const shopColors=[0x674438,0x4c545c,0x794341,0x405e7e,0x6f584a]
  if(side<0){
   // The west portal is visible in two public street-facing photos.
   // Trim proportions are visual estimates; the entrance stays in one bay.
   const bay=q.at(start+B/2,0,0),span=B-.34,charcoal=0x2e3033,bronze=0x937553
   bay.panel(0,2.133,.19,span-.22,3.88,0x2f3839)
   windows(bay,0,.27,3.98,.217,span-.55,4,2,0x414a4c)
   for(const k of sides){
    bay.block(k*(span/2-.105),.45,.21,.61,0,5.16,charcoal)
    bay.box(k*(span/2-.232),2.575,.761,.048,5.04,.043,bronze)
   }
   bay.box(0,4.597,.46,span,1.12,.59,charcoal)
   bay.box(0,4.055,.762,span-.37,.052,.045,bronze)
   for(let j=0;j<4;j++)bay.box(span/2-.63-j*.168,4.587,.762,.052,.783,.045,bronze)
   bay.box(0,.082,.281,span-.32,.164,.48,granite)
   // Preserve the original random stream and palette assignments for bays 2–5.
   shops(q,start+B,end,4,5.418,shopColors.slice(2).concat(shopColors.slice(0,2)),21)
  }else shops(q,start,end,5,5.418,shopColors,3)
  q.box((start+end)*.5,6.987,.264,L,3.224,.672,0xbca895)
  q.box((start+end)*.5,8.798,.413,L+.061,.313,1.262,pearl)
  for(let i=0;i<5;i++){
   const x=start+(i+.5)*B,b=q.at(x,0,0)
   for(let j=0;j<4;j++){
    const y=H0+P*j
    b.panel(0,y+1.694,.046,B-.084,3.329,C,5)
    const red=j<2||(side<0&&i===0)
    if(red){
     // Projection of the clad spandrel, interrupted by actual recessed glazing.
     b.box(0,y+.505,.202,B-.365,.662,.271,vermillion)
     b.block(0,.157,B*.17,.214,y+.735,y+P-.075,vermillion)
    }
    for(let k of sides){
     const U=k*B*.316
     if(i!==0&&(i===4&&k===1||j<2&&k===1))continue
     b.box(U,y+1.751,.104,B*.214,1.909,.151,0x64645f)
     windows(b,U,y+1.004,y+2.548,.194,B*.181,2,2,0x59656a)
    }
    if(!red)b.box(0,y+.206,.106,B,.719,.321,lightStone)
   }
   b.block(-B/2,.127,.432,.517,8.639,s,stone)
   if(side<0&&i===0){
    b.block(0,.137,B-.46,.18,21.64,23.73,0x9c2737)
    for(const k of sides){
     b.block(k*(B*.5-.28),.269,.42,.43,9.07,23.63,pearl)
     for(let t=-1;t<=1;t++)b.box(k*(B*.5-.28)+t*.113,16.44,.497,.035,14.08,.051,0x9f9283)
     b.box(k*(B*.5-.28),23.47,.32,.74,.61,.67,gold)
    }
   }
   b.box(-B/2,s-.217,.293,.842,.477,.799,gold)
   b.box(-B/2,s-.492,.259,.644,.105,.582,pearl)
   coin(b,22.374,1.146)
   for(let k=0;k<8;k++){
    const pt=t=>[(B*.5-.219)*cos(t),21.724+1.976*sin(t),.294]
    b.bar(pt(PI*k/8),pt(PI*(k+1)/8),.17,.222,pearl)
   }
  }
 }
 q.box(0,24.996,.191,w+.332,.628,1.029,stone)
 q.box(0,25.352,.377,w+.421,.169,1.033,0x8b816e)
 curves(drum,0,0,rad,-angle,angle,11,(b,v,i)=>{
  for(let j=0;j<4;j++){
   const y=H0+j*P
   b.panel(0,y+1.683,.106,v+.096,P+.023,i===2||i===7?0x515c62:C,5)
   b.box(0,y+.163,.128,v+.113,.781,.327,stone)
   if(j<2)b.box(0,y+.586,.235,v+.09,.561,.245,vermillion)
  }
  b.box(0,23.912,.144,v+.116,3.561,.367,stone)
  b.box(0,25.538,.206,v+.096,.346,.446,0x878683)
 })
 const ent=q.at(cen,0,0)
 windows(ent,0,.107,6.051,.119,11.256,8,4,0x574947)
 ent.box(0,7.11,.849,14.901,2.874,2.491,pearl)
 ent.box(0,7.196,2.178,11.394,1.639,.236,rust)
 ent.text('金华联购物中心',0,7.205,2.329,10.198,1.262,0xfff0cd,0,{modern:true,edge:true,neon:true})
 for(let j of sides)ent.block(j*5.309,.948,.571,1.586,-.23,6.26,pearl)
 ent.box(0,.076,.952,11.08,.243,2.812,granite)
 ent.box(0,-.017,1.326,11.3,.184,2.975,granite)
 cupola(f.at(cen,25.064,D-3.137))
 pent(f,-19.432,17.115,8.793,6.036,s,3.762,wall)
 vent(f,21.423,25.111,9.163,3.77,s,1.876)
 for(let i=-1;i<=1;i++){
  const x=6.29+i*12.29
  vent(rear,x-5.726,-5.8,6.757,4.836,20.72,1.031)
  rear.block(x-6.188,3.222,6.661,11.117,19.579,20.919,0x8c8f8b,0x6e808c)
  for(let j=0;j<6;j++)rear.box(x-6.188,j===0?21.08:20.944,-1.51+j*1.883,6.793,.092,.089,jamb)
 }
 // Short entrance canopy on the east, well outside the walking centre line.
 const a=ent.at(12.272,0,1.153)
 a.box(0,3.128,0,10.163,.17,2.917,0x9aabac)
 for(let i=-3;i<=3;i++)a.block(i*1.58,1.374,.143,.143,-.29,3.281,silver)
}
