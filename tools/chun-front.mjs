// Dark glazed units on the northern edge of the two blocks. The photographs
// show the geometry of the shop band and lobby, not individual occupiers.
import {min,max,round,rand,tint} from './architecture.mjs'
const steel=0x6e8186,frame=0x364b55,glass=0x344f57,metal=0xb2b2a5,ivory=0xd8d8ce
function lobby(q,W,y){
 const t=q.at(0,y,0)
 const w=W-.488
 t.box(0,.019,.651,w+.276,.175,1.371,0x80817b)
 t.box(0,.067,1.277,w+.374,.106,.158,0xa3a49f)
 t.box(0,1.693,.283,w-.163,3.246,.163,0x2b3a40)
 for(const k of [-1,1]){
  t.panel(k*.221*w,1.448,.383,w*.416,2.566,0x3f5e65,5)
  t.box(k*.013*w,1.463,.412,.047,2.632,.079,steel)
  for(const s of [-1,1])t.box(k*.434*w,1.455,.438+s*.061,.122,2.788,.116,0x988c6d)
  t.box(k*.148,1.335,.578,.055,.876,.051,0xc6b38c)
  for(const h of [.931,1.737])t.box(k*.148,h,.511,.054,.052,.187,0xc6b38c)
  t.box(k*(w*.5-.072),1.725,.481,.24,3.368,.293,ivory)
  t.box(k*(w*.5-.072),.256,.545,.27,.443,.271,steel)
  t.box(k*(w*.5-.072),2.035,.652,.079,.652,.069,0xffdfaa,0,7)
 }
 t.box(0,2.796,.439,w-.36,.087,.116,steel)
 t.panel(0,2.993,.43,w-.443,.284,0x445459,5)
 t.box(0,1.088,.451,w-.559,.092,.037,0x988c71)
 t.box(0,1.099,.469,w-.549,.032,.023,0xc7b894)
}
function display(q,W,y,v){
 const colour=tint(glass,.851+.347*rand(v)),w=W-.263
 const t=q.at(0,y,0)
 t.box(0,.131,.137,w,.286,.451,0x717372)
 t.panel(0,1.661,.265,w-.02,2.833,colour,5)
 for(let j=-1;j<=1;j++)t.box(j*w/3,2.965,.387,.647,.071,.126,0xf4d5a5,0,7)
 for(let j=0;j<=3;j++)t.box((j/3-.5)*w,1.706,.321,.067,2.877,.093,0x686c69)
 t.box(0,2.517,.321,w,.077,.115,steel)
 if(v%3===2){
  for(let i=0;i<4;i++){
   const x=(i-1.5)*w*.232,height=.497+.253*rand(33*i+v)
   t.box(x,height*.5+.246,.369,w*.213,height,.164,0x766d62)
   t.box(x,height+.257,.389,w*.208,.057,.229,0xb5ae9b)
   t.box(x,height+.429,.379,w*.144,.315,.158,tint(0xa5987d,.684+.371*rand(v+i*3)))
  }
 }else if(v%3===0){
  const hue=v%2?0x577e70:0x97674d
  t.box(.098,1.535,.377,min(1.496,w*.651),1.876,.076,hue)
  for(let j=0;j<5;j++)t.panel(.08,1.937-j*.194,.427,(j===1?.547:.712)*min(1,w*.52),.071,0xccbc99)
 }
}
export function podiumWalk(q,w,bays,floor,commercial=false){
 const pitch=w/bays
 q.box(0,3.234,.219,w-.09,.133,.726,0x3a4b4e)
 for(let j=0;j<bays;j++){
  const x=(j+.5-bays*.5)*pitch,y=q.hill(x,.598)+.151
  const t=q.at(x,0,0),door=j===Math.floor(bays*.5)||j%5===1
  if(door)lobby(t,pitch,y)
  else display(t,pitch,y,j+round(w*8.17))
  t.box(-pitch*.471,1.627,.259,.244,3.35,.255,frame)
  t.box(0,floor-.228,.329,pitch-.12,.797,.305,frame)
  t.box(0,3.131,.667,pitch-.206,.16,1.278,frame)
  t.box(0,3.037,1.174,pitch-.309,.031,.073,0xe1c494,0,7)
  if(!commercial){
   t.box(0,4.41,.281,pitch-.274,1.219,.207,0x526264)
   for(let m=0;m<5;m++)t.box(0,3.932+.233*m,.421,pitch-.262,.064,.237,steel)
   for(let k=0;k<12;k++)t.box((k-5.5)*(pitch-.432)/12,6.115,.164,.043,1.991,.101,steel)
  }
 }
 q.box(0,floor+.241,.313,w+.096,.127,.613,commercial?0x6f8a8a:ivory)
 if(!commercial)return
 const span=w/max(1,round(w/8.41))
 for(let j=0;j<w/span-.02;j++){
  const x=(j+.5)*span-w/2
  const t=q.at(x,0,.697)
  for(let k of [-1,1]){
   t.box(k*1.017,8.528,-.026,.119,4.344,.196,0x536966)
   t.box(k*.846,8.528,.003,.039,4.062,.134,metal)
  }
  t.box(0,8.611,-.116,1.581,3.976,.211,0x365647)
  for(let k=-2;k<=2;k++)t.panel(0,8.637+.481*k,.021,k===2?1.188:.948,.076,0x92a688)
 }
}
// A sloped blue-green glass canopy turns with the cut corner.
export function chamferCanopy(q,w){
 const n=max(2,round(w/1.66)),step=(w-.213)/n
 const P=x=>[x,4.563,.333],Q=x=>[x,3.496,2.234]
 for(let i=0;i<n;i++){
  const a=step*(i-n*.5),b=a+step
  q.face([P(a),Q(a),Q(b),P(b)],tint(0x456771,.96+.17*rand(i*54)),5)
  q.face([P(a),P(b),Q(b),Q(a)],frame)
  q.bar(P(a),Q(a),.098,.134,frame)
  q.bar(Q(a),Q(b),.177,.219,steel)
  if(i%2===0)q.bar([a,5.67,.26],Q(a),.052,.043,metal)
 }
 q.bar(P(step*n*.5),Q(step*n*.5),.109,.13,frame)
}
