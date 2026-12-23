// 孝肃路院前铺地和街道设施。院牌、旗杆与右侧分车栏参考 2019 年
// 路侧照片，分缝和栏杆数量为目测近似。人行道保持横向连贯。
import {Frame,H,PI,rand,tint,cos,sin,atan2,hypot} from './architecture.mjs'
import {foyer,sill} from './xiaosu-hospital.mjs'
import {medianRail} from './east23-ground.mjs'
const pale=0xd8d4c8,steel=0x797e7c,brown=0x71443c,stone=0xada697,black=0x383839
function on(groups,x,z,a=0){
 const m=groups.get(Math.round(x/624)*624+','+Math.round(z/624)*624).m
 return new Frame({mesh:m,lod:2,inscriptions:m.inscriptions??=[]},x,H(x,z),z,a).set(9,182)
}
// The entrance floor falls more than a metre across the court. Keep
// strips local so both the bands and paving follow the terrain grid.
function slab(f,x,z,w,d,h,c,flag=9){
 const p=(x,z)=>[x,f.hill(x,z)+h,z]
 f.face([p(x-w/2,z+d/2),p(x+w/2,z+d/2),p(x+w/2,z-d/2),p(x-w/2,z-d/2)],c,flag)
}
function siteBoard(groups){
 const y=on(groups,-1549.53,2298.323,.086)
 const w=13.86
 y.block(0,0,w+1.145,2.968,-.521,.413,0x817369,0x837464)
 y.block(0,-.287,w+.552,1.452,.399,.603,0x805347)
 y.block(0,-.29,w,.86,.564,2.286,brown)
 for(const [j,c]of [...'安庆市第一人民医院'].entries())y.text(c,(j-4)*1.303,1.463,.187,.89,.961,0xc89547,0,{edge:true})
 for(let j=-4;j<=4;j++)y.box(j*1.493,1.436,.159,.018,1.707,.043,0x57342d)
 y.box(0,.47,.753,w+.294,.271,.856,0x645341)
 for(let k=0;k<26;k++){
  const x=(k-12.5)*.501
  y.pole(x,.773,.456,.827+.156*rand(61*k),.408,k%3?0x566834:0x55652e,6,1,.245)
 }
 for(let k=-1;k<=1;k++){
  const h=k?10.748:11.297
  y.pole(k*1.493,-1.728,-.23,h,.073,steel,9,1,.044)
  y.pole(k*1.493,-1.728,h-.017,h+.113,.083,steel,8)
 }
}
function hospitalGround(groups){
 const q=on(groups,...foyer)
 for(let j=-6;j<=6;j++)for(let i=0;i<5;i++){
  const x=4.18*j,z=4.29*i+1.67
  if(j===-6&&i>1)continue
  if(i===4&&(j<0||j===0))continue
  slab(q,x,z,4.191,4.302,.146,(i+j)%3?0xb9ac9e:0xb3a99c)
  slab(q,x-2.039,z,.272,4.288,.171,0x817568)
  slab(q,x,z+2.076,4.178,.203,.17,0x80736d)
 }
 // The red gate room is separate from the six-storey ward behind it.
 const side=on(groups,-1561.59,2285.966,.012)
 side.block(0,0,8.628,6.779,-.416,3.956,0x955e49)
 side.box(0,3.972,0,9.264,.39,7.814,0x7c5143)
 side.box(0,4.184,0,9.612,.118,8.01,0xb49079)
 for(let i=0;i<=1;i++){
  const t=side.at(0,0,0,-i*PI/2).at(0,0,i?4.361:3.42)
  t.panel(.12,1.825,.068,5.348,1.871,0x424f4f,5)
  for(let j=-3;j<=3;j++)t.box(.12+.887*j,1.843,.106,.069,1.969,.091,0xb0aca1)
  t.box(.119,.872,.189,5.611,.106,.424,stone)
 }
 side.block(-3.389,3.425,1.253,.171,-.085,2.873,0x4a4442)
 const t=sill-q.y
 for(let i=0;i<4;i++)q.block(0,2.174+.388*i,12.023,.399,-.527,t-.15*(i+1),0x8c8278,0xbdb4a5)
 // The service lane is on the right of the front steps. Leave the centre open.
 for(let i=0;i<3;i++){
  const x=8.803+i*4.756
  for(let j=0;j<5;j++){
   const z=3.234+j*3.88,y=q.hill(x,z)
   slab(q,x,z,.106,3.886,.194,pale,1)
   q.pole(x,z,y+.081,y+.332,.206,0x494944,6)
   q.pole(x,z,y+.321,y+.993,.068,0xb9b5a7,6)
   q.pole(x,z,y+.699,y+.829,.071,0x393939,6)
   if(j===4)continue
   const Y=q.hill(x,z+3.88)
   for(let h of [.459,.877])q.bar([x,y+h,z],[x,Y+h,z+3.88],.071,.063,pale)
  }
 }
 const f=on(groups,-1539.05,2302.737,.086)
 for(let j=-10;j<=10;j++){
  if(j===0||j===5||j===7)continue
  const x=j*1.789,y=f.hill(x,0)
  f.pole(x,0,y+.065,y+.258,.139,black,7)
  f.pole(x,0,y+.223,y+.939,.081,steel,7)
  for(let k of [.347,.669])f.pole(x,0,y+k,y+k+.146,.09,pale,7)
  f.pole(x,0,y+.86,y+.944,.095,0x93422f,7)
 }
 siteBoard(groups)
 // Separate garage apron and two pairs of short wheel guides. Signs on
 // the structure identify the model bays, not directions for motorists.
 const park=on(groups,-1494.332,2289.452,.127)
 for(let j=-2;j<=2;j++)for(let i=0;i<3;i++)slab(park,j*5.888,i*5.243+2.271,5.901,5.268,.142,0x9b9991)
 for(let u of [-6.1,-1.88,1.88,6.1])for(let j=0;j<4;j++)slab(park,u,1.811+3.362*j,.128,3.368,.163,0xd1b369,1)
 for(let x of [-7.3,6.93]){
  const y=park.hill(x,6.7)
  park.block(x,6.7,.519,.539,y+.063,y+1.18,0xcaa843)
  park.box(x,y+.983,6.99,.467,.325,.057,black)
  park.pole(x,6.716,y+1.156,y+2.563,.06,steel,7)
  park.box(x,y+2.37,6.826,.299,.199,.427,0x4d514d)
 }
}
function cornerGround(groups){
 const a=on(groups,-1405,2327.12,.0914)
 // A short fence at the eastern approach. The centre of the roads is
 // the mean of the two axes and is left open at the zebra crossings.
 for(const [a0,b]of [[-1470.4,-1447.25],[-1442.62,-1382.98]]){
  const z=x=>(2335.3+(x+1365.5)*40.4/415.6+2325.6+(x+1364.7)*35.5/416.1)*.5
  const A=z(a0),B=z(b)
  medianRail(on(groups,(a0+b)/2,(A+B)/2,atan2(B-A,b-a0)),hypot(b-a0,B-A))
 }
 const tower=on(groups,-1406.32,2364.31)
 const point=(j,r)=>{
  const t=.209-j*1.779796/22,x=r*cos(t),z=r*sin(t)
  return [x,tower.hill(x,z)+.162,z]
 }
 for(let j=0;j<22;j++){
  const d=29.54
  tower.face([point(j,23.25),point(j,d),point(j+1,d),point(j+1,23.25)],j%4===1?0xbda893:0xb3a28a,9)
  const [x,y,z]=point(j,26.066)
  if(j>2&&j<19&&j%2===1){
   tower.pole(x,z,y-.057,y+.643,.086,0x74716a,7)
   tower.pole(x,z,y+.388,y+.54,.092,0xad7538,7)
  }
 }
 for(let j=-2;j<=2;j++){
  const x=j*5.499
  slab(a,x,-12.415,5.516,5.873,.148,0xc8b49e)
 }
 const wing=on(groups,-1385.782,2385.767,-1.316)
 for(let j=-3;j<=3;j++)slab(wing,j*4.354,2.297,4.369,4.072,.173,0xb2a18e)
}
function passage(groups){
 // The steel sliding gate and continuous red pavement west of Jianshe
 // Road line up with the entrance in the August 2020 photograph.
 const f=on(groups,-1834.892,2274.215,.131)
 for(let j=-2;j<=2;j++){
  slab(f,0,j*2.461,10.88,2.478,.138,0x88847e)
 }
 for(let s of [-1,1]){
  f.block(s*4.977,0,.728,1.023,-.423,5.24,0x9c9081)
  f.block(s*4.977,0,.853,1.251,-.438,1.449,0x744539)
  f.panel(s*4.977,2.968,.522,.417,2.78,0xc1b8a7)
  f.block(s*8.017,-1.806,5.144,4.154,-.464,3.882,0xaba79b)
  f.box(s*8.017,3.947,-1.861,5.623,.273,4.923,slate)
  f.panel(s*8.017,1.858,.341,3.507,1.621,0x3c4949,5)
  for(let j=-2;j<=2;j++)f.box(s*8.017+j*.876,1.854,.392,.057,1.698,.094,steel)
 }
 f.block(0,0,10.879,1.227,4.367,5.329,0x9b958b,pale,0,1,true)
 for(let j=-8;j<=8;j++){
  const x=j*.524,y=f.hill(x,0)+.195
  f.box(x,y+.839,0,.073,1.621,.14,steel)
  if(j===8)continue
  for(let s of [-1,1])f.bar([x,y+.86+s*.579,0],[x+.524,y+.86-s*.579,.044],.052,.049,steel)
  f.pole(x,0,y-.093,y+.128,.113,black,6)
 }
}
const slate=0x6c675c
// A short piece of the stone revetment is visible between two shop roofs.
// Its brick vents and raking joints continue across the grade change.
function stoneWall(groups){
 const f=on(groups,-1447.799,2306.297,-.17),half=6.264
 f.block(0,-.11,half*2,.511,-.343,3.557,0x756f62)
 for(let k=0;k<8;k++){
  let a=-half
  for(let j=0;a<half-.022;j++){
   const v=rand(228*k+j),b=Math.min(half,a+.633+.719*v)
   if(b-a>.048)f.box((a+b)/2,.127+k*.384,.123,b-a-.023,.362,.243,tint(0xa19a86,.785+.309*v))
   a=b
  }
 }
 f.box(0,3.077,.016,half*2+.118,.149,.682,0xb8ad93)
 for(let j=0;j<5;j++){
  const x=(j-2)*2.479
  f.box(x-1.141,3.557,.105,.218,1.071,.455,0xad7853)
  for(let i=0;i<8;i++){
   const a=x-.921+.279*i
   f.bar([a,3.198,.191],[a+.267,3.776,.191],.072,.128,0x97593d)
   f.bar([a,3.776,.191],[a+.267,3.198,.191],.073,.132,0xa56b4c)
  }
  f.box(x,3.846,.037,2.494,.148,.517,0x8f6247)
 }
 for(let j=-2;j<=2;j++)slab(f,j*2.542,2.843,2.558,5.63,.15,0xb4a388)
}
// Blue sunshades sit behind the through path, on the planted side.
function streetStalls(groups){
 const east=on(groups,-1759,2315.944)
 for(let j=-4;j<=4;j++)for(let i=0;i<3;i++){
  const x=j*3.82,z=-1.967-3.79*i+.073*x
  slab(east,x,z,3.839,3.823,.138,0xaa9987)
 }
 const side=on(groups,-1773.48,2328.98,.214)
 for(let j=-3;j<=3;j++){
  const a=-4.834-.284*j
  slab(side,a,j*3.679,9.335+.564*j,3.724,.15,0xae9e8a)
  slab(side,a,j*3.679-1.776,9.321+.564*j,.057,.165,0xbfb7a1,1)
 }
 const west=on(groups,-1810,2303.216,.1327)
 for(let j=-3;j<=3;j++)slab(west,j*4.279,-1.624,4.297,3.272,.153,0xa99b89)
 const corner=on(groups,-1795.511,2310.477,.38)
 for(let j=0;j<8;j++)slab(corner,2.291,j*4.169,4.599,4.187,.184,0xa89a88)

 const f=on(groups,-1855.36,2295.23,.13276)
 for(let j=-3;j<10;j++)slab(f,2.259+j*4.301,.848,4.325,5.763,.151,j%2?0xa69780:0xae9b83)
 for(const [x,z] of [[-6,.164],[.426,.833],[7.184,.479],[24.995,1.24]]){
  const q=f.at(x,f.hill(x,z)+.157,z)
  q.pole(0,0,-.137,2.919,.041,steel,7)
  q.pole(0,0,0,.247,.164,stone,8)
  const edge=i=>[cos(i*PI/5)*1.448,2.241,sin(i*PI/5)*1.448]
  for(let j=0;j<10;j++){
   const a=edge(j),b=edge(j+1),c=j%2?0x476390:0x374f7a
   q.face([a,[0,2.857,0],b],c)
   q.face([b,[0,2.851,0],a],tint(c,.742))
   q.bar(a,b,.039,.139,c)
  }
  const a=q.at(.062,0,-.591)
  a.box(0,.427,0,1.674,.736,.816,0x69523a)
  for(let k=-2;k<=2;k++)a.box(0,.402+k*.147,-.413,1.663,.121,.057,0x9b744f)
  for(let j=-1;j<=1;j++){
   a.box(.568*j,.858,0,.541,.193,.781,0xbe9c70)
   a.box(.568*j,.961,0,.462,.116,.695,[0x62713a,0xc4904b,0x9c4a30][j+1])
  }
 }
}
export function xiaosuGround(groups){
 hospitalGround(groups)
 cornerGround(groups)
 passage(groups)
 streetStalls(groups)
 stoneWall(groups)
}
export function xiaosuPark(park){
 function put(x,z,a,k){
  x=Math.round(x*3)/3;z=Math.round(z*3)/3
  const u=cos(a),v=sin(a)
  park(x,H(x,z)+.194,z,a,(H(x+u,z+v)-H(x-u,z-v))*.5,k)
 }
 for(const [x,z,n,a]of [[-1562,2294,5,1.316],[-1522,2291,4,1.113],[-1412,2314.91,5,-1.204],
  [-1432,2343,5,1.158],[-1599,2322,6,-1.178],[-1427,2339,4,1.31],[-1771,2309.527,5,.695],
  [-1767.82,2311.324,7,1.286],[-1810.51,2279.527,4,.976],[-1846.353,2274.697,3,.923]]){
  for(let j=0;j<n;j++)put(x+j*1.012,z+.091*j,a+rand(j+8)*.183,j%2?6:7)
 }
 put(-1518.4,2296.021,1.56,0)
 put(-1483.3,2302.55,.071,2)
}
