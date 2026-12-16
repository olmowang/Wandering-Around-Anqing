// 墨子巷64号. Origin is the
// midpoint of the OSM street edge, not the centre of the whole bounding box.
// The two April 2025 views share dimensions.
import {Frame,PI,sin,cos,rand,tint,abs,max,min,round} from './architecture.mjs'
const stone=0xd5cabb,ash=0xb6aa96,light=0xe4dccc,sill=0xc3b499,chalk=0xddd9d5,
      mortar=0xa69682,oak=0x493633,iron=0x423837,black=0x211f20,green=0x264237,
      plinth=0xa89d8d,well=0x756552,slab=0x857a6c
const signs=[-1,1],datum=[-2527.33,29.96,2536.06,Math.atan2(5.8,24.46)]
// Physical reveals, including the soffit and both jambs. Keep the frieze,
// quoins, and pilaster shafts in the same local frame as the sashes.
function sash(f,x,lo,hi,w,barred=false){
 const h=hi-lo,y=(lo+hi)*.5,s=f.at(x,y,0),hh=h/2,ww=w/2,tr=h*.134
 s.panel(0,0,-.286,w+.015,h+.019,oak)
 for(const k of signs){
  s.box(k*(ww+.031),0,-.139,.079,h+.014,.304,tint(stone,k<0?.895:.77))
  s.box(0,k*(hh+.029),-.133,w+.085,.061,.297,k>0?mortar:ash)
  s.panel(k*(w*.25),tr+.171*h,-.263,ww-.127,.297*h,0x51505a,5)
  s.panel(k*(w*.25),tr-.326*h,-.263,ww-.127,.595*h,barred?0x6b6361:0x56545a,5)
  s.box(k*(ww-.035),0,-.229,.058,h,.092,oak)
  s.panel(k*(ww-.123),0,-.237,.035,h-.123,iron)
  s.panel(k*.138,0,-.237,.023,h-.173,iron)
  s.box(0,tr+k*.072,-.22,w,.035,.058,oak)
 }
 s.box(0,0,-.218,.079,h,.073,oak)
 s.box(0,tr,-.221,w,.069,.081,oak)
 s.box(0,-hh-.057,-.011,w+.253,.145,.289,sill)
 if(!barred)return
 // Slender square-pattern ironwork in the front recess only.
 for(let j=-5;j<=5;j++)s.panel(w*j/11.15,0,-.111,.029,h,iron)
 for(let q of [tr,tr-.124,-hh+.14,-hh+.232,hh-.15,hh-.304])s.panel(0,q,-.095,w,.032,iron)
 for(let k of signs)for(let q of [.75,1.54]){
  const X=k*(q*w/6),Y=(tr+hh)*.5
  for(let e of signs){
   s.panel(X+.121*e,Y,-.085,.026,.26,iron)
   s.panel(X,Y+.122*e,-.085,.263,.03,iron)
  }
 }
}
function course(f,L,R,l,h,split=false){
 if(R-L<.03||h-l<.015)return
 const x=(L+R)*.5,y=(l+h)*.5
 f.panel(x,y,-.051,R-L,h-l,split?mortar:stone)
 const n=max(round((h-l)/.47),1),dh=(h-l)/n
 for(let i=0;i<n;i++){
  const t=l+dh*(i+.5),gap=split?.072:.014
  const shade=.971+.048*rand(1.4*x+2.9*t)
  if(split){
   f.box(x,t,-.014,R-L,dh-gap,.118,tint(stone,shade))
  }else{
   f.panel(x,t,.002,R-L,dh-gap,tint(stone,shade))
   if(R-L>1.2){
    const m=round((R-L)/1.32)
    for(let j=1;j<m;j++)f.panel(L+(j+(i%2?.176:0))*(R-L)/m,t,.015,.016,dh-gap,mortar)
   }
  }
 }
}
function face(f,L,R,wing=false){
 const main=!wing,a=wing?(L+R>0?1:-1):0
 for(const [floor,lo,hi,w,step]of [[0,1.55,4.625,1.72,4.365],[1,7.117,9.789,1.72,4.365],[2,12.037,14.484,1.669,4.313]]){
  const rust=wing||floor===2
  const win=wing?[a*9.94]:[-step,0,step]
  let left=L
  for(const u of win){
   const door=main&&u===0&&floor===0
   const width=wing?1.64:door?2.024:w
   course(f,left,u-width*.5,lo,hi,rust)
   if(!door)sash(f,u,lo,hi,width,!floor)
   left=u+width/2
  }
  course(f,left,R,lo,hi,rust)
 }
 const line=(l,r,b,t,rust=wing)=>course(f,l,r,b,t,rust)
 if(main){
   line(L,-1.012,.47,1.55)
   line(1.012,R,.47,1.55)
 }else line(L,R,.47,1.55)
 line(L,R,4.625,7.117)
 line(L,R,9.789,10.612,false)
 line(L,R,10.612,12.037,true)
 line(L,R,14.484,15.47,true)
 const mid=(L+R)/2,b=R-L
 f.box(mid,15.688,-.089,b,.458,.236,stone)
 f.box(mid,15.999,-.091,b,.222,.22,ash)
 f.box(mid,10.146,.101,b,.681,.325,stone)
 f.box(mid,9.811,.158,b+.012,.129,.439,ash)
 f.box(mid,9.759,.159,b+.025,.048,.503,light)
 for(const k of main?signs:[a]){
  let x=main?4.365:k*mid,w=main?2.75:b
  if(main){
   f.box(k*x,5.83,.039,w,2.421,.114,ash)
   f.panel(k*x,5.827,.106,w-.14,2.199,chalk)
   f.box(k*x,1.096,.022,w,.683,.118,mortar)
   f.panel(k*x,1.098,.101,w-.103,.599,stone)
   f.box(k*x,4.652,.046,w+.135,.139,.201,sill)
  }else{
   // A flat arch of splayed stones over the first floor wing window.
   for(let j=0;j<4;j++){
    const u=k*9.94,w=.821,d=.273,t=.012
    f.face([[u+w*(j/2-1)+t,4.641,.057],[u+w*((j+1)/2-1)-t,4.641,.057],
      [u+(w+d)*((j+1)/2-1)-t,5.026,.057],[u+(w+d)*(j/2-1)+t,5.026,.057]],stone)
   }
  }
  f.box(k*x,1.498,.056,w,.16,.283,ash)
  f.box(k*x,1.577,.08,w+.089,.053,.319,stone)
 }
 if(main){
  f.box(0,7.071,.036,b-.097,.141,.222,sill)
  f.box(0,7.142,.065,b+.026,.059,.271,light)
 }
}
// Projecting cornice, alternating consoles and narrow pendant teeth.
function cornice(f,y,w,d,n,wear){
 const shade=wear?0x9a9385:0xcabfac
 for(let [offset,thick,ext,co] of [[-.807,.092,.427,ash],[-.731,.067,.458,stone],[-.464,.443,.227,shade],[-.311,.107,.935,mortar],[-.206,.13,.995,shade],[-.114,.084,.977,tint(shade,1.133)],[-.035,.076,1.021,light]]){
  const z=d*ext;f.box(0,y+offset,(z-.07)*.5,w-2*(d-z),thick,z+.07,co)
 }
 const step=(w-.779)/(n-1)
 for(let j=0;j<n;j++){
  const x=(j-(n-1)*.5)*step
  f.box(x,y-.53,d*.57,.219,.313,d*.71,tint(shade,.964+rand(j*3.26+y)*.082))
  f.box(x,y-.661,d*.544,.244,.056,d*.67,ash)
  if(j<n-1)for(let i=1;i<6;i++)f.box(x+.096+(step-.192)*i/6,y-.428,d*.459,.061,.182,d*.24,shade,0,1,true)
 }
}
function pilaster(f,x){
 const b=f.at(x,0,0),c=.868
 // Base, recessed plaster panel, rail joints, lotus leaves, stepped abacus.
 b.box(0,.392,.189,1.158,.756,.608,plinth)
 b.box(0,.829,.244,1.156,.169,.672,light)
 b.box(0,.953,.22,1.023,.129,.562,ash)
 b.box(0,4.917,.108,c,7.94,.356,ash)
 b.panel(0,4.933,.296,c-.267,7.612,chalk)
 for(const k of signs)b.box(k*(c-.142)/2,4.927,.26,.144,7.918,.193,stone)
 for(const y of [1.269,8.682])b.box(0,y,.299,.628,.161,.125,stone)
 for(const y of [3.83,5.43,7.93]){
  b.panel(0,y,.31,c-.227,.018,0xa3998e)
  for(const k of signs)b.panel(.363*k,y,.37,.137,.016,0x877a69)
 }
 for(const [y,w,h,d,col]of [[8.817,.974,.123,.458,sill],[8.906,1.027,.081,.49,light],[9.036,.958,.229,.377,ash],[9.173,1.071,.095,.521,stone],[9.247,1.111,.058,.563,ash],[9.326,1.184,.096,.591,stone],[9.425,1.217,.125,.61,light]]){
   b.box(0,y,(d-.077)/2,w,h,d+.077,col)
 }
 for(let j=-3;j<=3;j++){
   const u=j*.138
   b.face([[u,8.934,.457],[u+.068,9.137,.427],[u,9.137,.514]],light)
   b.face([[u,8.934,.457],[u,9.137,.514],[u-.068,9.137,.427]],sill)
 }
 for(const q of [[.217,.334,ash],[.183,.363,light],[.154,.394,mortar],[.125,.419,stone]]){
  const [r,z,col]=q;b.beam([0,10.18,z-.09],[0,10.18,z],r,col,16,1,r,true)
 }
}
function scroll(f,x,y,z,w,h){
 const r=h*.186
 for(let i=0;i<3;i++){
  const b=f.at(x+(i-1)*w*.295,y,z)
  b.profile([[-h/2,0],[h/2,0],[h/2,.192],[h*.256,.197],[-h*.311,.114],[-h*.427,.094]],-w*.152,w*.152,i===1?stone:ash)
  for(const k of signs){
   let R=r*(k===1?1:.58),Y=k*(.5*h-R),Z=k===1?.162:.106
   b.beam([-w*.133,Y,Z],[w*.133,Y,Z],R,stone,10,1,R,true)
  }
 }
}
function portal(f){
 // Three-metre double door, fanlight, stone jambs and pediment.
 f.panel(0,2.551,-.426,2.067,4.16,black)
 for(const k of signs){
  f.box(k*1.002,2.469,-.193,.096,3.958,.493,tint(stone,.793))
  f.box(k*.886,2.485,-.362,.134,3.878,.139,green)
  f.box(k*.414,1.969,-.326,.814,2.892,.107,tint(green,k===1?.994:.865))
  for(let y of [1.116,2.332]){
   let h=y>2?1.667:.683
   f.panel(k*.414,y,-.254,.61,h,0x152f26)
   f.panel(k*.414,y,-.239,.549,h-.079,0x285143)
  }
  f.box(k*.066,1.9,-.214,.041,.305,.095,0xb9a170)
  f.box(k*1.29,2.459,.103,.556,3.955,.325,sill)
  f.box(k*1.113,2.459,.162,.153,3.94,.303,light)
  f.box(k*1.447,2.539,.158,.156,4.09,.349,stone)
  for(let i=0;i<8;i++){
   const y=4.046-i*.478
   f.box(k*1.278,y+.062,.23,.154,.296,.154,stone)
   f.beam([k*1.278,y-.084,.26],[k*1.278,y-.084,.319],.079,sill,9,1,.067,true)
  }
  scroll(f,k*1.531,4.862,.315,.265,1.038)
 }
 f.box(0,3.433,-.282,1.817,.183,.12,green)
 f.box(0,4.372,-.282,1.818,.167,.138,green)
 f.box(0,4.469,.017,2.685,.156,.598,ash)
 for(let j=-2;j<=2;j++){
  f.beam([j*.442,4.475,.297],[j*.442,4.475,.359],.069,sill,10,1,.058,true)
 }
 for(let i=0;i<6;i++)for(let j=0;j<2;j++)for(let k of signs){
  let x=(i-2.5)*.283,y=3.727+j*.363
  f.bar([x-.138,y-.18*k,-.279],[x+.138,y+.18*k,-.279],.045,.043,green)
 }
 f.box(0,3.9,-.24,1.779,.062,.093,green)
 f.box(0,4.962,.282,2.787,.859,.497,0x302923)
 f.box(0,4.962,.519,2.714,.794,.069,0x211f20)
 f.text('邮局',-.665,4.958,.579,1.102,.569,0xc6a549,0,{edge:true})
 f.text('1928',.539,4.936,.579,1.218,.473,0xc6a549,0,{edge:true,numerals:true})
 f.box(0,5.409,.208,3.472,.139,.76,sill)
 f.box(0,5.485,.204,3.559,.056,.812,light)
 f.box(0,5.678,.147,3.224,.332,.568,stone)
 f.face([[-1.612,5.844,.431],[1.612,5.844,.431],[0,6.089,.431]],stone)
 for(let k of signs)f.face([[0,6.089,-.09],[k*1.612,5.844,-.09],[k*1.612,5.844,.431],[0,6.089,.431]],ash)
 f.box(-11.681,2.014,-.889,.817,.438,.104,0x254b89)
 f.text('64',-11.681,2.017,-.814,.345,.335,0xf4f4f2,0,{modern:true,numerals:true})
 f.box(-11.681,2.488,-.892,.797,.448,.115,0x928e88)
 f.box(1.879,2.27,.04,.372,.612,.149,0xaa9364)
 f.panel(1.879,2.27,.133,.354,.582,0x232720)
 f.text('安庆市墨子巷邮政局',1.982,2.27,.154,.062,.523,0xe4cb90,0,{vertical:true})
 for(let i=0;i<3;i++)for(let j=0;j<10;j++)if(j>1||i!==1)f.panel(1.777+i*.067,2.491-.049*j,.15,.034,.028,0xbaa062)
 // Landings descend in four risers to the sidewalk.
 for(let i=0;i<4;i++){
  const v=1.176+(.337*i),Y=.55-.153*i
  f.block(0,(v-.557)*.5,4.018,v+.557,-.357,Y,0x908178,0xb9a699)
  f.box(0,Y-.037,v,4.051,.08,.085,0xb7a495)
 }
 for(let k of signs){
  f.block(k*2.539,1.355,1.074,1.722,-.32,.565,0x968273,0xae998d)
  f.box(k*2.539,.547,1.355,1.108,.114,1.794,0xb39f8f)
 }
}
function attic(f){
 const y=16.107
 f.box(0,16.664,-.243,14.594,1.132,.273,0xb5afa5)
 f.box(0,17.006,-.307,6.337,2.462,.537,light)
 f.box(0,17.285,-.027,5.487,1.5,.114,chalk)
 f.box(0,16.426,.023,3.309,.101,.145,sill)
 for(const k of signs){
  f.box(2.247*k,16.751,.033,1.249,.101,.144,sill)
  f.box(1.644*k,16.575,.03,.102,.361,.154,sill)
  scroll(f,3.044*k,17.425,-.019,.306,1.143)
 }
 f.box(0,18.105,-.172,6.368,.217,.746,plinth)
 f.box(0,18.241,-.175,6.582,.172,.938,ash)
 f.box(0,18.86,-.677,1.844,1.139,.965,0xd8cfc1)
 f.box(0,19.412,-.589,1.981,.101,1.038,mortar)
 f.pole(0,-.624,19.461,22.905,.039,ash,8,1,.02)
 for(let k of signs)f.bar([0,19.761,-.628],[3.657*k,16.342,-.762],.017,.017,mortar)
}
function back(f,p){
 // The north and east roofs are only visible from above. Opening spacing,
 // rear heights and the low, dark tiled slopes are estimates.
 const top=15.68
 f.flat(p,top,0x605958)
 for(let i=0;i<p.length;i++){
  const A=p[i],B=p[(i+1)%p.length],b=f.edge(A,B),w=b.width
  if(A[1]>-1&&B[1]>-1&&w>1)continue
  b.wall([-w/2,0],[w/2,0],.456,top,0xc2b5a2)
  if(w<1.4)continue
  b.box(0,10.653,.067,w+.02,.289,.221,ash)
  b.box(0,10.802,.084,w+.043,.16,.323,light)
  b.box(0,15.626,-.034,w+.175,.389,.489,plinth)
  b.box(0,15.941,-.119,w,.334,.339,ash)
  const n=Math.max(1,round((w-1.4)/3.469))
  for(let j=0;j<n;j++){
   let x=(j+.5-n/2)*(w-.524)/n,ww=min(1.62,(w-1.191)/n*.67)
   if(ww<.795)continue
   for(let y of [3.07,8.436,13.208]){
    const h=y>10?2.157:2.683
    b.panel(x,y,.024,ww+.123,h+.147,well)
    b.panel(x,y,.053,ww-.12,h-.139,0x59595c,5)
    b.panel(x,y,.072,.067,h,oak)
    b.panel(x,y+h*.155,.072,ww,.089,oak)
    b.box(x,y-h/2,.089,ww+.281,.105,.219,ash)
   }
  }
 }
 function roof(x,z,w,d,h){
  let a=w/2,b=d/2,r=min(a,b)*.822
  const V=[[x-a,z+b],[x+a,z+b],[x+a,z-b],[x-a,z-b]],U=V.map(([u,v])=>[x+Math.sign(u-x)*(a-r),z+Math.sign(v-z)*(b-r)])
  f.loft(V,U,top-.066,top+h,0x60504a,1,true)
  for(let i=0;i<4;i++){
   let [u,v]=V[i],[x1,y1]=U[i];f.bar([u,top,v],[x1,top+h,y1],.164,.132,0x806d5e)
  }
 }
 roof(0,-7.749,22.037,13.685,1.916)
 roof(5.11,-22.258,13.235,16.339,1.693)
 roof(1.31,-38.874,21.426,12.231,1.57)
}
export function postHouse(mesh,id,rings,under){
 const f=new Frame({mesh,lod:2,inscriptions:mesh.inscriptions??=[]},...datum).set(2,242,id)
 const p=rings[0].map(r=>f.inv(...r))
 f.prism(p,min(under-f.y,-.533),.472,plinth,ash)
 back(f,p)
 face(f,-8.07,8.07)
 for(let k of signs){
  const b=f.at(0,0,-.945)
  face(b,min(k*8.07,k*12.536),max(k*8.07,k*12.536),true)
  cornice(b.at(10.293*k,0,0),11.084,5.006,.501,6,true)
  cornice(b.at(10.293*k,0,0),15.741,4.97,.501,6,false)
  b.box(k*10.298,15.952,-.174,4.467,.724,.289,ash)
  for(let j=-2;j<=2;j++)b.box(k*10.298+j*.829,16.106,-.097,.211,.431,.269,mortar)
  b.box(k*10.298,16.369,-.126,4.501,.106,.384,ash)
  for(let x of [2.51,6.103,7.461])pilaster(f,x*k)
  f.box(k*8.018,10.994,-.232,.18,.858,1.763,ash)
 }
 cornice(f,11.412,17.437,.739,21,true)
 cornice(f,16.107,17.041,.593,21,false)
 portal(f);attic(f)
}
