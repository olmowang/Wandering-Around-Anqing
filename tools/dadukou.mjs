// Ferry assemblage inside the pier 9 model, built in the local deck axes.
// Ramp angle estimated from photographs.
// The river-facing side, plan dimensions and colour below water are estimates.
// No hull identity or sailing schedule is assigned.
import {PI,cos,sin,ceil,tint,mix} from './architecture.mjs'
const navy=0x265777,blue=0x4389b2,azure=0x659ab9,edge=0xb5c7c9,white=0xe2e3da,black=0x303a3f,glass=0x344951,steel=0x648496,rail=0xacc3c9
function bars(f,x,y,z,w,h,c,n,post=.05){
 f.box(x,y+h,z,w,.054,.061,c)
 if(!f.med)return
 f.box(x,y+h*.509,z,w,.042,.046,c)
 if(f.hi)f.box(x,y+h*.239,z,w,.033,.037,c)
 for(let j=0;j<=n;j++)f.box(x+(j/n-.5)*w,y+h*.502,z,post,h,post,c)
}
function buoy(f,x,y,z,r=.438){
 const n=f.hi?16:8
 let last=[x+r,y,z]
 for(let j=1;j<=n;j++){
  const u=2*PI*j/n,pt=[x+r*cos(u),y+r*sin(u),z]
  f.beam(last,pt,.067,(j-1)%(n/4)===0?0xe8d0aa:0xd65335,5)
  last=pt
 }
}
function pane(f,x,y,z,w,h,c=white,shade=glass){
 if(!f.med){f.panel(x,y,z,w,h,shade,5);return}
 f.panel(x,y,z,w,h,c)
 f.panel(x,y,z+.019,w-.141,h-.112,shade,5)
 f.box(x,y,z+.036,.041,h,.046,c)
 if(f.hi){
  f.box(x,y+h*.51,z+.052,w+.082,.068,.152,c)
  f.box(x,y-h*.516,z+.033,w+.027,.045,.129,c)
 }
}
function passenger(f){
 // Blunt, round bow and open lower foredeck. Upper deck projects over it.
 const left=[[-16.496,-2.853],[-16.132,-3.733],[-14.631,-4.132],[8.524,-4.132],[12.992,-3.951],[14.467,-3.543],[15.493,-2.932],[16.182,-1.945],[16.518,-.972]]
 const form=[...left,...left.map(([x,v])=>[x,-v]).reverse()]
 const ring=(w,k)=>form.map(([x,z])=>[x*w,z*k])
 const skirt=ring(.977,.817),shell=ring(.992,.972),belt=ring(1.003,1.01)
 f.loft(skirt,shell,-2.984,-1.523,0x974e34)
 f.loft(shell,form,-1.523,-.281,0x2b557c)
 f.loft(form,belt,-.281,-.197,0x759bb5)
 f.loft(belt,belt,-.197,-.074,black)
 f.loft(belt,form,-.074,.007,0xd5ae4e,1,true)
 f.flat(ring(.989,.983),.018,0x66858c)
 const upper=ring(.973,.953)
 f.prism(upper,2.631,2.789,0x9faeb3,0x7a9eac)
 const outline=ring(.976,.975)
 f.loft(outline,outline,2.64,2.824,azure)
 f.block(-1.632,0,25.653,7.119,.021,2.629,0xc5d7df)
 f.block(-.73,0,25.875,6.463,2.779,5.121,0xe1e6e1)
 f.box(-.73,5.182,0,26.477,.163,6.758,0xbecdd2)
 f.block(9.462,0,6.734,5.627,2.803,5.391,0xe1e3de)
 f.box(9.64,5.394,0,7.685,.211,6.479,white)
 for(let s of [-1,1]){
  const p=f.at(0,0,s*3.562,s===1?0:PI)
  // The entrance faces the opening between the two shore shelters.
  for(let i=0;i<13;i++){
   const u=(-13.495+1.897*i)*s
   if(i===5||i===6){
    p.box(u,1.162,.027,1.576,2.312,.083,0x758689)
    p.box(u,1.198,.088,1.435,2.163,.019,0x222e35)
    if(f.hi)p.box(u,.087,.187,1.452,.129,.329,0x9c9e95)
   }else pane(p,u,1.527,.018,1.366,1.162,edge,0x446479)
  }
  p.box(-1.671*s,2.436,.053,25.724,.317,.083,blue)
  const u=p.at(0,2.793,-.331)
  u.box(-1.021*s,1.289,.022,25.199,1.451,.087,0x30424a,0,5)
  if(f.med)for(let j=0;j<15;j++){
   const off=(-12.731+1.674*j)*s
   u.panel(off,1.287,.081,1.514,1.368,j%6===0?0x617c83:j%5===3?0x849496:0xc2d1d0,5)
   u.box(off-.796,1.292,.09,.07,1.487,.073,0xb0c4c7)
   if(f.hi)u.box(off+.041,1.292,.081,.035,1.394,.061,0xa1b7bb)
  }
  p.box(-1.063*s,.163,.032,25.221,.194,.067,blue)
  bars(p,-5.785*s,2.791,.203,18.74,.794,steel,15)
  bars(p,9.017*s,2.791,.191,9.801,.801,steel,8)
  if(!f.med)continue
  for(let x of [-15.126,12.731,14.412])p.box(s*x,1.336,-.466,.076,2.623,.076,0xbcc7c8)
  for(let x of [-13.8,-10.928,-7.3,-3.4,3.976,8.101,12.384]){
   const t=x*s
   p.beam([t,1.642,.311],[t,-.697,.752],.024,black,4)
   p.beam([t,-.346,.601],[t,-.346,.805],.424,0x24282a,10,1,.422,true)
   if(f.hi)p.beam([t,-.348,.792],[t,-.348,.811],.262,0x3f474a,8,1,.269,true)
  }
  for(let x of [-10.781,-2.621,6.241,13.109])buoy(p,s*x,3.364,.259,.404)
 }
 const bow=f.at(12.81,2.821,0,-PI*.5)
 for(let i=-2;i<=2;i++)pane(bow,i*1.076,1.716,.033,.938,1.313,0x979d99,0x263b48)
 bars(bow,0,.01,2.296,5.291,1.08,steel,5)
 if(f.med){
  const fore=f.at(11.217,.028,0,-PI*.5)
  fore.box(0,1.289,0,6.872,2.577,.052,0x7899ad)
  fore.box(0,1.061,.041,2.711,2.102,.041,0x2b3b42)
  fore.box(0,2.248,.112,1.672,.219,.17,0xe5e6d9)
  for(let s of [-1,1]){
   fore.box(s*2.733,1.477,.081,.846,1.163,.117,0x2d4149,0,5)
   fore.box(s*3.244,1.536,.124,.092,2.247,.15,white)
   for(let j=0;j<11;j++){
    const u=j/11
    fore.box(s*(1.898-1.246*u),.113+.229*j,1.62-.963*u,.412,.084,.697,0x526369)
    fore.box(s*(1.898-1.246*u),.164+.229*j,1.944-.963*u,.421,.028,.071,0xc6c0a8)
   }
   fore.bar([s*1.953,.047,1.949],[s*.672,2.571,.969],.068,.071,0x384550)
   fore.bar([s*2.127,.058,2.281],[s*2.127,.873,2.281],.054,.053,0x485f6e)
   fore.bar([s*2.127,.852,2.281],[s*1.196,2.639,1.631],.056,.061,0x435969)
   bow.bar([s*2.66,1.072,2.305],[s*3.445,1.07,.882],.063,.055,steel)
   bow.bar([s*2.592,-.141,1.038],[s*.892,-2.753,1.036],.097,.101,black)
   bow.box(s*2.411,-2.587,1.464,1.179,.372,.93,black)
   bow.box(s*2.721,-1.013,1.474,.098,2.13,.096,edge)
   f.beam([15.504,-.119,2.421*s],[15.766,-.119,2.497*s],.352,black,8,1,.36,true)
  }
  f.beam([16.532,.107,.005],[16.824,.107,.005],.36,black,10,1,.359,true)
  const stern=f.at(-14.47,.023,0,PI*.5)
  stern.box(0,1.294,.055,1.577,2.593,.112,0xa2b3b9)
  stern.box(0,1.588,.124,1.344,.915,.117,0x304652,0,5)
  for(let s of [-1,1]){
   pane(stern,2.113*s,1.483,.03,1.332,1.184)
   pane(stern,1.574*s,4.052,-.788,2.393,1.205)
   stern.pole(s*2.704,.766,.021,2.714,.056,edge,6)
  }
  bars(stern,0,.051,1.998,5.481,.868,steel,6)
  bars(stern,0,2.812,1.447,5.133,.789,steel,5)
  const t=f.at(8.313,5.497,.34)
  t.pole(0,0,-.029,2.984,.108,edge,7,1,.061)
  t.box(0,2.133,0,1.657,.122,.127,0xe4c044)
  t.box(0,2.605,0,.909,.067,.079,edge)
  t.pole(0,0,2.986,3.301,.119,0xeae8d4,6,7)
  t.pole(-5.354,-1.121,-.297,.296,.513,0x4f5e5d,8)
  t.pole(-5.354,-1.121,.296,.327,.637,black,8)
  for(let k of [-1,1])t.beam([0,2.128,0],[k*1.329,.02,0],.023,steel,4)
  bars(f,-4.515,5.216,2.98,16.723,.742,steel,14)
  bars(f,-4.515,5.216,-2.98,16.723,.742,steel,14)
 }
}

// East shelter and blue service room are attached to the landing, not the
// passenger vessel. The outer vessel has its own rounded hull and pilot deck.
export function daduLanding(g){
 const left=g.at(-12.4,0,.064)
 left.block(0,.14,16.431,6.623,.04,3.118,0x599dc9)
 left.box(0,3.161,.041,16.841,.177,7.037,azure)
 left.block(-4.256,.177,6.886,5.471,3.19,5.75,0x598fb2)
 left.box(-4.358,5.793,.189,7.614,.197,6.272,blue)
 for(let s of [-1,1]){
  const p=left.at(0,0,s*3.312+.14,s>0?0:PI)
  for(let j=0;j<6;j++)pane(p,s*(-6.971+2.697*j),1.826,.031,1.062,1.252,0xd6e4ea,j%3?0x526d73:0x2c434f)
  p.box(0,.167,.031,16.476,.115,.069,0x346685)
  p.box(0,2.865,.054,16.471,.091,.13,blue)
  const v=left.at(-4.257,3.199,s*2.741+.177,s>0?0:PI)
  for(let j=-1;j<=1;j++)pane(v,j*2.218,1.382,.031,1.149,1.293,0xe2e1d5,j<0?0x698490:0x445863)
  bars(left,0,3.281,s*3.451,16.539,.913,edge,11)
  bars(left,-.217,.044,s*4.24,16.952,.977,steel,13)
  if(g.med){
   buoy(left,1.355,3.806,s*3.495)
   left.box(0,2.938,s*3.127,16.71,.099,.613,0x46789a)
  }
  const side=left.at(8.221*s,.045,.17,-s*PI/2)
  pane(side,1.731,1.734,.022,1.213,1.072)
  side.box(-.854,1.146,.04,1.452,2.303,.098,0x2b5365)
  side.box(-.854,1.512,.103,1.084,.911,.045,0x638795,0,5)
 }
 if(g.med){
  for(let s of [-1,1]){
   left.pole(.421,2.553*s,3.16,5.403,.068,steel)
   left.bar([.421,5.28,s*2.573],[1.925,3.216,s*2.573],.061,.065,steel)
  }
  left.box(.426,4.684,0,.122,1.359,5.041,0x383c3d)
  left.pole(-6.322,.094,5.789,8.282,.042,rail,6)
  left.box(-6.322,7.861,.092,.864,.082,.067,rail)
  left.pole(-6.322,.094,8.241,8.529,.078,0xf2daa2,6,7)
  left.beam([-5.201,6.584,0],[-2.669,6.586,0],.453,0xc9a86e,10,1,.454,true)
  for(let x of [-4.873,-3.019]){
   left.bar([x,5.802,-1.243],[x,6.588,.01],.074,.074,steel)
   left.bar([x,5.802,.434],[x,6.577,.04],.079,.077,steel)
  }
  left.face([[-5.233,5.908,-1.281],[-2.647,5.908,-1.281],[-2.647,6.562,-.43],[-5.233,6.562,-.43]],0x364e62)
 }
 const east=g.at(11.943,0,0)
 east.block(1.293,.762,15.094,4.067,.046,3.124,0x388664)
 for(let s of [-1,1]){
  const wall=east.at(1.298,0,.762+s*2.045,s===1?0:PI)
  wall.box(2.784*s,1.326,.026,1.928,2.661,.041,0x294135)
  wall.box(-1.622*s,1.761,.032,4.671,1.375,.067,0x356a52)
  wall.box(-1.49*s,.687,.161,4.098,1.347,.297,0xb6c4b6)
  wall.box(-1.501*s,1.383,.157,4.212,.096,.399,0x9baca1)
  bars(east,-.045,.021,4.213*s,17.128,.996,0xabb9b7,10)
  if(g.med){
   for(let j=-2;j<=2;j++)wall.box((j*.836-1.653)*s,1.996,.086,.034,1.078,.044,0x6fa385)
   for(let j=0;j<6;j++)east.box(-8.11+j*3.611,1.625,3.844*s,.089,3.206,.089,0x3e657b)
  }
 }
 // Shallow corrugated canopy covers the transfer and green waiting room.
 const start=-12.571,end=21.722
 for(let s of [-1,1]){
  g.face([[start,3.203,s*4.459],[end,3.203,s*4.459],[end,3.83,0],[start,3.83,0]],0x72a6bc,4,[[0,0],[34.3,0],[34.3,4.502],[0,4.502]])
  g.box(4.58,3.124,s*4.454,34.385,.183,.109,0x4283a5)
  g.box(4.58,3.066,s*3.165,34.373,.138,.136,0x376987)
  if(g.med)for(let j=0;j<=10;j++){
   const x=mix(start,end,j/10)
   g.bar([x,3.141,s*4.448],[x,3.793,0],.084,.113,0x355c77)
   g.box(x,3.065,s*2.212,.069,.099,4.48,steel)
  }
 }
 if(g.hi)for(let x of [-3.543,3.544]){
  g.box(x,1.644,-4.006,.143,3.237,.141,0x437391)
  g.box(x,1.644,3.975,.146,3.237,.153,0x427391)
  g.box(x,1.357,.02,.117,2.671,7.921,0x304a51)
  g.box(x,2.898,0,.15,.352,8.448,0x384f61)
  g.box(x,2.74,-3.834,.377,.162,.287,0xe0ddc5,0,7)
 }
 // The shadows of the transfer roof frame the entrance of the waiting vessel.
 passenger(g.at(-2.917,.024,9.571,PI))
}
