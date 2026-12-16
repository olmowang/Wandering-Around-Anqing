import {H,PI,abs,min,max,round,cos,sin,rand,tint,jamb,plinth,ink,granite,silver,iron,sides,faces,ordinary,windows,fascia,coping,vent,pent,rails,sash,ac,shops} from './street-walls.mjs'
const old=[0xbaaea1,0xc2bbaf,0xccc1a9,0xaea598,0xb0ada5,0xc4c2b7,0xcfc9b9,0xb7b4a7]
const shades=[0x604134,0xa7862d,0x8d3028,0x654e45,0x46483e,0x515146,0x943b41,0x396058,0x7e3736,0x813447,0x305870,0x777776]
const lit=[0x4e6064,0x5b6d72,0x4b5e63,0x6c7d80,0x4b5653]
export function storeline({f,base,h,w,d,opts,lv,seed}){
 const p=opts.scheme,colour=old[p%old.length],low=lv===1,ledge=low?h-.354:3.732
 const roof=h-.241,cap=[0x747876,0x677a8c,0x836d5d,0x735143,0x617386][p%5],num=round(w/(4.05+.722*rand(p))),width=w/num
 const [front,b,rear,e]=faces(f,w,d)
 f.block(0,0,w,d,base,roof,colour,cap)
 for(let j=0;j<num;j++){
  const x=(j+.5-num*.5)*width,q=front.at(x,0,0),r=seed+j*17
  const h0=ledge-.14+rand(r)*.215
  const fas=shades[(p*7+j)%shades.length]
  shops(q,-width/2,width/2,1,h0,[fas],r%107,colour,.091)
  if(rand(r+1)<.233){
   for(let i=0;i<14;i++)q.box(.02,.223+i*.174,.294,width-.31,.141,.059,0x8c8c84)
  }
  if(rand(r+26)>.55){
   const sign=[['面馆','茶','小吃','理发'],['肉圆','早点','面点','洗衣'],['鲜果','烧饼','药房','馄饨']][Math.floor(rand(r+66)*3)]
   q.text(sign[j%4],0,h0-.616,.557,min(2.357,width*.68),.596,0xf1daaa,0,{edge:true,modern:j%2===0,neon:rand(r+1)>.289})
  }
  if(!low){
   const l=roof-ledge
   const tint0=rand(r+901)>.3?colour:0xb1aca2
   q.panel(0,ledge+l*.5,.033,width,l-.036,tint0,10)
   const wid=width*(.52+rand(r+2)*.181)
   sash(q,-.105,ledge+l*.507,.068,wid,l*.583,4,tint(colour,.856),lit[(j+p)%lit.length],{flat:j%2===1})
   if(j%4===1||rand(r+643)>.85)ac(q,width*.399,ledge+.756,.09)
   if(rand(r+14)>.535){
    const m=max(4,round(wid/.256))
    q.panel(-.105,ledge+.923,.347,wid+.24,.059,iron)
    for(let i=0;i<=m;i++)q.panel(-.105+wid*(i/m-.5),ledge+l*.514,.337,.041,l*.645,0x929592)
   }
  }
  if(rand(r+6)>.536){
   const cover=p%3===1?0x526e65:0x98513e
   const a=2.64,o=width/2-.083
   q.face([[-o,a,.26],[-o,a-.277,1.362],[o,a-.277,1.362],[o,a,.26]],cover)
   q.box(0,a-.317,1.35,2*o,.114,.051,tint(cover,.871))
  }
  q.block(width*.481,.07,.079,.157,.06,h-.034,0xa39e88)
 }
 for(const q of [b,e,rear]){
  if(q===rear)ordinary(q,0,.313,roof-.15,.026,w-.28,num,lv,colour)
  else{
   q.box(-.169,.607,.044,d-.322,1.424,.156,tint(colour,.61))
   q.panel(-d*.253,h*.613,.023,d*.373,1.199,lit[p%5],5)
  }
 }
 front.box(0,ledge+.079,.22,w+.155,.156,.913,tint(colour,.76))
 f.box(0,roof+.057,.152,w+.331,.147,d+.674,cap)
 if(p%3!==1){
  coping(f,w,d,roof+.122,.334,colour)
  if(w>18)vent(f,w*.314,.27,2.626,1.236,roof+.131,.939,0xb2ada8)
 }else{
  // Low sheet cap, tied to a slightly offset ridge.
  const slope=f.at(0,roof+.12,0)
  for(let k of sides){
   const W=w*.5+.13,D=k*d*.514
   const face=[[-W,.65,-.48],[-W,0,D],[W,0,D],[W,.65,-.48]]
   slope.face(k===1?face:face.reverse(),cap)
   slope.face([[W*k,.65,-.48],[W*k,0,-d*.514],[W*k,0,d*.514]],colour)
  }
  slope.box(0,.621,-.48,w+.27,.176,.201,tint(cap,1.096))
 }
}
export function rowhomes({f,w,d,h,lv,base,seed,opts}){
 const {west,scheme}=opts,c=old[scheme%8],roof=h-.517,glow=tint(c,1.122)
 const p=(roof-.324)/lv,N=round(w/3.776),width=(w-.528)/N
 const [front,b,back,e]=faces(f,w,d)
 f.block(0,0,w,d,base,roof,c,tint(c,.725))
 ordinary(back,0,.282,roof-.21,.021,w-.445,N,lv,tint(c,.871),0)
 for(let j=0;j<N;j++){
  const u=(j+.5-N*.5)*width,project=(j+(scheme%2))%4===1||j===N-1
  const z=project?.988:.003
  const q=front.at(u,0,z)
  if(project){
   q.block(0,-z*.5,width-.183,z,base,roof+.115,tint(c,.928))
   q.box(0,roof+.149,-z*.5,width+.182,.154,z+.376,glow)
  }
  for(let i=0;i<lv;i++){
   const a=j*154+i+seed,Y=.294+i*p,windowW=project?width-.649:width*.626
   if(!project&&rand(a)>.37)ac(q,width*.37,Y+.457,.031)
   sash(q,0,Y+p*.531,.027,windowW,p*(project?.595:.527),project?5:3,rand(a+42)>.27?glow:iron,lit[Math.floor(4.999*rand(a+45))],{flat:true,sill:.169})
   if(project){
    q.box(0,Y-.024,.067,width-.044,.151,.321,glow)
    if(rand(a+23)>.37)rails(q,0,.253,Y+.561,width-.312,.411,.342,0x837e74)
   }
  }
 }
 for(let s of sides){
  const q=s===1?e:b,middle=s===(west?1:-1)
  if(!middle){ordinary(q,0,.076,roof-.26,.022,d-.33,3,lv,c,0);continue}
  q.box(0,1.011,.139,d,2.264,.311,tint(c,.774))
  for(let j=1;j<lv;j++){
   const y=.313+j*p
   for(let k of sides){
    const X=k*d*.237
    sash(q,X,y+p*.536,.041,min(2.533,d*.212),p*.56,3,glow,lit[(j+scheme)%5],{flat:true})
    if((k+j+scheme)%3===0)ac(q,X+1.102,y+.548,.158)
   }
   q.box(0,y+.112,.043,d+.131,.217,.235,tint(c,.891))
  }
  const t=.132*d
  q.box(0,roof*.5,.34,t,roof,.853,tint(c,.936))
  ordinary(q,0,1.472,roof-.779,.78,t*.659,1,lv,0x847e6e,1)
 }
 f.box(0,roof-.092,0,w+.888,.287,d+.921,glow)
 coping(f,w+.172,d+.234,roof,.51,c)
 pent(f,-w*.251,-d*.17,4.163,3.812,roof,2.347,tint(c,.886))
 if(scheme%3===1)f.pole(w*.317,-d*.19,roof,roof+1.799,1.02,0xb3afa0,12)
 else vent(f,w*.315,d*.26,3.946,1.51,roof,.844)
}
