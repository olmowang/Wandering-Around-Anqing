import {facesInClear} from './frontage-space.mjs'
// Measured in scene metres. The window cages, compressor brackets and
// shop bays are representative arrangements, not inventories of tenants.
import {ac,sash,ordinary,windows,shops,rand,tint,fascia} from './street-walls.mjs'
import {stairs} from './architecture.mjs'
import {bridgeUV,walkRise} from '../anqing-river/dist/app/longshan.js'
const metal=0x94938a,iron=0x555954,glass=0x45565a,paint=0xd3cfc2
const colors=[0x713933,0xb48654,0x345f68,0xadaca2,0x6b5850,0x3d5265,0x9e482d]
export function grille(q,x,y,w,h,depth=.37){
 for(const s of [-1,1]){
  q.box(x+s*w*.5,y,depth*.5,.038,h,depth,iron)
  q.box(x,y+s*h/2,depth*.5,w+.08,.045,depth,metal)
  q.box(x,y+s*h*.25,depth,w,.031,.033,metal)
 }
 const n=Math.ceil(w/.192)
 for(let j=0;j<=n;j++)q.box(x+w*(j/n-.5),y,depth,.023,h,.028,metal)
}
export function homes(q,w,start,h,rows,seed,style){
 const n=Math.max(1,Math.round(w/(style==='flats'?3.38:3.1))),b=w/n,p=(h-start)/rows
 for(let j=0;j<rows;j++){
  const y=start+(j+.49)*p
  for(let k=0;k<n;k++){
   const x=(k-(n-1)/2)*b,t=seed%291+j*101+k*7,W=b*(style==='flats'?.83:.65),H=Math.min(1.77,p*.56)
   const bay=style==='flats'&&k%4===0,off=bay?.437:.044
   if(bay)q.box(x,y,.211,b-.17,p-.05,.446,0xb9b6a9)
   sash(q,x,y,off,W,H,3,tint(paint,.88+rand(t)*.15),rand(t+1)>.44?glass:0x657575,{flat:true})
   if(rand(t+5)<(style==='flats'?.76:.41))grille(q,x,y,W+.14,H+.27,off+.392)
   if(rand(t+3)<.43)ac(q,x+b*.26,y-H/2-.42,off+.035)
   if(rand(t+2)<.27)q.box(x,y+H/2+.247,.42+off,W+.31,.079,.92,rand(t)>.5?0x6f858a:0x87796e)
   if(style==='flats'&&rand(t+9)<.13){
    q.bar([x-.85,y+.35,1.04],[x+.85,y+.35,1.04],.03,.035,iron)
    q.panel(x+.23,y-.04,1.05,.56,.77,t%2?0xa46260:0x677f9e)
   }
  }
 }
}
// Shallow transoms, frames, handles and merchandise silhouettes sit at
// different depths. Narrow shop windows should not read as a blue blank wall.
export function shopWindow(p,b,h,v){
 const frame=v%3?0x756e60:0x333a36
 const pane=[0x56666b,0x344343,0x585b4e,0x464840,0x605b50][v%5]
 const open=rand(v+123)>.52
 for(let k=0;k<4;k++){
  const a=(b-.29)/4,x=a*(k-1.5)
  p.panel(x,h*.49,.091,a-.035,h-.17,tint(pane,.76+rand(v+k)*.46),5)
  if(open&&(k===0||k===3)){
   for(let m=0;m<3;m++){
    const y=.45+.479*m
    p.box(x,y,.127,a-.053,.039,.103,0xa29883)
    for(let i=-1;i<=1;i++)p.panel(x+i*.257*a,y+.112,.149,a*.19,.143+.07*rand(i+m+v),tint(colors[(v+k+i+m+7)%7],1.13))
   }
  }
 }
 for(let k=-2;k<=2;k++)p.box((b-.29)*k/4,h*.5,.161,.049,h,.063,frame)
 p.box(0,h-.431,.152,b-.28,.059,.098,frame)
 p.box(0,h-.12,.192,b-.39,.049,.085,0xe7cf9f,0,7)
 for(let k of [-1,1])p.box(k*.102,h*.46,.232,.039,.475,.052,0xb5ac9b)
 p.panel(0,.176,.17,b-.34,.172,tint(frame,.86))
}
export function shutters(q,w,start,seed,street){
 const n=Math.max(1,Math.round(w/3.9)),b=w/n
 for(let j=0;j<n;j++){
  const x=b*(j+.5-n/2),p=q.at(x,start,0),v=seed%323+j*9
  const c=street==='alley'?[0x3f5569,0x917748,0x40574c,0x354c72,0x843d35][v%5]:colors[v%colors.length]
  const top=2.59+.18*rand(v)
  p.panel(0,top*.5,.042,b-.1,top,0x343735)
  if(rand(v+4)<(street==='alley'?.53:.32)){
   p.panel(0,top*.5,.088,b-.32,top-.05,0x958e7c)
   for(let i=1;i<21;i++)p.panel(0,top*i/21,.115,b-.32,.028,0x6c685d)
  }else{
   shopWindow(p,b,top,v)
  }
  p.box(0,.026,.19,b-.07,.139,.44,0xa49d8e)
  p.box(-b*.5+.065,1.46,.111,.152,3.35,.226,0xbdb7a8)
  fascia(p,0,.021,top+.37,b-.044,.741,c,.32)
  // Generic shop categories only. No claim about the present tenant.
  const label=['茶','布 艺','小 吃','衣 饰','鲜 果','百 货','服 饰','鞋 帽','面 馆','杂 货'][v%10]
  if(street!=='rear'&&rand(v+52)>.27&&b>2.26){
   p.text(label,0,top+.38,.374,Math.min(1.89,b*.72),.51,c===0xadaca2?0x353937:0xf6e8c8,0,{modern:v%3===0})
  }
  if(rand(v+3)<.51){
   p.box(0,top-.058,.405,b-.1,.08,.86,c)
   p.box(0,top-.125,.822,b-.09,.135,.038,tint(c,.83))
   for(let k of [-1,1])p.bar([k*b*.4,top-.47,.086],[k*b*.4,top-.11,.79],.045,.045,iron)
  }
  if(street!=='rear'&&j%3===1){
   p.box(-b*.35,2.05,.583,.066,.82,.58,0x493c36)
   p.box(-b*.35,2.05,.589,.092,.711,.486,0xd6c5a0)
   p.box(-b*.35,2.493,.424,.081,.074,.851,iron)
   for(const k of [-1,1]){
    const sign=p.at(-b*.35,2.05,.589,k*Math.PI/2)
    const words=label.replaceAll(' ','')
    if(words.length===1)sign.text(words,0,0,.069,.361,.463,0x6a402d)
    else for(let m=0;m<2;m++)sign.text(words[m],0,.139-.278*m,.069,.257,.25,0x6a402d)
    for(const dy of [-.296,.296])sign.panel(0,dy,.053,.372,.034,0x936241)
   }
  }
 }
}
export function laneFront(q,h,seed,style){
 const w=q.width
 if(w<2.25)return
 const y=q.hill(0,.27)+.213,top=h-.41
 if(top-y<4.5)return
 const floors=Math.max(1,Math.round((top-y-3.46)/3.28))
 const steps=style==='stairs'&&w>10.5&&w<13.5&&-Math.sin(q.a)<-.5
 if(steps){
  // Exterior flight beside the last group of shops before the bend.
  const width=w-2.19
  shutters(q.at(-1.095,0,0),width,y,seed,style)
  const stair=q.at(w/2-1.095,y,0)
  // Top tread meets a real landing. The door is behind the landing,
  // so a view from the street sees headroom throughout the climb.
  stair.block(0,-5.351,2.18,2.167,0,3.48,0x7b7267,0xa9a08c)
  stair.panel(0,4.728,-6.196,1.732,2.499,0x474039)
  for(const k of [-1,1]){
   stair.panel(k*.378,4.663,-6.166,.714,2.306,0x5b584d)
   stair.panel(k*.378,5.094,-6.146,.551,1.19,0x434f50,5)
   stair.box(k*.106,4.481,-6.102,.061,.392,.106,0xc5ad74)
  }
  stair.box(0,6.126,-5.809,.872,.075,.217,0xffdfb0,0,7)
  stair.box(0,6.072,-.306,.766,.054,.151,0xffdfb0,0,7)
  stairs(stair.at(0,0,.237),1.87,3.48,4.51,{n:20,c:0xa49a89,side:.11})
  for(const x of [-1.055,1.055]){
   stair.block(x,-3.169,.115,6.488,-.15,6.422,paint)
   stair.bar([x*.87,.88,.213],[x*.87,4.351,-4.282],.058,.062,iron)
   stair.bar([x*.87,4.351,-4.282],[x*.87,4.351,-5.875],.058,.062,iron)
   for(let n=0;n<=4;n++)stair.box(x*.936,.872+.87*n,.206-1.123*n,.149,.042,.07,metal)
  }
 }else shutters(q,w,y,seed,style)
 const base=y+3.59
 if(steps){
  const bay=q.at(-1.095,0,0)
  bay.box(0,base,.113,w-2.202,.146,.336,0xddd7c8)
  homes(bay,w-2.19,base,top,floors,seed,style)
  const upper=q.at(w/2-1.095,0,0)
  upper.box(0,y+6.452,.115,2.223,.224,.626,paint)
  upper.box(0,y+6.711,.493,2.498,.115,1.181,0x64574a)
  for(const k of [-1,1])upper.bar([k*.846,y+7.319,.043],[k*.846,y+6.734,1.029],.038,.045,iron)
  sash(upper,0,y+7.431,.038,1.376,.755,3,metal,glass,{flat:true})
 }else{
  q.box(0,base,.113,w+.043,.146,.336,0xddd7c8)
  homes(q,w,base,top,floors,seed,style)
 }
 if(w>4.65){
  const x=-w*.5+.18
  q.pole(x,.145,y,top,.053,metal,6)
  for(let i=1;i<=floors;i++)q.box(x,base+(i-.5)*2.94,.119,.156,.061,.22,iron)
 }
 q.box(0,h-.317,.168,w+.06,.189,.461,0x77746a)
 q.box(0,h-.19,.229,w+.11,.067,.573,0x4d514d)
}
export function laneEdges(f,r,h,seed,style){
 for(let i=0;i<r.length;i++){
  for(const q of facesInClear(f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length])),1.827)){
   if(q.width<1.46)continue
   const east=-Math.sin(q.a),south=Math.cos(q.a)
   // Front walls on both sides of the lane, plus the exposed cross passages.
   const along=-.525*(q.x+2271.1)+.85*(q.z-2415.7)
   const side=.85*(q.x+2271.1)+.525*(q.z-2415.7)
   const normal=east*.85+south*.525
   const main=style==='alley'?Math.abs(south)>.42:Math.abs(normal)>.58&&normal*(side+Math.max(0,along-102)*.25)<0
   if(main||Math.abs(normal)<.45&&q.width>6&&style!=='rear')laneFront(q,h,seed+i*19,style)
   else{
    const y=q.hill(0,.25)+.25
    ordinary(q,0,y,h-.55,.023,q.width-.11,Math.max(1,Math.round(q.width/3.22)),Math.round(h/3.6),0xb3ad9e)
    q.box(0,h-.32,.046,q.width,.12,.159,0x8f8a7f)
   }
  }
 }
}
export function qingRow({f,rings,h,base,opts,seed}){
 const roof=opts.section==='entry'?0x537597:opts.section==='alley'?0x796958:0x54565a
 const wall=seed%3===1?0xb5aea0:0xbfb9ad
 if(opts.section==='stairs'){
  // Leave the stair void open below the upper storey, including the landing.
  const r=rings[0],q=f.edge(f.inv(...r[3]),f.inv(...r[0])),w=q.width
  const y=q.hill(0,.27)+.213
  const lintel=y+6.391
  f.m.prism(rings,f.y+lintel,f.y+h-.174,wall,roof,1,true)
  q.block(-1.095,-3.309,w-2.19,6.618,base,lintel,wall)
  q.block(w/2-1.095,-6.426,2.19,.374,base,lintel,wall)
 }else f.m.prism(rings,f.y+base,f.y+h-.174,wall,roof)
 laneEdges(f,rings[0],h,seed,opts.section)
}
function threshold(q,w,y){
 // Stepped footings keep shop thresholds out of a sloping sidewalk.
 const g=q.hill(0,.23)
 q.block(0,.188,w,.51,g-.39,y,0x746e66,0xa49b8f)
}
export function cutFront({f,rings,h,base,opts,seed,lv}){
 const style=opts.section,r=rings[0],flats=style==='flats',school=style==='school'
 const wall=school?0xb66450:flats?0xb4aba0:style==='north'?0xc6c1b5:0xb5a99b
 const roof=style==='blue'?0x596f8b:0x69655f
 f.m.prism(rings,f.y+base,f.y+h-.2,wall,roof)
 for(let i=0;i<r.length;i++){
  for(const q of facesInClear(f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length])),1.724)){
   const w=q.width
   if(w<.62)continue
   const [u,s]=bridgeUV(q.x,q.z),front=Math.sin(q.a-.2955)*Math.sign(u)>.72
   q.box(0,h-.199,.092,w+.05,.218,.312,0x928c81)
   if(!front||w<3.45){
    ordinary(q,0,.15,h-.52,.031,w-.09,Math.max(1,Math.round(w/3.67)),lv,wall)
    if(flats&&w>5&&Math.abs(s)<11){
     q.box(0,5.17,.145,1.14,.72,.18,0x355880)
     q.text('龙山路 6',0,5.17,.256,1.04,.329,0xffffff,0,{modern:true})
    }
    if(flats&&w>5)for(let j=1;j<lv;j++)ac(q,0,3.14*j+.28,.047)
    continue
   }
   const n=Math.max(1,Math.round(w/4.5)),span=w/n
   const floor=x=>{const [X,Z]=q.xz(x,.31),[U,S]=bridgeUV(X,Z);return q.hill(x,.31)+(Math.abs(U)<22?walkRise(S):.17)+.093}
   const bottom=floor(0)
   if(school){
    const pitch=(h-bottom-.23)/lv
    for(let j=0;j<lv;j++)for(let k=0;k<n;k++){
     const x=span*(k+.5-n/2),y=bottom+(j+.52)*pitch
     sash(q,x,y,.06,span*.64,pitch*.576,3,0xb3b2a4,glass)
     grille(q,x,y,span*.67,pitch*.61,.28)
     q.box(x,y-pitch*.312,.3,span*.83,.146,.61,0x8d4d3e)
     if(k===0||k===n-1)ac(q,x+.3,y-pitch*.284,.36)
    }
    windows(q,w*.266,bottom+.3,h-.49,.59,4.54,4,14,0x415461)
    q.box(0,bottom-.34,.092,w,.58,.22,0x8d8277)
    continue
   }
   const palette=flats?[0x304f88,0x355591,0x466994,0x985139]:style==='blue'?[0x31557f]:style==='ribbon'?[0xc6bca7,0xaba29a,0x756d61]:[0x83513f,0x446e68,0x943f33,0x536579,0xa06c50]
   for(let j=0;j<n;j++){
    const x=span*(j+.5-n/2),y=floor(x),a=q.at(x,y,0)
    threshold(q.at(x,0,0),span,y)
    shops(a,-span/2+.086,span/2-.057,1,3.68,palette,12+j)
    const label=style==='slats'?['口腔','面馆','百货','小吃']:flats?['文具','百货','药房','诊所']:['理发','商店','琴行','茶庄']
    if((j+seed)%3!==1)a.text(label[(j+seed)%4],0,3.126,.55,Math.min(span*.61,3.34),.617,0xeee5d2,0,{modern:true})
    if(style==='red'||style==='blue'||flats&&j%3===0)a.box(0,2.51,.511,span-.01,.137,1.07,palette[j%palette.length])
   }
   if(style==='slats'){
    for(let j=0;j<n;j++){
     const x=span*(j+.5-n/2)
     q.box(x,6.76,.065,span-.024,5.55,.187,0xa19f96)
     if(j%2===0)continue
     for(let k=0;k<2;k++){
      const y=5.49+k*2.73
      q.panel(x,y,.218,span-.085,2.55,0x3c3f40)
      for(let m=0;m<5;m++)q.box(x,y-.935+m*.27,.303,span-.07,.109,.28,0xb9b9b2)
     }
    }
   }else if(style==='ribbon'||style==='red'){
    const y=bottom+4.95
    windows(q,0,y-.82,y+.68,.052,w-.31,n*4,1,glass)
    for(let j=0;j<n;j++)grille(q,(j+.5-n/2)*span,y-.062,span-.044,1.55,.47)
    q.box(0,y+1.28,.188,w,.89,.441,style==='red'?0x9b4d44:0x8e5947)
   }else{
    const low=bottom+3.84
    if(h>low+1.47)homes(q,w,low,h-.36,Math.min(lv-1,Math.max(1,Math.round((h-low)/3.05))),seed,style)
    if(style==='blue')q.box(0,bottom+4.61,.244,w-.14,.83,.536,0x325580)
   }
  }
 }
}
