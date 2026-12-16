// The low blocks behind the new battlements are ordinary, queryable buildings.
// Keep each roof's original feature id in the street tile and on all of its trim.
import {Frame,PI,cos,sin,tint,ceil,round,min,max,abs,rand} from './architecture.mjs'
const dark=0x342f2d,glass=0x344044,bronze=0x554640,alum=0x85807c
function baywall(f,w,h,k,sign,seed,ground,storey){
 const iron=[0x514a48,0x674c3b,0x403732,0x5b5348,0x40372e][k]
 const post=k===3?0xa59883:k===1?0x76533c:0x595350
 const deck=storey,deep=k===2?1.6:k===4?1.078:.46
 const broad=sign&&w>12
 const beams=clampN(w/(broad?5.41:4.96))
 const width=w/beams
 const val=r=>rand(seed*257+11*r)
 const glassLow=deck-1.123
 const louvre=(!sign&&k===1)||(sign&&k===2)
 const veil=k===4&&sign,span=h-deck
 const n=Math.max(2,round(w/(k===2?1.413:1.68)))
 f.box(0,deck-.287,.124,w+.422,.482,deep*1.362,iron)
 f.box(0,deck-.069,.17,w+.496,.093,deep*1.506,alum)
 f.box(0,deck-.521,.12+deep*.647,w+.165,.065,.175,0xa28456,0,7)
 f.box(0,deck+span*.486,.051,w,span*.976,.09,0x372f2b)
 f.panel(0,deck+span*.481,.129,w-.28,span-.324,k===3?0x384444:0x627581,5)
 f.panel(0,glassLow*.5+.068,.081,w-.244,glassLow-.171,glass,5)
 for(let j=1;j<n;j++){
  const u=(j/n-.5)*w
  f.panel(u,glassLow*.51,.112,.061,glassLow-.078,iron)
  f.panel(u,deck+span*.499,.152,.069,span-.146,bronze)
 }
 f.box(0,glassLow-.548,.137,w,.081,.087,iron)
 f.box(0,deck+span*.707,.165,w,.084,.085,dark)
 if(veil||louvre){
  const div=ceil(w/(veil?.589:.384))
  for(let j=0;j<div;j++){
   const u=((j+.5)/div-.5)*w
   f.panel(u,deck+span*.5,.205,veil?.117:.186,span*.968,tint(iron,.95+.174*val(40+j)))
  }
 }
 for(let i=0;i<=beams;i++){
  let u=i*width-w/2
  f.box(u,deck*.46-.25,deep-.117,.263,deck+.88,.262,post)
  if(i%2===0||i===beams){
   f.box(u,deck+span*.5,.223,.237,span,.167,bronze)
   f.box(u,.242,deep-.112,.364,.567,.371,tint(post,.826))
  }
  if(i>=beams)continue
  const X=u+width*.5
  if(width>2.68&&((i&1)===1||beams===2)){
   const labels=[8,23,0,4,16,21,12,2,24,26,13,9]
   const n=labels[Math.floor(val(143+i)*labels.length)]
   ;(f.m.trades??=[]).push([...f.P(X,glassLow+.219,.269).map(u=>+u.toFixed(3)),+f.a.toFixed(5),+min(2.698,width*.699).toFixed(2),n,f.m.id])
  }
  let c=val(i)>.86?0x5f3426:iron
  f.box(X,glassLow+.256,.151,width-.027,.676,.194,c)
  const door=i===Math.floor(.5*beams)
  if(door){
   f.box(X,glassLow*.482,.179,2.008,glassLow-.089,.127,0x4c3b31)
   for(let side of [-1,1])f.panel(X+side*.48,glassLow*.495,.252,.897,glassLow-.281,0x484842,5)
  }
 }
 if(k===4||k===2||k===3&&!sign){
  f.box(0,deck+.982,deep*.807,w+.126,.077,.082,bronze)
  f.panel(0,deck+.492,deep*.798,w-.114,.884,0x536262,5)
  for(let i=0;i<=beams;i++)f.box((i/beams-.5)*w,deck+.482,deep*.807,.055,1.029,.107,bronze)
 }
 if(h-deck>5.27){
  f.box(0,deck+(h-deck)*.48,.236,w,.405,.52,iron)
  f.box(0,deck+(h-deck)*.48,.516,w,.043,.091,0xd09c67,0,7)
 }
 f.box(0,h-.024,.267,w+.492,.226,.771,dark)
}
function clampN(n){return min(10,max(2,round(n)))}
export function newBund(m,x,z,y,w,d,a,height,g,low,spec,key){
 // Roof axis in each group is read from the oblique reference. The ridge can
 // run across the long dimension of a module, including the eastern return.
 if(abs(cos(a-spec.angle))<.6){a+=PI*.5;[w,d]=[d,w]}
 if(cos(a-spec.angle)<0)a+=PI
 const f=new Frame({mesh:m,lod:1},x,y,z,a),k=spec.flavor
 if(k>=5){flatReturn(f,w,d,height,k,key,low-y);return}
 const rise=min(d*.161,2.632,height*.238),h=height-rise
 const beam=k===3?0x544839:0x443a32
 const clad=[0x887f73,0x654935,0x49443e,0x6d6257,0xb9b3a8][k]
 const ridge=tint(0x414851,.922+.16*rand(key))
 const W=w/2,D=d/2
 const storey=g===2?4.482:h/g
 const c=0x57504a
 f.block(0,0,w,d,low-y,h,clad,clad)
 const F=1.08,R=.91
 for(let s of [-1,1]){
  const side=f.at(0,0,D*s,s===1?0:PI)
  baywall(side,w,h,k,true,key,low-y,storey)
  const gable=f.at(s*W,0,0,-PI*.5*s)
  baywall(gable,d,h,k,false,key+26,low-y,storey)
  gable.face([[-D,h,0],[D,h,0],[0,height,0]],beam)
  gable.box(0,h-.018,.13,d+.273,.192,.27,c)
  const gableGlass=k===3||k===0
  if(gableGlass){
   gable.face([[-D+.834,h+.051,.044],[D-.834,h+.051,.044],[0,height-.145,.044]],0x39474a,5)
   const n=max(2,round(d/3))
   for(let i=-n+1;i<n;i++){
    let Y=rise*(1-abs(i/n))-.071
    if(Y>.09)gable.box(D*i/n,h+Y*.5,.082,.113,Y,.103,bronze)
   }
  }
  for(let t of [-1,1]){
   gable.bar([0,height-.074,.398],[t*(D+.19),h-.064,.398],.86,.305,beam)
   gable.bar([0,height-.139,.860],[t*(D+.09),h-.131,.86],.041,.062,0x987953,7)
  }
  const p=(r,q)=>[s*(W+F)*r,height-q*(D+R)*rise/D,s*q*(D+R)]
  const A=p(-1,1),B=p(1,1),C=p(1,0),E=p(-1,0)
  const b=q=>[q[0],q[1]-.184,q[2]]
  const uv=[[0,D+R],[w+2*F,D+R],[w+2*F,0],[0,0]]
  f.face([A,B,C,E],ridge,3,uv)
  f.face([b(A),b(E),b(C),b(B)],beam)
  f.face([b(A),b(B),B,A],tint(ridge,1.176))
  // Thin edge lighting is visible above the projecting roof in the evening oblique.
  const raised=q=>[q[0],q[1]+.018,q[2]]
  f.bar(raised(A),raised(B),.101,.083,0x8f7f5f,7)
  f.bar(raised(B),raised(C),.097,.087,0x867661,7)
  for(let q of [-1,1])f.face([p(q,0),p(q,1),b(p(q,1)),b(p(q,0))],tint(ridge,1.16))
  side.box(0,h-.264,.608,w+1.856,.056,.099,0xa29480)
  side.box(0,h-.361,.568,w+1.841,.044,.078,0xa28557,0,7)
 }
 f.box(0,height+.026,0,w+2*F,.127,.232,tint(ridge,1.133))
 f.box(0,height+.09,0,w+2*F,.049,.118,0x9f8867,0,7)
}


// Modern return along the eastern end, massed from the high oblique and
// the documented storey count. Glass, aluminium and ceramic fins are separate.
function curtain(f,width,top,k,front,seed,ground){
 const isBlue=k===6,bronze=k===5,high=bronze||isBlue
 const frame=bronze?0x705045:isBlue?0x35404a:0x887561
 const under=high?4.712:4.347
 const low=under+.49,upper=top-.71
 const bays=Math.max(3,round(width/(bronze?5.98:4.85)))
 const panes=Math.ceil(width/(isBlue?1.068:bronze?1.413:1.795)),bay=width/bays
 const glow=isBlue?0x418fd6:0xc38547
 f.box(0,under-.22,.52,width+.22,.577,1.79,frame)
 f.box(0,under-.131,1.429,width+.193,.064,.076,glow,0,isBlue?6:7)
 f.panel(0,under*.45,.022,width-.03,under*.972,0x42504a,5)
 for(let j=0;j<=bays;j++){
  const u=(j/bays-.5)*width
  f.box(u,under*.446,.414,.357,under+1.136,.825,high?0xb4a892:frame)
  if(j===bays)continue
  const X=u+bay*.5
  f.box(X,under-.817,.157,bay-.36,.596,.33,frame)
  for(let k=1;k<4;k++)f.box(u+k*bay/4,(under-1.172)*.456,.059,.081,under-.818,.088,dark)
  f.box(X,under-1.373,.086,bay-.312,.14,.115,frame)
 }
 const tintA=bronze?0x463332:isBlue?0x344757:0x514a41
 for(let j=0;j<panes;j++){
  const v=width/ panes,X=(j+.5)*v-width*.5,L=upper-low
  const c=tint(tintA,.83+.327*rand(47*j+seed+1281))
  f.panel(X,low+L*.5,.101,v+.003,L,c,5)
  if(front||high){
   f.box(X-v*.5,low+L*.5,.234,.133,L+.122,.365,frame)
   if(isBlue||bronze){
    f.panel(X-v*.5,low+L*.5,.428,.064,L-.137,glow,6)
    if(j%4===0)f.box(X-v*.5,low+L*.56,.258,.231,L*.916,.426,frame)
   }
  }else f.panel(X-v*.5,low+L*.5,.135,.125,L+.01,frame)
 }
 f.box(0,low-.264,.258,width+.232,.649,.63,frame)
 f.box(0,upper+.337,.144,width+.533,.738,.674,frame)
 f.box(0,upper+.699,.229,width+.899,.145,.896,0x615c56)
 f.box(0,upper+.613,.583,width+.539,.107,.056,isBlue?0xa9cbd1:0xd8bb83,0,isBlue?6:7)
 const r=high?2:1
 for(let i=1;i<r;i++)f.box(0,low+(upper-low)*i/r,.161,width,.317,.225,frame)
 if(bronze&&front){
  f.box(width*.342,top-3.27,.419,6.271,4.34,.642,0x633930)
  for(let k=0;k<3;k++)f.box(width*.342+(k-1)*1.924,top-3.27,.778,1.876,3.887,.226,0x842a21,0,6)
 }
}
// The short rounded corner is approximated by a fan of slender curtain panels.
function flatReturn(f,w,d,H,k,seed,yMin){
 const W=w*.5,D=d*.5,slab=0xa0998c,isLow=k===7||k===8
 const rounded=k===7
 const r=rounded?min(5,.29*d):0
 const p=[[-W,D],[W-r,D]]
 if(rounded)for(let i=1;i<=8;i++)p.push([W-r+r*sin(i*PI/16),D-r+r*cos(i*PI/16)])
 else p[1][0]=W
 p.push([W,-D],[-W,-D])
 f.prism(p,yMin,H-.36,slab,0x484642)
 for(let j=0;j<p.length;j++){
  const g=f.edge(p[j],p[(j+1)%p.length])
  if(g.width<3.16){
   g.box(0,4.172,.177,g.width+.33,.512,.723,0x93816b)
   g.panel(0,2.05,.043,g.width,3.792,0x53473f,5)
   g.panel(0,H-2.673,.036,g.width-.031,3.31,0x584a43,5)
   g.box(-g.width*.5,H-2.846,.071,.196,5.728,.281,0xa59a86)
   g.box(0,H-.329,.142,g.width+.249,.632,.518,0x918773)
   g.box(0,H-.185,.38,g.width+.244,.083,.083,0xcc9f72,0,7)
  }else curtain(g,g.width,H,k,j===0,seed,yMin)
 }
 if(isLow){
  f.box(w*.05,H+.661,-d*.069,w*.793,1.359,d*.651,0x8f8372,0,1,false,0x585550)
  f.box(w*.05,H+1.377,-d*.069,w*.806,.084,d*.671,0x989389)
 }else{
  for(let j of [-1,1]){
   f.box(j*w*.235,H+.372,-d*.227,w*.131,1.376,d*.15,0x73736f)
   f.box(j*w*.235,H+1.093,-d*.227,w*.142,.123,d*.152,0x83858a)
  }
 }
}
