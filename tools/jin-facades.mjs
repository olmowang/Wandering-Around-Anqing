import {facesInClear} from './frontage-space.mjs'
// Street-facing edges of the near-school block. Keep the stepped thresholds
// independent from the horizontal cornices on the upper floors.
import {out} from './geometry.mjs'
import {H,read,rand,tint} from './architecture.mjs'
import {ordinary,windows,rails,ac,sash,fascia} from './street-walls.mjs'
import {grille,homes,shopWindow} from './market-fronts.mjs'
import {street,schoolApproach,westLane,courtLane} from './jin-streets.mjs'
const {cos,sin,round,min,max,hypot,PI}=Math
const main=street(read(out+'roads.json')),lanes=[main,schoolApproach,westLane,courtLane]
const ivory=0xded9cb,steel=0x929796,dark=0x394043,rust=0x973f34,glass=0x40555a

// Building rings face outwards. Find the lane in front of this edge;
// an exposed party wall gets the simpler sash treatment.
function near(q){
 let dist=17,index=-1
 for(const [k,l] of lanes.entries())for(let j=1;j<l.length;j++){
  const [x,z]=l[j-1],[X,Z]=l[j],dx=X-x,dz=Z-z
  const t=max(0,min(1,((q.x-x)*dx+(q.z-z)*dz)/(dx*dx+dz*dz)))
  const a=x+t*dx-q.x,b=z+t*dz-q.z,d=hypot(a,b)
  if(-a*q.s+b*q.c>d*.49&&d<dist){index=k;dist=d}
 }
 return [index,dist]
}
function entry(f){
 // The 2024 front view shows a flat white lintel over the folding gate,
 // flanked by a guard room and a tall stepped brick screen.
 const [u,v]=f.inv(-2579.95,1982.285)
 const root=f.at(u,H(-2579.95,1982.285)-f.y,v,-PI/2-f.a)
 const q=root.at(0,.177,0),grey=0x99978f,panel=0xb95143
 q.block(-7.88,0,5.93,4.62,-.73,4.11,rust)
 q.box(-7.89,4.134,.05,6.09,.211,4.73,panel)
 q.panel(-8.14,1.98,2.329,2.85,1.81,dark)
 windows(q,-8.14,1.23,2.69,2.357,2.57,4,2,glass)
 for(let j=-2;j<=2;j++)q.box(-8.14+.648*j,1.964,2.399,.06,1.522,.094,steel)
 q.box(-8.14,2.262,2.406,2.684,.062,.091,steel)
 q.box(-6.332,2.083,2.361,.466,.68,.131,ivory)
 q.box(-6.332,2.24,2.442,.425,.205,.059,0x325488)
 q.box(-6.328,2.461,2.412,.491,.041,.205,rust)
 q.box(-6.327,3.489,2.761,.166,.092,.71,ivory)
 q.box(-6.325,3.591,3.082,.23,.182,.351,0xcfcac2)
 q.panel(-5.47,1.31,2.336,.94,2.6,0x4f3c36)
 q.box(-5.51,2.72,2.51,1.26,.148,.642,grey)
 q.box(-5.49,3.11,2.356,1.93,.57,.092,0x393a38)
 q.text('值 班 室',-5.49,3.11,2.417,1.39,.345,ivory,0,{modern:true})
 for(let j=0;j<2;j++){
  const x=8.7-j*1.04,z=1.32-j*1.81,w=4.07+j*1.43
  q.block(x,z,w,1.86,-.48,5.69-j*.48,rust)
  q.at(x,5.68-j*.48,z+.93,-PI*.5).profile([[0,-w/2],[1.57,-w/2],[0,w/2]],0,1.84,rust)
  for(let i=1;i<9;i++)q.box(x,i*.61,z+.946,w,.027,.046,0x813f35)
 }
 q.panel(9,2.24,2.305,2.01,3.45,0x333633)
 for(let j=0;j<12;j++)q.box(9,.66+j*.289,2.35,2.055,.058,.19,0x68645c)
 for(const s of [-1,1]){
  const x=s*5.41
  for(const z of [-1.35,1.36]){
   q.block(x,z,1.04,1.048,-.55,4.58,grey)
   for(let j=1;j<8;j++)q.box(x,j*.56,z,1.057,.019,1.066,0x726e65)
  }
 }
 q.box(-.43,4.83,.11,14.27,.914,4.65,0xede9de)
 for(let i=-8;i<9;i++)q.box(-.414+i*.824,4.83,2.446,.019,.913,.014,0x857f6f)
 q.box(0,4.07,.69,8.69,.563,.177,0x252629)
 q.box(5.4,1.72,1.944,.565,2.85,.084,0xbdb6a5)
 const name='安庆市高琦小学'
 for(let j=0;j<name.length;j++)q.text(name[j],5.4,2.786-j*.355,2.008,.311,.324,0x34302a)
 for(let j=0;j<=30;j++){
  const x=(j-15)*.317
  if(!(j%2))q.box(x,.78,1.27,.043,1.59,.087,dark)
  if(j%3===0)q.box(x,.094,1.27,.096,.188,.16,dark)
  if(j<30)for(const s of [-1,1])q.bar([x,.78+s*.567,1.29],[x+.317,.78-s*.567,1.29],.027,.03,dark)
 }
 for(const z of [1.26,1.34])q.box(0,.765,z,9.56,.059,.039,steel)
 q.box(0,.834,1.317,.361,1.548,.263,0x646560)
 q.box(0,1.083,1.466,.214,.423,.047,0x888983)
 q.box(0,1.06,1.76,9.68,.092,.065,0xb44032)
 for(let j=-4;j<5;j++)q.box(j*1.039,1.063,1.805,.314,.081,.022,ivory)
}
function gateRoom(q,x,y,w){
 q.panel(x,y+1.28,.091,w,2.56,0x3f3e38)
 q.panel(x,y+1.26,.126,w-.17,2.32,0x635e56)
 for(let i=0;i<16;i++)q.panel(x,y+.243+i*.133,.142,w-.157,.025,0x484643)
 q.box(x,y+2.62,.27,w+.36,.17,.547,0x8d8071)
}
function oldFlats(q,w,low,high,levels,seed,ochre){
 // Alternate screened balconies with stairwells of perforated concrete.
 const n=max(1,round(w/3.04)),p=w/n,dy=(high-low)/levels
 for(let i=0;i<n;i++){
  const x=p*(i+.5-n*.5),t=seed+17*i
  if(i%6===1&&w>8.57){
   q.box(x,low+(high-low)/2,.034,p*.73,high-low,.082,ochre?0xb29a7a:0xb5b5aa)
   for(let j=0;j<levels;j++){
    const y=low+(j+.514)*dy
    q.panel(x,y,.097,1.42,.799,0x4c4b43)
    for(let k=-2;k<=2;k++){
     q.box(x+k*.31,y,.158,.082,.806,.153,ivory)
     if(k!==2)q.box(x+.164+k*.31,y+(k%2?.21:-.21),.158,.271,.081,.152,ivory)
    }
    for(let k=-1;k<2;k++)q.box(x,y+k*.382,.158,1.36,.063,.151,ivory)
   }
   if(i+1<n)q.pole(x+p*.411,.178,low-.41,high,.052,steel)
   continue
  }
  for(let j=0;j<levels;j++){
   const y=low+(j+.5)*dy,v=t+97*j,W=p*(i%5?.583:.836),height=min(dy*.581,1.762)
   const b=rand(v*7)<.37?.42:.085
   if(b>.4)q.box(x,y,.172,W+.36,height+.44,.431,tint(0xbab7ac,1.03))
   sash(q,x,y,b,W,height,3,steel,rand(v+49)<.28?0x6b7877:0x414a47,{flat:true})
   if(rand(v+3)<.794)grille(q.at(0,0,b),x,y,W+.145,height+.316,.384)
   if(rand(v+5)<.39)ac(q,x+.346,y-height*.5-.411,b+.04,0xb9b7aa)
   if(i%3===0&&j%2===0)q.box(x,y+height/2+.246,b+.35,W+.295,.084,.774,0x7d8682)
   if(i%4===0&&j===1){
    q.bar([x-1.23,y+.21,.945],[x+1.23,y+.21,.945],.028,.026,steel)
    for(let k=0;k<3;k++)q.panel(x+.59*(k-1),y-.188,.968,.536,.806,[0xa7bac0,0x707b86,0xa28477][k])
   }
  }
 }
}
const trims=[0x7d3630,0x6c8b6a,0xa37037,0x244f4d,0x98492e,0x3b505e,0x746151]
function retailers(q,seed,section){
 const w=q.width,n=max(1,round(w/4.31)),p=w/n
 for(let i=0;i<n;i++){
  const x=p*(i+.5-n/2),y=q.hill(x,.38)+.25,t=seed+i*31
  const a=q.at(x,y,0),c=section==='paper'?(i%2?0xb47929:0x924237):trims[t%trims.length]
  a.block(0,.221,p-.022,.59,min(-.28,a.hill(0,.519)-.12),.051,0x777269,0xbeb6a7)
  if(rand(t+12)<.23&&section!=='paper')gateRoom(a,0,0,p-.14)
  else shopWindow(a,p,2.57,t)
  a.box(-p*.5+.062,1.59,.081,.133,3.28,.171,0xbfb4a1)
  fascia(a,0,.14,3.05,p-.05,.813,c,.291)
  for(let k=0;k<4;k++)a.panel(0,2.76+k*.192,.442,p-.086,.016,tint(c,.79))
  const name=section==='paper'?['文 具','书 屋','文具用品','书 刊'][i%4]:['面 馆','早点','米 粉','小 食','文 印','修配','茶 饮','百货','理发'][t%9]
  if(p>2.36&&i%4!==3)a.text(name,0,3.071,.471,min(2.81,p*.645),.492,ivory,0,{modern:i%2===0})
  if(rand(t+35)<.56||section==='paper'){
   a.box(0,2.487,.568,p-.11,.088,1.201,c)
   a.box(0,2.367,1.15,p-.13,.225,.076,tint(c,.84))
   for(const k of [-1,1])a.bar([k*p*.399,2.07,.124],[k*p*.399,2.457,1.02],.039,.04,dark)
  }
  if(section==='paper'&&i%2){
   // Narrow stationery displays and the suspended racks at the lane mouth.
   for(let j=0;j<5;j++){
    a.box(-p*.302,.39+j*.336,.441,1.153,.048,.49,0xb19b76)
    for(let k=-2;k<3;k++)a.box(-p*.302+k*.205,.541+j*.336,.511,.183,.268*rand(t+k+j)+.08,.238,tint(trims[(t+33+j+k)%7],1.34))
   }
  }
 }
}
function nursery(q,h,lv){
 const w=q.width,n=max(1,round(w/3.33)),p=w/n,low=q.hill(0,.4)+.213
 for(let j=0;j<n;j++){
  const x=(j+.5-n*.5)*p
  const c=[0xd9b454,0xbd533f,0x50929a,0xd09e46][j%4]
  q.box(x,(h+low)/2,.093,p-.017,h-low,.218,c)
  for(let i=0;i<lv;i++){
   const y=low+(i+.46)*(h-low)/lv
   sash(q,x,y,.226,p*.62,1.7,4,0x584b3c,glass)
   grille(q.at(0,0,.206),x,y,p*.633,1.76,.176)
  }
 }
 q.box(0,low+3.38,.172,w,.213,.52,0xe2ca95)
}
function academy(q,h,lv){
 const w=q.width,n=max(1,round(w/5.16)),p=w/n,y=q.hill(0,.17)+.171,dy=(h-y-.38)/lv
 for(let j=0;j<lv;j++){
  const Y=y+j*dy
  q.panel(0,Y+dy/2,.022,w,dy,0x6c4938)
  windows(q,0,Y+.69,Y+dy-.38,.04,w-.31,n*5,2,glass)
  for(let k=0;k<=n*4;k++)q.box((k/(n*4)-.5)*(w-.321),Y+dy*.546,.106,.065,dy-1.058,.156,steel)
  q.box(0,Y+dy*.735,.124,w-.32,.061,.149,steel)
  q.box(0,Y+.019,.48,w,.201,.997,ivory)
  if(j)q.box(0,Y+.521,.828,w-.14,.91,.179,0xad4d36)
  if(j)rails(q,0,.81,Y+.892,w-.12,.28,1.11,steel)
 }
 for(let i=0;i<=n;i++)q.box(p*(i-n/2),(y+h)/2,.81,.298,h-y,.423,ivory)
 q.box(0,h-.28,.52,w+.28,.25,1.231,ivory)
}
function observatory(f,h){
 const q=f.at(-4.27,h-.21,1.36)
 q.pole(0,0,-.035,1.06,4.69,0x8c8b86,32)
 q.lathe(0,0,Array.from({length:11},(_,i)=>{
  const a=i*PI/20
  return [1+3.9*sin(a),max(.031,4.5*cos(a))]
 }),0xc3c9cb,32,1,true)
 for(let i=0;i<12;i++){
  const p=q.at(0,0,0,i*PI/6)
  for(let j=0;j<6;j++){
   const pt=k=>[0,1.02+3.92*sin(k*PI/12),4.53*cos(k*PI/12)]
   p.bar(pt(j),pt(j+1),.047,.05,0x888f94)
  }
 }
}
export function schoolLane({f,h,lv,rings,opts,seed,base}){
 const s=opts.section,r=rings[0]
 if(s==='gate'){entry(f);return}
 const ochre=['ochre','stone','brick'].includes(s),campus=['academy','dome'].includes(s)
 const color=campus?0xb45f45:ochre?0xb19b80:s==='arc'?0xbb8d78:s==='paper'?0xc58b7c:s==='colour'?0xcb9953:0xbdbbae
 const roof=s==='corner'?0x4d6989:0x676763
 f.m.prism(rings,f.y+base,f.y+h-.19,color,roof)
 if(s==='dome')observatory(f,h)
 for(let i=0;i<r.length;i++){
  for(const q of facesInClear(f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length])),2.35)){
   const w=q.width
   if(w<.65)continue
   const [k,dist]=near(q),bottom=q.hill(0,.25)+.24,top=h-.357,v=seed+17*i
   q.box(0,h-.252,.13,w+.043,.214,.334,tint(color,.81))
   q.box(0,h-.109,.139,w+.107,.094,.394,tint(color,1.064))
   if(s==='colour'&&k===0&&w>7){nursery(q,h,lv);continue}
   if(campus&&w>9){academy(q,h,lv);continue}
   const shop=(k===0&&dist<9.3||k===1&&s==='corner'||k===2&&s==='west')&&s!=='cages'
   if(k<0||w<2.54||dist>12.3&&!ochre){
    ordinary(q,0,bottom,top,.041,w-.125,max(1,round(w/3.56)),lv,color)
    if(w>9.31&&w<16)for(let j=1;j<lv;j++)ac(q,w*.347,bottom+(top-bottom)*j/lv,.052)
    continue
   }
   const low=bottom+(shop?3.56:0)
   if(shop){
    retailers(q,v,s)
    q.box(0,low,.163,w,.172,.416,ivory)
   }
   if(top-low<1.46||lv===1)continue
   const rows=max(1,lv-Number(shop))
   if(ochre||s==='west'||s==='cages'||k===3)oldFlats(q,w,low,top,rows,v,ochre)
   else{
    homes(q,w,low,top,rows,v,s==='cream'||s==='flats'?'flats':s)
    if(s==='cream'||s==='flats')for(let j=1;j<rows;j++){
     const y=low+(top-low)*j/rows
     q.box(0,y,.418,w,.149,1.04,ivory)
     rails(q,0,.877,y,w,.681,.283,steel)
    }
   }
   q.pole(-w*.5+.216,.195,min(bottom-.31,q.hill(-w*.5)),top,.054,0xb4b6ac,7)
  }
 }
}
