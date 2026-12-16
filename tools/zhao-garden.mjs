import {PI,TAU,step,tint,rand,mix,cos,sin,rect,stairs,lattice,railing,circle,clamp} from './architecture.mjs'
import {plinth,oval,stroke,scroll} from './ornaments.mjs'
import {roof} from './traditional.mjs'
import {tiledWall,lime,timberWing} from './compound.mjs'
import {stand,silk} from './zhao-hall.mjs'
import {corridor} from './zhao-yard.mjs'
const brick=0x908878,wood=0x584038,seat=0x705040,ash=0xaeaba2,cap=0x686863
const angle=TAU/6
function pavilion(g){
 // Continuous concave hexagonal roof with elliptical, raised eaves and real hips.
 const r=1.906,R=3.184,h=3.549
 let d=r*cos(angle*.5),rise=1.736
 const sides=6,ph=-angle*.5
 g.prism(circle(0,0,2.767,6,ph),-.687,.129,0x8a8277,0xbcb7a8,9)
 g.prism(circle(0,0,2.848,6,ph),.129,.224,0xada69a,0xcac4b6,9)
 let j=0
 for(let i=0;i<6;i++){
  const f=g.at(0,0,0,i*angle)
  const p=f.at(-r*.5,.211,d)
  stand(p,h-.132,wood,.106)
  let sill=f.at(0,.211,d)
  sill.box(0,2.971,0,r+.199,.227,.191,wood)
  sill.box(0,3.174,0,r+.241,.099,.223,0x6c392e)
  if(i===0){
   sill.box(0,2.898,.11,1.163,.423,.123,0x302927)
   sill.text('拜石',0,2.891,.19,.731,.253,0xbe9b63,0,{rtl:true})
   for(let k of [-1,1]){
    sill.box(k*.953,1.392,.104,.174,2.21,.077,0x342524)
    sill.text(k===1?'必須學而不厭':'才能誨人不倦',k*.953,1.392,.153,.162,2.037,0xbd9e76,0,{vertical:true,bold:false})
   }
  }
  if(i!==0&&i!==5){
   sill.box(0,.483,-.092,r,.103,.389,seat)
   sill.box(0,.159,-.096,r,.093,.163,wood)
   sill.box(0,.966,.212,r+.166,.057,.083,seat)
   for(let k of [-1,1]){
    sill.box(k*.608,.214,-.13,.106,.448,.111,wood)
    if(g.hi){
     let p=f.at(.454*k,.224,d-.03)
     p.lathe(0,0,[[0,.122],[.056,.13],[.11,.084],[.319,.112],[.392,.146],[.428,.139]],0x9a9891,7)
    }
    sill.box(k*.835,.439,.065,.094,.84,.162,wood)
   }
   if(f.hi)for(let m=-5;m<=5;m++){
    let x=m*.153
    sill.bar([x,.503,.044],[x,.634,.112],.032,.041,wood)
    sill.bar([x,.634,.112],[x,.946,.212],.034,.041,seat)
   }
  }
  if(f.med){
   sill.box(0,2.519,0,r-.048,.063,.06,seat)
   for(let k of [-1,1]){
    sill.bar([k*.931,2.114,.057],[k*.581,2.687,.057],.071,.061,wood)
    if(g.hi)scroll(sill,k*.896,2.453,.092,.178,0x7f4c36,.019,.02,k,1.262,12)
    sill.bar([k*.895,2.665,.066],[k*1.469,3.314,1.12],.071,.071,wood)
    for(let j=0;j<3;j++)sill.box(k*(.946+j*.155),2.851+j*.119,.168+j*.267,.341,.093,.291,seat)
   }
   if(g.hi)for(let j=-3;j<=3;j++){
    let u=j*.254
    for(let s of [-1,1]){
     sill.box(u+.109*s,2.665,.006,.023,.244,.053,wood)
     sill.box(u,2.665+.11*s,.009,.224,.025,.061,wood)
     sill.box(u+.031*s,2.665+.051*s,.003,.132,.024,.059,tint(seat,.955))
     sill.box(u-.037*s,2.656+.033*s,.002,.024,.068,.061,seat)
    }
   }
  }
  const P=(u,v,t=0)=>{
   let e=R*(1.-v)
   return [u*e*.5,h+rise*(.171*v+.829*v*v)+.441*Math.abs(u)**3.83*(1.-v)**1.669+t,e*.8660254]
  }
  let n=f.hi?15:7,m=f.hi?7:4
  for(let a=0;a<n;a++){
   const u=2*a/n-1,U=2*(a+1)/n-1
   f.bar(P(u,0,-.091),P(U,0,-.091),.119,.194,wood)
   if(f.hi){
    f.beam(P(u,0,.012),P(u,.128,.033),.075,0x737574,7,1,.053,true)
    f.beam(P(u,0,.019),[P(u,0)[0],P(u,0)[1]+.016,P(u,0)[2]+.044],.061,0x555653,6,1,.067,true)
    f.beam(P(u,0,-.065),P(U,0,-.065),.069,0x847c70,5)
   }
   for(let b=0;b<m;b++){
    const v=b/m,V=(b+1)/m,q=[[u,v],[U,v],[U,V],[u,V]]
    f.face(q.map(([o,t])=>P(o,t)),cap,14,q.map(([o,t])=>[(o*.5+.5)*14,t*12]))
    if(f.med)f.face(q.map(([o,t])=>P(o,t,-.174)).reverse(),wood)
    if(a===0){
     f.beam(P(u,v,.061),P(u,V,.061),.104,0x64645e,f.med?7:4,1,.101)
     f.beam(P(u,v,-.113),P(u,V,-.113),.087,0x58352d,5)
    }
   }
  }
  f.beam(P(-1.,0,.067),[-R*.55,h+.721,R*.941],.105,0x625e58,6,1,.05,true)
 }
 g.lathe(0,0,[[5.06,.321],[5.257,.292],[5.313,.232],[5.351,.121],[5.757,.116],[5.80,.085]],0x47443e,12,1,true)
 g.pole(0,0,.203,.917,.191,0x74736e,8,1,.241)
 g.pole(0,0,.918,1.027,.558,0x87887e,12)
 for(let k of [0,2,4])g.radial(k*angle,.914).lathe(0,0,[[.206,.164],[.264,.216],[.38,.142],[.574,.167],[.667,.232],[.763,.233],[.763,0]],0x817e74,9)
 stairs(g.at(0,-.342,3.573),1.742,.566,1.121,{n:3,c:0x99998e,side:.234})
 if(g.med)for(let j=0;j<3;j++)g.box(0,-.218+.189*j,3.576-.374*j,1.739,.044,.049,0x625f5b)
 if(g.hi){
  const slab=g.at(0,-.45,4.74)
  slab.box(0,-.041,-.215,2.074,.144,2.121,0xb39264)
  for(let x of [-.613,.603])for(let j=0;j<7;j++){
   let p=slab.at(x,.036,x>0?.141:-.566,j*TAU/7)
   oval(p,0,.005,.073,.064,.021,.126,0x575247,5)
   if(j===1)p.pole(0,0,.023,.037,.044,0xc8a259,7)
  }
  g.box(0,-.526,3.157,2.283,.209,1.196,0x857855)
 }
}
// Uniform scaling of the original six-sided timber model about its base.
// Use the same matrix for the raised lettering, preserving reading order.
function inGarden(g,s){
 let m=g.m,begin=m.data.length,ts=g.job.inscriptions,j0=ts.length
 pavilion(g)
 const C=g.P(0,0,0)
 for(let i=begin;i<m.data.length;i+=11)for(let k=0;k<3;k++)m.data[i+k]=mix(C[k],m.data[i+k],s)
 for(let j=j0;j<ts.length;j++){
  const a=ts[j]
  for(let k=0;k<3;k++)a[k+1]=mix(C[k],a[k+1],s)
  a[5]*=s;a[6]*=s
 }
}
function gardenLamp(g){
 const metal=0x383837
 g.lathe(0,0,[[0,.118],[.073,.126],[.12,.093],[.488,.073],[2.973,.052],[3.216,.043],[3.274,.066],[3.401,.034]],metal,9,1,true)
 if(!g.med)return
 for(let u of [.082,.476,2.563,2.666,3.,3.262])g.pole(0,0,u-.017,u+.017,u<.558?.091:.071,0x49443e,10)
 for(let k of [-1,1]){
  const a=g.at(.398*k,2.773,0)
  a.loft(rect(0,0,.17,.17),rect(0,0,.371,.371),0,.448,0xf5e4b8,6)
  a.box(0,.447,0,.446,.047,.44,metal)
  a.box(0,.503,0,.385,.071,.381,0x484744)
  a.loft(rect(0,0,.381,.381),rect(0,0,.066,.066),.535,.638,metal)
  a.pole(0,0,.607,.709,.032,metal,6)
  for(let s of [-1,1])for(let m of [-1,1])a.beam([.087*s,0,.087*m],[.183*s,.446,.183*m],.014,metal,5)
  a.box(0,-.016,0,.213,.048,.213,metal)
  a.pole(0,0,-.119,0,.039,metal,8)
  if(g.hi){
   let pts=[[.042,2.761],[.167,2.789],[.226,2.727],[.203,2.622],[.183,2.501],[.264,2.416],[.393,2.431],[.434,2.54],[.502,2.576],[.541,2.526],[.519,2.493]]
   stroke(g,pts.map(([x,y])=>[x*k*.956,y+.089,0]),metal,.021,.021,5)
   g.bar([k*.061,2.502,0],[k*.229,2.453,0],.026,.026,metal)
   scroll(g,k*.098,2.637,0,.078,metal,.013,1,k,1.22,10)
   g.pole(0,0,3.312,3.408,.045,metal,9)
  }
 }
}
function pool(f){
 // West edge and red safety ring are visible in the oblique corridor view.
 const pond=[[-12.67,-32.004],[-7.476,-32.22],[-4.99,-29.574],[-4.953,-22.811],[-6.524,-18.606],[-8.651,-18.892],[-9.757,-20.534],[-9.971,-22.082],[-12.955,-22.697],[-14.666,-20.281],[-16.347,-21.877],[-16.412,-24.004],[-15.437,-26.837],[-13.281,-27.479],[-12.812,-28.981]]
 f.prism(pond,-.335,1.106,0x5b5950,0x526f60,5)
 for(let j=0;j<pond.length;j++){
  let p=pond[j],q=pond[(j+1)%pond.length]
  if(j<3||j>12){
   let g=f.edge(p,q,-.044,1.311)
   g.block(0,0,g.width+.053,.406,-.588,.064,0x85847f,0xa7a295)
   railing(g,g.width,.081,{c:0xaaa7a1,span:1.828,h:.819,solid:true})
   if(f.hi)for(let i=.816;i<g.width-.398;i+=1.648)g.box(i-g.width*.5,.544,.052,1.038,.29,.031,0x918e85)
  }else{
   let n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.621)
   for(let m=0;m<n;m++){
    let x=mix(p[0],q[0],m/n),z=mix(p[1],q[1],m/n)
    if((x< -14.151&&x> -15.918)||Math.abs(x+11.343)<1.234&&z> -22)continue
    oval(f,x,1.026,z,.462,.183+rand(j*57+m)*.196,.362,tint(0x948b75,.715+rand(j*136+m*43)*.291),6)
   }
  }
 }
 if(f.hi){
  let a=f.at(-12.811,1.93,-28.147,-.502)
  for(let i=0;i<28;i++){
   const pt=j=>[.339*sin(j*TAU/28),.339*cos(j*TAU/28),0]
   a.beam(pt(i),pt(i+1),.067,i%7===1?0xede2cd:0xac2f1f,5)
  }
 }
 // The narrow plank bridge is parallel to the pavilion's western edge in
 // 042 and connects two stretches of shoreline. It does not enter the seat.
 let g=f.at(-15.644,1.164,-20.266,.214)
 const n=38,y=t=>.606*sin(PI*t/n)+.237*t/n,w=1.429
 for(let i=0;i<n;i++){
  let z=-i*.208,u=y(i),v=y(i+1)
  g.bar([0,u,z],[0,v,z-.201],w,.079,tint(0xc1b19b,.833+rand(i*81)*.233))
  for(let s of [-1,1]){
   let x=s*.683
   g.bar([x,u+.089,z+.004],[x,v+.089,z-.211],.135,.167,0x604d3e)
   g.bar([x,u-.091,z+.003],[x,v-.093,z-.218],.181,.174,0x655343)
   if(i%7===4)g.box(x*.824,(u-.176)*.5,z,.137,u+.197,.145,0x685544)
  }
 }
}
export function garden(f){
 // Local courtyard datum measured from the origin, with the water slightly below the path.
 f.set(7,96)
 f.block(-10.637,-25.371,20.896,30.881,-.826,1.058,0x736d52,0x869350)
 f.set()
 f.block(-10.637,-36.181,20.896,8.926,-.826,1.287,0x736d52,0x978e77,0,9)
 tiledWall(f.at(-10.737,0,-40.622),20.844,5.483)
 let west=f.at(-20.015,1.904,-24.451,-PI*.5)
 corridor(west,31.72,2.151,3.151,false)
 west.block(0,.884,31.72,.573,-1.168,.107,0x807972,0xa39989)
 west.block(0,.079,31.72,1.876,-1.78,-.675,0x827d70)
 for(let i=0;i<10;i++){
  const g=west.at(-14.274+i*3.172,.141,.99)
  if(i===9||i===0)continue
  g.box(0,.821,0,3.154,.077,.089,wood)
  g.box(0,.147,0,3.154,.078,.114,wood)
  if(g.med)for(let k of [-1,1])for(let j=0;j<3;j++){
   let x=j*1.034-1.034
   g.bar([x-.514*k,.16,0],[x+.513*k,.799,0],.046,.047,wood)
  }
 }
 for(let z of [-37.73,-10.8])stairs(f.at(-17.537,1.059,z,PI*-.5),2.302,.981,1.521,{c:ash,n:6,side:.123})
 for(let j=-5;j<=5;j++){
  let x=j*2.71
  west.box(x,1.472,-.889,1.974,1.838,.091,0x504e49)
  if(f.hi){
   west.box(x,1.467,-.828,1.779,1.666,.037,0x9b8870)
   for(let i=-3;i<=3;i++)west.box(x+i*.206,1.487,-.794,.071,1.401,.019,tint(0x5c4e39,rand(i*113+j*171)*.381+.771))
  }
 }
 // The west rear hall is three bays wide, with openwork on the gallery above.
 let north=f.at(-5.716,1.12,-37.722)
 timberWing(north,10.19,5.554,6.657,2,{bays:3,rise:2.146,wood:0x5a3328,body:0xddd4be,tiles:cap,base:.242})
 north.set(7,4)
 north.block(-5.067,0,.372,5.698,-.46,8.428,0x958a77,0x655e58,0,10)
 north.block(-5.067,.794,.372,5.093,7.989,8.027,0x928574,0x544f47,0,10)
 north.block(0,2.577,9.965,.379,-.145,.958,0xa69e91,0x736a5a,0,10)
 north.set()
 north.box(-5.07,8.443,-.181,.569,.14,5.59,0x52544f)
 north.box(-5.07,8.572,-.202,.361,.167,5.65,0x65655d)
 north.box(0,4.879,2.46,9.717,2.231,.165,0x302322)
 north.box(0,3.793,2.877,9.988,.267,.214,0x5a3932)
 for(let k of [-4.963,-1.641,1.641,4.963])stand(north.at(k,.217,2.726),6.209,0x643830,.103)
 for(let i=0;i<8;i++)silk(north,(i-3.5)*1.186,2.56,2.913,0xf2deb2,.116,.357)
 for(let i=-1;i<=1;i++){
  let g=north.at(i*3.282,3.754,2.842)
  g.box(0,0,0,3.282,1.027,.161,0x492e27)
  if(g.hi)for(let k=-5;k<=5;k++){
   const p=g.at(k*.298,0,.096)
   for(let s of [-1,1]){
    p.box(.133*s,-.016,.019,.026,.687,.026,0x96604c)
    p.box(0,.31*s,.017,.287,.029,.031,0xa66a53)
    p.box(-.031*s,.194*s,.021,.192,.033,.034,0x8e543f)
    p.box(-.093*s,.101*s,.01,.03,.191,.026,0xa66e59)
    p.box(0,.04*s,.026,.21,.039,.036,0x9b5a4c)
   }
  }
 }
 if(f.med){
  for(let [x,z,y,r] of [[-15.151,-32.286,1.057,6.203],[-6.172,-16.538,1.044,4.417],[-4.202,-27.533,1.032,6.417],[-17.511,-21.49,1.032,1.852]]){
   f.tree(x,z,y,r,2,1.097,.958)
  }
  for(let i=0;i<31;i++){
   let x=-18.237+Math.floor(i/6)*.336,z=-19.431+(i%6)*.527
   oval(f,x,1.08,z,.496,.239+rand(i+47)*.176,.38,tint(0x64723e,.71+.512*rand(i*821)),7)
  }
  for(let i=0;i<12;i++){
   let a=rand(i*123)*.336-.143
   let g=f.at(-12.613+.581*sin(i*.61+.62),0,-20.53+i*.681,a)
   let p=Array.from({length:8},(_,j)=>{
    const a=PI*j*.25,r=.873+.297*rand(i*129+j*23+41);return [.52*r*sin(a),.307*r*cos(a)]
   })
   g.prism(p,1.011,1.099,tint(0xb0aaa2,.841+rand(i*721)*.247))
  }
 }
 if(f.med)bankPlants(f)
 pool(f);inGarden(f.at(-11.784,1.392,-23.988,-.23),.837)
 // The stair lands on gravel above, not through, the curved pond margin.
 f.block(-11.132,-20.484,2.517,1.816,.413,1.064,0x79654b,0xb0946b)
 if(f.med){
  for(let [x,z,r] of [[-10.147,-22.308,.34],[-12.594,-22.491,.381],[-13.349,-21.942,.293],[-13.51,-21.448,.283],[-10.079,-21.748,.216]]){
   let g=f.at(x,1.051,z)
   bushStand(g,Math.round(x*313),r*1.9,r,0x787638)
  }
  for(let i=0;i<5;i++){
   let t=f.at(-14.126-.599*i,1.035,-30.703+.294*i)
   let q=f.at(-15.133-.573*i,1.021,-31.887+.442*i)
   oval(t,0,0,0,.796,.121,.442,tint(0xa8a293,.927+.174*rand(i+7)),5)
   oval(q,0,0,0,.557,.129,.396,tint(0xab9983,.902+.147*rand(i+1)),5)
  }
  let portal=f.at(-15.828,1.064,-36.3)
  for(let i=-2;i<=2;i++){
   const g=portal.at(i*1.566,0,0)
   g.set(7,4)
   g.block(0,0,1.852,.257,-.199,.677,0x978571,0x7f7161,0,10)
   g.set()
   g.box(0,.678,0,1.852,.083,.359,0x656257)
   g.box(0,1.487,0,.186,2.137,.191,0x5d473f)
  }
 }
 if(f.med)gardenLamp(f.at(-12.686,1.049,-18.446,.053))
}


function bushStand(g,seed,w,h,colour){
 // A compact silhouette under a ragged margin of individual leaflets.
 const rnd=()=>rand(seed+=289)
 oval(g,0,h*.457,0,w*.58,h*.453,w*.526,colour,5)
 if(!g.hi)return
 for(let i=0;i<69;i++){
  let a=i*2.4014,u=rnd()*.87+.087
  let radius=.517*w*Math.sqrt(1-u*u)
  let p=g.at(radius*sin(a),h*(.458+u*.428),radius*cos(a),-a)
  let tone=tint(colour,.75+rnd()*.526+.066*u)
  for(let s of [-1,1]){
   let x=.052*s,z=.127+rnd()*.122
   p.face([[0,0,-.041],[-.069,.099,z*.388],[x,.105*u,z],[.041,.05,z*.342]],tone)
  }
 }
}
function rock(g,seed,r,h){
 const n=9
 let prev,colour=0xa3a098
 for(let j=0;j<5;j++){
  const slice=[]
  for(let k=0;k<n;k++){
   const t=TAU*(k+.14*Math.sin(j))/n,s=rand(seed+k*97+j*441)
   let R=r*(.732+.321*s)*[.77,1,.86,.96,.624][j]
   slice.push([sin(t)*R+.257*r*sin(j*1.83),h*(j*.22+s*.151-.033),cos(t)*R*.783])
  }
  if(prev)for(let i=0;i<n;i++){
   let k=(i+1)%n
   g.face([prev[i],prev[k],slice[k],slice[i]],tint(colour,.618+rand(921*i+seed+321*j)*.561),1)
  }
  prev=slice
 }
 for(let j=0;j<n;j++)g.face([prev[j],prev[(j+1)%n],[0,h,0]],tint(colour,.801+rand(j+seed)*.352))
}
function bankPlants(f){
 for(let [i,[x,z,h,r]] of [[-17.711,-24.491,.93,.44],[-17.32,-24.642,1.21,.37],[-17.112,-24.111,.62,.36],[-17.496,-23.991,.45,.43],[-16.433,-31.472,.773,.38],[-16.755,-31.581,.612,.275],[-13.126,-28.259,.39,.34],[-8.511,-18.508,.552,.438],[-8.958,-18.208,.374,.253]].entries())rock(f.at(x,1.02,z),i*181+43,r,h)
 if(!f.hi)return
 for(let j=0;j<39;j++){
  let x=-18.273+rand(43*j+123)*1.177,z=-35.64+rand(79*j+95)*15.318
  if(x> -17.84&&z< -31.7)continue
  bushStand(f.at(x,1.038,z),918+j,.548+.972*rand(29*j+34),.334+.713*rand(j*77),j%3===2?0x5b6931:0x768338)
 }
 const bunch=(x,z,i,y=1.049,k=1)=>{
  let rnd=()=>rand(i+=119)
  let g=f.at(x,y,z)
  for(let j=0;j<19;j++){
   let r=k*(.077+rnd()*.216),a=j*2.4,u=r*sin(a),v=r*cos(a)
   let p=g.at(u,0,v,-a+.467)
   let s=k*(.142+.298*rnd()),d=.532*r,b=k*.019
   p.face([[0,-.026,0],[-b,s*.739,d*.333],[b*.17,s,d+.076],[b*.687,s*.733,d*.333]],tint(0x7b8739,.689+.613*rnd()))
  }
 }
 for(let i=0;i<106;i++){
  let v=rand(i*317+57),n=rand(i*333+59)
  if(i<44)bunch(-17.445+v*1.262,-30.217+n*10.778,i*761)
  else if(i<66)bunch(-16.877+v*3.516,-30.847+n*3.198,i*761,1.057,.957)
  else if(i<90)bunch((i%2?-13.611:-9.938)+v*.661,-21.926+n*1.22,i*761,1.048,.74)
  else bunch(-14.967+v*3.579,-19.684+n*1.438,i*761,1.045,.416)
 }
 for(let [x,z,h]of [[-14.214,-30.151,1.934],[-6.274,-31.487,2.287]]){
  let g=f.at(x,1.077,z),tone=0x68543f
  g.beam([0,0,0],[-.138,.651*h,.187],.052,tone,6,1,.045)
  g.beam([-.138,.651*h,.187],[.139,h,0],.051,tone,6,1,.033)
  for(let j=0;j<44;j++){
   let a=j*2.397,r=.394+.662*rand(j*833+95)
   const H=h*(.076+.103*rand(j*391+82))
   let b=[[.121,.83*h,.061],[.328*r,h+.216*H,.04],[r*.731,h+H,-.097],[r,h,.076],[r*1.116,h-.49-.986*r,.14]]
   let t=g.at(0,0,0,a)
   for(let k=0;k<4;k++)t.beam(b[k],b[k+1],.017-.0026*k,tint(tone,1+.112*k),3)
   for(let k=0;k<4;k++)t.face([[r-.011,h-.047*k,0],[r+.041,h-.191*k-.12,.121],[r*1.07,h-.261*k-.227,.126]],tint(0x797239,.88+rand(k*j+76)*.473))
  }
 }
}
