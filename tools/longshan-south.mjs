// The river end of Longshan Road. Reference view is the western entrance
// under the drum, not the other business in the department store.
import {PI,sin,cos,iron,jamb,granite,sides,faces,ordinary,windows,coping,vent,pent,sash,ac,shops,curves} from './street-walls.mjs'
const stone=0xd8c6a6,edge=0xe6dac1,frieze=0xb1a082,al=0x9ba8aa,deep=0x395262
export function northStar(q,x,y,z,r=1.72){
 // Fluted medallion with alternating rays and relief folds on each point.
 const star=q.at(x,y,z),ring=[]
 for(let i=0;i<20;i++){
  const a=i*PI/10,R=r*(i%2?.591:i%4?.86:1)
  ring.push([sin(a)*R,cos(a)*R,.004])
 }
 for(let i=0;i<20;i++){
  const a=ring[i],b=ring[(i+1)%20]
  star.face([[0,0,.26],b,a],i%2?0xd69a2e:0xffd554,11)
  star.beam(a,b,.019,0xfce78c,4,11)
 }
 star.beam([0,0,.191],[0,0,.281],r*.228,0xf8c74c,16,11,r*.209,true)
 star.beam([0,0,.279],[0,0,.301],r*.148,0xe3a842,12,11,r*.163,true)
}
function litStar(q,x,y,z,r){
 // Solid gold backing seen in daylight. Two runs of coloured tubing edge
 // the eight points of the sign, plus the small curls visible after dark.
 const star=q.at(x,y,z),pal=[0x19c9f1,0x4765ed,0xad41ff,0xf2348e,0xf59522,0xff3931,0x54ed76,0x16b0ec]
 const pt=(i,k,d)=>[r*k*sin(i*Math.PI/8),r*k*cos(i*Math.PI/8),d]
 for(let i=0;i<16;i++){
  const a=pt(i,i%2?.54:1,0),b=pt(i+1,i%2?1:.54,0)
  star.face([[0,0,.069],b,a],0xc78526)
  for(const scale of [.97,.82]){
   const p=pt(i,scale*(i%2?.54:1),.108),q=pt(i+1,scale*(i%2?1:.54),.108)
   star.beam(p,q,.03,pal[Math.floor((i+1)/2)%8],5,6)
  }
  if(i%2)continue
  for(let k=0;k<12;k++){
   const arc=j=>pt(i+.47*sin(j*Math.PI/6),.399+.119*cos(j*Math.PI/6),.122)
   star.beam(arc(k),arc(k+1),.034,pal[i/2],5,6)
  }
  star.beam(pt(i,.503,.124),pt(i,.74,.124),.043,0xffedbb,5,6)
  star.beam(pt(i,.086,.116),pt(i,.262,.116),.061,pal[i/2],5,6)
 }
}
function entrance(q){
 const L=5.26
 q.block(0,.027,6.64,.18,-.36,6.87,stone)
 q.panel(0,2.99,.136,4.93,5.94,0x453d35)
 for(let k of sides){
  q.block(k*2.776,.329,.786,.822,-.281,L+.098,stone)
  for(const [y,d,r] of [[.33,.62,.18],[.742,.21,.13],[4.57,.213,.14],[4.82,.122,.28]])q.box(k*2.77,y,.389,.806+r,d,.89+r,edge)
  q.box(k*2.749,2.8,.838,.144,.87,.138,0x796445)
  q.panel(k*2.734,2.824,.922,.104,.552,0xffdf96,11)
  q.panel(k*1.859,1.707,.166,1.04,3.12,0xb7a782)
  q.panel(k*.624,1.711,.178,1.21,3.094,0x373938,5)
  q.box(k*.17,1.608,.238,.044,.926,.068,0xc69e5d)
 }
 // Shallow arched stone surround over a segmental, ribbed metal canopy.
 const arc=t=>[2.406*Math.sin(t),4.86+1.139*Math.cos(t)]
 for(let i=0;i<12;i++){
  const [a,ya]=arc((i/12-.5)*PI),[b,yb]=arc(((i+1)/12-.5)*PI)
  q.face([[a,ya,.629],[b,yb,.629],[b,6.93,.629],[a,6.93,.629]],i%2?stone:0xcebea2)
  q.face([[a,ya,.136],[b,yb,.136],[b,yb,.63],[a,ya,.63]],frieze)
  q.bar([a,ya,.673],[b,yb,.673],.174,.163,edge)
 }
 for(let [y,h,d,w] of [[6.59,.113,.766,6.51],[6.97,.273,.922,6.84],[7.16,.131,1.037,7.14]])q.box(0,y,d/2,w,h,d,edge)
 const P=(t,b)=>[2.18*cos(b)*sin(t),3.224+1.514*sin(b),.262+2.102*cos(t)*cos(b)]
 for(let j=0;j<18;j++){
  let t=(j/18-.5)*PI,T=t+PI/18
  q.face([[0,3.224,.262],P(t,0),P(T,0)],0x635843)
  q.bar(P(t,0),P(T,0),.087,.106,iron)
  for(let i=0;i<5;i++){
   let lo=1.49*i/5,hi=1.49*(i+1)/5
   q.face([P(t,lo),P(T,lo),P(T,hi),P(t,hi)],0x8b9da4,5)
   q.bar(P(t,lo),P(t,hi),.034,.045,0xc4ccc9)
  }
 }
 q.lathe(0,.365,[[4.723,.26],[4.91,.32],[5.199,.202],[5.57,.42],[5.67,.42]],0x7c725f,12)
 q.box(0,.032,.55,5.18,.327,1.28,granite)
 q.box(0,7.086,1.31,7.01,.214,1.34,stone)
 q.box(0,7.195,1.695,7.08,.164,.723,0xffca71,0,7)
 for(const y of [7.44,8.49])q.box(0,y,1.823,6.85,.041,.066,iron)
 q.text('北极星KTV',0,8.027,1.993,6.65,1.336,0xf03943,0,{modern:true,edge:true,neon:true})
 for(let k=-3;k<=3;k++)q.box(k*.978,7.821,1.867,.044,1.471,.053,iron)
}
function arcade(q,count){
 const step=q.width/count
 for(let j=0;j<count;j++){
  const b=q.at((j+.5-count/2)*step,0,0),r=step*.396
  b.panel(0,2.53,.039,step-.09,5.28,0x493a30)
  windows(b,0,.16,3.27,.092,step-.75,2,1,0x443832)
  for(const side of sides){
   b.block(side*step*.45,.25,step*.112,.773,-.4,5.15,stone)
   b.box(side*step*.45,4.54,.288,step*.177,.3,.943,edge)
  }
  for(let i=0;i<12;i++){
   const p=k=>[r*cos(k*PI/12),4.62+r*.69*sin(k*PI/12),.49]
   const a=p(i),c=p(i+1)
   b.bar(a,c,.26,.205,edge)
   b.face([c,a,[a[0],6.17,.49],[c[0],6.17,.49]],stone)
   for(let k=0;k<3;k++){
    const hood=(i,j)=>[r*.9*cos(i*PI/12)*cos(j*.494),3.41+1.16*sin(j*.494),.1+1.18*sin(i*PI/12)*cos(j*.494)]
    b.face([hood(i+1,k),hood(i,k),hood(i,k+1),hood(i+1,k+1)],i%2?0x907e64:0xc1a786)
    b.bar(hood(i,k),hood(i,k+1),.042,.043,0xe2ccb1)
   }
  }
 }
 for(const y of [5.98,6.28,6.72,6.95])q.box(0,y,.217,q.width+.24,.194,.875,edge)
}
export function star({f,h,w,d,base,wall,roof,lv,rings}){
 const r=rings[0],top=h-.38
 f.m.prism(rings,f.y+base,f.y+top,0x979c99,roof)
 for(let i=0;i<r.length;i++){
  const q=f.edge(f.inv(...r[i]),f.inv(...r[(i+1)%r.length])),W=q.width
  q.box(0,top,.039,W+.12,.251,.394,al)
  if(i===1){
   entrance(q)
   const R=5.11
   curves(q,0,-3.51,R,-1.014,1.014,20,(b,v,j)=>{
    windows(b,0,7.21,top-.28,.027,v+.018,1,7,deep)
    for(const y of [8.83,12.14,15.52,18.82,21.48]){
     b.box(0,y,.071,v+.018,1.62,.167,0xabb0ab)
     b.box(0,y-.794,.161,v+.028,.077,.11,al)
     for(const x of [-.15,0,.15])b.box(x,y-.775,.221,.064,.069,.036,0xffbb6e,0,7)
    }
   })
   for(const k of sides)q.box(k*1.06,12.76,1.765,.069,5.21,.068,iron)
   litStar(q,0,13.16,1.916,3.1)
  }else if(i===0||i===2){
   arcade(q,i===0?7:4)
   const n=i===0?4:3
   for(let j=0;j<n;j++){
    const a=q.at((j+.5-n/2)*(W-1.05)/n,0,0),span=(W-1.05)/n
    curves(a,0,-span*.47,span*.589,-.69,.69,8,(b,v)=>{
     windows(b,0,7.14,top-.79,.043,v+.019,1,5,0x496679)
     for(const y of [9.21,12.54,15.85,19.28])b.box(0,y,.089,v+.021,.469,.152,al)
    })
   }
   if(i===0)q.text('北极星KTV',1.62,7.786,.856,9.1,1.09,0xec4048,0,{modern:true,neon:true})
  }else ordinary(q,0,.41,h-.78,.029,W-.21,Math.round(W/3.48),lv,wall)
 }
 pent(f,-w*.223,-d*.13,7.67,4.14,top,2.981,0xb8b8ae)
 vent(f,5.9,-1.72,4.33,2.98,top,1.508)
}
export function lodge({f,w,d,h,wall,roof,base}){
 const [a,b,c,e]=faces(f,w,d)
 f.block(0,0,w,d,base,h-.29,wall,roof)
 shops(a,-w*.5+.132,w*.5-.132,6,3.972,[0x886350,0x4e5358,0x72473b,0x5a645d])
 for(let u of [b,c,e])ordinary(u,0,.22,h-.34,.026,u.width-.507,Math.round(u.width/3.36),5,wall)
 const r=w/8
 for(let i=0;i<8;i++){
  const x=(i-3.5)*r
  for(let j=0;j<4;j++){
   const y=5.47+j*2.918
   sash(a,x,y,.024,r*.709,1.583,3,0xd1cfbd,0x607685)
   if(i%4===1&&j!==2)ac(a,x+1.14,y-1.09,.07)
  }
 }
 for(let y of [4.032,h-.279])a.box(0,y,.216,w+.33,.318,.766,jamb)
 coping(f,w,d,h-.291,.396,wall)
 pent(f,w*.272,-1.774,5.58,4.041,h-.302,2.644,wall)
}
