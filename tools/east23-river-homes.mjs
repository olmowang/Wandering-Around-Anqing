// Jianghua. The two ends facing the lane have short lifted roofs and a
// central fin, while the stepped galleries farther along the row are broader.
import {max,min,round,PI,sin,cos,tint,rand} from './architecture.mjs'
import {ordinary} from './street-walls.mjs'
import {facesInClear} from './frontage-space.mjs'
import {shops,glazing} from './east23-fronts.mjs'
const offwhite=0xc6c4bb,rose=0xb08373,concrete=0xa19a8e,iron=0x505559,silver=0x9b9e99
function strip(q,left,right){
 const f=q.at((left+right)*.5,0,0)
 f.width=right-left
 return f
}
function cage(f,x,y,z,w,h,seed){
 const q=f.at(x,y,z),left=-w*.5,right=w*.5
 const n=max(5,round(w/.204)),deep=.196+.088*rand(seed)
 const hue=seed%11===0?0x828587:seed%3?0x9a9a93:0x747779
 // Three depth planes make the return at the jamb legible from the lane.
 for(let k=0;k<=n;k++)q.panel((k/n-.5)*w,0,deep,k===0||k===n?.043:.025,h,hue)
 for(let j=0;j<=4;j++){
  const Y=h*(j/4-.5)
  q.panel(0,Y,deep+.008,w,j%2?.024:.041,hue)
  if(j%2===0)for(const u of [left,right])q.box(u,Y,deep*.5,.031,.037,deep,hue)
 }
 if(seed%4===1){
  q.box(0,-h*.5-.029,deep*.53,w+.082,.064,deep+.067,iron)
  q.box(0,h*.5+.031,deep*.51,w+.073,.069,deep+.045,0x747a78)
 }
 if(seed%6===0){
  // A few cloth panels hang inside the screen, behind the outer bars.
  const c=[0xa27775,0x8a999d,0x727c89,0xbab1a0][seed%5%4]
  q.panel(w*.153,-.125,deep-.045,w*.388,h*.62,c)
 }
}
function ac(q,x,y,z,seed){
 const c=seed%3===0?0xb4b4ab:0xc9c6ba
 q.box(x,y,z+.234,.953,.624,.463,c)
 q.box(x,y-.351,z+.238,1.057,.084,.506,iron)
 const fan=Array.from({length:8},(_,i)=>[x-.115+.236*cos(PI*i/4),y+.236*sin(PI*i/4),z+.481])
 q.face(fan,0x555955)
 for(let k=-1;k<=1;k++)q.panel(x-.115,y+k*.107,z+.497,.36,.022,silver)
 q.panel(x+.296,y,z+.481,.11,.413,0x9a9c96)
}
function screen(q,x,y,z,w,h,seed,bars){
 const glass=tint(0x556269,.731+.424*rand(seed))
 q.panel(x,y,z,w+.111,h+.093,0x454749)
 glazing(q,x,y,z+.025,w,h,max(2,round(w/.946)),glass,seed%3?0xa8a8a0:0x787b79)
 if(bars)cage(q,x,y,z+.054,w+.083,h+.128,seed)
}
function parapet(q,w,elev,raised,seed){
 // The centre lies below either end of the little canopy. Neighbouring
 // paired roofs end on different planes rather than sharing one flat cap.
 const n=6,edge=i=>w*(i/n-.5)
 const y=i=>elev+.146+(raised?.713:.173)*(i/n*2-1)**2
 const roof=seed%3?0x716961:0x686765
 for(let j=0;j<n;j++){
  const a=edge(j),b=edge(j+1),l=y(j),r=y(j+1)
  q.face([[a,l,-1.281],[a,l,1.879],[b,r,1.879],[b,r,-1.281]],roof)
  q.face([[a,l-.148,1.879],[b,r-.148,1.879],[b,r,1.879],[a,l,1.879]],0x777775)
  q.face([[a,l-.148,-1.281],[b,r-.148,-1.281],[b,r-.148,1.879],[a,l-.148,1.879]],0x89887f)
 }
 if(raised){
  q.box(0,elev-.853,.334,.383,5.634,3.127,offwhite)
  q.box(0,elev+1.992,.314,.439,.126,3.213,0x8d8983)
  for(let s of [-1,1])q.box(w*.414*s,elev-1.061,.938,.184,2.393,.243,offwhite)
 }else if(seed%3===0){
  q.box(0,elev+.324,-1.524,w*.696,.065,.063,iron)
  for(let k=-3;k<=3;k++)q.box(w*.116*k,elev+.084,-1.524,.036,.59,.046,iron)
 }
}
function balcony(q,w,low,step,n,v,fin,phase){
 const tone=phase===0?0xbdbdb7:phase===1?0xb2b2ab:0xc8c7bf
 const spine=min(1.733,w*.152),a=w*.5-spine,gap=.114,cap=low+n*step
 // Narrow window columns flank the deeper two-part bay. Variations in
 // slab height represent the photographed offset between adjacent units.
 const shift=phase===2?.214:phase===1?-.121:0
 for(const side of [-1,1]){
  const x=side*(w*.5-spine*.5)
  q.box(x,(cap+low)*.5,.117,spine-.049,cap-low,.31,phase?rose:0x9d7e70)
  for(let j=0;j<n;j++){
   const t=v+j*293+(side+1)*73,y=low+(j+.543)*step
   screen(q,x,y,.291,spine*.741,step*.649,t,t%4!==0)
   if(t%5===1)q.box(x,y+.373*step,.39,spine-.057,.061,.551,0x5c655f)
  }
  if(side===1){
   q.box(w*.5-.046,(cap+low)*.5,.142,.094,cap-low,.116,0x77726c)
   for(let k=1;k<n;k++)q.box(w*.5-.049,low+step*k,.187,.144,.082,.143,0xb4ada2)
  }
 }
 for(let j=0;j<n;j++){
  const t=v+j*437,y=low+j*step+shift
  const z0=phase===1?.794:phase===2?.495:.639
  const depth=z0+((j+phase)%4===2?.231:0)
  const p=j===n-1?offwhite:tint(tone,.917+.103*rand(t))
  const cut=(fin&&j===n-1)||(!fin&&phase===2&&j===n-2)
  const floor=j===0?low:y
  const top=j===n-1?cap:y+step
  q.box(0,floor+.082,depth*.56,2*a+.256,.149,depth*1.12+.202,0x77736c)
  const open=(t%9===1||cut)
  for(const side of [-1,1]){
   const s=t+67*(side+1),x=side*(a*.496+gap*.5)
   const dz=depth+(side===1?(j%3===1?.218:.044):j%4===0?.144:0),width=a-gap
   const lowBand=y+step*(open?.285:.317)
   q.block(x,dz*.483,width+.06,dz*.972,floor+.118,lowBand,p)
   q.panel(x,lowBand-.036,dz+.054,width+.102,.111,0x817e75)
   if(open){
    q.panel(x,(lowBand+top)*.5,.038,width,top-lowBand,0x414544)
    screen(q,x,(lowBand+top)*.5,.08,width*.874,(top-lowBand)*.861,s,false)
    q.box(x,lowBand+.17,dz+.014,width,.073,.076,iron)
    for(let k=-3;k<=3;k++)q.panel(x+width*.149*k,lowBand+.044,dz+.014,.039,.321,iron)
   }else{
    q.box(x,(top+lowBand)*.5,dz*.466,width+.042,top-lowBand,dz*.935,0x8e8d85)
    screen(q,x,lowBand+(top-lowBand)*.477,dz+.022,width-.13,(top-lowBand)*.832,s,s%5!==2)
   }
   if((s%4===2&&!open)||j===n-1){
    const c=s%6===0?0x57766e:0x716c65
    q.box(x,top-.062,dz+.069,width+.117,.108,.588,c)
   }
   if((s%4===0||fin&&s%5===2)&&!cut){
    const u=x+width*(side*.204)
    ac(q,u,y+.512,dz+.037,s)
    if(s%3!==1){
     q.box(u+.432,y+.54,dz+.537,.78,.042,.052,0x77746b)
     q.box(u+.79,y+.282,dz+.537,.056,.534,.054,0xa69f92)
    }
   }
  }
  if(j!==n-1&&!open)q.box(0,(top+(y+.317*step))*.5,depth*.53,.104,step*.66,depth+.074,0xb1aba0)
 }
 parapet(q,w-.163,cap,fin,v)
}
function oldShop(q,kind,seed,top){
 // Long signs at Jianghua correspond to clusters of doors rather than a
 // row of identical shop boxes. A few closed bays face the west lane.
 const west=kind==='riverWest',east=kind==='riverEast',w=q.width
 const plan=west?[
  [.121,'earth','海鲜 餐饮'],[.132,'charcoal','烟酒 茶叶'],[.212,'red','汽修 汽车维修'],
  [.193,'earth','五金 建材 商行'],[.204,'green','食品 商行 日用'],[.138,'charcoal','烟酒 餐饮']
 ]:east?[[.184,'red','餐馆 生鲜'],[.245,'earth','水产 百货'],[.279,'navy','电器 五金'],[.292,'earth','烟酒 商行 维修']]:
 [[.394,'earth','餐馆 茶庄'],[.606,'navy','五金 油漆 化工']]
 let u=-w*.5
 for(const [fraction,fascia,words] of plan){
  const end=u+w*fraction,a=strip(q,u,end)
  if(a.width>1.71)shops(a,false,top,{fascia,labels:words.split(' ')},seed+round(u+w),fascia,5.849)
  if(east&&u===-w*.5){
   // The first two markets at the gate share a long red fascia.
   a.box(0,top-.648,.389,a.width-.071,1.284,.266,0x863228)
   a.text('野生鱼馆',0,top-.618,.574,6.253,.841,0xd4b062,0,{modern:true,edge:true})
   for(const side of [-1,1])a.box(side*(a.width*.5-.333),1.637,.287,.527,3.053,.637,0x87342b)
  }
  if(west&&end>w*.498){
   // A broad pale roller shutter sits alongside the lane.
   const u=-a.width*.134
   a.box(u,top-.588,.393,a.width*.581,1.167,.308,0xaaa9a0)
   for(let i=0;i<11;i++)a.panel(u,top-.104*i-.051,.572,a.width*.579,.029,0x737678)
  }
  if(west&&u>-w*.26&&u<-w*.23){
   a.box(0,top-.499,.402,a.width-.087,1.069,.223,0xc48836)
   a.text('汽车维修',0,top-.492,.546,min(7.566,a.width*.584),.753,0x833922,0,{modern:true,edge:true})
  }
  u=end
 }
}
function alleyWall(q,base,cap,lv,wall,seed,retail=false){
 const w=q.width,top=retail?3.753:base
 if(retail)shops(q,false,top,{fascia:'earth',labels:['小吃','日用','维修','便民店']},seed,'earth',5.161)
 const n=max(1,round(w/3.888)),dy=(cap-top)/(lv-(retail?1:0))
 ordinary(q,0,top+.121,cap-.127,.042,w-.12,n,lv-(retail?1:0),wall)
 for(let i=1;i<lv-(retail?1:0);i++){
  q.panel(0,top+i*dy,.071,w-.045,.112,0xd0c4ad)
  if(w>6&&i%2===1){
   const x=w*((i*3+seed)%5*.139-.286)
   q.box(x,top+i*dy+.089,.286,1.416,.098,.615,concrete)
   if(i>1)ac(q,x,top+i*dy+.439,.102,seed+i)
  }
 }
}
function entryWall(q,top,lv,seed){
 const step=(top-.21)/lv
 const white=0xc8c5bc
 q.panel(0,top-step*.519,.047,q.width-.058,step*1.038,white)
 // The marked bands stop at the party wall. Leave the expanse nearest
 // the lintel blank and keep the two slim, paired stair windows behind.
 for(let i=0;i<lv;i++){
  const y=.21+step*i,x=q.width*.106
  if(i%2===0||i===lv-1)q.panel(0,y,.077,q.width-.055,.093,white)
  screen(q,x,y+step*.538,.09,1.512,step*.455,seed+i*57,i%5!==2)
  screen(q,x+q.width*.234,y+step*.51,.113,1.914,step*.518,seed+i*31,i%3===1)
  if(i%2===1)q.box(x,y+.794*step,.33,1.833,.082,.661,0x7e786f)
  if(i%3===1)ac(q,x+q.width*.319,y+.331,.239,seed+i*41)
 }
 q.box(q.width*.034,top*.492,.132,.102,top*.981,.111,0xb3ac99)
 q.box(0,top-.106,.2,q.width,.212,.481,white)
}
export function riverHousing({f,h,base,lv,rings,opts,seed,wall,roof}){
 const r=rings[0].map(p=>f.inv(...p)),cap=h-.387,kind=opts.variant
 const podium=kind==='oldSlab'?4.17:4.026,tiers=lv-1,step=(cap-podium)/tiers
 f.m.prism(rings,f.y+base,f.y+cap,wall,roof)
 for(let i=0;i<r.length;i++){
  const q=f.edge(r[i],r[(i+1)%r.length])
  if(q.width<.421)continue
  q.box(0,h-.316,-.076,q.width,.481,.181,tint(wall,.928))
  if(i===opts.street&&opts.stacks){
   const n=opts.stacks,w=q.width/n
   oldShop(q,kind,seed,podium)
   q.box(0,podium+.144,.278,q.width-.026,.242,.623,0x8a7467)
   q.panel(0,cap-step*.712,.034,q.width-.054,step*1.419,offwhite)
   for(let j=0;j<n;j++){
    const fin=kind==='riverWest'&&(j===0||j===n-1)||kind==='riverEast'&&j===0
    const b=q.at((j+.5-n*.5)*w,0,0)
    balcony(b,w-.052,podium+.217,(cap-podium-.217)/tiers,tiers,seed+211*j,fin,(j+(kind==='riverWest'?1:0))%3)
   }
   continue
  }
  if((kind==='riverEast'&&i===1)||(kind==='riverWest'&&i===2)){
   entryWall(q,cap,lv,seed)
   continue
  }
  for(const p of facesInClear(q,.911,2.41)){
   const retail=kind==='alley'&&i===opts.street||kind==='riverWest'&&i===0||kind==='riverEast'&&i>=3||kind==='oldSlab'&&i===1
   alleyWall(p,p.hill()+.204,cap,lv,tint(wall,.962),seed+i*11,retail)
  }
 }
 if(opts.stacks){
  const a=f.edge(r[opts.street],r[opts.street+1]),w=a.width/opts.stacks
  for(let j=0;j<opts.stacks;j++){
   const x=(j+.5-opts.stacks*.5)*w,p=a.at(x,cap,-(kind==='oldSlab'?3.45:4.813+1.329*rand(seed+j)))
   if(j%2===0){
    p.block(0,0,4.8,2.387,0,1.145,0xaba297)
    p.box(0,1.211,0,5.016,.155,2.578,0x776761)
   }
   const v=p.at(3.504,0,.028)
   v.box(0,.356,0,1.36,.099,1.738,0x59616b)
   v.beam([-.708,.569,-.779],[.708,.569,-.779],.189,0xb5b0aa,6,1,.189,true)
  }
 }
}
export function jianghuaGate({f,w,h,base}){
 const red=0x72443c,ochre=0xd1ad72,dark=0x482f2a
 for(let s of [-1,1]){
  const x=(w*.5-.531)*s,q=f.at(x,0,0)
  q.block(0,0,1.051,1.595,base,5.717,red)
  q.box(0,.479,0,1.157,.938,1.736,dark)
  q.box(0,5.231,0,1.133,.252,1.726,0x482e26)
  q.panel(0,2.912,.821,.691,3.632,0x963e29)
  for(let j=0;j<8;j++)q.panel(0,1.461+.409*j,.857,.187,.089,ochre)
  // Retain the gate leaves at the sides of a visibly open passage.
  for(let j=0;j<10;j++)q.box(-s*(.546+j*.159),1.324,-.156,.039,2.514,.066,iron)
  for(const y of [.267,1.083,2.482])q.box(-s*1.244,y,-.156,1.534,.072,.088,iron)
 }
 f.box(0,5.888,0,w-.045,1.571,1.558,dark)
 f.box(0,5.931,.689,w-.058,1.42,.283,red)
 const y=x=>h-.661*(2*x/w)**2
 for(let j=0;j<12;j++){
  const x=w*(j/12-.5),u=x+w/12
  f.face([[x,6.443,.791],[u,6.443,.791],[u,y(u),.791],[x,y(x),.791]],red)
  f.bar([x,y(x),0],[u,y(u),0],1.677,.139,0x503530)
 }
 f.text('江 花 小 区',0,6.061,.886,7.103,.823,0xe0be77,0,{edge:true})
 f.box(0,5.086,.084,3.687,.571,1.611,0x8c3428)
 for(let j=-4;j<=4;j++)f.panel(j*.336,5.066,.909,.136,.053,0xe6b975)
}
