// The published 67.1 x 78.6 m envelope is not the footprint of a solid box.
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
 const W=w/2,D=d/2,s=24.82,p=[[-W,D],[W,D],[W,-D+2.112],[20,-D],[-19.4,-D],[-19.4,5.5],[-W,5.5]]
 f.prism(p,base,8.424,stone,roof)
 const main=f.at(0,0,D-14.88),q=f.at(0,0,D)
 main.block(0,0,w,29.76,8.18,s,stone,roof)
 const rear=f.at(6.622,0,-14.911)
 rear.block(0,0,51.86,45.7,8.18,19.61,wall,roof)
 rear.block(-3.68,.15,12.482,45.79,19.602,20.76,roof)
 for(let [g,W0,d0,y]of [[main,w,29.76,s],[rear,51.86,45.7,19.61]]){
  for(let [j,a]of faces(g,W0,d0).entries()){
   if(!j)continue
   const z=j===2&&g===rear?1.683:.04
   ordinary(a,0,.143,y-.351,z,a.width-.49,round(a.width/3.751),g===main?6:5,wall)
   a.box(0,y-.317,z,a.width+.12,.325,.541,pearl)
  }
  coping(g,W0,d0,y,.521,stone)
 }
 const cen=2.525,rad=7.772,angle=.798,width=rad*sin(angle),drum=q.at(cen,0,-rad*cos(angle))
 const C=0xa7c7c8,H0=9.04,P=3.332
 for(let side of sides){
  const start=side<0?-W:cen+width,end=side<0?cen-width:W
  const L=end-start,B=L/5
  shops(q,start,end,5,5.418,[0x674438,0x4c545c,0x794341,0x405e7e,0x6f584a],side>0?3:2)
  q.box((start+end)*.5,6.987,.264,L,3.224,.672,0xbca895)
  q.box((start+end)*.5,8.798,.413,L+.061,.313,1.262,pearl)
  for(let i=0;i<5;i++){
   const x=start+(i+.5)*B,b=q.at(x,0,0)
   for(let j=0;j<4;j++){
    const y=H0+P*j
    b.panel(0,y+1.694,.046,B-.084,3.329,C,5)
    for(let k of sides){
     const U=k*B*.316
     if(i===0&&k===-1||i===4&&k===1||j<2&&k===1)continue
     windows(b,U,y+.182,y+2.667,.138,B*.194,2,2,0x48505a)
    }
    b.box(0,y+.206,.106,B,.719,.321,stone)
   }
   b.block(-B/2,.127,.432,.517,8.639,s,stone)
   b.box(-B/2,s-.217,.293,.78,.562,.799,gold)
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
  vent(rear,x-5.726,-13.733,6.757,4.836,20.72,1.031)
  rear.block(x-6.188,5.622,6.661,12.097,19.579,20.919,0x8c8f8b,0x6e808c)
  for(let j=0;j<6;j++)rear.box(x-6.188,j===0?21.08:20.944,.172+j*2.276,6.793,.092,.089,jamb)
 }
 // Short entrance canopy on the east, well outside the walking centre line.
 const a=ent.at(12.272,0,1.153)
 a.box(0,3.128,0,10.163,.17,2.917,0x9aabac)
 for(let i=-3;i<=3;i++)a.block(i*1.58,1.374,.143,.143,-.29,3.281,silver)
}
