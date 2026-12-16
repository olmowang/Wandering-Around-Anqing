// Small quays are defined by OSM pier rectangles. Gatehouse and landing of pier 9 use additional photographs.
// glTF extras store the continuous vertex runs for each float and hinge. Shores stay put.
export function dockMotion(f,start,index,kind,p,q){
 const n=f.m.total-start
 if(!n)throw Error('empty pontoon')
 ;(f.m.motion??=[]).push([start,n,index,kind,p,q])
}
import {channels,sideways,shoreY} from '../anqing-river/dist/app/landing.js'
import {profile} from './bank-shape.mjs'
import {cos,sin,atan2,PI,tint,clamp,mix,step,hypot} from './architecture.mjs'
import {daduLanding} from './dadukou.mjs'
const {abs,max,min,ceil}=Math
const pale=0xc9cabd,blue=0x386681,bright=0x5897bc,red=0xaa422f,dark=0x39525f,iron=0x66655a,stone=0xa2947c
// Frame at the first end, with local z positive along the bridge.
export function line(f,p,q){
 const [x,y,z]=p,[X,Y,Z]=q
 if(![x,y,z,X,Y,Z].every(Number.isFinite)||y<5.5||Y<5.5||y>26||Y>26||hypot(X-x,Z-z)>160)throw Error('landing: invalid extents '+[...p,...q])
 const length=hypot(X-x,Z-z),g=f.at(x,y,z,-atan2(X-x,Z-z))
 return {g,length,dy:Y-y}
}
export function gangway(f,p,q,w,roof=false,detail=1){
 const vtx=f.m.total
 const {g,length:d,dy}=line(f,p,q),y=t=>dy*t
 const point=(k,t,h=0)=>[k,y(t)+h,t*d]
 const railCol=detail===9?0x4383aa:0xa9b5b2
 g.bar(point(0,0,-.27),point(0,1,-.27),w+.142,.46,dark)
 g.bar(point(0,0,-.015),point(0,1,-.015),w,.106,detail===9?0x7b8182:0x92948f)
 const n=ceil(d/3.81)
 for(let s of [-1,1]){
  const x=(detail===9?1.841:w*.5-.111)*s
  if(detail===9){
   g.bar(point(s*.59,0,.041),point(s*.59,1,.041),.153,.035,0x5d4435)
   g.bar(point(s*.59,0,.065),point(s*.59,1,.065),.033,.022,0xadb2ae)
  }
  g.bar(point(x,0,.116),point(x,1,.116),.227,.329,blue)
  g.bar(point(x,0,1.04),point(x,1,1.04),.111,.086,railCol)
  if(g.med){
   for(let h of [.438,.775])g.bar(point(x,0,h),point(x,1,h),.044,.049,pale)
   for(let h of [-.437,-.143])g.bar(point(s*w*.519,0,h),point(s*w*.519,1,h),.089,.083,0x4e8096)
  }
  for(let j=0;j<=n;j++){
   const t=j/n,H=roof?3.28+(detail===9?.846*(1-t):0):1.125
   g.box(...point(x,t,H/2),.119,H,.126,railCol)
   if(g.med&&j<n){
    g.bar(point(x,t,.182),point(x,(j+1)/n,1.06),.035,.036,bright)
    g.bar(point(x,t,1.06),point(x,(j+1)/n,.182),.035,.036,bright)
    if(g.hi)for(let i=1;i<4;i++)g.box(...point(x,(j+i/4)/n,.593),.047,.917,.048,railCol)
   }
   if(roof&&g.med)g.bar(point(x,t,H-.114),point(0,t,H+.29),.077,.093,pale)
   if(roof&&j===2&&g.hi)g.pole(x,t*d,y(t)+H-.645,y(t)+H-.029,.107,0xe2dcc9,10,7)
  }
  if(roof){
   const xs=detail===9?s*2.275:x*1.173,dh=detail===9?.846:0
   g.face([point(xs,0,3.22+dh),point(xs,1,3.22),point(0,1,3.643),point(0,0,3.643+dh)],0x629bb7,4,[[0,0],[d,0],[d,w/2],[0,w/2]])
   g.bar(point(xs,0,3.186+dh),point(xs,1,3.186),.132,.178,0x427e99)
  }
 }
 if(g.hi&&detail===9)for(let i=1;i<d*2.3;i++){
  const t=i/(d*2.3)
  g.box(...point(0,t,.042),w*.93,.018,.052,i%5?0xafb2a6:iron)
 }
 dockMotion(f,vtx,detail,'walk',p,q)
}
// Pier-edge guide chains, a distinctly visible double course in the street photos.
function chains(f,p,q){
 const [x,y,z]=p,[X,Y,Z]=q
 const n=ceil(hypot(X-x,Z-z)/2.86),N=f.hi?8:3
 const pt=(t,h)=>[mix(x,X,t),mix(y,Y,t)+h,mix(z,Z,t)]
 for(let j=0;j<=n;j++){
  const t=j/n
  f.box(...pt(t,.475),.133,.943,.146,0xa2947d)
  f.box(...pt(t,.954),.153,.192,.161,0xbb523c)
  if(j&&f.med){
   let P=pt((j-1)/n,.783)
   for(let k=1;k<=N;k++){
    let u=k/N,Q=pt((j-1+u)/n,.783-.91*u*(1-u))
    f.beam(P,Q,.023,0x343437,4);P=Q
   }
  }
 }
}
export function ramp(f,nine=true){
 const x=nine?-1647.5:-1777.75,q=profile(x),w=nine?6.42:6.1
 const y0=q.path+.036,high=nine?19.61:22.8,stop=nine?53.19:56.8,landing=nine?10.222:10.11

 const index=nine?9:8,c=channels[index]
 if(abs(x-c.x)>.0001||abs(q.road+high-c.z)>.0001||abs(y0-c.y)>.0001||abs(landing-c.low)>.0001||abs(stop-high-c.length)>.00001)throw Error('quay datum changed')
 const shift=u=>sideways(index,u-high)
 const Y=u=>shoreY(c,u-high)
 const P=(t,d,h=0)=>[x+shift(d)+t,Y(d)+h,profile(x+t).road+d]
 const ds=[q.inner-.112,...c.breaks.map(v=>high+v)]
 const guardSide=(s,u)=>{
  const r=profile(x+w*.5*s)
  const b=mix(r.revet,6.1,clamp((u-r.head)/(r.reach-r.head),0,1))
  const y=u<r.patio?r.entry:u<=r.head+.0001?mix(r.entry,r.benchLevel,(u-r.patio)/(r.head-r.patio)):b
  return max(Y(u)+.187,y+(nine?.068:.142))
 }
 for(let j=1;j<ds.length;j++){
  const u=ds[j-1],v=ds[j],l=w*.5
  if(nine)f.set(13,117)
  f.face([P(-l-.018,u),P(-l-.018,v),P(l+.018,v),P(l+.018,u)],nine?0xbdb6a9:0xb2a696,9)
  if(j===1)f.face([P(-l,u,-.77),P(l,u,-.77),P(l,u),P(-l,u)],stone)
  if(j===ds.length-1)f.face([P(-l,v),P(l,v),P(l,v,-3.57),P(-l,v,-3.57)],stone)
  for(let s of [-1,1]){
   const k=s*(l-.153)
   if(nine&&f.med){
    const railX=U=>s*(1.973+.473*clamp((U-high)/7.1,0,1))
    f.bar(P(railX(u),u,.008),P(railX(v),v,.008),.104,.032,0x725542)
    f.bar(P(railX(u),u,.024),P(railX(v),v,.024),.041,.016,0xab8c6d)
   }
   if(j===1)continue
   const K=(U,t=0,h=0)=>[x+shift(U)+s*(l-.132+t),guardSide(s,U)+h,profile(x+s*l).road+U]
   for(let a of [-.081,.203])f.face([P(k+s*(a+.021),u,nine?-1.657:-.57),P(k+s*(a+.021),v,nine?-1.657:-.57),K(v,a),K(u,a)],0x9f8a71,10)
   f.face([K(u,-.091),K(v,-.091),K(v,.209),K(u,.209)],0xc8b9a2)
   f.bar(K(u,.052,.046),K(v,.052,.046),.412,.14,0xb7ac9d)
   if(u>=high+.5&&v<=q.head+.001)chains(f,K(u,.02,.126),K(v,.02,.126))
   if(nine&&s<0&&v<=q.head+.01)continue
   if(f.med&&u>=high+.18){
    f.beam(P(k-s*.19,u,1.123),P(k-s*.19,v,1.123),.038,0xbfc0b7,6)
    if(v<=q.head+.01)f.beam(P(k-s*.16,u,.548),P(k-s*.16,v,.548),.039,0x959b92,6)
    const N=ceil((v-u)/3)
    for(let a=0;a<N;a++){
     let d=mix(u,v,a/N)
     f.beam(P(k-s*.19,d,0),P(k-s*.19,d,1.124),.041,0x8f9189,5)
    }
   }
  }

 }
 if(nine&&f.med){
  f.set()
  const vtx=f.m.total,count=13,r=c.length-.892
  const rail=(t,y)=>P(0,high+mix(.36,r,t/count),y)
  for(let j=0;j<=count;j++){
   f.box(...rail(j,.478),.069,.971,.077,j%2?red:0xeabf57)
   f.box(...rail(j,.055),.223,.133,.299,iron)
   if(j===count)break
   f.bar(rail(j,.923),rail(j+1,.923),.067,.071,red)
   f.bar(rail(j,.161),rail(j+1,.161),.056,.066,red)
   if(f.hi)for(let i=1;i<8;i++)f.box(...rail(j+i/8,.519),.032,.733,.029,red)
  }
  dockMotion(f,vtx,9,'rail')
  // Three portable barriers lean along the right-hand edge facing downriver.
  // Keep the feet on the slope rather than directly on the horizontal datum.
  const stored=f.m.total
  if(f.hi){
   // Narrow yellow board beside the left handrail in the passenger photo.
   const u=31.716,center=P(2.648,u,.788)
   const g=f.at(...center,.672*PI)
   g.box(0,0,0,.819,1.573,.057,0xd8af41)
   g.box(0,.007,.031,.73,1.449,.026,0xeac355)
   g.box(0,.228,.066,.605,.441,.023,0xe6d6bb)
   for(let k of [-1,1])g.box(k*.309,-.421,.017,.034,.742,.031,0x866745)
   g.box(0,-.142,.061,.513,.041,.033,0xf6ddbc)
  }
  for(let j=0;j<3;j++){
   const u=31.041+j*1.063,k=-2.553-.112*j,a=1.484+j*.104
   const side=t=>[k+cos(a)*t,u+sin(a)*t]
   const here=(t,h)=>P(...side(t),h)
   const col=j===0?0xe0a336:0xa14134
   for(let h of [.171,.847])f.bar(here(-.731,h),here(.731,h),.086,.087,col)
   for(let i=-3;i<=3;i++){
    const x=.239*i
    f.beam(here(x,.135),here(x,.89),.049,col,5)
    if(abs(i)===3){
     f.box(...here(x,.111),.087,.249,.082,col)
     f.box(...here(x,.054),.291,.123,.162,0x534943)
    }
   }
  }
  dockMotion(f,stored,9,'storage')
  for(let s of [-1,1]){
   const U=s===1?34.635:34.474
   const g=f.at(...P(s*(w/2+.379),U),PI+.007)
   const h=q.foot-Y(U)-.17
   g.pole(0,0,h,h+2.978,.064,iron,8)
   g.box(0,h+2.172,0,s===1?.931:.766,s===1?.922:1.369,.083,0xbcb7a5)
   g.box(0,h+2.175,.046,s===1?.875:.711,s===1?.852:1.274,.04,0x284a78)
   if(s<0){
    for(let j=0;j<7;j++)for(let k of [-1,1]){
     g.box(.138*k,h+1.693+j*.16,.076,.115,.097,.014,0xc2d0d9)
     if(f.hi)g.box(.138*k,h+1.71+j*.16,.086,.094,.034,.01,0x5b789b)
    }
   }else{
    g.box(0,h+2.035,.075,.708,.043,.017,0xe3e6ea)
    g.box(0,h+1.929,.075,.594,.043,.017,0xe3e6ea)
    if(f.hi){
     g.beam([0,h+2.349,.072],[0,h+2.349,.094],.194,0xb63430,14,1,.194,true)
     g.beam([0,h+2.349,.093],[0,h+2.349,.105],.153,0xe7e3d8,14,1,.153,true)
     g.bar([-.131,h+2.471,.116],[.131,h+2.203,.116],.046,.044,0xb63831)
    }
   }
  }
 }
 if(nine)f.set()
 return P(0,stop,0)
}

// Blue single-storey waiting shed and raised cabin. The road gate opening remains clear through to the river.
export function pontoon(f,x,y,z,w,d,a=0,variant=0){
 const vtx=f.m.total
 const g=f.at(x,y,z,a),ground=variant===9?0x5190b5:variant===8?0x91998d:0xb8c3bd
 const deck=variant===8?0x4f7360:variant===9?0x5597c4:0x537c87
 // Floating hull, rubbing strakes, bollards and fenders
 g.block(0,0,w-.37,d-.31,-2.179,-.74,0x384850)
 g.block(0,0,w,d,-.84,-.094,deck)
 g.box(0,-.043,0,w+.164,.14,d+.112,0x9a9d90)
 for(let k of [-1,1]){
  g.box(0,-.914,k*d*.496,w+.095,.118,.144,0x252d2b)
  const N=ceil(w/3.45)
  for(let j=0;j<N;j++){
   let u=w*((j+.347)/N-.5)
   if(g.med&&(!(variant===8||variant===9)||abs(u)>3.102)){
    const z=k*(d*.5-.482)
    g.pole(u,z,.01,.351,.133,iron,6)
    g.pole(u,z,.329,.416,.191,0x515752,6)
    let v=k*(d*.5+.119)
    if(j%3!==1){
     g.beam([u,-.754,v],[u,-.754,v+.236*k],.405,0x25282a,8,1,.444,true)
     if(g.hi)g.beam([u,-.754,v+.23*k],[u,-.754,v+.245*k],.238,0x4e5351,8,1,.235,true)
    }
   }
  }
  if(variant!==9){
   g.box(0,.486,k*d*.39,w*.94,.071,.054,0xd1cec0)
   if(g.med)for(let j=0;j<N;j++)g.box(((j+.5)/N-.5)*w,.271,k*d*.39,.067,.564,.073,ground)
  }
 }
 const half=3.7
 const cabin=(back,w,h,off,level,c)=>{
  const y=level+h*.5,z=d*.34
  back.box(0,y,off,w,h,d*.638,c)
  back.box(0,level+h,off,w+.58,.189,d*.727,tint(blue,1.41))
  const n=max(3,Math.floor(w/2.417))
  for(let k of [-1,1]){
   const p=back.at(0,level,off+k*d*.32,k<0?PI:0)
   for(let j=0;j<n;j++){
    let u=((j+.5)/n-.5)*w
    if(j===n-1&&level===0){
     p.panel(u,1.127,.022,1.114,2.32,0x385462)
     p.panel(u,1.642,.05,.905,1.03,0x547c8a,5)
    }else{
     p.panel(u,h*.606,.016,1.46,1.322,0xcee1df)
     p.panel(u,h*.604,.029,1.34,1.225,0x44687a,5)
     if(g.med)p.box(u,h*.604,.047,.053,1.217,.055,0xc5ccc8)
    }
   }
   if(g.hi){
    p.box(0,.185,.008,w,.099,.091,0x436e80)
    p.box(0,h-.277,.035,w,.061,.093,pale)
    p.box(-w*.5+.197,h*.52,.045,.079,h*.977,.095,pale)
   }
  }
 }
 if(variant===9){
  daduLanding(g)
 }else if(variant===8){
  for(let s of [-1,1]){
   const width=w/2-half-1.7
   const t=g.at(s*(half+width/2),0,0)
   cabin(t,width,3.348,.27,0,0xbdc7b5)
   t.box(0,3.612,-d*.088,width+.948,.174,d*.842,0x5888a1)
   for(let k of [-1,1]){
    t.box(0,1.096,k*d*.423,width,.065,.064,pale)
    if(g.med)for(let j=0;j<12;j++)t.box((j/11-.5)*width,.595,k*d*.423,.057,1.031,.054,pale)
   }
  }
  g.box(0,3.441,.001,half*2+.127,.172,d*.968,blue)
  g.box(0,3.302,-d*.38,half*2+.157,.328,.366,dark)
 }else{
  cabin(g,min(w*.639,24.15),3.24,.21,0,0xc5cec4)
  g.box(w*.146,4.54,.83,7.16,2.512,3.39,pale)
  g.box(w*.146,4.84,.831,7.167,.866,3.44,0x4b7685,0,5)
  g.box(w*.146,5.851,.83,7.56,.138,3.94,blue)
  g.pole(w*.104,.83,5.86,9.97,.098,pale)
  g.box(w*.104,8.25,.877,2.23,.15,.111,iron)
 }
 dockMotion(f,vtx,variant,'float')
}
export function cityPiers(anchor){
 // Read an OSM point as an absolute world position in an otherwise local job.
 const pair=(x,z,k=1)=>anchor(x,z,0,0,k).at(-x,0,-z)
 const eighth=pair(-1777.75,3019,0)
 const start=ramp(eighth,false)
 gangway(eighth,start,[-1778.03,8.374,3098.12],5.69,true,8)
 pontoon(eighth,-1778.27,8.374,3106.11,40.44,16.7,.01762,8)
 const marine=pair(-2825,2908,0)
 gangway(marine,[-2822,18.073,2865.48],[-2825.37,8.031,2934.03],6.534,false,1)
 pontoon(marine,-2826.55,8.031,2940.11,65.46,14.21,.04423,1)
 const lower=pair(-4,2974,0)
 gangway(lower,[-2.48,14.435,2936.94],[2.28,8.102,3001.36],4.32,false,0)
 pontoon(lower,15.71,8.102,3006.08,65.23,12.4,-.0728,0)
 // Short shore landings. When the OSM polygon starts on dry land, keep the deck above both cranks in the bank.
 for(let [x,z,X,Z,w] of [[-2491.71,2954.34,-2497.45,2976.3,2.86],[-2074.36,3016.9,-2072.23,3048.4,5.2],[-1910.64,3015.48,-1910.06,3050.89,6.381],[-1805.47,3028,-1807.55,3055.36,4.9]]){
  // The alignment west of the old intake is a flush stair in the slope.
  // Its upper area is seen in the private long-lens view, without a raised metal guard.
  if(x===-2491.71)continue
  const q=profile(x),K=clamp((q.road+q.head-.19-z)/(Z-z),.05,.77)
  const u=mix(x,X,K),v=mix(z,Z,K)
  const y=q.entry+.137,g=pair(u,v)
  const T=profile(u)
  const end=mix(T.revet,6.33,clamp((Z-v)/(T.bank-v),0,1))+.789
  g.bar([x,y-.05,z],[u,q.benchLevel+.083,v],w,.235,0xb2aa96,9)
  const finish=max(end,7.249)
  const steps=ceil((q.benchLevel+.194-finish)/.177)
  const delta=(q.benchLevel+.194-finish)/steps
  for(let j=1;j<=steps;j++){
   let p=k=>[mix(u,X,k/steps),q.benchLevel+.224-delta*j,mix(v,Z,k/steps)]
   g.bar(p(j-1),p(j),w,.343,0xb4aa9c,9)
  }
  const angle=-atan2(X-u,Z-v)
  for(let k of [-1,1]){
   const D=s=>s*w*.48
   const P=(t,dist,h)=>[mix(u,X,t)+cos(angle)*dist,mix(q.benchLevel+.16,finish,t)+h,mix(v,Z,t)+sin(angle)*dist]
   g.bar(P(0,D(k),0),P(1,D(k),0),.22,.46,0x918676)
   g.bar(P(0,D(k),.986),P(1,D(k),.986),.082,.073,pale)
   let n=ceil(hypot(X-u,Z-v)/2.02)
   for(let j=0;j<=n;j++)g.box(...P(j/n,D(k),.5),.074,1.077,.079,iron)
  }
  g.box(X,finish-.189,Z,w+.115,.63,1.54,0x918875,angle)
 }
}
