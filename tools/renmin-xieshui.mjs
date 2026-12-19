// The earlier Xieshuiwan blocks flank a tall sign bridge. The street
// elevation is distinct from the buff brick and bowed bays to the west.
import {PI,min,max,round,rand,tint} from './architecture.mjs'
import {ac,sash,ordinary,rails} from './street-walls.mjs'
const warm=0xc6c3b7,light=0xd9d5c9,glass=0x4f6268,cool=0x868e8e
const metal=0x777e82,ink=0x373f44,gold=0xb39850,rail=0x5c6060
const shops=['名 酒','茶 叶','服 饰','零 售','茶 庄','养 生','商 行','糕 点','便 利 店','酒 店']
const hues=[0xa6432f,0x2a5e4b,0x4d454a,0x2b668c,0x2e6655,0xc05773,0x569dab,0x88563f,0x336793,0x352e2b]
function securities(q,W,height){
 // 8 building, east end. The 2025 filing includes floors 1 to 3. The
 // shuttered screen above the branches is visible from Qipanshan Road.
 const L=W-.251,hi=height-.226
 q.box(0,(hi+4.122)/2,.52,L,hi-4.126,.773,0x344047)
 for(let i=0;i<24;i++){
  const y=4.43+(hi-4.71)*i/23
  q.box(0,y,.939,L,.093,.261,i%2?0x768383:0x59646b)
 }
 for(let i=-3;i<=3;i++)q.box(i*(L*.153),(hi+4.33)*.5,1.039,.055,hi-4.41,.074,0x424c4e)
 q.box(0,hi,.649,L+.229,.207,1.129,metal)
 q.box(.046,3.968,.756,L+.182,.709,.813,0x352b2c)
 for(let i=-5;i<=5;i++){
  const x=i*1.144
  for(let j=0;j<5;j++){
   const w=.167+.686*rand(j*9+i*61)
   q.panel(x-((i+j)%2)*.121,3.819+j*.072,1.192,w,.024,0xcb4634,11)
  }
 }
 q.box(-.152,7.567,1.138,L*.833,1.26,.181,0x214e8b)
 q.box(-.152,7.008,1.243,L*.833,.167,.058,0xe7b837)
 q.text('国元证券',.077,7.688,1.254,4.204,.734,0xfaf7e6,0,{bold:true,modern:true})
 q.box(0,2.868,.326,5.81,.669,.308,0x334d69)
 q.text('国元证券',0,2.878,.527,2.42,.416,0xe7daa7,0,{modern:true})
}
function commercial(q,w,y,east,i,seed){
 const g=q.at(0,y,0),half=w*.5,top=4.741-y
 const finance=east&&i<3,red=east&&(i===3||i===4)
 const height=top-1.186
 g.block(-half+.141,.668,.389,1.37,-.342,top+.149,0xcec9bb)
 g.box(-half+.152,.261,.641,.445,.634,1.459,0x8d8881)
 g.box(-half+.139,height-.049,1.053,.474,.212,.721,light)
 g.box(0,height,.677,w-.018,.119,1.584,metal)
 g.block(0,.354,w-.232,.764,-.33,.095,0x8f8981,0xb1ab9f)
 g.box(0,.027,.944,w-.268,.112,.642,cool)
 g.panel(0,height*.502,.085,w-.248,height-.127,0x3d4140)
 const count=max(3,round((w-.444)/.968)),step=(w-.447)/count
 for(let j=0;j<count;j++){
  const x=step*(j+.5-count/2)
  g.panel(x,height*.508,.111,step-.051,height-.229,tint(glass,.493+rand(j+seed)*.226),5)
  g.box(x-step*.488,height*.502,.183,.062,height-.046,.051,steelTint(j))
 }
 g.box(0,height*.758,.177,w-.188,.068,.11,cool)
 for(const k of [-1,1])g.box(k*.161,1.354,.239,.077,.673,.103,0xbbad93)
 if(finance)return
 const k=east?[0,0,0,0,1,0,1,5,6,9,2,6,9][i%13]:[3,0,0,3,2,4,8,6,8,3,2,4,8][i%13]
 const c=red?0xd6d1c8:hues[k]
 g.box(.039,top-.581,1.042,w-.028,1.183,.534,c)
 g.box(0,top-.016,1.086,w,.098,.672,light)
 g.box(.012,height-.105,.948,w-.466,.066,.14,0xf2dbb6,0,7)
 const text=red?(i===3?'商 行':''):shops[k]
 if(text)g.text(text,0,top-.611,1.38,min(w*.673,2.758),.537,red?0x9b2d23:0xfaf4dd,0,{bold:true})
 if(red&&i===4)g.panel(-w*.326,top-.589,1.354,.271,.316,0xa73b26)
}
function steelTint(j){return j%3===0?0xb7b6a5:0x898b88}
function podium(q,h,east){
 const w=q.width,n=13,step=w/n
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*step,low=q.hill(x,1.113)+.249
  commercial(q.at(x,0,0),step,low,east,j,77+43*j)
  if(east&&j<3)continue
  const ht=h-4.826
  q.box(x,4.78+ht*.5,.116,step-.12,ht-.137,.225,0x60696a)
  for(let k=0;k<2;k++){
   const y=4.819+ht*(k+.492)*.5
   sash(q,x,y,.235,step-.58,ht*.293,5,steelTint(j),0x566367,{flat:true,sill:.179})
   if((j+2*k)%4===1)ac(q,x+step*.31,y-.773,.427)
  }
  q.box(x-step*.465,4.781+ht*.5,.397,.307,ht,.414,warm)
  q.box(x,4.777+ht*.5,.341,step,.377,.375,warm)
  if(j%3===2)rails(q,x,.688,5.134,step-.584,1.665,.221,rail)
 }
 q.block(w*.5-.096,.632,.413,1.332,-.437,4.756,light)
 q.box(0,h-.11,.237,w+.094,.312,.697,light)
 if(east)securities(q.at(-w*.5+step*1.5,0,.171),step*3,h)
}
function apartment(q,w,rise,n,seed){
 const columns=4,step=(w-.726)/columns
 for(let j=0;j<columns;j++){
  const t=q.at((j+.5-columns/2)*step,0,0),cap=rise*n
  const parity=j%2===0?1:-1,band=step*.723
  // Deep stacked balconies paired with a slim run of service windows.
  const s=t.at(-parity*step*.106,0,0)
  s.block(0,.417,band+.192,.972,.012,cap-.029,0x5c6264,metal)
  for(let i=0;i<n;i++){
   const a=s.at(0,i*rise,0),v=seed+31*j+43*i
   a.box(0,.391,1.004,band+.276,.664,.349,tint(warm,.897+rand(v+8)*.144))
   a.box(0,.756,1.069,band+.311,.104,.284,light)
   const width=band/2
   for(let k of [-1,1]){
    const x=width*k*.5
    if((i+j+k)%5===1){
     a.panel(x,1.756,.926,width-.064,1.985,0x343d3e)
     rails(a,x,1.193,.729,width-.066,.744,.204,rail)
    }else sash(a,x,1.678,.901,width-.196,rise*.549,5,metal,
     tint(glass,.681+rand(v+k)*.359),{flat:true,sill:.157})
    if((v+k)%7===2)ac(a,x-width*.258,.733,1.146)
   }
   a.box(0,rise-.144,1.029,band+.299,.372,.366,0xabab9f)
   a.box(0,1.762,1.073,.116,2.405,.197,0x827e70)
   const x=parity*step*.381
   sash(t,x,rise*(i+.545),.081,step*.126,rise*.52,2,steelTint(i),0x525f60,{flat:true})
   if(v%4===1)ac(t,x+.524,rise*(i+.221),.253)
  }
  for(const k of [-1,1]){
   const x=k*(band/2+.228)
   s.block(x,.544,.311,1.34,-.167,cap+(j%2?1.129:.045),k===parity?gold:light)
  }
  s.box(0,cap+j%2*1.046,.417,band+.837,.222,1.833,light)
  if(j%2===0)t.box(parity*step*.465,cap*.5,.138,.143,cap,.347,cool)
 }
}
export function xieShuiSpan({f,h,lv,rings,base,opts,seed}){
 const p=rings[0],lo=10.656,cap=h-.334
 f.m.prism(rings,f.y+base,f.y+cap,0xbabbb3,0x878985)
 for(let i=0;i<p.length;i++){
  const t=f.edge(f.inv(...p[i]),f.inv(...p[(i+1)%p.length])),w=t.width
  if(i===11){
   podium(t,lo,opts.east)
   apartment(t.at(0,lo,0),w,(cap-lo)/(lv-3),lv-3,seed)
   continue
  }
  if(w<1.841)continue
  const n=max(1,round(w/3.81))
  ordinary(t,0,.31,cap-.167,.076,w-.166,n,lv,warm)
  if(w>11.95){
   for(let j=1;j<lv;j++){
    t.box(0,j*cap/lv,.089,w,.139,.219,0xa5a597)
    if(j%2)ac(t,-w*.294,j*cap/lv-1.041,.221)
   }
   t.pole(w*.429,.181,0,cap,.052,0x818178,7)
  }
  t.box(0,cap,.057,w+.037,.357,.276,light)
 }
 for(const k of [-1,1]){
  const x=k*14.553
  f.block(x,-7.731,8.618,6.537,cap,cap+1.741,0x858882,0xa49c89)
  for(let j=-1;j<=1;j++)f.box(x+j*2.371,cap+1.077,-4.436,1.672,.674,.191,0x596260)
  f.box(x,cap+1.834,-7.713,9.115,.196,6.877,warm)
 }
}
export function xieShuiGate({f,w,d,base,h}){
 const q=f.at(0,0,0,PI),Y=h-3.111
 for(const s of [-1,1]){
  q.block(s*(w*.5-.772),0,.783,d-.224,base,Y+.169,0xc2c1b7)
  q.box(s*(w*.5-.778),.592,0,.923,1.619,d-.049,0x83817a)
  q.box(s*(w*.5-.773),Y-.348,0,1.118,.566,d-.014,0xa69d92)
  q.box(s*(w*.5-.681),h-1.565,.022,1.082,3.103,d-.12,light)
 }
 q.box(0,Y+.135,0,w,.348,d,0xa8a69e)
 q.box(0,h-.126,0,w+.104,.358,d+.072,light)
 for(const k of [-1,1]){
  const t=q.radial(k===1?0:PI,d*.5-.136)
  for(let i=0;i<21;i++)t.box(0,Y+.385+i*.115,.017,w-1.576,.076,.277,ink)
  if(k===1)t.text('谐水湾',0,h-1.552,.254,5.163,1.732,0xc65946,0,{edge:true})
 }
 for(const k of [-1,1])q.box(1.993*k,Y-.087,1.05,.954,.123,.267,0xffe7bd,0,7)
}
