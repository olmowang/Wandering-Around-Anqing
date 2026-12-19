// The white tower behind the low corner shops is visible from both
// arteries. The roof mast is separate from the estimated building height.
import {ordinary,windows,sash,ac,tint,rand} from './street-walls.mjs'
import {shopWindow} from './market-fronts.mjs'
const white=0xe3e1d8,metal=0x929793,iron=0x626565,mullion=0xcccdc6
function mast(q){
 const pale=0xbdc1ba
 q.box(0,.877,0,4.77,1.82,4.08,0x8c918d)
 q.box(0,1.874,0,4.94,.213,4.29,pale)
 q.pole(0,0,1.74,14.896,.649,metal,12,1,.295)
 for(let k=0;k<6;k++){
  const a=k*Math.PI/3,p=q.at(0,0,0,a)
  p.bar([0,1.829,1.741],[0,8.29,.503],.11,.122,iron)
  for(let j=0;j<6;j++)p.bar([0,1.91+j*1.033,1.714-j*.201],[1.295-j*.148,2.876+j*1.033,.817-j*.099],.055,.062,metal)
 }
 for(const [y,r,n] of [[2.671,2.957,16],[4.38,2.81,16],[9.811,1.696,12],[11.721,1.379,12]]){
  q.pole(0,0,y-.129,y+.057,r,iron,n)
  for(let i=0;i<n;i++){
   const a=i*Math.PI*2/n,p=q.radial(a,r-.118)
   p.box(0,y+.501,0,.051,1.048,.063,pale)
   p.box(0,y+.974,0,2.08*r*Math.tan(Math.PI/n),.068,.058,pale)
   if(i%3===0){
    p.box(0,y+.729,.161,.618,1.684,.218,pale)
    p.box(0,y+.73,.287,.482,1.51,.077,0xd4d8cd)
   }
  }
 }
 for(let i=0;i<3;i++){
  const a=q.radial(i*Math.PI*.62,2.44)
  a.beam([0,3.711,-.211],[0,3.711,.433],.428,0x7c8386,9,1,.826,true)
  a.beam([0,3.711,.431],[0,3.711,.474],.777,0xb6bbb6,11,1,.777,true)
 }
 q.pole(0,0,13.535,17.47,.084,pale,7,1,.032)
 q.pole(0,0,15.03,15.26,.144,0xc0513c,6,7)
}
export function renminMast({f,h,base,rings}){
 const r=rings[0],top=7.641
 f.m.prism(rings,f.y+base,f.y+top,0xb6babc,0x848889)
 for(let j=0;j<r.length;j++){
  const q=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length])),w=q.width
  for(let k=0;k<2;k++){
   const Y=3.702*k
   windows(q,0,Y+.722,Y+3.047,.079,w-.043,Math.max(2,Math.round(w/1.545)),1,0x34444b)
   q.box(0,Y+.637,.124,w+.052,.288,.273,0xb7b4a9)
   q.box(0,Y+3.415,.081,w+.054,.74,.216,0xb6b7b4)
  }
  q.box(0,top-.031,.154,w+.072,.212,.384,0xd2cfc5)
  if(j===4)for(let k=-4;k<=4;k++){
   q.box(k*w/9,3.79,.192,.304,7.731,.461,white)
   if(k%2===0)ac(q,w*k/9+.892,4.01,.177)
  }
 }
 const [x,z]=f.inv(-1321.466,2543.522),a=f.at(x,0,z,.008-f.a),W=30.487,D=14.671
 a.block(0,0,W,D,top-.085,h-.441,white,0xa9aaa3)
 for(let i=0;i<4;i++){
  const w=i%2?D:W,q=a.radial(i*Math.PI/2,(i%2?W:D)/2)
  const N=i%2?3:17,b=w/N,dy=(h-8.746)/10
  for(let j=0;j<10;j++){
   const y=8.125+j*dy
   for(let k=0;k<N;k++){
    const X=(k+.5-N*.5)*b,t=(j*73+i*57+k*103),d=i%2?1.583:b-.253
    const Y=y+dy*.523
    q.panel(X,Y,.039,d,1.718,tint(0x536a71,.734+.463*rand(t)),5)
    q.panel(X,Y+.34,.077,d,.067,iron)
    q.panel(X,Y,.079,.047,1.718,mullion)
    q.box(X,Y-.924,.083,d+.124,.122,.182,mullion)
   }
  }
  for(let j=0;j<=N;j++){
   const X=(j-N*.5)*b
   q.box(X,(h+7.963)/2,.131,i%2?.328:.215,h-8.535,.304,white)
  }
  q.box(0,h-.518,.113,w+.33,.512,.368,white)
  q.box(0,h-.163,-.113,w+.491,.234,.752,0xbfc1bb)
 }
 mast(a.at(-10.14,h-.424,-.171))
 a.block(3.867,1.29,8.839,5.972,h-.44,h+.664,0xc4c6bf)
 for(let i=-1;i<=1;i++)a.box(4.218+i*2.11,h+.813,.737,1.633,.389,2.551,0x818987)
 // Paired dishes on the lower curved western roof.
 for(const [u,v,yaw]of [[-19.316,-1.013,1.846],[-18.021,4.71,.94]]){
  const q=a.at(u,top,v,yaw)
  q.pole(0,0,0,1.687,.123,iron,8)
  q.beam([0,1.294,-.149],[0,1.923,.417],.356,0x848d8b,12,1,1.494,true)
  q.beam([0,1.923,.419],[0,1.968,.46],1.493,white,16,1,1.459,true)
 }
}
function commercial(q,h,east){
 const w=q.width,N=east?5:7,b=w/N,base=q.hill(0,.302)+.228
 for(let i=0;i<N;i++){
  const p=q.at((i+.5-N/2)*b,base,.044)
  shopWindow(p,b,3.29,48+i)
  p.box(-b*.5+.108,1.635,.156,.261,3.539,.341,0x867965)
  p.box(0,3.981,.248,b-.016,1.381,.522,east?0x31629c:0x617d38)
  p.box(0,3.276,.335,b,.153,.715,0x55605c)
  for(let j=0;j<3;j++){
   const y=4.913+(j+.48)*(h-5.158)/3
   sash(p,0,y,.055,b*.583,1.616,3,0x716d64,0x41474b)
   p.box(0,y-.994,.336,b,.563,.761,0x66645f)
   for(let k=-1;k<=1;k++)p.box(0,y-.997+k*.134,.741,b-.046,.043,.11,0x918b80)
  }
 }
 q.text(east?'国 胜 大 药 房':'老 乡 鸡',0,base+4.051,.623,east?10.543:6.327,1.054,white,0,{modern:true})
 q.box(0,h-.16,.111,w+.103,.393,.51,0xb9b3a7)
}
export function yichengRow({f,rings,h,base}){
 const r=rings[0],top=h-.265
 f.m.prism(rings,f.y+base,f.y+top,0xbfb9ae,0x958f84)
 for(let j=0;j<r.length;j++){
  const q=f.edge(f.inv(...r[j]),f.inv(...r[(j+1)%r.length])),w=q.width
  if(j===4||j===5){
   commercial(q,h,j===4);continue
  }
  if(j>1&&j<6){
   ordinary(q,0,.211,top-.334,.028,w-.087,Math.max(1,Math.round(w/3.513)),5,0xbab7af)
   continue
  }
  const N=Math.max(1,Math.round(w/4.2)),b=w/N,D=(top-3.579)/4
  for(let i=0;i<N;i++){
   const x=(i+.5-N*.5)*b
   const p=q.at(x,0,0)
   p.block(-b*.5+.11,.269,.369,.638,base,top,paleStone)
   p.panel(0,1.882,.072,b-.12,3.436,0x917e69)
   if(j!==1||i%3===0)shopWindow(p,b-.18,3.112,76+i)
   for(let k=0;k<4;k++){
    const y=3.461+k*D
    p.panel(0,y+D/2,.044,b-.05,D-.056,0x514e48)
    windows(p,0,y+.329,y+D-.276,.061,b-.578,3,1,0x445158)
    p.box(0,y+.274,.216,b+.031,.587,.463,paleStone)
    p.box(0,y+D-.237,.216,b+.031,.573,.48,paleStone)
    p.box(.484*b,y+D/2,.171,.194,D,.425,0xbfb6a4)
   }
  }
  q.box(0,3.422,.507,w,.285,1.047,0x949794)
  if(j===0||j===6){
   for(let i=0;i<2;i++){
    const y=6.732+i*D
    q.box(-w*.147,y,.596,w*.723,1.267,1.263,0x98a2a4)
    q.box(-w*.147,y+.65,.666,w*.728,.118,1.38,0x7c8486)
   }
  }
  q.box(0,top,.218,w+.137,.346,.608,white)
 }
}
const paleStone=0xd4cbbb
