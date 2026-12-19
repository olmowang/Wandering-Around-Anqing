import {facesInClear} from './frontage-space.mjs'
// Shop types are schematic. The reference dates are different, so there
// are no guessed business names or current tenants on these shop signs.
import {arch} from './architecture.mjs'
import {ac,sash,rails,ordinary,windows,rand,tint} from './street-walls.mjs'
import {grille} from './market-fronts.mjs'
const {cos,sin,max,min,round,PI}=Math
const trim=0xe4dac5,wood=0x705044,frame=0x4b4842
const material={
 arches:[0xc6b199,0x766059,0x9f8e79],arcade:[0xccb99e,0x5c554c,0xb6a18b],
 bays:[0x9b7160,0x60443b,0xbb8a6f],gallery:[0xaa9f8c,0x706963,0x98897c],
 corner:[0xaf7861,0x57403a,0xc6a985],yard:[0xb8b4a7,0x686560,0x969483],
 tea:[0xb2a392,0x625e59,0x8f7965],recess:[0xa49284,0x695d5b,0x997464],
 apartments:[0xc0a9a1,0x625c54,0xa4948a]
}
const palettes=[
 [0x794438,0x334e48,0x865234,0x65473d,0x434f5d,0x49463e,0x904730],
 [0x6a3130,0x956c42,0x544b45,0x375556,0x384654,0x83423d,0x694739],
 [0x31546f,0x993f32,0x857055,0x437471,0x8f503b,0x844e39,0x4f514e]
]
const wares=[0xbb7f4f,0x758179,0x8b5845,0xd8c1a1,0x6b807e,0xb2a59a,0xb88071,0xe2d5bd]
const signs=['茶 庄','书 画','眼 镜','服 饰','糕 点','鞋 履','首 饰','百 货','茶 饮','花 店','文 具','照 相']
function display(q,w,h,v,c,open){
 const f=q.at(0,0,.238)
 // Glazed door is set back from both display cabinets.
 f.box(0,h/2,-.086,w,h,.169,0x282f2f)
 const dw=min(1.85,w*.457),d=(w-dw-.16)*.5
 for(let k of [-1,1]){
  f.panel(k*dw*.249,h*.49,.031,dw*.496-.024,h*.944,tint(0x475556,k===1?.843:1.108),5)
  f.box(.067*k,h*.417,.17,.039,.61,.078,0xd6b783)
  f.box(k*dw*.495,h*.502,.112,.066,h,.14,frame)
  f.box(k*dw*.25,h*.103,.081,dw*.467,.126,.046,0x998b74)
  f.panel(k*dw*.25,h*.447,.086,dw*.454,.053,0x997565)
  if(d<.23)continue
  const x=k*((w+dw)*.25+.013),a=f.at(x,0,.119)
  a.panel(0,h*.51,.038,d,h-.161,tint(0x514d43,.771+.392*rand(v+k)),5)
  a.box(0,.179,.187,d,.333,.343,0x6e5b4d)
  a.box(0,h-.129,.172,d,.249,.299,c)
  a.box(0,h-.256,.286,d-.041,.034,.051,0xffebbd,0,7)
  if(open&&d>.56){
   // Stacked books, tea tins or shoe boxes. Keep a clear undivided
   // window on the other side of some doors.
   const levels=v%2===0?4:3
   for(let j=0;j<levels;j++){
    const y=.397+j*(h-.808)/levels
    a.box(0,y,.169,d-.047,.053,.349,0xad8e65)
    const n=max(2,round(d/.26))
    for(let i=0;i<n;i++){
     const t=23*j+13*i+k*7+v,h1=.136+rand(t)*.274
     if(rand(t+71)<.169)continue
     const x=d*((i+.5)/n-.5)
     a.panel(x,y+.028+h1*.5,.292,d/n*.861,h1,wares[(t+64)%8])
    }
   }
  }else{
   a.panel(0,h*.55,.148,d-.12,h*.576,wares[(v+17+k)%8])
   a.panel(0,h*.55,.162,d*.801,h*.513,tint(c,1.069))
   for(const j of [-1,0,1])a.panel(0,h*.5+j*.124,.193,d*(j?.374:.57),.039,trim)
  }
  a.box(0,h*.5,.351,.045,h,.065,0x746a5d)
  a.box(0,h*.769,.363,d,.052,.083,frame)
 }
 f.box(0,h*.85,.179,dw,.067,.187,frame)
 f.box(0,h*.5,.088,.036,h,.106,frame)
}
function canopy(q,w,y,c,stripes){
 const n=stripes?max(5,round(w/.314)):1,step=w/n
 for(let i=0;i<n;i++){
  const a=i*step-w*.5,b=a+step,v=i%2?0xddd4b9:c
  q.face([[a,y,.29],[a,y-.316,1.402],[b,y-.316,1.402],[b,y,.29]],v)
  q.box((a+b)/2,y-.385,1.397,step+.002,.178,.037,tint(v,.89))
 }
 for(const k of [-1,1])q.bar([k*w*.42,y-.876,.287],[k*w*.42,y-.335,1.347],.033,.041,frame)
}
export function retailBay(f,width,low,high,v,options={}){
 if(width<1.88||high-low<2.26)return
 const q=f.at(0,low,0),height=high-low
 const sign=options.sign??signs[v%signs.length],c=options.color??palettes[options.tone??0][v%7]
 const top=height-min(.946,height*.243)
 q.block(0,.292,width-.039,.728,min(-.161,q.hill(0,.653)-.103),.053,0x7b7368,0xafa590)
 q.box(-width*.5+.097,height*.5,.227,.192,height,.497,options.jamb??0xc2b39b)
 if(options.shut){
  q.box(0,top*.49,.174,width-.218,top-.053,.192,0x888581)
  for(let k=1;k<19;k++)q.panel(0,k*top/19,.286,width-.26,.026,0x595754)
  q.panel(0,.214,.288,width-.225,.112,0x706b63)
 }else display(q,width-.255,top,v,c,options.stock??(v%4!==0))
 q.box(0,(top+height)*.5,.326,width-.118,height-top,.506,c)
 for(const y of [top+.024,height-.025])q.box(0,y,.533,width-.056,.064,.245,tint(c,1.244))
 if(sign){
  const W=min(width*.69,Math.max(1.571,sign.length*.684))
  q.text(sign,0,(top+height)*.5,.621,W,min(.681,(height-top)*.704),options.ink??0xf6e3bd,0,{modern:v%3===1,edge:true,neon:v%7===1})
 }
 if(options.awning)canopy(q,width-.146,top+.032,c,v%3===0)
 if(options.blade){
  const a=q.at(width*.385,top-1.12,1.045,PI*.5)
  q.box(width*.385,top-.146,.696,.064,.069,1.48,frame)
  a.box(0,.263,0,.71,1.316,.145,wood)
  for(const k of [-1,1]){
   a.box(0,.252,.088*k,.572,1.192,.067,0xefd6a8,0,7)
   if(sign)a.at(0,0,0,k===1?0:PI).text(sign.replaceAll(' ',''),0,.262,.143,.415,.948,0x653e32,0,{vertical:true})
  }
 }
}
function upper(q,b,h,v,s){
 const y=h*.478,c=tint(0x526164,.736+.426*rand(v))
 const sw=min(b-.6,b*(s==='bays'?.786:.664)),rise=.514
 if(['arches','arcade','corner'].includes(s)){
  const t=h*.631,d=t/2
  arch(q,0,y-d,.105,sw,t,c,trim,.149,5,rise,.136)
  for(const u of [-1,0,1]){
   const H=t-(u?.152:.034)
   q.box(u*sw*.241,y-d+H/2,.214,.049,H,.039,wood)
  }
  for(const i of [0,1])q.box(0,y+d-rise-.621*i,.19,sw,.063,.073,wood)
  q.box(0,y-d-.061,.191,sw+.39,.164,.456,trim)
  if(s==='corner'||v%4===2){
   q.box(0,y-d-.18,.331,sw+.398,.136,.793,0xb5a68a)
   rails(q,0,.659,y-d-.152,sw+.177,.746,.178,0x50473f)
  }
 }else if(s==='gallery'||s==='bays'){
  const off=s==='bays'?.341:.092,span=b-.346
  q.box(0,y,off/2,span+.082,h*.688,off+.031,trim)
  sash(q,0,y,off+.061,span-.196,h*.586,4,0xa69a81,c,{sill:.209})
  q.box(0,y+h*.356,off+.071,b-.05,.132,.421,trim)
  if(s==='gallery')rails(q,0,.57,.561,b-.104,.634,.266,frame)
 }else{
  sash(q,0,y,.073,sw,h*.53,3,wood,c)
  if(v%5===0)ac(q,b*.224,y-.997,.156,0xc6c6bb)
  if(s==='tea')q.box(0,y-h*.304,.286,b-.413,.274,.547,0x8b5844)
 }
}
export function shopRow({f,rings,base,h,lv,opts,seed}){
 const s=opts.section,r=rings[0],top=h-.381
 const [color,roof,cap]=material[s]
 f.m.prism(rings,f.y+base,f.y+top,color,roof)
 for(let i=0;i<r.length;i++){
  for(const q of facesInClear(f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length])),1.98)){
   const w=q.width
   if(w<.46)continue
   q.box(0,h-.388,.143,w+.11,.222,.462,cap)
   q.box(0,h-.226,.121,w+.165,.102,.579,trim)
   q.box(0,h-.101,.046,w+.076,.121,.364,roof)
   if(s==='apartments'&&i!==0){
    // The pink return, downpipe and air conditioners are visible above
    // the old bookshop in the public side view. Its end is not a shop row.
    q.box(0,h-.476,.115,w+.114,.141,.459,0x4b4f4e)
    const lo=q.hill(0,.235)+.178,span=(top-lo)/lv
    if(i===1||i===3){
     q.box(0,lo+.426,.045,w,.86,.137,0x897a71)
     q.pole(-w*.371,.136,lo,top-.213,.049,0x696661,7)
     for(let j=0;j<lv;j++){
      const y=lo+span*(j+.592)
      q.box(0,lo+span*j+.108,.035,w,.051,.097,0x9b8a81)
      if(i===1&&j>0&&j<4){
       sash(q,-w*.18,y,.071,w*.287,1.53,3,0x8c8982,0x47534c,{flat:true})
       if(j===1)grille(q,-w*.18,y,w*.31,1.687,.311)
      }
      if(j===3||j===1)ac(q,w*.229,y-.38,.071,0xbcb8ac)
     }
     if(i===1){
      const a=q.at(-1.399,lo,0)
      a.box(0,1.342,.056,2.092,2.698,.136,0x6b5e55)
      for(const k of [-1,1]){
       a.panel(k*.476,1.233,.144,.915,2.383,0x35453f)
       a.box(k*.076,1.216,.224,.044,.531,.087,0xa69d86)
      }
      a.box(0,2.759,.46,2.736,.176,1.21,0x80796d)
      for(let j=0;j<3;j++)a.box(1.472+j*.29,1.573,.139,.264,.438,.262,0x9a9384)
     }
    }else{
     const cols=max(2,round(w/3.919))
     for(let j=0;j<lv;j++)for(let k=0;k<cols;k++){
      const x=w*((k+.5)/cols-.5)
      sash(q,x,lo+(j+.538)*span,.043,1.932,1.507,3,0x908a85,0x525a58,{flat:true})
     }
    }
    continue
   }
   if(w<2.57||!opts.front.includes(i)){
    if(w>1.59)ordinary(q,0,.26,h-.538,.024,w-.135,max(1,round(w/3.55)),lv,color)
    continue
   }
   const homes=s==='apartments',n=max(1,round(w/(homes?3.384:4.195))),pitch=w/n
   const y=max(3.512,min(h*.366,4.055))+q.hill(0)
   q.box(0,y+.17,.158,w,.255,.571,trim)
   q.box(0,y+.039,.296,w+.099,.083,.841,cap)
   for(let j=0;j<n;j++){
    const x=(j+.5-n*.5)*pitch,t=seed+29*i+j*19
    const a=q.at(x,0,0)
    if(homes&&j===0){
     a.box(0,y*.491,.105,pitch-.43,y,.241,0x4a4c45)
     a.panel(0,y*.49,.262,1.86,2.6,0x384946,5)
     a.box(0,y-.219,.643,pitch-.243,.161,1.287,0x847668)
     const floor=a.hill(0,.366)+.164
     a.box(0,floor+.065,.63,pitch-.367,.196,.844,0x928a7e)
     for(const k of [-1,1]){
      a.box(k*.879,floor+1.307,.366,.076,2.527,.088,0x8f8c84)
      a.box(k*.078,floor+1.226,.434,.044,.623,.062,0xc6bd9e)
     }
     for(let i=-3;i<=3;i++)a.box(i*.212,floor+1.307,.368,.027,2.528,.037,0x656c65)
     for(const h of [.356,.638,2.317,2.642])a.box(0,floor+h,.376,1.877,.049,.053,0x878980)
     a.box(-1.189,floor+1.541,.27,.292,.574,.233,0x9b9383)
     a.panel(-1.189,floor+1.667,.404,.16,.136,0x414446)
     a.box(0,y-.324,.813,.639,.063,.121,0xf2daa6,0,7)
    }else retailBay(a,pitch,a.hill(0,.5)+.184,y,t,{tone:s==='tea'?1:0,
     awning:(s==='tea'||s==='corner'||t%5===3)&&!homes,blade:!homes&&t%5===1,
     shut:homes&&t%3===0,sign:homes?'':undefined,jamb:cap})
    const dy=(top-y-.19)/max(lv-1,1)
    for(let k=0;k<lv-1;k++){
     const b=a.at(0,y+.194+dy*k,0)
     if(homes){
      sash(b,0,dy*.512,.156,pitch*.63,dy*.556,3,trim,0x5a6361,{flat:true})
      if(j%2===0&&k<lv-2){
       b.box(0,.136,.412,pitch-.128,.216,.903,0x918b7f)
       b.box(0,.51,.758,pitch-.149,.766,.116,0xa29787)
       rails(b,0,.786,.862,pitch-.133,.363,.195,frame)
       if((t+k)%3===1)ac(b,.36,.837,.841)
      }else{
       if(k<lv-2||j===2)grille(b,0,dy*.521,pitch*.71,dy*.664,.512)
       if((t+k)%3===0)ac(b,-.39,.494,.196)
      }
     }else upper(b,pitch,dy,t+k*7,s)
     if(k>0)b.box(0,-.031,.087,pitch,.115,.203,cap)
    }
    a.box(-pitch/2+.073,(y+top)*.5,.137,.193,top-y,.289,s==='bays'?cap:trim)
    if(s==='arches'||s==='bays')for(let k=-2;k<3;k++)a.box(k*pitch*.177,h-.612,.213,.168,.198,.299,trim)
   }
   if(w>6){
    q.pole(w/2-.153,.25,q.hill(w*.49,.25)+.136,h-.34,.046,0x82796e,7)
    q.box(-w*.5+.114,(y+top)/2,.191,.245,top-y,.166,trim)
   }
  }
 }
}
