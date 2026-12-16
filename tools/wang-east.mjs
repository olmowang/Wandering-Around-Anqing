// Relative proportions from the matching king-post, stacked beams and plaster
// shoulders in two independent views. See ying-east.py for the photo solve.
import {PI,rand,tint,sin,cos,mix} from './architecture.mjs'
import {timberWing,lime} from './compound.mjs'
import {panelSculpt,scroll,stroke} from './ornaments.mjs'
import {roof} from './traditional.mjs'
const wood=0x4d382e,edge=0x40332f,tile=0x535451,loam=0xe2d5bd
export function eastTruss(f,idx){
 const [w,d,y,h,r,cross]=[
  [12.353,9.544,.449,5.926,2.346,4.079],
  [12.319,9.46,.742,5.715,2.434,4.451],
  [12.386,10.204,1.029,4.201,2.368,0]
 ][idx]
 const D=d+1.185,W=w+.91
 timberWing(f.at(0,y,0),w,d,h-y,idx===2?1:2,{rise:r,base:.121,posts:false,body:0xede8da,wood:0x412c22,omitRoof:true})
 roof(f.at(0,h,0),W,D,r,{open:true,edge:0x70716b,tile,turn:.101,ornament:0,rib:.214,crest:.123,end:0xe0d7c3,under:0x41342c,thick:.148})
 // East-facing infill, at the same bearing as the stamped-earth courtyard.
 const m=f.at(6.234,0,0,-PI*.5),half=d*.5,x=D*.5,side=(t)=>h+r*t*(.473+.527*t)
 const face=[[-half,-.455],[half,-.455]]
 for(let i=12;i>=0;i--){
  const p=half*(i/6-1);face.push([p,side(1-Math.abs(p)/x)-.058])
 }
 lime(m);panelSculpt(m,face,-.181,.391,idx===2?0xe6d7bf:loam)
 const back=f.at(-w*.5,0,0,PI*.5)
 panelSculpt(back,[[-half,h-.13],[half,h-.13],...face.slice(2)],-.276,.315,0xe5dac3)
 m.set()
 // Purlin and the dark rake under the overhanging grey tiles.
 for(let k of [-1,1])for(let j=0;j<6;j++){
  const p=i=>[k*x*(1-i/6),side(i/6)-.102,.451]
  m.bar(p(j),p(j+1),.133,.113,edge)
  if(m.med&&j%2===0){
   const a=p(j)
   m.beam([a[0],a[1]-.032,.185],[a[0],a[1]-.032,.535],.073,edge,7,1,.068,true)
  }
 }
 const a=m.at(0,h+r,.465)
 a.profile([[.073,-.41],[.116,-.52],[.385,-.078],[.62,.028],[.47,.111],[.088,.022]],-.104,.104,0x645e54)
 if(f.med){
  scroll(a,.026,.498,.012,.126,0x56564e,.037,.081,1,1.16,10,1.32)
  stroke(a,[[.029,.432,.021],[-.087,.471,.072],[-.031,.631,.071],[.081,.662,.054],[.117,.614,.082]],0x60605a,.058,.023)
  a.beam([-.012,.599,.031],[-.093,.783,-.014],.052,0x545554,5,1,.018)
 }
 m.block(0,.167,d,.12,-.329,.235,0x928570)
 if(idx===2){
  m.pole(-half+.15,.268,.026,h+.071,.058,0x60595a,7)
  for(let i=1;i<=3;i++)m.box(-half+.15,i*1.041,.279,.169,.063,.167,0x484343)
  return
 }
 // A pair of short intermediate posts above each tie. The open triangular
 // vents are recessed between the top of the king post and the roof.
 const central=idx===0?5.663:6.011
 const spot=idx===0?6.731:7.018
 const step=idx===0?1.908:2.005
 const black=0x2e2724
 for(let i=-4;i<=4;i++){
  let u=i*step*.5,end=side(1-Math.abs(u)/x)+.006,from=i%2?central-.161:-.42
  const w=i%2?.112:.165
  m.block(u,.249,w,.156,from,end,i%2?black:tint(wood,.75+.28*rand(i+41)))
  if(i%2===0&&m.hi)m.block(u+.033,.293,.015,.012,.132,cross+.267,0x735a49)
 }
 const beam=(u,U,h,depth,splines=1)=>{
  const width=U-u
  for(let j=0;j<splines;j++){
   const colour=tint(wood,.97+.146*rand(j*193+122+u))
   m.box((u+U)*.5,h+depth*((j+.5)/splines-.5),.234,width,depth/splines-.014,.095,depth>.16?colour:edge)
  }
 }
 for(let k of [-1,1]){
  beam(Math.min(k*step*2,k*step),Math.max(k*step*2,k*step),cross-.405,.381,2)
  beam(Math.min(k*step*2,k*step),Math.max(k*step*2,k*step),central-.604,.228,2)
  beam(-.332+k*(half-.445),.332+k*(half-.445),central-.637,.278,2)
  if(m.med){
   const p=[[.087,h+r-.569],[.398,h+r-.569],[.397,h+r-.356],[.224,h+r-.239],[.084,h+r-.245]]
   panelSculpt(m,p.map(([x,y])=>[k*x,y]),.211,.029,0x242428)
  }
 }
 beam(-step*2,step*2,cross,.116)
 beam(-step,step,cross,.531,3)
 beam(-step,step,central,.377,3)
 beam(-step,step,spot,.153)
 for(let k of [-1,1]){
  const s=k*step
  beam(Math.min(s,1.6*s),Math.max(s,1.6*s),central-.206,.121,1)
 }
}
function lamp(p){
 p.pole(0,0,-.064,2.084,.044,0x323336,7,1,.037)
 p.pole(0,0,1.924,2.113,.073,0x26272a,7)
 for(let s of [-1,1]){
  const P=(x,y)=>[x*s,y,0]
  stroke(p,[P(0,2.086),P(.042,2.206),P(.176,2.407),P(.222,2.491),P(.227,2.563)],0x29292c,.046,.018,5)
 }
 p.lathe(0,0,[[2.516,.069],[2.546,.186],[2.564,.239]],0xf8e1a8,10,7)
 p.lathe(0,0,[[2.565,.246],[2.615,.242],[2.679,.058]],0x343337,12,1,true)
}
function cart(p,enclosed){
 // Plain utility vehicles. The reference plates, advertising and personal
 // markings are deliberately left out.
 const dark=0x353940,blue=0x354f72,stone=0xb1ada0
 p.box(0,.461,0,1.262,.136,2.974,dark)
 p.box(0,.811,-.994,1.243,.71,.822,enclosed?blue:dark)
 for(let s of [-1,1]){
  for(let z of [-.946,.927]){
   p.beam([.517*s,.292,z],[.688*s,.292,z],.292,0x292829,11,1,.291,true)
   p.beam([.688*s,.292,z],[.706*s,.292,z],.156,0x777776,9,1,.162,true)
  }
  p.box(s*.636,.714,.461,.064,.465,2.068,enclosed?blue:dark)
  for(let t of [-.524,1.432])p.box(s*.616,.98,t,.061,.898,.058,dark)
  p.box(s*.616,1.21,.436,.056,.052,2.016,dark)
  p.box(s*.473,.635,1.529,.219,.079,.024,0xae5550)
  for(let z of [-1.352,-.568])p.box(.588*s,1.458,z,.062,.77,.063,dark)
 }
 p.box(0,1.833,-.971,1.352,.091,1.026,dark)
 p.box(0,.708,1.483,1.273,.395,.079,enclosed?blue:dark)
 if(enclosed){
  p.box(0,.972,.451,1.43,.394,2.163,blue)
  p.box(0,1.489,.451,1.424,.666,2.162,stone)
  p.box(0,1.789,.451,1.212,.151,2.167,stone)
  for(let i=-1;i<=1;i++)p.box(i*.609,1.516,1.558,.038,.658,.084,0x7a7771)
 }
}

export function eastCourt(f){
 // Local X runs north, +Z points to the east. Work in the same coordinates as
 // the photo solve. Height samples are the project DEM with a yard offset.
 const g=f.at(12.451,0,-3.321,-PI/2)
 const y=(x,z)=>g.hill(x,z)+.138
 const P=(x,z,h=0)=>[x,y(x,z)+h,z]
 const bands=[-.31,1.327,1.525,6.523,6.721,6.913,15.113]
 const stops=[-25.5,-21,-17,-12,-8,-5,-3.21,-1,.974,3.648,6.114,9.112,12.241,15.975,18.821,21.184]
 for(let j=1;j<stops.length;j++){
  let u=stops[j-1],v=stops[j]
  const pad=u>=-3.21
  for(let k=1;k<bands.length;k++){
   let z=bands[k-1],Z=bands[k],strip=pad&&k===3,edge=pad&&(k===5||k===2)
   g.set(7,strip?68:edge?70:69)
   g.face([P(u,z),P(v,z),P(v,Z),P(u,Z)],strip?0x9d6f61:edge?0xb9b6ab:0x807e7a,9)
  }
  g.set()
  if(pad&&f.med)g.bar(P(u,6.965,.013),P(v,6.965,.013),.108,.037,0xc9c8c2)
 }
 if(!g.med)return
 const z=1.327,ink=0x433c37
 for(let j=0;j<18;j++){
  const u=mix(-25.391,21,j/18),v=mix(-25.391,21,(j+1)/18)
  for(let h of [.247,.691,1.118,1.654])g.bar(P(u,z,h),P(v,z,h),.027,.034,ink)
  g.pole(u,z,y(u,z)-.027,y(u,z)+1.871,.043,0x393733,6)
  g.pole(u,z,y(u,z)+1.867,y(u,z)+1.961,.052,0x585449,5,1,.021)
  if(f.hi)for(let k=1;k<14;k++){
   let x=mix(u,v,k/14),h=y(x,z)
   g.box(x,h+.918,z,.023,1.861,.026,ink)
   g.pole(x,z,h+1.798,h+1.912,.03,0x655e50,4,1,.004)
  }
 }
 for(let u of [-22.429,-12.741,0.879,10.862,19.922])lamp(g.at(u,y(u,z+.289),z+.289))
 if(!g.hi)return
 for(let [x,v,t,b] of [[8.016,4.541,-.056,0],[9.787,4.507,.049,1]])cart(g.at(x,y(x,v),v,t),b)
 // Service gate at the south end of the yard.
 const q=g.at(-12.74,y(-12.74,1.103),1.103)
 q.box(0,1.02,0,2.972,2.022,1.033,0x365045)
 q.box(0,2.082,0,3.078,.133,1.14,0x46655c)
 for(let k=-7;k<=7;k++)q.box(k*.201,1.054,.526,.038,1.84,.049,0x698378)
}
