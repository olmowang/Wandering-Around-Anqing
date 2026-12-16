import {PI,sin,cos,tint,rand,rect,clamp,mix} from './architecture.mjs'
import {plinth,taper,oval,scroll,stroke,panelSculpt,reliefBird,hangingLion} from './ornaments.mjs'
import {stair} from '../anqing-river/dist/app/steps.js'
const stone=0xc2c3c0,chisel=0xd7d6d1,shade=0x8c8c88,slab=0x9b8981,dark=0x615d59
function pillar(f){
 plinth(f,1.07,1.77,.018,.168,0x87847e)
 taper(f,.168,.225,.986,1.71,.887,1.594,stone)
 plinth(f,.85,1.562,.225,.518,0xa4a39e)
 plinth(f,.823,1.53,.52,.935,0xaba9a3)
 plinth(f,.963,1.735,.936,1.045,0xbab9b4)
 taper(f,1.045,1.15,.853,.713,.489,.552,0xaaa9a4)
 plinth(f,.48,.546,1.043,5.975,0xc3c4c1,.041)
 taper(f,5.952,6.03,.467,.528,.438,.484,shade)
 f.pole(0,0,6.01,6.406,.229,0xadaea7,f.hi?18:10)
 f.lathe(0,0,[[6.404,.23],[6.46,.211],[6.509,.149],[6.53,.055]],stone,12,1,true)
 if(!f.med)return
 for(let j of [-1,1]){
  const g=f.at(0,0,0,j===-1?PI:0)
  if(f.hi||j===1)hangingLion(g.at(0,1.048,.183),0xb7b6af)
  for(let s of [-1,1]){
   g.box(s*.172,3.53,.277,.019,4.574,.016,0xa2a29a)
   g.box(s*.187,3.53,.277,.013,4.574,.019,chisel)
  }
  if(!f.hi)continue
  for(let k=0;k<3;k++){
   const u=g.at(0,0,0,k*PI/3)
   scroll(u,.02,6.138,.214,.096,0xd0cdc3,.019,3,k%2?1:-1)
   scroll(u,-.033,6.337,.209,.113,0xbababa,.024,.46,k%2?-1:1)
   stroke(u,[[-.124,6.041,.182],[-.067,6.052,.218],[.063,6.032,.216],[.103,6.022,.189]],shade,.012,.006)
  }
 }
}
function panelFront(g){
 g.box(0,5.005,.2,1.658,.426,.033,0x868787)
 g.box(0,5.005,.218,1.563,.362,.026,0xb8bbbd)
 g.box(0,5.465,.249,.982,.326,.044,0x999a98)
 g.box(0,5.471,.274,.837,.224,.031,0x838789)
 g.text('倒扒狮',0,5.471,.292,.813,.219,0x27282a)
 g.text('步行街',0,5.009,.234,1.292,.339,0x21242a)
 for(const s of [-1,1]){
  const k=g.at(s*1.61,3.99,0)
  const pts=[[.306,.13],[.305,-.394],[.196,-.376],[.109,-.309],[.032,-.295],[-.057,-.222],[-.18,-.251],[-.292,-.196],[-.489,-.16],[-.552,-.141],[-.603,.064]]
  panelSculpt(k,pts.map(([x,y])=>[x*s,y]),-.152,.316,0xbab8b1,shade)
  k.box(s*.141,-.157,.179,.188,.513,.058,stone)
  g.box(s*1.471,5.004,.168,.78,.648,.066,0xbebeb9)
  if(!g.hi)continue
  reliefBird(g,s,chisel)
  for(let j=0;j<2;j++){
   const y=j?5.472:4.411
   const p=(x,Y)=>[s*x,y+Y,.248]
   for(let d of [-1,1]){
    stroke(g,[p(1.408,.21*d),p(1.49,.103*d),p(1.789,.103*d),p(1.865,.17*d)],chisel,.018,.02)
    stroke(g,[p(2.323,.13*d),p(2.39,.069*d),p(2.62,.069*d),p(2.62,.005*d),p(2.54,.005*d)],chisel,.022,.027)
   }
  }
  for(const t of [-1,1])scroll(g,s*.975+.061*t,5.491,.238,.093,chisel,.022,.28+t*.71,t,1.14,11,.7)
  scroll(k,s*.141,-.135,.218,.089,chisel,.021,PI/2,s,1.23,13,1.25)
  scroll(k,-s*.114,-.109,.184,.11,chisel,.023,-.67,-s,1.24,12,.67)
  stroke(k,[[-s*.542,-.042,.172],[-s*.375,-.106,.174],[0,-.177,.178],[s*.073,-.143,.185]],chisel,.013,.026)
 }
 if(g.hi)for(let i=-1;i<=1;i++){
  for(let s of [-1,1]){
   let x=.867*i
   const flip=i*s<0?1:0
   scroll(g,x+s*.217,4.46,.253,.136,flip?0xbebfb8:chisel,.034,.546,-s,1.235,15,.869)
   scroll(g,x+s*.067,4.503,.258,.075,chisel,.024,-1.04,s,1.106,10,.94)
   stroke(g,[[x,4.375,.26],[x+s*.116,4.311,.254],[x+s*.237,4.355,.251],[x+s*.284,4.338,.253],[x+s*.293,4.287,.259]],chisel,.023,.016)
  }
 }
}
export function portal(f){
 f.set(15,63)
 for(let s of [-1,1])pillar(f.at(s*2.098,0,0))
 f.box(0,4.425,0,5.367,.534,.453,stone)
 f.box(0,4.107,0,3.821,.114,.382,0xb1b1aa)
 f.box(0,5.471,0,5.65,.421,.458,0xc8c8c7)
 f.box(0,4.98,0,3.945,.671,.335,stone)
 if(f.med){
  f.box(0,4.729,0,3.843,.043,.417,0xbebeb6)
  f.box(0,5.259,0,5.548,.064,.502,0x999993)
  f.box(0,5.697,0,5.673,.032,.487,chisel)
  panelFront(f)
  f.at(0,0,0,PI).box(0,4.976,.201,2.997,.442,.05,0xc2c2b9)
 }
}
function flight(f,w,depth,count,wheel=false){
 let len=depth/count,r=stair.rise/count
 for(let j=0;j<count;j++){
  let top=-stair.rise+(j+1)*r
  let z=-(j+.5)*len
  f.block(0,z,w,len+.001,-1.764,top,0x847c77,0xaaa09b,0,1)
  if(f.med)f.box(0,top-.024,z+len/2,w,.048,.05,tint(0xb8a9a1,1.025))
  if(f.hi){
   for(let i=1;i<w/1.49;i++)f.box(i*1.49-w/2,top-.01,z,.016,.024,len,dark)
  }
 }
 if(wheel)for(let s of [-1,1]){
  const X=s*1.04,y=t=>mix(-stair.rise+r+.03,.039,t)
  f.bar([X,y(0)-.061,.042],[X,y(1)-.061,-depth],.712,.147,0xad9a8d)
  if(f.hi)for(let k=0;k<56;k++){
   let t=(k+.23)/56
   f.box(X,y(t)+.013,.042-t*(depth+.042),.706,.011,.019,k%7?0x91857a:0x635950)
  }
 }
}
export function landing(f){
 f.set(15,18)
 const {foot,end,side,join,rise,band}=stair
 const span=join-end,centre=-(end+join)*.5,outer=7.91
 f.block(0,centre,band*2,span+.013,-1.757,-.015,0x8b7b72,0x766861,0,1)
 f.block(0,-(join+35.81)*.5,15.635,35.81-join+.034,-.547,-.012,shade,0x968981,0,9)
 flight(f.at(0,0,-foot),6.786,end-foot,8,true)
 for(let s of [-1,1]){
  const u=s*(band+(outer-band)*.5),w=outer-band
  flight(f.at(u,0,-side),w-.091,join-side,8)
  f.block(u,-(side+9.61)*.5,w,side-9.61,-1.99,-rise,shade,0x908780,0,9)
  f.at(3.574*s,0,0).profile([[-1.63,-foot],[-rise+.236,-foot],[-.012,-end],[-1.645,-end]],-.236,.236,0x988982)
  f.bar([s*3.594,-rise+.265,-foot],[s*3.594,.092,-end],.496,.126,0xb4a197)
  f.block(3.633*s,centre,.452,span+.047,-1.65,.107,0x957e70,0xb6a193)
  f.box(2.83*s,.063,centre,1.157,.135,span-.06,0x806d60)
  f.box(s*1.885,.054,centre,.213,.148,span+.02,0x9e8979)
  f.box(3.596*s,.604,-17.12,.29,.174,9.52,0xb0988c)
  f.box(3.607*s,.189,-17.19,.259,.129,9.38,0x977e70)
  for(let j=0;j<5;j++)f.box(3.591*s,.397,-12.61-j*2.264,.254,.55,.287,0xb0988a)
  if(f.med){
   for(let j=0;j<=6;j++){
    let z=-end-j*span/6
    f.box(3.637*s,.112,z,.405,.013,.017,0x534941)
   }
   let t=f.at(s*4.056,0,0)
   t.bar([0,-rise+.63,-side],[0,.631,-join],.127,.136,0xb09884)
   for(let j=0;j<=5;j++)t.box(0,-rise*(1-j/5)+.223,-side-(join-side)*j/5,.16,.814,.186,0xad9686)
  }
 }
 const n=f.hi?18:5,k=span/n
 for(let j=0;j<n;j++){
  const z=-end-(j+.5)*k,mod=j%6
  const joints=!f.hi?[1.83]:mod===1?[.189,1.83]:mod===3?[-.04,1.83]:mod===4?[-.486,.93,1.83]:[-1.137,1.104,1.83]
  let last=-1.83
  for(let x of joints){f.box((last+x)/2,-.016,z,x-last-.011,.036,k-.011,tint(0x7b8188,.868+.109*sin(23*x+j)));last=x}
 }
 if(!f.med)return
 // Low potted shrubs inside the struts, kept off the walking axis.
 for(let s of [-1,1]){
  for(let j of [0,1]){
   const x=s*(1.844+.234*j),z=-25.62-j*1.28
   f.pole(x,z,-.064,.491,.298,0x775540,11,1,.404)
   f.pole(x,z,.471,.564,.424,0x946950,11)
   f.pole(x,z,.567,.569,.39,0x392d23,9)
   f.tree(x,z,.515,1.429+.291*(s<0?j:1-j),2,1.132,.825)
  }
  const g=f.at(s*5.238,-rise,-16.492)
  for(let i=0;i<5;i++){
   g.box(0,.007,-1.126+i*1.058,1.746,.014,.043,0xebe6dc)
  }
  g.box(.884*s,.007,.995,.041,.013,4.291,0xebe6dc)
 }
 // Two planters sit beside the lip of the upper step.
 for(let s of [-1,1]){
  let x=s*1.223,z=-12.735
  f.lathe(x,z,[[0,.268],[.123,.314],[.46,.297],[.496,.288],[.506,.26]],0x686b69,12,1,true)
  f.pole(x,z,.502,.506,.251,0x352e24,14)
  for(let j=0;j<(f.hi?8:1);j++){
   let a=2*PI*j/7,u=j?.182:0
   oval(f,x+u*sin(a),.614+cos(a*2)*.023,z+u*cos(a),j?.121:.177,j?.114:.151,j?.132:.213,tint(0x485837,.914+.133*sin(a)),7)
  }
  if(f.hi)for(let i=0;i<238;i++){
   const a=i*2.3999632+s*.825,t=(i+.5)/238,b=t*1.84-.847,c=cos(a),v=sin(a)
   const r=Math.sqrt(1-b*b)*(.269+.05*rand(i+222)),h=.651+b*.19,X=x+r*c,Z=z+r*v
   let w=.019+rand(i+755)*.027
   const p=[X+w*c,h+.061,Z+w*v],l=[X-w*v,h,Z+w*c],q=[X+w*v,h+.009,Z-w*c],m=[X-.054*c,h-.037,Z-.054*v]
   const tone=tint((i%3===0?0x5d703a:0x485a2c),(.844+.619*rand(i*102))*(.78+.48*t))
   f.face([p,l,m],tone)
   f.face([p,m,q],tint(tone,.862))
  }
 }
}
