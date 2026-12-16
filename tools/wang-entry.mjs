import {PI,TAU,sin,cos,tint,mix,rand,step,rect,lattice} from './architecture.mjs'
import {plinth,taper,scroll,stroke,oval,panelSculpt} from './ornaments.mjs'
import {roof} from './traditional.mjs'
import {lime,insetGate,stoneDrum,boxLamp,bamboo} from './compound.mjs'
const wall=0xeee8dc,tile=0x4a4b4a,wood=0x44322c,ink=0x2f2a25,earth=0xb3a691,gold=0xc39435
// Dark circular panels with fret borders. The motif is a low relief interpretation.
function roundel(f,s){
 const disk=(r,z,depth,col)=>f.beam([0,0,z],[0,0,z+depth],r,col,f.hi?40:18,1,r,true)
 disk(.504,0,.041,0x474545);disk(.489,.041,.023,0x68675e)
 disk(.458,.063,.011,0x363538);disk(.379,.072,.019,0x77756e);disk(.353,.088,.016,0x494544)
 if(!f.hi)return
 for(let i=0;i<15;i++){
  const p=j=>[sin(j),cos(j)]
  const a=i*TAU/15,r=i%2?0x767369:0x807d74
  const knot=[[.448,0],[.448,.298],[.403,.298],[.403,.137],[.427,.137]].map(([k,j])=>[sin(a+j)*k,cos(a+j)*k,.083])
  stroke(f,knot,r,.014,.013)
 }
 const marble=0x928976
 scroll(f,.017,.042,.118,.227,marble,.031,.013,s,1.52,17,.89)
 for(let k=0;k<5;k++){
  let d=k*TAU/5
  scroll(f,.234*sin(d),.234*cos(d),.113,.095,0x827f75,.016,PI*.5-d,s,1.27,9)
 }
 oval(f,-.026,.024,.131,.089,.062,.031,marble,6)
}
function returnWall(f){
 lime(f)
 // Thin triangular return and six corbel steps on the outer end of the entrance frame.
 f.block(0,-.583,.289,2.064,-.19,4.42,wall)
 f.box(0,4.78,-.501,.268,.773,2.003,wall)
 f.profile([[4.96,.41],[5.36,.41],[5.513,.095],[5.28,-1.818],[4.97,-1.813]],-.124,.124,wall)
 f.box(0,3.21,.493,.313,.073,.112,0xd1cab8)
 f.box(0,3.286,.492,.302,.072,.096,0xd8d3c7)
 for(let i=0;i<6;i++)f.box(0,4.08+.073*i,.441+i*.032,.277,.074,.116,wall)
 for(let k=0;k<2;k++)f.box(0,5.107+.076*k,-.671,.287+.052*k,.091,2.173+.045*k,k?wall:0xafa797)
 f.set()
 f.profile([[5.214,.441],[5.521,-.024],[5.494,-2.206],[5.239,-2.23]],-.159,.159,0xb9b09d)
 f.box(0,5.259,-.94,.384,.084,2.765,tile)
 for(let k of [-1,1]){
  f.bar([0,5.538,-.026],[k*.202,5.282,.403],.116,.078,0x77766f)
  f.face([[0,5.534,.45],[.238*k,5.324,.45],[.237*k,5.324,-1.94],[.0,5.534,-1.94]],tile,3,[[.31,0],[0,0],[0,2.41],[.31,2.41]])
  f.bar([0,5.542,.461],[k*.229,5.316,.46],.096,.067,tile)
 }
 f.beam([0,5.535,-1.976],[0,5.535,.483],.086,0x474646,f.med?9:5,1,.095,true)
 if(f.hi)for(let i=0;i<12;i++){
  f.beam([0,5.542,.482-i*.221],[0,5.542,.446-i*.221],.105,0x363939,8)
 }
}
import {plaque,entranceStone,screen} from './wang-trim.mjs'
function garden(f,start,end,s,h=0){
 const L=end-start,x=(start+end)/2,b=f.at(x,h,.513)
 b.set(7,7)
 b.block(0,0,L,.978,-.47,.316,0x504b42,0x73614b,0,10)
 b.set()
 b.box(0,.31,.443,L,.097,.187,0x474542)
 for(let k of [-1,1])b.box((L*.5-.063)*k,.321,.032,.142,.118,1.03,0x5d5955)
 if(!f.med)return
 if(f.hi)for(let i=0,n=Math.round(L/.108);i<n;i++)b.box((i+.5)*L/n-L*.5,.349,.441,.087,.067,.189,tint(0x827d72,.9+.19*rand(i)))
 const seed=s>0?610:145
 screen(b,L-.224,s,seed)
 if(f.hi)for(let i=0;i<L*3;i++){
  let x=rand(i*29+31)*L-.5*L
  for(let j=0;j<19;j++){
   let u=.54*(rand(772*j+23*i)-.5),v=.42*(rand(312*j+291*i)-.5)
   let t=.37+.25*rand(603*j+49*i),z=rand(i*37+43)*.411-.237
   b.face([[x-.047,.316,z],[x,.37,z+.036],[x+u,t,z+v],[x+.026,.336,z-.033]],tint(0x566130,rand(i+j)*.61+.68))
  }
 }
}
export function entrance(f){
 const D=5.86,W=11.042,h=4.522
 // Gatehouse vestibule. The dark timber ceiling looks right through to the first court.
 const n=1.239
 f.set()
 f.block(0,-2.441,11.234,6.327,-.777,-.004,0x928879,0x807974,0,9)
 lime(f)
 for(let k of [-1,1]){
  f.box(k*3.805,h*.5-.17,-.129,3.44,h+.21,.248,wall)
  f.block(k*5.38,-2.811,.233,5.362,-.38,h,wall)
  f.block(k*2.067,-3.23,.238,3.87,-.371,h,wall)
  f.block(k*3.884,-5.359,3.314,.251,-.287,h,wall)
  f.block(k*1.584,-4.973,.973,.26,-.352,h,wall)
  f.box(k*1.624,4.041,-3.719,1.04,.569,2.464,wall)
  f.box(k*4.113,4.281,-.129,2.761,.278,.278,wall)
 }
 f.block(0,-.671,4.05,1.858,4.22,h,0xa19886)
 f.set()
 f.box(0,4.333,-2.861,W-.086,.205,6.16,wood)
 f.box(0,4.258,.183,W+.086,.126,.232,ink)
 f.box(0,4.379,.313,W+.194,.054,.102,0x827d73)
 f.box(0,3.905,-.446,4.154,.172,.161,wood)
 lime(f);f.box(0,4.044,-.572,4.028,.492,.195,0xc6b8a3)
 f.set();f.box(0,3.817,-.453,4.163,.096,.179,ink)
 if(f.hi){
  const n=49
  for(let j=0;j<n;j++){
   let u=(j-(n-1)*.5)*.228,h=4.507+.062*(Math.abs(u)/5.51)**5
   // Curved lower edges of grey pan tiles, alternated with small convex covers.
   for(let k=0;k<4;k++){
    const P=(k,y,z)=>[u-.114*cos(PI*k/4),h-.071*sin(PI*k/4)+y,.478+z]
    f.face([P(k,-.031,-.022),P(k+1,-.031,-.022),P(k+1,0,0),P(k,0,0)],0xa7a399)
    f.face([P(k,0,0),P(k+1,0,0),P(k+1,.022,-.296),P(k,.022,-.296)],0x464847)
   }
   f.beam([u-.114,h+.059,.132],[u-.114,h+.023,.489],.062,0x4c4a47,8,1,.063,true)
  }
 }
 if(f.med){
  for(let i=-12;i<=12;i++)f.box(i*.436,4.29,.02,.083,.146,.703,tint(wood,1.14))
  for(let k of [-1,1]){
   const g=f.at(k*1.977,0,-3.323,k*PI*.5)
   g.block(0,0,3.47,.153,-.2,.64,0x4b4038)
   lattice(g,0,1.985,.101,3.29,2.86,wood,0x362c25,5,false)
   f.box(k*1.05,1.678,-4.929,.154,3.35,.224,wood)
  }
  f.box(0,3.636,-4.92,4.053,1.428,.188,ink)
 }
 // Brick surround to a real portal with clipped upper corners.
 insetGate(f,4.121,4.309,1.224,2.421,-n,.324,wall,0x696257,0,.115)
 f.box(0,.045,-1.529,1.487,.108,.351,0x44352a)
 f.box(0,2.348,-1.563,1.24,.061,.142,0x65462b)
 roof(f.at(0,h,-2.867),W+.216,6.545,1.083,{tile,edge:0x53524f,turn:.061,ornament:0,crest:.119,under:wood,rib:.226,end:wall})
 for(let s of [-1,1]){
  returnWall(f.at(s*2.066,0,0))
  roundel(f.at(s*3.756,2.333,.024),s)
  entranceStone(f.at(s*.808,0,-.296))
  boxLamp(f,s*1.224,3.405,-.344,.918)
  const u=s*1.417
  f.box(u,s<0?1.751:2.086,-1.196,s<0?.646:.597,.383,.091,s<0?0xb2987d:0x252424)
  if(s<0){
   f.box(u,1.963,-1.148,.712,.055,.083,0x392620)
   for(let j of [-1,1])f.box(u+j*.328,1.732,-1.156,.043,.42,.064,0x412f26)
  }
 }
 plaque(f)
 if(f.hi){
  f.text('安庆近代史陈列',-1.411,1.845,-1.132,.562,.084,0x352420)
  for(let j=0;j<4;j++)f.box(-1.415,1.755-j*.038,-1.143,.434,.009,.011,0x4b392c)
  for(let j=0;j<2;j++)f.box(-.786,1.531-j*.153,-1.157,.324,.096,.065,0xaf8341)
  const g=f.at(4.782,.29,.491)
  g.box(0,.69,0,1.266,1.264,.164,0x343334)
  for(let i=0;i<3;i++)g.box(0,.119+.172*i,.086,1.218,.021,.032,0x888579)
  g.text('安徽省文物保护单位',0,1.082,.106,1.059,.088,0xb7ad91)
  g.text('太平天国英王府',0,.791,.106,1.055,.153,0xa7987f)
 }
 garden(f,-5.414,-2.217,-1)
 garden(f,2.242,5.532,1)
 garden(f,5.63,17.286,1,-.121)
}
