// Office court at 11 Yanjiang East. The podium and upper slab have
// different plans. The tall silver edge follows a curved vertical profile.
import {PI,sin,cos,max,round,tint,rand} from './architecture.mjs'
import {ordinary,windows} from './street-walls.mjs'
import {glazing} from './east23-fronts.mjs'
const rust=0x945447,blue=0x33648b,rose=0xb9a898,aluminium=0xc1c4c2
const slate=0x64737b,shadow=0x454c4e,grey=0x8f8c83,light=0xd0ccc3
function roofSign(f,h){
 const r=f.at(-2.415,h,7.641)
 for(let j=-8;j<=8;j++){
  const x=j*1.309
  r.box(x,1.924,0,.051,3.529,.091,grey)
  if(j%2===0)r.bar([x,.12,-2.504],[x,3.721,0],.065,.064,grey)
 }
 for(const y of [.41,1.184,3.425])r.box(0,y,0,21.472,.072,.079,grey)
 for(const [i,ch] of [...'安庆 水利'].entries()){
  if(ch===' ')continue
  r.text(ch,(i-2)*4.337,2.208,.192,3.417,3.223,rust,0,{modern:true,edge:true})
 }
 // Twin blue arcs occupy the gap in the roof lettering.
 for(let j=0;j<24;j++){
  const p=i=>[1.772*cos(i*PI/12),2.245+1.471*sin(i*PI/12),.185]
  r.bar(p(j),p(j+1),.177,.151,blue)
 }
 for(const side of [-1,1]){
  const p=i=>[side*(.178+.533*sin(PI*i/9)),.89+2.716*i/9,.19]
  for(let i=0;i<9;i++)r.bar(p(i),p(i+1),.159,.119,blue)
 }
 r.box(0,2.25,.22,.171,3.42,.144,blue)
}
function silverWing(f,h){
 const top=h+6.985,edge=y=>26.055-.00411*(y-18.815)**2
 const front=6.637,back=-10.07,n=23
 // The side curtain wall is bowed in section. Horizontal joints and
 // alternating silver mullions are all on the same fitted curve.
 for(let i=0;i<n;i++){
  const y=10.193+(top-10.193)*i/n,Y=10.193+(top-10.193)*(i+1)/n,x=edge(y),X=edge(Y)
  for(let j=0;j<7;j++){
   const z=back+(front-back)*j/7,Z=back+(front-back)*(j+1)/7
   const frame=j%3===0?0x5c8494:0x476576
   f.face([[x,y,z],[X,Y,z],[X,Y,Z],[x,y,Z]],tint(frame,.924+.129*rand(j+61*i)),5)
   f.face([[x+.069,y,z],[X+.069,Y,z],[X+.069,Y,z+.171],[x+.069,y,z+.171]],aluminium)
  }
  f.face([[x+.033,y,back],[x+.033,y+.068,back],[x+.033,y+.068,front],[x+.033,y,front]],0x6b777f)
  f.face([[18.761,y,front],[x,y,front],[X,Y,front],[18.761,Y,front]],i>18?0xa8b6bd:0x537b8c,5)
  f.face([[18.761,y,back],[18.761,Y,back],[X,Y,back],[x,y,back]],0x7a909a)
  f.face([[x-.369,y,front+.049],[x+.127,y,front+.049],[X+.127,Y,front+.049],[X-.369,Y,front+.049]],aluminium)
  f.face([[18.781,y,front+.046],[x+.127,y,front+.046],[x+.127,y+.067,front+.046],[18.781,y+.067,front+.046]],grey)
 }
 f.block(18.761,(front+back)*.5,.176,front-back,h-.146,top,0x979fa6)
 f.box((18.761+edge(top))*.5,top,(front+back)*.5,edge(top)-18.761,.086,front-back,aluminium)
}
function cornice(f,h){
 const a=f.at(-2.419,h-2.696,6.454)
 // Pale two-storey crown above eleven continuous bands of ribbon windows.
 a.box(0,0,-.267,32.884,5.311,.749,0x948d83)
 for(let j=0;j<9;j++){
  const x=(j-4)*3.578
  glazing(a,x,-1.162,.167,3.436,1.631,4,0x6a777f,light)
  glazing(a,x,1.068,.167,3.436,1.692,4,0x556775,light)
  a.box(x-1.743,0,.372,.305,5.384,.581,aluminium)
 }
 a.box(0,2.649,.079,34.671,.316,2.427,0x888f8f)
 for(let i=-4;i<=4;i++)a.box(i*3.711,2.37,.653,.136,.348,1.294,slate)
 roofSign(f,h)
}
function ribbon(f,from,to){
 const n=10,m=11,span=35.967,step=(to-from)/m
 const at=j=>[span*(j/n-.5)-2.265,7.28+1.35*(j/n*2-1)**2]
 for(let i=0;i<n;i++){
  const q=f.edge(at(i),at(i+1)),w=q.width
  q.box(0,(from+to)*.5,-1.013,w+.073,to-from,2.083,aluminium)
  for(let j=0;j<m;j++){
   const y=from+j*step
   q.panel(0,y+step*.523,.061,w+.016,step*.654,0x374047)
   const glass=tint(0x49555f,.737+.436*rand(37*i+j))
   glazing(q,0,y+step*.521,.103,w-.205,step*.529,4,glass,0xd4d2c6)
   // Wood-coloured breaks and deeper reveals between the white sashes.
   q.box(-w*.5+.074,y+step*.51,.13,.151,step*.623,.139,0x78756b)
   q.box(w*.499-.089,y+step*.51,.184,.081,step*.547,.094,light)
   if((37*i+j)%9===1)q.panel(.265*w,y+.421*step,.119,.373,.805,0x83796a)
   q.panel(0,y+step*.177,.152,w+.004,.079,shadow)
   q.panel(-w*.499,y+step*.93,.15,.049,step*.167,0x919c9d)
   if(i%3===0||j%4===0)q.box(0,y+step*.849,.15,w+.014,.116,.303,0xa0a9a9)
  }
  q.box(0,from+.051,.167,w+.057,.243,.592,slate)
  q.box(0,to-.017,.143,w+.049,.189,.463,grey)
 }
 for(const k of [0,n]){
  const [x,z]=at(k)
  f.box(x,(from+to)*.5,z-.272,.424,to-from+.066,.879,0xaaa9a2)
 }
}
function entrance(f,y){
 // The entrance sits under the east part of the front podium. On the
 // left the same horizontal bands continue over the lower side wing.
 const w=48.825,q=f.at(-.208,0,14.586)
 q.box(0,y-.78,.093,w,1.489,.332,0xa5917e)
 for(let j=0;j<=18;j++){
  const x=(j-9)*w/18
  q.panel(x,y-.763,.29,.061,1.412,0x86796b)
 }
 for(let j=0;j<2;j++){
  const lo=.231+j*3.796
  windows(q,0,lo,lo+3.503,.082,w-.062,37,2,0x455c65)
  q.box(0,lo+3.65,.161,w,.34,.487,0x928779)
 }
 for(let i=-5;i<=5;i++)q.box(i*4.382,4.068,.191,.317,8.287,.522,rose)
 const a=q.at(11.8,0,.421)
 a.box(0,4.382,.313,16.92,.344,1.336,0x827d76)
 a.box(0,3.537,.551,14.608,.861,.419,0x423d38)
 a.panel(0,3.537,.777,8.423,.698,0x803b31)
 glazing(a,0,1.558,.456,6.446,2.403,5,0x364347)
 for(const s of [-1,1])a.pole(s*6.885,.717,-.514,7.978,.262,light,10)
 for(let i=0;i<8;i++)a.block(0,1.932-.206*i,15.294,.211,-.499,.079*(i+1),0x8c877c,0xb7b0a3)
 a.pole(-8.177,1.016,-.623,16.783,.092,aluminium,8)
 a.pole(-8.177,1.016,-.507,1.012,.29,grey,8)
 for(let i=0;i<9;i++){
  const x=(i-4)*2.72
  q.box(x,8.899,.164,2.659,.791,.512,0xa99c8e)
 }
}
export function waterOffice({f,h,base,rings,wall,roof}){
 const first=9.914,cap=h-2.806
 f.m.prism(rings,base+f.y,first+f.y,wall,roof)
 // Read the perimeter at its actual bearing, including the two rear notches.
 const r=rings[0].map(p=>f.inv(...p))
 for(let i=0;i<r.length;i++){
  if(i===2)continue
  const e=f.edge(r[i],r[(i+1)%r.length])
  if(e.width>3)ordinary(e,0,.228,first-.494,.04,e.width-.121,max(1,round(e.width/3.46)),3,wall)
  e.box(0,first-.103,.069,e.width,.196,.267,0x9b9082)
 }
 entrance(f,first)
 f.block(-1.829,-1.262,44.985,15.416,first-.1,cap,wall,roof)
 const right=f.at(17.894,0,-1.56)
 right.block(0,0,7.453,18.645,first-.01,h,rose,0x877c72)
 right.box(0,h+.062,0,7.601,.184,18.755,0xa4998a)
 const west=f.at(-21.049,0,-.95)
 west.block(0,0,6.472,17.736,first-.03,cap,0xbbaa99,roof)
 for(const [q,y,rows,z] of [[west,cap,13,8.927],[right,h,14,9.381]]){
  const dy=(y-first)/rows
  for(let i=0;i<rows;i++){
   const sy=first+dy*(i+.54)
   const offset=q===west?-.986:-.477
   const xs=i>=rows-2?[-1.554,1.376]:[offset]
   for(const x of xs){
    q.panel(x,sy,z,1.801,dy*.519,0x574f49)
    glazing(q,x,sy,z+.036,1.621,dy*.452,3,0x47565f,0xd5cfc3)
    q.box(x,sy-dy*.244,z+.077,1.872,.104,.31,light)
   }
   for(const d of [-.325,.006,.349])q.panel(0,sy+d*dy,z+.017,6.373,.042,0x95877a)
  }
 }
 // The thin blue reveal on the right sits just in front of the stone.
 const side=right.at(3.023,0,9.421)
 for(let i=0;i<12;i++){
  const a=first+(h-first-5.136)*i/12,b=first+(h-first-5.136)*(i+1)/12
  side.panel(0,(a+b)*.5,.062,1.223,b-a-.059,0x4d788a,5)
  side.panel(-.582,(a+b)*.5,.093,.061,b-a,0x879898)
 }
 const w=west.at(-3.267,0,0,PI*.5)
 ordinary(w,0,first+.13,cap-.21,.054,17.382,6,13,0xb3a79c)
 const rear=f.at(-1.485,0,-9.014,PI)
 ordinary(rear,0,first+.14,cap-.239,.047,30.796,12,13,wall)
 for(const k of [-1,1])rear.box(k*13.878,(cap+first)*.5,.156,.511,cap-first,.517,0xb2a194)
 ribbon(f,first-.087,cap-5.197)
 cornice(f,cap)
 silverWing(f,h)
 f.block(-8.076,-3.338,11.736,4.693,cap-.023,cap+1.244,0x989183,0x717679)
 for(let i=0;i<6;i++)f.box(.053+1.902*i,cap+.511,-4.587,1.424,1.014,1.918,0x929795)
}
// Paired tensile covers are open underneath. Each fold spans one
// parking bay, with exposed cross-bracing above the membrane.
function canopy(q,w,d,n,side){
 const half=w*.5,spacing=d/n,p=.337*w*side
 for(let i=0;i<n;i++){
  const z=(i+.5-n*.5)*spacing
  const c=i%2?0xccc6b8:0xd2ccbd
  const peak=[p,4.924,z]
  q.pole(p,z,q.hill(p,z)-.186,4.924,.094,light,7)
  for(const s of [-1,1]){
   const a=z+s*spacing*.5
   const at=(x,y)=>[x,y,a]
   const ridge=x=>[x,x*side<0?3.022:3.342,z]
   const edge=x=>at(x,x*side<0?2.793:3.171)
   const row=[ridge(-half),edge(-half),edge(half),ridge(half)]
   if(s<0)row.reverse()
   q.face(row,c)
   q.face([...row].reverse().map(([x,y,t])=>[x,y-.043,t]),0xbcb9ad)
   q.bar(peak,edge(-half*side),.087,.086,light)
   q.bar(peak,edge(half*side),.074,.076,light)
   q.bar(ridge(-half*side),edge(-half*side),.082,.109,light)
  }
  q.bar([p,3.259,z],[-side*half,2.989,z],.113,.126,light)
 }
 q.box(p,3.182,0,.181,.132,d,light)
}
export function riverLodge({f,rings,base,h,wall,roof,w,d,opts}){
 if(opts.variant==='shelter')return canopy(f,w,d,5,1)
 const r=rings[0].map(p=>f.inv(...p))
 const q=f.edge(r[0],r[1]),n=5,bay=q.width/n
 f.prism([r[0],r[1],[5.683,8.197],[-5.394,8.197]],base,h-.107,wall,roof)
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*bay
  for(let j=0;j<5;j++)q.box(x,(h-.072)*(j+.5)/5,.081,bay-.046,(h-.072)/5-.036,.173,0x9f9388,0,10)
  if(i%2===0)glazing(q,x,h*.484,.199,.814,h*.534,1,0x4b5556)
 }
 q.box(0,h-.029,.132,q.width+.033,.204,.386,0x6a645e)
 const a=f.edge(r[1],[5.683,8.197])
 glazing(a,0,1.803,.098,a.width-.771,2.587,5,0x4e5759)
 a.box(0,h-.035,.147,a.width,.178,.415,grey)
 const rear=f.edge([5.683,8.197],[-5.394,8.197])
 glazing(rear,1.372,1.927,.054,3.872,1.714,4,0x5c676b)
 f.block(-5.073,-3.626,.229,23.673,base,2.107,0x958e87)
 canopy(f.at(.291,0,-3.736),10.132,23.573,4,-1)
}
export function waterEntry({f,w,h,base}){
 const steel=0xb9bfbd,dark=0x404b50
 for(const s of [-1,1]){
  const x=6.292*s-1.316,b=f.at(x,0,0)
  b.block(0,0,1.314,1.402,base,h-.082,0xa09e95)
  for(let i=-1;i<=1;i++){
   b.box(.45*i,h*.482,.751,.213,h+.216,.194,steel)
   b.box(.45*i,h*.729,.871,.073,2.45,.078,dark)
  }
  b.box(0,h*.135,.769,1.362,h*.328,.163,0x645d54)
  for(let j=0;j<9;j++){
   const x=-s*(.724+.19*j)
   b.box(x,1.061,0,.038,1.875,.083,dark)
  }
  for(const y of [.314,1.774])b.box(-s*1.515,y,0,1.713,.068,.124,dark)
 }
 f.box(-.122,h-.704,.04,w-.122,.267,1.602,dark)
 f.box(-.122,h-.887,.04,w-.181,.109,1.619,steel)
 f.block(7.959,0,4.963,1.09,base,2.396,0x9d9081)
 f.text('安庆市水利局',7.961,1.32,.593,4.25,.602,0x333232,0,{edge:true})
 f.block(-9.362,0,2.048,1.168,base,2.388,0x999389)
 // A narrow parking barrier stays folded back, leaving the drive open.
 f.box(-6.339,.609,.713,.227,1.029,.245,0xb28b41)
 f.box(-5.593,1.017,.742,1.171,.092,.091,light)
}
