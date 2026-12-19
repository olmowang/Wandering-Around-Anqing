import {chamferCanopy,podiumWalk} from './chun-front.mjs'
// The light perimeter piers and open lintels above the slab are strongly
// visible from Renmin Road. Keep these even outside the near-window range.
// Heights and joint lines estimated from 2025 photographs.
import {Frame,quadUV,PI,cos,sin,tint,min,max,round,hypot} from './architecture.mjs'
const shell=0xf1f2ec,stone=0xcfd7da,dark=0x5b717e,steel=0x8192a1,glass=0x364c59
export function handOver(m,id,seed,rings,rect,ground,base,h,levels,key){
 const [x,z,w,d,a]=rect,f=new Frame({mesh:m,lod:2},x,ground,z,a)
 const slab=levels>=17,low=levels<=3,rooftop=0xb1b1a9
 const phase=5*(3+(seed%42))
 const set=(v=0)=>f.set(5,phase+v,id)
 const pane=(F,u,y,q,width,height,c,bays,floors,v=0)=>{
  set(v);F.panel(u,y+height/2,q,width,height,c,0,quadUV(bays,floors))
 }
 set()
 if(!slab){
  // Shop floors and canopy lines on the irregular north podium. The bend by
  // Yicheng Road is a separate facet, not the front of a rectangle.
  const floor=levels===5?4.31:levels===3?4.08:4.16
  const tone=low?0x6f8793:0x678497
  for(const ring of rings)for(let i=0;i<ring.length;i++){
   const p=ring[i],q=ring[(i+1)%ring.length]
   const F=f.edge(f.inv(...p),f.inv(...q)),L=F.width
   F.panel(0,(base-ground)*.5,0,L,ground-base+.026,0x726e66)
   if(L<1.33){F.panel(0,h/2,0,L,h,tone);continue}
   const n=max(1,round(L/3.47)),step=L/n
   pane(F,0,0,0,L,floor-.18,0x566671,n*2,1)
   pane(F,0,floor-.18,0,L,h-floor+.18,tone,n*2,levels-1)
   F.box(0,floor,.095,L+.07,.73,.379,0x394954)
   if(L>5.79){
    F.box(0,3.35,.61,L-.17,.153,1.32,glass)
    F.box(0,3.36,1.27,L-.18,.135,.089,steel)
    for(let j=0;j<=n;j++){
     const xi=(j-n*.5)*step
     F.block(xi,.068,.206,.223,.06,h-.11,j%3?steel:stone)
     if(j>0&&j<n)F.block(xi,.13,.307,.296,.05,floor-.29,0x858987)
    }
    for(let j=2;j<levels;j++)F.box(0,j*h/levels,.124,L+.01,.327,.34,0x53616c)
   }
   if(key==='oc-chun-1095'&&(i===0||i===1)){
    podiumWalk(F,L,n,floor,true)
    if(i===0)chamferCanopy(F,L)
   }
   if(key==='oc-chun-1097'&&i===1)podiumWalk(F,L,n,floor)
   F.box(0,h-.13,.11,L+.122,.536,.342,stone)
   F.box(0,h+.138,.09,L+.18,.14,.381,0xdfdfd5)
   if(!low&&L>10){
    F.box(0,h-3.38,.298,L+.6,.32,.82,0xa8b5b6)
    F.box(0,h-3.73,.397,L+.3,.57,.924,0x435b68)
    const n=max(1,round((L-4)/8.4))
    for(let j=0;j<n;j++){
     const x=((j+.5)/n-.5)*(L-4)
     F.block(x,.27,2.279,.534,5.7,10.885,0x455967)
     F.panel(x,8.54,.56,1.819,4.283,0x727e66)
     F.box(x,10.75,.412,2.541,.457,.89,steel)
    }
   }
  }
  m.flat(rings,ground+h,0xd7dad6,2)
  if(!low){
   f.block(0,-3.4,w*.683,7.08,h-.03,h+1.25,0xb5bdbb,0xeaeae1)
   for(let i=-2;i<3;i++)f.block(w*i*.131,-3,3.18,1.528,h+.65,h+1.71,0x878c8c)
  }
  return
 }
 // On the two long elevations the glazing is set back from the end piers.
 // Use procedural windows within each vertical bay to keep the model small.
 const plinth=levels===17?7.6:10.74,shops=levels===17?2:3
 const opening=h-plinth,step=opening/(levels-shops)
 const cut=w*.294,half=w*.5
 f.block(0,0,w,d,base-ground,-.012,0x898a84)
 f.flat([[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]],h,rooftop,2)
 for(let side=0;side<2;side++){
  const F=f.at(0,0,side?-d/2:d/2,side?PI:0)
  const middle=side?.127:.072
  pane(F,0,0,0,w,plinth,dark,round(w/2.48),shops)
  F.box(0,plinth-.16,.075,w+.54,.71,.622,shell)
  F.box(0,plinth-.739,.19,w+.41,.245,.499,steel)
  F.box(0,3.83,.311,w+.4,.278,.854,dark)
  for(let j=-4;j<=4;j++)F.block(w*j/8,.104,.327,.241,-.11,plinth-.56,steel)
  if(side&&key==='oc-chun-1087')podiumWalk(F,w,8,3.92)
  if(!side){
   F.box(0,3.289,1.134,w*.264,.268,2.348,0x546065)
   F.box(0,3.24,2.312,w*.27,.15,.172,0xbdc4c1)
  }
  const cuts=[-half,-cut,-middle*w,middle*w,cut,half]
  for(let i=0;i<cuts.length-1;i++){
   const u=(cuts[i]+cuts[i+1])/2,L=cuts[i+1]-cuts[i]
   pane(F,u,plinth,0,L,opening,i===2?0xa7b1c5:i%2?0x8b9eb2:0xeef0f3,max(2,round(L/(side?2.93:2.61))),levels-shops,i%2?0:3)
  }
  for(const sign of [-1,1]){
   // Long recessed openings and pale cast corner trims.
   F.block(sign*(half-.36),.13,.71,.454,plinth-.25,h+.735,shell)
   F.block(sign*cut,.217,.69,.829,plinth-.16,h+3.726,shell)
   F.block(sign*(cut-.968),.286,1.32,.793,plinth,h+3.625,steel)
   F.block(sign*middle*w,.24,1.36,.838,plinth,h+.06,stone)
   F.block(sign*(half-.259),.21,.39,.847,plinth,h+.85,shell)
   F.block(sign*(cut+.47),.3,.196,.883,plinth,h+3.38,stone)
   F.box(sign*cut,h+3.543,.094,w*.035+.61,.43,.971,shell)
  }
  F.box(0,h+.03,.101,w+.64,.647,.79,stone)
  // Slab lips on the balconies, fading with projection like the main windows.
  for(let j=1;j<levels-shops;j++){
   let y=plinth+j*step
   if(!side)F.box(0,y,.171,w-.53,.212,.485,0xc9cecf)
   else F.box(0,y,.188,w-.16,.428,.579,0xe2e8ee)
  }
  F.box(0,h+3.382,.146,2*cut+.882,.518,.587,stone)
  F.box(0,h+3.669,.128,2*cut+1.014,.146,.742,shell)
  if(side){
   F.block(0,.246,2.064,.88,plinth,h+3.481,steel)
   F.block(0,.627,.338,.157,plinth,h+3.553,shell)
  }
  const E=f.at(side?-w/2:w/2,0,0,side?PI*.5:-PI*.5)
  pane(E,0,0,0,d,plinth,0x687c89,round(d/2.47),shops)
  E.box(0,plinth-.132,.13,d+.44,.536,.433,shell)
  for(const sign of [-1,1])E.panel(sign*.308*d,plinth+opening/2,0,d*.384,opening,shell)
  pane(E,0,plinth,0,d*.232,opening,0x80919d,1,levels-shops)
  E.box(0,h+.089,.059,d+.76,.637,.52,shell)
  for(let k of [-.30,0,.30])E.block(k*d,.03,.38,.402,h+.22,h+1.816,steel)
  E.box(0,h+1.893,.034,d*1.072,.265,.79,dark)
 }
 for(let side of [-1,1]){
  f.block(side*w*.19,-1.64,4.55,4.419,h-.01,h+2.859,0xadb3b3)
  f.box(side*w*.19,h+2.87,-1.64,5.41,.259,5.06,shell)
 }
 f.block(0,-.125,w*.78,2.184,h-.039,h+.616,0x767c7a)
}
