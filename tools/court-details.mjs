// Drape a small cotton cover over the rail. Its long edge touches the
// handrail. Both sides fold toward the bar with a slightly uneven hem.
import {PI,sin,cos,rand,tint} from './architecture.mjs'
import {shrubbery} from './planting.mjs'
const iron=0x464847,paint=0xcecebd,terra=0x914c35,dirt=0x564539
export function drying(rail,w,h,cloth,stitch=0){
 const steps=16
 const p=(i,j,z)=>{
  const t=i/steps,tuck=sin(t*PI*9)*.027+sin(13.7*t+.271)*.031
  return [w*(t-.5)+tuck*j*.37,.044-h*j-.028*j*sin(t*17.21),z+.062*j+j*tuck]
 }
 const A=i=>[w*(i/steps-.5),.067,-.075]
 for(let i=0;i<steps;i++){
  const c=tint(cloth,.901+.135*rand(i*11))
  const quad=(lo,hi,col,z=.115)=>rail.face([p(i,hi,z),p(i+1,hi,z),p(i+1,lo,z),p(i,lo,z)],col)
  rail.face([A(i),p(i,0,.115),p(i+1,0,.115),A(i+1)],cloth)
  rail.face([A(i+1),[A(i+1)[0],-.396,-.084],[A(i)[0],-.4,-.084],A(i)],tint(c,.911))
  quad(0,.153,c);quad(.153,.941,c);quad(.941,1,tint(cloth,.87))
  if(stitch){
   quad(.084,.112,stitch,.124)
   quad(.794,.828,stitch,.127)
   if(i%2===0)quad(.241,.786,tint(stitch,1.134),.126)
   if(i%3===1)quad(.859,.916,stitch,.124)
  }
 }
 for(let k of [-1,1])rail.box(w*.347*k,.036,.072,.033,.13,.046,0xb08554)
}
function sprigs(a,width,depth,y,height,seed){
 const n=Math.ceil(width*25)
 for(let i=0;i<n;i++){
  const q=seed+71*i,x=width*(rand(q+11)-.5),z=depth*(rand(q+141)-.5),s=y+height*rand(q+344)*.71
  const f=a.at(x,s,z,i*2.3996)
  const r=.157+.214*rand(q+184),H=height*(.29+.397*rand(q+221))
  const c=tint(0x536b39,.689+.546*rand(q+103))
  f.beam([0,0,0],[0,H,r],.011,0x4c5936,5,1,.005)
  for(const k of [-1,1]){
   const v=[[0,H*.34,r*.4],[k*.097,H*.663,r+.092],[k*.03,H,r+.222],[0,H*.811,r+.019]]
   f.face(v,c)
   f.face(v.reverse(),tint(c,.851))
  }
 }
}
export function yardGreen(q,glaze,seed=1){
 const H=1.177+rand(seed)*.686
 q.lathe(0,0,[[-.077,.253],[.052,.266],[.577,.384],[.626,.415],[.678,.41]],glaze||terra,12)
 q.pole(0,0,.645,.683,.37,dirt,10)
 for(let i=0;i<6;i++){
  const t=i*PI/3,u=.244*cos(t),v=.244*sin(t),col=tint(0x4a6531,.765+.516*rand(seed*37+i))
  q.beam([0,.632,0],[u,H-.083,v],.033,0x594931,6,1,.021)
  q.pole(u,v,H-.49,H-.117,.188,col,7,1,.344)
  q.pole(u,v,H-.118,H+.129,.336,tint(col,1.073),7,1,.173)
 }
 sprigs(q,.977,.731,H-.244,.473,seed*331)
}
export function yardPlanter(q){
 // Uneven stucco and a recessed section at the foot of the left wall.
 const yard=q.at(-4.51,-.317,-3.894)
 yard.block(0,-.504,1.051,6.869,-.839,2.792,0x999584)
 yard.box(0,2.835,-.467,1.084,.143,6.924,0x827f72)
 const w=yard.at(.541,0,-.47,-PI*.5)
 for(let i=-5;i<=5;i++){
  w.panel(i*.613,1.348,.008,.612,2.742,tint(0x9f9a88,.861+.178*rand(i*37)))
  w.box(i*.611,.183,.023,.603,.664,.061,0x7f7869)
  for(let j=0;j<4;j++){
   const k=i*341+j
   const y=.694+.292*rand(k+51),height=.119+rand(k+53)*.863
   w.panel(i*.611+(j-1.5)*.138,y,.046,.031+.078*rand(k+2),height,tint(0x8f8876,.827+rand(k+3)*.166))
  }
 }
 w.box(3.072,1.739,.093,.168,3.33,.291,0x797873)
 w.pole(-3.222,.081,.167,3.45,.055,0x6d6c68,7)
 const edge=yard.at(0,0,2.887)
 edge.block(.668,-.539,1.979,1.121,-.39,2.793,0x938f7d)
 edge.box(.673,2.858,-.529,2.039,.102,1.177,0xa9a397)
 for(let i=0;i<7;i++){
  const shade=i%2?0x797764:0x878374
  edge.box(.833+.099*i,1.217,.044,.068,2.075-.063*i,.053,shade)
 }
 edge.box(1.478,1.176,.058,.326,2.926,.229,0x726c59)
 edge.pole(1.549,.219,.034,3.072,.041,paint,7)
 const a=yard.at(0,0,-.506,PI*.5)
 shrubbery(a,6.369,1.117,2.921,.392,221,0x435b2f)
 sprigs(a,6.316,1.176,3.024,.741,471)
 const b=yard.at(.882,.003,2.261)
 sprigs(b,1.563,1.051,2.964,.831,517)
 const fence=q.at(-3.741,.027,1.157,-PI*.5)
 fence.block(0,0,4.173,.241,-.742,1.236,0xaba28b)
 fence.box(0,1.224,0,4.193,.113,.321,0x857f6f)
 for(let j=0;j<12;j++)fence.panel(-1.896+j*.344,.647,.127,.338,1.008,tint(0xa29b85,.841+.171*rand(j+15)))
}
export function landingRail(q,w,top,seed){
 q.block(0,-.153,w,.341,-1.047,top,0xb3baba)
 q.box(0,top+.051,.008,w+.079,.13,.481,paint)
 const n=9,rows=12
 for(let j=0;j<rows;j++){
  const height=top/rows
  q.box(0,j*height+.012,.026,w,.024,.054,0x747e79)
  for(let i=0;i<n;i++)q.box(((i+(j%2)*.5)/n-.5)*w,j*height+height*.497,.029,.021,height,.048,0x7e8580)
 }
 for(let i=0;i<=19;i++){
  const u=(i/19-.5)*w
  q.box(u,top+.554,.02,.047,.882,.047,iron)
  if(i%6===0||i===19)q.box(u,top+.551,.021,.076,.924,.075,iron)
 }
 for(const y of [.156,.936])q.box(0,top+y,0,w+.076,.067,.076,iron)
 if(seed===1)drying(q.at(-.253,top+.948,.004),2.219,.833,0xe4ded0)
}

// All four brackets use the measured local wall intersections. Hang wires
// between the porcelain ends of each pair, rather than between offsets in
// midair. The two bundles take different routes around the corner.
export function overhead(q){
 const support=([x,y,z,a])=>{
  const t=q.at(x,y,z,a)
  t.box(0,0,.014,.573,.413,.128,0x64635e)
  for(const u of [-.242,.242]){
   t.bar([u,-.119,.013],[u,.057,.336],.044,.042,iron)
   t.box(u,.067,.218,.042,.052,.397,iron)
  }
  t.box(0,.071,.371,.771,.056,.075,iron)
  for(let j=-1;j<=1;j++){
   t.pole(.213*j,.364,.066,.282,.061,paint,7)
   t.pole(.213*j,.364,.182,.219,.077,iron,7)
  }
  return t
 }
 for(const [A,B,sag] of [
  [[-10.016,5.796,-8.629,-.507],[4.27,5.274,-2.815,2.036],.754],
  [[-5.752,6.749,-10.995,-.507],[4.23,5.154,2.682,1.322],.486],
  [[-4.985,6.061,4.127,2.917],[4.23,7.217,2.682,1.322],.75]
 ]){
  const u=support(A),v=support(B)
  for(let i=-1;i<=1;i++){
   const start=u.P(.213*i,.2,.365),end=v.P(.213*i,.2,.365)
   const pt=j=>{
    const t=j/10,p=start.map((x,k)=>x+(end[k]-x)*t)
    p[1]-=4*(sag+i*.081)*t*(1-t)
    return p
   }
   for(let j=0;j<10;j++)q.m.beam(pt(j),pt(j+1),.016+.003*i,0x353631,5)
  }
 }
}
