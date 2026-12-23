// East end: the rounded bays and projecting centre of the tower face the
// river, while the lower slab beside it has long square-edged roof terraces.
import {PI,sin,cos,round,max,tint,rand} from './architecture.mjs'
import {ordinary} from './street-walls.mjs'
import {glazing} from './east23-fronts.mjs'
import {facesInClear} from './frontage-space.mjs'
const white=0xd2d1c8,slate=0x55616c,pale=0xc7b8a9,iron=0x4b5053,grey=0x858888
function curveTower({f,h,lv,base,wall,roof,seed}){
 const floor=.613,height=(h-floor-.82)/lv
 const p=(side,j,k=1)=>[side*(9.702+7.213*sin(j*PI/9)*k),1.458+11.724*cos(j*PI/9)*k]
 const arc=side=>Array.from({length:10},(_,j)=>p(side,side<0?9-j:j))
 f.prism([...arc(-1),...arc(1)],base,h-.72,wall,roof)
 for(const side of [-1,1]){
  const path=arc(side)
  for(let i=0;i<9;i++){
   const q=f.edge(path[i],path[i+1]),w=q.width
   for(let j=0;j<lv;j++){
    const v=seed+i*31+j*459,y=floor+height*j
    const dark=(j+1)%4===0&&i<7,c=dark?0x949794:0xd1cbc0
    q.panel(0,y+height*.486,.034,w+.017,height,c)
    glazing(q,0,y+height*.566,.079,w+.017,height*(dark?.649:.51),max(2,round(w/1.303)),
     tint(0x586673,.816+.418*rand(v)),v%3?0x8a9195:0x535d65)
    q.panel(-w*.495,y+height*.526,.138,.048,height*.62,iron)
    q.panel(0,y+.039,.071,w+.006,.077,0x8a8986)
   }
   q.box(0,h-.567,.11,w+.052,.313,.482,white)
   const a=p(side,i,1.059),b=p(side,i+1,1.059)
   const u=p(side,i,.758),v=p(side,i+1,.758)
   f.prism([a,b,v,u],h+.886,h+1.115,white,0xa49e92)
   if(i%2===0)f.box(path[i][0],h+.143,path[i][1],.227,1.749,.219,white)
  }
  const end=f.at(side*9.638,0,13.19)
  end.box(0,h*.483,.358,1.262,h*.977,.845,0x9f8f7e)
  end.box(0,h*.465,.829,.948,h*.871,.169,iron)
  for(let j=0;j<lv;j++)end.box(0,floor+height*j,.936,.982,.107,.173,grey)
 }
 const front=f.at(0,0,13.222),n=5,pitch=3.617
 for(let i=0;i<n;i++){
  const x=(i-2)*pitch,t=front.at(x,0,0)
  const inset=i===0||i===4
  const d=inset?.786:1.263
  t.box(0,h*.5,d*.455,pitch-.121,h-.739,d*.925,inset?0x928d85:0x6e706e)
  for(let j=0;j<lv;j++){
   const y=floor+height*j,r=seed+i*244+j*11
   const open=rand(r+31)<.141&&j>2
   const z=d+(open?.015:.279)
   glazing(t,0,y+.549*height,z,pitch-.312,height*.605,3,tint(0x52616d,.698+.408*rand(r)),0x828b8c)
   t.box(0,y+.174*height,d+.139,pitch-.042,.347*height,.318,j%4===1?0xb4b3ae:white)
   if(open){
    for(const v of [.368,.518,.658])t.panel(0,y+v*height,d+.341,pitch-.17,.053,iron)
   }else if((i+j)%5===1)t.box(0,y+.883*height,d+.214,pitch-.04,.142,.513,white)
   if(j%6===i%4)t.box(-.974,y+.521,d+.423,.837,.493,.364,0xa7a499)
  }
 }
 for(let i=0;i<=n;i++){
  const tall=i===1||i===4,dx=(i-n*.5)*pitch
  front.block(dx,1.149,.269,1.423,base,tall?h+2.241:h-.403,white)
  if(tall)front.box(dx,h+1.263,1.102,.315,2.394,1.715,white)
 }
 for(let j=0;j<=lv;j++)front.box(0,floor+height*j,.877,18.197,.137,1.792,white)
 const back=f.at(0,0,-10.301,PI)
 ordinary(back,0,.2,h-.772,.099,19.201,6,lv,0xb8ac9e)
 for(let j=0;j<lv;j++)back.box(0,floor+height*j,.154,17.936,.132,.391,0x9e9387)
 f.block(0,.15,11.16,6.432,h-.73,h+1.949,0xb4aaa1,0x777875)
 f.box(0,h+2.036,.15,11.732,.198,6.93,0xc1b7a9)
 for(let i=-2;i<=2;i++)f.box(i*1.783,h+.472,-5.738,1.277,2.74,2.364,0x8b8980)
}
function greySlab({f,rings,h,lv,base,opts,seed,wall,roof}){
 const ring=rings[0].map(v=>f.inv(...v)),cap=h-.416
 f.m.prism(rings,f.y+base,f.y+cap,wall,roof)
 for(let i=0;i<ring.length;i++){
  const a=f.edge(ring[i],ring[(i+1)%ring.length])
  a.box(0,cap+.038,-.099,a.width,.548,.194,white)
  if(i!==opts.street){
   for(const q of facesInClear(a,.227,1.996)){
    ordinary(q,0,.16,cap-.187,.049,q.width-.166,max(1,round(q.width/3.897)),lv,tint(wall,.992))
    if(i===2)q.box(q.width*.364,cap*.5,.137,.33,cap,.314,white)
   }
   continue
  }
  const w=a.width,p=w/16,dy=(cap-.259)/lv
  for(let j=0;j<16;j++){
   const b=a.at((j-7.5)*p,0,0),glass=j%6===1||j%6===2
   if(!glass)b.box(0,cap*.5,.069,p-.011,cap,.169,0x828889)
   for(let k=0;k<lv;k++){
    const t=j*17+k*93+seed,y=.23+dy*k
    const top=k>=lv-2,open=k===lv-1&&j%5<2
    const z=glass||top?.712:.359
    b.box(0,y+dy*.521,z*.469,p-.341,dy*.689,z-.015,0x777d7f)
    glazing(b,0,y+dy*.562,z,top?p-.17:p-.58,dy*(top?.754:.566),4,tint(slate,.82+.264*rand(t)),0x9d9f9b)
    b.box(0,y+.204,z*.506,p-.041,.353,z+.368,glass||top?white:0x939593)
    if(open||glass&&k%3===1){
     for(let m=0;m<4;m++)b.panel(0,y+.482+.186*m,z+.178,p-.112,.064,iron)
    }
    if((j+k)%7===2)b.box(-1.146,y+.545,z+.262,.841,.569,.431,0xafafaa)
   }
  }
  for(const i of [0,1,3,6,7,9,12,13,15,16])a.box(p*(i-8),cap*.5,.53,.261,cap+.182,1.081,white)
  for(const j of [0,lv-2,lv-1,lv])a.box(0,.161+j*dy,.663,w+.041,.31,1.349,white)
  // Open rectangles above the glazed terraces are a key roof detail at
  // the Qipanshan crossing. Keep the sky openings clear.
  for(const u of [-5.2,-2.9,2.35,4.44]){
   const x=u*p
   for(let k of [-1,1])a.box(x+k*3.18,cap+.883,.267,.294,2.767,1.478,white)
   a.box(x,cap+2.318,.15,6.651,.275,2.324,white)
  }
  for(let j=-1;j<=1;j++)f.block(j*18.2,-1.667,6.22,3.704,cap-.168,cap+1.516,0x9d9b92,roof)
 }
}
// The site west of the old waterfront row is still under construction in
// the 2018 panorama. Use the subsequent roof shape and the scale of the
// adjacent towers. Do not attach an inferred building number.
function western({f,rings,h,lv,base,wall,roof,opts,seed}){
 const bow=opts.variant==='westTower',w=bow?31.318:42.941
 const y=h-.609,step=(y-.294)/lv,front=bow?6.318:8.742
 const n=bow?8:10,span=w/n
 const p=i=>[-w*.5+i*span,front+(bow?2.347:.516)*(1-(2*i/n-1)**2)]
 const ring=Array.from({length:n+1},(_,i)=>p(i))
 ring.push([w*.5,-11.73],[-w*.5,-11.73])
 f.prism(ring,base,y,wall,roof)
 for(let i=0;i<n;i++){
  const q=f.edge(p(i),p(i+1)),w=q.width,stack=i%4===1||i%4===2
  const c=stack?0xc5b6a0:0xa5937f
  q.box(0,y*.5,.098,w,y,.246,c)
  for(let j=0;j<lv;j++){
   const a=.29+j*step
   glazing(q,0,a+.548*step,.26,w-.292,step*.622,3,tint(slate,.858+.276*rand(seed+31*i+j*53)),0x969796)
   q.box(0,a+.114,.283,w+.018,.231,.687,0xb3a187)
   if(stack){
    q.panel(0,a+.676,.564,w-.085,.628,0x5e6871,5)
    q.panel(0,a+1.021,.592,w-.061,.061,iron)
   }
  }
  q.box(-w*.5+.076,y*.5,.411,.152,y,.459,0xc6b9a2)
  q.box(0,y+.13,.18,w+.144,.383,.878,0xddd1b8)
 }
 for(let i=n;i<ring.length;i++){
  const q=f.edge(ring[i],ring[(i+1)%ring.length])
  ordinary(q,0,.166,y-.203,.046,q.width-.079,max(1,round(q.width/3.823)),lv,wall)
  for(let j=1;j<lv;j+=3)q.box(0,.29+j*step,.086,q.width,.133,.198,0x9d8c7d)
 }
 f.block(0,-2.97,8.273,5.136,y-.032,y+2.043,0xb1a58e,roof)
 for(const s of [-1,1])for(let j=0;j<6;j++){
  const q=f.at(s*(w*.319),y,-7.598+j*2.032)
  q.face([[-4.49,.77,-.876],[-4.49,.197,.896],[4.49,.197,.896],[4.49,.77,-.876]],0x48515c)
 }
 if(bow){
  // Short street-side return underneath the curved residential slab.
  f.block(-2.12,13.447,15.682,10.996,base,4.073,0xa0907e,0x746e62)
  const g=f.at(-2.12,0,18.996)
  glazing(g,0,2.124,.069,14.851,3.458,10,0x4b555b)
  for(let i=-2;i<=2;i++)g.box(3.497*i,2.018,.161,.227,4.24,.423,0xb6a48d)
  g.box(0,4.114,.163,15.879,.226,.654,0x877769)
 }
}
export function riverTowers(ctx){
 switch(ctx.opts.variant){
 case 'curveTower':return curveTower(ctx)
 case 'greySlab':return greySlab(ctx)
 default:return western(ctx)
 }
}
