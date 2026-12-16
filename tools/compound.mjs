// Whitewashed courtyard houses. Wall base and eave are encoded separately so
// moisture, lime and plaster wear follow each building's own floor, even on a grade.
import {sin,cos,PI,TAU,tint,mix,rand,clamp,lattice,rect} from './architecture.mjs'
import {plinth,scroll,oval,panelSculpt,stroke} from './ornaments.mjs'
import {roof} from './traditional.mjs'
const charcoal=0x43322b,plaster=0xe8e2d3,ash=0x786f63,tile=0x4f5354
export function lime(f,base=0){f.set(11,Math.round((f.y+base)*4));return f}
export function boxLamp(f,x,y,z,s=1){
 const a=f.at(x,y,z,PI/4),red=0x772529,wood=0x44272a
 a.pole(0,0,-.213*s,.212*s,.204*s,0xd8c495,6,6)
 for(const sg of [-1,1]){
  a.pole(0,0,(sg*.22-.043)*s,(sg*.22+.043)*s,.249*s,wood,6)
  if(f.hi)a.pole(0,0,(sg*.173-.014)*s,(sg*.173+.014)*s,.213*s,red,6)
 }
 for(let i=0;i<6;i++){
  let b=a.at(0,0,0,i*PI/3)
  b.box(0,0,.203*s,.039*s,.797*s,.034*s,wood)
  if(f.hi){
   b.box(0,.264*s,.264*s,.043*s,.067*s,.186*s,wood)
   b.box(0,-.271*s,.225*s,.06*s,.086*s,.084*s,red)
   b.box(0,.111*s,.348*s,.024*s,.313*s,.022*s,red)
   b.pole(0,.348*s,-.167*s,-.039*s,.028*s,0x982424,5,6,.018*s)
   for(let k of [-1,1])b.bar([0,k*.176*s,.215*s],[k*.095*s,k*.102*s,.161*s],.018*s,.018*s,wood)
  }
 }
 a.pole(0,0,.214*s,.493*s,.019*s,wood,6)
 a.pole(0,0,-.535*s,-.216*s,.011*s,wood,5)
 a.pole(0,0,-.821*s,-.478*s,.026*s,0x902125,6,6,.018*s)
}
export function stoneDrum(f,c=0xb3a797,scale=1,side=1){
 const k=scale,wood=0x776c5f,m=tint(c,.912)
 const body=(w,d,h,y,col)=>f.box(0,k*y,0,k*w,k*h,k*d,col)
 body(.412,.941,.157,.083,m)
 body(.364,.914,.079,.184,tint(c,1.09))
 body(.326,.836,.369,.385,c)
 body(.36,.874,.089,.612,m)
 body(.303,.902,.098,.692,c)
 f.box(0,k*.73,-.645*k,.293*k,1.047*k,.687*k,c)
 const cyl=(r,b,a,col)=>f.beam([k*b,k*1.008,.03*k],[k*a,k*1.008,.03*k],k*r,col,f.hi?40:16,1,k*r,true)
 cyl(.453,-.156,.156,tint(c,1.044))
 if(!f.hi)return
 for(const sg of [-1,1]){
  cyl(.418,sg*.15,sg*.171,c)
  cyl(.378,sg*.169,sg*.174,tint(c,1.043))
  const g=f.at(k*sg*.164,k*1.008,.03*k,-sg*PI/2)
  for(let j=0;j<16;j++)g.box(k*.404*sin(j*TAU/16),k*.404*cos(j*TAU/16),.01*k,.021*k,.022*k,.014*k,m)
 }
 const a=f.at(0,1.052*k,.466*k)
 a.box(0,-.68*k,-.04*k,.244*k,.232*k,.026*k,m)
 a.box(0,-.693*k,-.021*k,.205*k,.206*k,.026*k,c)
 a.box(0,0,.008*k,.109*k,.112*k,.084*k,tint(c,.92))
 for(let sg of [-1,1]){
  a.beam([sg*.089*k,.147*k,-.018*k],[0,.042*k,.067*k],.027*k,c,4)
  a.beam([sg*.084*k,-.044*k,.016*k],[0,-.131*k,.026*k],.021*k,c,4)
 }
}
export function bamboo(f,start,end,z,y,seed,count,out=0){
 if(!f.med)return
 // tapered green culms, twig pairs and pointed, folded leaves
 const rng=()=>rand(++seed*1987+1536)
 for(let j=0;j<count;j++){
  const x=mix(start,end,(j+.31+.433*rng())/count),tall=1.997+1.45*rng(),a=(rng()-.5)*.689,dx=sin(a)*tall
  const shade=rng(),col=shade<.38?0x566431:shade<.81?0x70803c:0x3c552b
  const P=t=>[x+dx*t*(.64+.36*t),y+tall*t,z+.143*sin(3.5*t+j*3.39)+.187*rng()]
  let from=P(0)
  const nb=f.hi?4:2
  for(let l=0;l<nb;l++){
   let t=(l+1)/nb,mid=P(t)
   if(f.hi||l===0)f.beam(from,mid,.0176-.0098*l/nb,0x7b813f,3,1,.012)
   let step=l%2?-1:1,pt=mid
   for(let b=0;b<(f.hi?2:1);b++){
    let k=b?-step:step,r=.04+.4*rng()
    const stem=[mid[0]+k*r,mid[1]+.244+rng()*.217,mid[2]+.18*(rng()-.22)]
    if(f.hi)f.bar(mid,stem,.011,.012,0x57532a)
    for(let i=0;i<(f.hi?9:5);i++){
     const d=(i+.31)/(f.hi?9:5),v=i%2?-1:1
     let u=mix(mid[0],stem[0],d),h=mix(mid[1],stem[1],d),w=mix(mid[2],stem[2],d)
     const s=.065+.149*rng(),angle=(rng()-.45)*1.93
     const T=f.hi?.014+rng()*.012:.036
     const A=[u,h,w],B=[u+s*.375*v,h+.049+T+s*.42*angle,w+.023],C=[u+s*v,h+s*angle,w+.128*rng()],D=[u+s*.422*v,h+.043-T+s*angle*.412,w-.011]
     f.face([A,B,C,D],tint(col,.729+rng()*.638))
    }
   }
   from=mid
  }
 }
}
export function insetGate(f,width,top,w,h,z,t,c,stone=0x847967,v=0,clip=.104){
 // A clipped-corner reveal, hollow all the way through.
 const a=w/2,b=width/2
 lime(f);for(let s of [-1,1])f.block((a+b)*s*.5,z-t*.5,b-a,t,v-.22,top,c)
 f.box(0,(h+top)*.5,z-t*.5,w+.012,top-h,t,c)
 f.set(7,4)
 for(let s of [-1,1]){
  f.block(s*(a+.171),z+.014,.344,.056,v-.037,h+.366,stone,stone,0,10)
  for(let i=0;i<3;i++){
   let d=clip*(1.-i/3)
   f.box((a-d*.5)*s,h-(i+.5)*.083,z-t*.5,d+.016,.091,t+.081,stone,0,10)
  }
  f.box(s*(a+.02),(v+h)*.5,z-t-.047,.168,h-v,.274,0x382923)
 }
 f.block(0,z+.014,2*a+.023,.056,h,h+.366,stone,stone,0,10)
 f.box(0,h-.036,z-t-.073,w-.018,.178,.223,0x3d2923)
 f.set()
}
export function tiledWall(f,w,h,colour=plaster,rim=tile){
 lime(f)
 f.block(0,0,w,.34,-.86,h,colour)
 f.set()
 f.box(0,h-.013,0,w+.044,.133,.436,0x968e80)
 f.box(0,h+.099,0,w+.041,.075,.513,tint(colour,.963))
 for(let s of [-1,1]){
  f.face([[-w*.5,h+.166,.342*s],[w*.5,h+.166,.342*s],[w*.5,h+.276,0],[-w*.5,h+.276,0]],rim,3,[[0,0],[w,0],[w,.357],[0,.357]])
  f.box(0,h+.134,.316*s,w+.011,.072,.069,rim)
 }
 f.box(0,h+.263,0,w+.146,.115,.113,rim)
}
export function timberWing(f,width,depth,height,floors=1,opts={}){
 const {body=plaster,wood=charcoal,shutters=0x312721,tiles=tile,base=.251,bays=3,rise=1.912,open=false,posts=true,relief=false}=opts
 lime(f)
 if(open&&floors>1&&f.med){
  // A genuinely recessed central timber hall, with the back doors in half light.
  const d=width/bays-.531,u=(width-d)/2
  for(let s of [-1,1])f.block(s*(d+u)*.5,-.344,u,depth-.682,-.78,height-.083,body)
  f.block(0,-.344,d,depth-.682,(height-base-.24)/floors+base-.232,height-.083,wood)
  const p=f.at(0,base,-depth*.5+.162)
  f.set()
  p.box(0,1.503,-.151,d-.016,3.93,.239,0x33251e)
  lattice(p,0,1.479,.047,d-.06,2.948,wood,0x1a2123,4)
  p.box(0,.043,depth*.5,d,.136,depth-.753,0x665446)
  for(let a of [-1,1]){
   const wing=p.at((d/2-.044)*a,1.624,depth*.5,a*PI*.5)
   wing.box(0,0,0,depth-.913,3.162,.143,0x554134)
   for(let u of [-2.8,-1.2,.4,2.0])lattice(wing,u,.12,.081,1.522,2.696,0x4c2d1f,0x31221b,2,false)
  }
 }else f.block(0,-.344,width,depth-.682,-.78,height-.083,body)
 f.set();let g=f.at(0,0,depth*.5)
 f.block(0,0,width+.073,depth+.133,-.77,base,ash,0xb8ab98,0,9)
 const usable=width-.428,bay=usable/bays,h=(height-base-.24)/floors
 for(let k=0;k<floors;k++){
  const bottom=base+h*k,y=bottom+h*.52
  for(let j=0;j<bays;j++){
   const x=(j+.5-bays/2)*bay,isDoor=k===0&&j===Math.floor(bays/2)
   const b=bay-.32,W=b*(isDoor?.989:.772)
   const H=isDoor?h-.384:h*(k>0?.561:.691)
   let u=g.at(x,bottom+(isDoor?.003:k>0?h*.33:.72)+H*.5,-.676)
   if(isDoor&&open){
    if(floors===1||!f.med)u.panel(0,0,.019,b-.011,H,0x191817)
    for(let s of [-1,1]){
     let a=u.at((W/2-.227)*s,0,.119,s*PI*.305)
     lattice(a,0,0,0,W*.214,H,0x62412d,0x392827,2)
    }
   }else if(f.med)lattice(u,0,0,0,W,H,wood,shutters,W>2.5?4:3)
   else u.panel(0,0,0,W,H,wood)
   if(k>0){
    g.box(x,bottom+.467,-.651,bay-.041,.927,.118,wood)
    if(f.hi)for(let m=0;m<9;m++)g.box(x+(m-4)*bay*.098,bottom+.456,-.581,.034,.849,.049,tint(wood,1.246))
   }
  }
  g.box(0,bottom+h-.17,-.37,width-.25,.294,.698,wood)
  g.box(0,bottom+h-.116,.01,width-.25,.182,.131,tint(wood,1.12))
 }
 if(posts)for(let i=0;i<=bays;i++){
  let x=(i-bays/2)*bay
  g.pole(x,-.123,base,height+.02,.138,wood,8)
  if(f.med)g.pole(x,-.123,base,base+.279,.194,0xb3ada1,8)
 }
 f.set()
 if(!opts.omitRoof)roof(f.at(0,height,0),width+.307,depth+1.3,rise,{ornament:.376,rib:f.hi?.221:0,turn:.136,tile:tiles,edge:tint(tiles,1.17),under:wood,crest:.134,end:body})
}
